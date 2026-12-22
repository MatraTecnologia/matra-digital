# Trilha leve sintetizada (sem direitos autorais) com efeitos no ritmo das cenas: estalo nas barras, batida no carimbo.
import numpy as np, soundfile as sf

SR = 44100

def build(tl, spec, out, seed=3):
    rng = np.random.default_rng(seed)
    N = int(SR * (tl.total + 0.5)); beat = 60 / 118
    def env(n, a, d):
        t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
    def kick():
        n = int(0.3 * SR); t = np.arange(n) / SR; f = 48 + 90 * np.exp(-t / 0.03)
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.1) * 0.8
    def shaker(g=0.12):
        n = int(0.07 * SR); x = np.diff(np.concatenate([[0], rng.standard_normal(n)])); return x * env(n, 0.01, 0.02) * g
    def snap():
        n = int(0.12 * SR); x = rng.standard_normal(n); x = x - np.convolve(x, np.ones(30) / 30, 'same'); return x * env(n, 0.001, 0.03) * 0.35
    def marimba(f, dur=0.5, g=0.22):
        n = int(dur * SR); t = np.arange(n) / SR
        return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t / 0.03)) * env(n, 0.002, 0.18) * g
    def bassn(f, dur):
        n = int(dur * SR); t = np.arange(n) / SR
        return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * env(n, 0.005, dur * 0.6) * 0.32
    def pop(f0=700):
        n = int(0.09 * SR); t = np.arange(n) / SR; f = f0 + 900 * np.exp(-t / 0.012)
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.025) * 0.3
    def tick(f):
        n = int(0.06 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * t) * env(n, 0.001, 0.02) * 0.16
    def whoosh(d=0.3):
        n = int(d * SR); x = rng.standard_normal(n)
        # passa-baixa simples, vetorizado
        y = np.convolve(x, np.ones(24) / 24, 'same')
        return y * np.sin(np.pi * np.arange(n) / n) ** 2 * 1.2
    def thud():
        n = int(0.45 * SR); t = np.arange(n) / SR; f = 70 + 120 * np.exp(-t / 0.02)
        return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.12) + rng.standard_normal(n) * np.exp(-t / 0.025) * 0.5) * 0.7
    L = np.zeros(N); R = np.zeros(N)
    def add(s, t, g=1.0, pan=0.0):
        i = int(t * SR); j = min(N, i + len(s))
        if i < 0 or i >= N: return
        L[i:j] += s[:j - i] * g * (1 - max(pan, 0)); R[i:j] += s[:j - i] * g * (1 + min(pan, 0))
    roots = [65.41, 55.0, 43.65, 49.0]
    scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]
    mel = [0, 2, 4, 2, 3, 2, 1, 0, 2, 4, 5, 4, 3, 1, 2, 0]
    t = 0.0; b = 0
    while t < tl.total - 0.6:
        ci = (b // 4) % 4
        add(kick(), t, 0.9)
        if b % 2 == 1: add(snap(), t, 0.8)
        add(shaker(), t + beat / 2, 1.0, 0.4); add(shaker(0.07), t, 1.0, -0.4)
        add(bassn(roots[ci], beat * 0.8), t)
        if b % 2 == 0: add(marimba(scale[mel[(b // 2) % 16]]), t, 1.0, 0.2)
        t += beat; b += 1
    for st, name, dur, idx in tl.seq:
        if st > 0: add(whoosh(), st - 0.12, 0.9)
        add(pop(650), st + 0.05)
        if name == "detail":
            n = len(spec["cards"][idx]["bars"]); step = min(0.16, 1.4 / n)
            for j in range(n): add(tick(900 + 40 * j), st + 0.5 + j * step + 0.12)
        if name == "intro":
            for j in range(4): add(tick(700), st + 0.4 + j * 0.07, 0.8)
        if name in ("hook2", "rule1"): add(thud(), st + (0.5 if name == "hook2" else 0.6))
        if name == "cta":
            for j in range(4): add(pop(500 + 120 * j), st + 0.5 + j * 0.07)
    end = int(tl.total * SR); fade = int(1.0 * SR)
    for ch in (L, R): ch[end - fade:end] *= np.linspace(1, 0, fade); ch[end:] = 0
    s = np.stack([L, R], 1); s /= np.max(np.abs(s)) * 1.05
    sf.write(out, s, SR)
