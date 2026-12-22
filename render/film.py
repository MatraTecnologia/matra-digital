# Formato "4 treinos" (Reel de referência do RUN5K): fundo creme, boneco de palito correndo, uma cor por treino.
# Cada cena acompanha uma linha da narração: o tempo de cada cena vem do áudio (ver run.py).
import math, subprocess
import cairocffi as cairo

W, H, FPS = 1080, 1920, 30
def hx(s): s = s.lstrip('#'); return tuple(int(s[i:i+2], 16) / 255 for i in (0, 2, 4))
BG = hx("F3E9DA"); INK = hx("1F1B16"); MUTED = hx("7A6E60"); HANDLE = hx("9B9083")
RING = hx("A79D8F"); REST = hx("D3C6B0"); STAMP_BLUE = hx("B9C6D8"); BLUE = hx("2F7BE0")
ACC = {"red": hx("E8304A"), "orange": hx("D95F0E"), "purple": hx("8A4FE3"), "green": hx("168A47")}
ORDER = ["red", "orange", "purple", "green"]
CX = 470
BIG, SMALL, NUM = "Archivo Black", "Inter Display ExtraBold", "Inter Display Black"
GROUND = 1236
# 13 cenas, na ordem das 13 linhas da narração
SCENE_NAMES = ["hook1", "hook2"] + [x for i in range(4) for x in (("intro", i), ("detail", i))] + ["rule1", "rule2", "cta"]
DEFAULT_DUR = [3.0, 2.6] + [2.0, 3.4] * 4 + [3.0, 2.9, 3.2]
MIN_DUR = {"hook1": 1.8, "hook2": 1.6, "intro": 1.3, "detail": 2.2, "rule1": 1.8, "rule2": 2.0, "cta": 2.2}


def expand_bars(b):
    """Barras: lista explícita [[tipo, altura]] ou atalho {"tipo": "alt"|"solid", ...}."""
    if isinstance(b, dict):
        if b.get("tipo") == "solid":
            return [("s", float(b.get("h", 0.55)))] * int(b.get("n", 8))
        n, a, r = int(b.get("n", 6)), float(b.get("a", 0.85)), float(b.get("r", 0.32))
        out = []
        for _ in range(n): out += [("a", a), ("r", r)]
        return out[:-1] if n > 1 else out
    return [(str(k), float(h)) for k, h in b]


def normalize_spec(v):
    v = dict(v)
    v["cards"] = [dict(c, color=c.get("color") or ORDER[i], bars=expand_bars(c["bars"])) for i, c in enumerate(v["cards"])]
    return v


class Timeline:
    def __init__(self, durs=None):
        durs = list(durs or DEFAULT_DUR)
        assert len(durs) == 13
        self.seq, t = [], 0.0
        for name, d in zip(SCENE_NAMES, durs):
            key = name if isinstance(name, str) else name[0]
            d = max(d, MIN_DUR[key])
            self.seq.append((t, key, d, None if isinstance(name, str) else name[1])); t += d
        self.total = t


def clamp(x, a=0.0, b=1.0): return max(a, min(b, x))
def eo(t): t = clamp(t); return 1 - (1 - t) ** 3
def eback(t, c=2.2): t = clamp(t); return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2

def font(ctx, fam, size):
    ctx.select_font_face(fam, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_NORMAL); ctx.set_font_size(size)
def tw(ctx, s, fam, size):
    font(ctx, fam, size); return ctx.text_extents(s)[4]
def text(ctx, s, x, y, fam, size, col, a=1.0, maxw=760):
    w = tw(ctx, s, fam, size)
    if w > maxw: size *= maxw / w; font(ctx, fam, size); w = maxw
    ctx.set_source_rgba(*col, a); ctx.move_to(x - w / 2, y); ctx.show_text(s)
    return size
def pop_text(ctx, s, x, y, fam, size, col, t, delay=0.0, maxw=760):
    p = eback((t - delay) / 0.32)
    if p <= 0.001: return
    ctx.save(); ctx.translate(x, y - size * 0.35); ctx.scale(p, p); ctx.translate(-x, -(y - size * 0.35))
    text(ctx, s, x, y, fam, size, col, clamp((t - delay) / 0.12), maxw)
    ctx.restore()
def rrect(ctx, x, y, w, h, r):
    r = min(r, w / 2, h / 2)
    ctx.new_sub_path()
    ctx.arc(x + w - r, y + r, r, -math.pi / 2, 0); ctx.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    ctx.arc(x + r, y + h - r, r, math.pi / 2, math.pi); ctx.arc(x + r, y + r, r, math.pi, 3 * math.pi / 2)
    ctx.close_path()

def ground(ctx, t):
    ctx.new_path(); ctx.set_source_rgb(*INK); ctx.set_line_width(7)
    off = (t * 420) % 52; x = -off
    while x < W:
        ctx.move_to(x, GROUND); ctx.line_to(x + 30, GROUND); x += 52
    ctx.stroke()

