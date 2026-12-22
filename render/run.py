# Gerador automático de Reels: pega o próximo post da fila no painel, sincroniza as cenas com a narração,
# renderiza, envia o vídeo e a capa para o Vercel Blob e devolve ao painel. Roda no GitHub Actions (ver .github/workflows/reels.yml).
# Sem segredo guardado no GitHub: o painel confere o token OIDC do próprio Actions (repositório e branch).
#   python render/run.py                      # modo automação (no Actions)
#   python render/run.py --job job.json --out pasta   # teste local, sem painel
import base64, json, os, re, subprocess, sys, tempfile, urllib.request
sys.path.insert(0, os.path.dirname(__file__))
import film, music

PANEL = os.environ.get("PANEL_URL", "https://matra-digital.vercel.app").rstrip("/")
TAG = re.compile(r"\[[^\]]*\]")


def oidc_token():
    url, tok = os.environ.get("ACTIONS_ID_TOKEN_REQUEST_URL"), os.environ.get("ACTIONS_ID_TOKEN_REQUEST_TOKEN")
    if not url: raise SystemExit("Sem OIDC: rode pelo GitHub Actions com permissions: id-token: write")
    req = urllib.request.Request(f"{url}&audience=matra-digital", headers={"Authorization": f"bearer {tok}"})
    return json.load(urllib.request.urlopen(req, timeout=20))["value"]


def api(path, body, token):
    req = urllib.request.Request(f"{PANEL}/api/{path}", data=json.dumps(body).encode(), method="POST",
                                 headers={"content-type": "application/json", "authorization": f"Bearer {token}"})
    try:
        return json.load(urllib.request.urlopen(req, timeout=120))
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"painel {path}: {e.code} {e.read()[:300].decode(errors='ignore')}")


def plain(s): return re.sub(r"\s+", " ", TAG.sub("", s)).strip().lower()


def starts_from_alignment(lines, al):
    """Início (s) de cada linha da narração a partir do alinhamento por caractere do ElevenLabs."""
    chars, st = al.get("characters") or [], al.get("character_start_times_seconds") or []
    if not chars or len(chars) != len(st): return None
    S = "".join(chars).lower()
    # índice de S (sem tags) → posição no texto original
    keep, idx = [], []
    depth = 0
    for i, ch in enumerate(S):
        if ch == "[": depth += 1; continue
        if ch == "]": depth = max(0, depth - 1); continue
        if depth: continue
        if ch.isspace():
            if keep and keep[-1] == " ": continue
            ch = " "
        keep.append(ch); idx.append(i)
    P = "".join(keep)
    out, pos = [], 0
    for ln in lines:
        key = plain(ln)[:14].strip()
        j = P.find(key, pos)
        if j < 0: return None
        out.append(st[idx[j]]); pos = j + len(key)
    return out


def starts_from_silence(audio, n):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", audio, "-af", "silencedetect=noise=-32dB:d=0.12", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    ss = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", r)]
    se = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", r)]
    total = duration(audio)
    gaps = [(e - s, (s + e) / 2) for s, e in zip(ss, se) if s > 0.3 and e < total - 0.05]   # sem o silêncio final
    if len(gaps) < n - 1: return None
    mids = sorted(m for _, m in sorted(gaps, reverse=True)[: n - 1])
    return [0.0] + mids


def duration(path):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]).decode().strip())


def scene_durations(lines, audio, alignment):
    starts = (alignment and starts_from_alignment(lines, alignment)) or starts_from_silence(audio, len(lines))
    total = duration(audio)
    if not starts: return None, total
    cut = [0.0] + [max(0.0, s - 0.15) for s in starts[1:]]   # a cena entra um pouco antes da fala
    ends = cut[1:] + [total + 1.2]
    return [e - s for s, e in zip(cut, ends)], total


def build(job, workdir):
    spec, lines = job["spec"], job["narracao"]
    voice = None; durs = None
    if job.get("audio_base64"):
        voice = os.path.join(workdir, "voz.mp3")
        open(voice, "wb").write(base64.b64decode(job["audio_base64"]))
        durs, _ = scene_durations(lines, voice, job.get("alignment"))
    raw = os.path.join(workdir, "video.mp4")
    tl = film.render(spec, raw, durs, job.get("handle"))
    bed = os.path.join(workdir, "trilha.wav")
    music.build(tl, film.normalize_spec(spec), bed)
    final = os.path.join(workdir, "final.mp4")
    if voice:
        fc = "[1:a]volume=0.16[m];[2:a]adelay=0|0,volume=1.0[v];[m][v]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]"
        cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-i", bed, "-i", voice, "-filter_complex", fc]
    else:
        fc = "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]"
        cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-i", bed, "-filter_complex", fc]
    subprocess.run(cmd + ["-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", f"{tl.total:.2f}", "-movflags", "+faststart", final], check=True)
    cover = os.path.join(workdir, "capa.jpg")
    t_cover = min(tl.seq[0][2] * 0.85, tl.seq[0][2] - 0.1)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{t_cover:.2f}", "-i", raw, "-frames:v", "1", "-q:v", "2", cover], check=True)
    return final, cover, tl.total


def upload(path, target):
    out = subprocess.check_output(["node", os.path.join(os.path.dirname(__file__), "upload.mjs"), path, target["pathname"], target["token"], target["contentType"]])
    return out.decode().strip().splitlines()[-1]


def main():
    if "--job" in sys.argv:
        job = json.load(open(sys.argv[sys.argv.index("--job") + 1])); out = sys.argv[sys.argv.index("--out") + 1]
        os.makedirs(out, exist_ok=True)
        print(build(job, out)); return
    token = oidc_token()
    feitos = 0
    for _ in range(int(os.environ.get("MAX_JOBS", "3"))):
        job = api("automation/claim", {}, token).get("job")
        if not job: break
        try:
            with tempfile.TemporaryDirectory() as d:
                final, cover, total = build(job, d)
                up = api("automation/upload", {"id": job["id"]}, token)
                video_url = upload(final, up["video"]); cover_url = upload(cover, up["capa"])
                api("automation/done", {"id": job["id"], "videoUrl": video_url, "capaUrl": cover_url, "duracao": round(total, 1)}, token)
                feitos += 1; print(f"ok {job['id']} {video_url}")
        except Exception as e:
            print(f"falhou {job['id']}: {e}", file=sys.stderr)
            try: api("automation/fail", {"id": job["id"], "erro": str(e)[:400]}, token)
            except Exception as e2: print(f"e não avisou o painel: {e2}", file=sys.stderr)
    r = api("automation/tick", {}, token)
    print(json.dumps({"gerados": feitos, "tick": r}, ensure_ascii=False))


if __name__ == "__main__":
    main()