def runner(ctx, t):
    p = t * 2 * math.pi / 0.62
    bob = 7 * abs(math.sin(p))
    hipx, hipy = 492, 1124 - bob
    lean = 0.16
    neckx, necky = hipx + 74 * math.sin(lean), hipy - 74 * math.cos(lean)
    L1, L2 = 56, 56
    ctx.set_source_rgb(*INK); ctx.set_line_width(8); ctx.set_line_cap(cairo.LINE_CAP_ROUND); ctx.set_line_join(cairo.LINE_JOIN_ROUND)
    def leg(ph):
        th = 0.62 * math.sin(ph)
        fl = 0.15 + 1.5 * max(0.0, math.cos(ph)) ** 1.5
        kx, ky = hipx + L1 * math.sin(th), hipy + L1 * math.cos(th)
        sa = th - fl
        fx, fy = kx + L2 * math.sin(sa), min(ky + L2 * math.cos(sa), GROUND - 6)
        ctx.move_to(hipx, hipy); ctx.line_to(kx, ky); ctx.line_to(fx, fy); ctx.stroke()
    def arm(ph):
        sx, sy = neckx - 4, necky + 14
        ua = -0.75 * math.sin(ph)
        ex, ey = sx + 40 * math.sin(ua), sy + 40 * math.cos(ua)
        fa = ua + 1.6
        ctx.move_to(sx, sy); ctx.line_to(ex, ey); ctx.line_to(ex + 36 * math.sin(fa), ey + 36 * math.cos(fa)); ctx.stroke()
    ctx.new_path(); leg(p + math.pi); arm(p + math.pi)
    ctx.move_to(hipx, hipy); ctx.line_to(neckx, necky); ctx.stroke()
    leg(p); arm(p)
    ctx.new_path(); ctx.arc(neckx + 5, necky - 27, 23, 0, 2 * math.pi); ctx.stroke()

def stamp(ctx, s, x, y, col, t, delay, size=64, alpha=1.0, rot=-0.07):
    p = clamp((t - delay) / 0.22)
    if p <= 0: return
    sc = 1.7 - 0.7 * eo(p)
    w = tw(ctx, s, NUM, size) + 70; h = size * 1.45
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc)
    a = alpha * p
    ctx.new_path(); rrect(ctx, -w / 2, -h / 2, w, h, 16); ctx.set_source_rgba(*col, a); ctx.set_line_width(9); ctx.stroke()
    font(ctx, NUM, size); ctx.set_source_rgba(*col, a)
    ctx.move_to(-(w - 70) / 2, size * 0.36); ctx.show_text(s)
    ctx.restore()

def dots(ctx, col_fn, t, delay=0.2):
    xs = [253, 395, 535, 677]; y = 893
    for i, x in enumerate(xs):
        p = eback((t - delay - i * 0.07) / 0.3)
        if p <= 0.001: continue
        r = 54 * p; filled = col_fn(i)
        ctx.new_path()
        if filled:
            ctx.arc(x, y, r, 0, 2 * math.pi); ctx.set_source_rgb(*filled); ctx.fill(); c = (1, 1, 1)
        else:
            ctx.arc(x, y, r - 4, 0, 2 * math.pi); ctx.set_source_rgb(*RING); ctx.set_line_width(7); ctx.stroke(); c = RING
        if p > 0.5:
            font(ctx, NUM, 50 * p); s = str(i + 1); w = ctx.text_extents(s)[4]
            ctx.set_source_rgb(*c); ctx.move_to(x - w / 2, y + 18 * p); ctx.show_text(s)

def bars(ctx, spec, col, t, delay=0.45, wide=False, ramp=False):
    X0, X1, BASE, MAXH = 150, 790, 1000, 205
    n = len(spec)
    gap = 14 if n <= 10 else 10
    if all(k == "s" for k, _ in spec): gap = 8
    weights = [(1.6 if (wide and k == "a") else 1.0) * (0.55 if k == "r" else 1.0) for k, _ in spec]
    unit = (X1 - X0 - gap * (n - 1)) / sum(weights)
    step = min(0.16, 1.4 / n); x = X0
    for j, ((k, h), wgt) in enumerate(zip(spec, weights)):
        bw = unit * wgt
        p = eback((t - delay - j * step) / 0.25, 1.6)
        if p > 0.001:
            hh = MAXH * h * p; yb = BASE - (j / n * 40 if ramp else 0)
            ctx.new_path(); rrect(ctx, x, yb - hh, bw, hh, min(8, bw / 2))
            ctx.set_source_rgb(*(REST if k == "r" else col)); ctx.fill()
        x += bw + gap

def week(ctx, spec, t, delay=0.45):
    labels = "STQQSSD"; X0, step, BASE = 175, 88, 940
    for i, v in enumerate(spec):
        x = X0 + i * step
        p = eback((t - delay - i * 0.08) / 0.28, 1.6)
        ctx.new_path()
        if v == 0:
            ctx.set_source_rgb(*REST); rrect(ctx, x - 22, BASE - 6, 44, 6, 3); ctx.fill()
        elif p > 0.001:
            h = (150 if v == 2 else 68) * p
            ctx.set_source_rgb(*(ACC["red"] if v == 2 else ACC["green"])); rrect(ctx, x - 24, BASE - h, 48, h, 6); ctx.fill()
        text(ctx, labels[i], x, BASE + 46, SMALL, 30, INK)

def title_block(ctx, t, top, big, col, bottom=None, big_size=150, y0=420):
    y = y0
    if top: pop_text(ctx, top, CX, y, SMALL, 52, INK, t, 0.0); y += 30
    for k, ln in enumerate(big):
        y += big_size * 0.92; pop_text(ctx, ln, CX, y, BIG, big_size, col, t, 0.08 + k * 0.08); y += 6
    if bottom: y += 62; pop_text(ctx, bottom, CX, y, SMALL, 44, MUTED, t, 0.2)
    return y

def sc_hook1(ctx, t, v, _):
    h = v["hook1"]
    title_block(ctx, t, h.get("top"), h["big"], ACC["red"], h.get("bottom"), 128)
    if h.get("extra"): pop_text(ctx, h["extra"], CX, 920, NUM, 78, ACC["red"], t, 0.55)
def sc_hook2(ctx, t, v, _):
    h = v["hook2"]
    title_block(ctx, t, h.get("top"), h["big"], BLUE, None, 118)
    if h.get("stamp"): stamp(ctx, h["stamp"], CX - 10, 885, STAMP_BLUE, t, 0.45, 80, 0.95, -0.17)
def sc_intro(ctx, t, v, i):
    c = v["cards"][i]; col = ACC[c["color"]]
    p = eback(t / 0.3)
    if p > 0.001:
        ctx.new_path(); ctx.arc(CX, 392, 27 * p, 0, 2 * math.pi); ctx.set_source_rgb(*INK); ctx.set_line_width(6); ctx.stroke()
        font(ctx, NUM, 36 * p); s = str(i + 1); w = ctx.text_extents(s)[4]
        ctx.move_to(CX - w / 2, 392 + 13 * p); ctx.show_text(s)
    y = 410
    for k, ln in enumerate(c["title"]):
        y += 138; pop_text(ctx, ln, CX, y, BIG, 150, col, t, 0.06 + k * 0.08, maxw=700)
    dots(ctx, lambda j: col if j == i else None, t, 0.3)
def sc_detail(ctx, t, v, i):
    c = v["cards"][i]; col = ACC[c["color"]]
    y = 410
    for ln in c["formula"]:
        pop_text(ctx, ln, CX, y, SMALL, 50, INK, t, 0.0, maxw=740); y += 60
    reps = c["reps"]; size = 150 if len(reps) <= 5 else 112
    pop_text(ctx, reps, CX, y + size * 0.78, NUM, size, col, t, 0.12, maxw=740)
    bars(ctx, c["bars"], col, t, 0.5, c.get("wide", False), c.get("ramp", False))
def sc_rule1(ctx, t, v, _):
    r = v["rule1"]
    title_block(ctx, t, r.get("top"), r["big"], ACC[r.get("color", "red")], r.get("bottom"), 118)
    if r.get("stamp"): stamp(ctx, r["stamp"], CX, 900, ACC["red"], t, 0.55, 62)
def sc_rule2(ctx, t, v, _):
    r = v["rule2"]
    title_block(ctx, t, r.get("top"), r["big"], ACC[r.get("color", "green")], None, 118)
    if r.get("week"): week(ctx, r["week"], t, 0.45)
def sc_cta(ctx, t, v, _):
    r = v["cta"]
    title_block(ctx, t, r.get("top"), r["big"], ACC["red"], None, 118)
    dots(ctx, lambda j: ACC[ORDER[j]], t, 0.4)

SCENES = {"hook1": sc_hook1, "hook2": sc_hook2, "intro": sc_intro, "detail": sc_detail, "rule1": sc_rule1, "rule2": sc_rule2, "cta": sc_cta}

def frame(ctx, t, v, tl, handle):
    ctx.set_source_rgb(*BG); ctx.paint()
    ground(ctx, t); runner(ctx, t)
    if handle: text(ctx, handle, CX, 322, SMALL, 31, HANDLE)
    for k, (start, name, dur, idx) in enumerate(tl.seq):
        if start <= t < start + dur or (k == len(tl.seq) - 1 and t >= start):
            SCENES[name](ctx, t - start, v, idx); break

def render(spec, out, durs=None, handle=None, stills=None):
    v = normalize_spec(spec); tl = Timeline(durs)
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); ctx = cairo.Context(surf)
    if stills:
        for tt in stills:
            frame(ctx, tt, v, tl, handle); surf.write_to_png(f"{out}_{tt:05.2f}.png")
        return tl
    n = int(round(tl.total * FPS))
    p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgra", "-s", f"{W}x{H}",
                          "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                          "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
    for k in range(n):
        frame(ctx, k / FPS, v, tl, handle); surf.flush(); p.stdin.write(bytes(surf.get_data()))
    p.stdin.close()
    if p.wait() != 0: raise RuntimeError("ffmpeg falhou ao gravar o vídeo")
    return tl
