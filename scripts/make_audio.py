#!/usr/bin/env python3
"""Procedural sound design: ambience + soft music + footsteps/object SFX, ducked under the narration.
usage: make_audio.py narration.wav timeline.json mix.wav"""
import sys, json, wave
import numpy as np
SR = 24000; rng = np.random.default_rng(7)
nar = wave.open(sys.argv[1]); x = np.frombuffer(nar.readframes(nar.getnframes()), dtype=np.int16).astype(np.float32) / 32768
tl = json.load(open(sys.argv[2])); N = len(x); T = N / SR
L = {l['i']: l for l in tl['lines']}
ts = lambda i: L[i]['s']; te = lambda i: L[i]['e']
t = np.arange(N) / SR
def lp(sig, fc):
    a = np.exp(-2 * np.pi * fc / SR); out = np.empty_like(sig); acc = 0.0
    for i in range(0, len(sig), 1):
        acc = a * acc + (1 - a) * sig[i]; out[i] = acc
    return out
def fast_lp(sig, k):  # box-filter low-pass (fast)
    c = np.cumsum(np.insert(sig, 0, 0)); return (c[k:] - c[:-k]) / k if False else np.convolve(sig, np.ones(k) / k, mode='same')
def env_between(a, b, fade=1.5):
    e = np.zeros(N, np.float32); i0, i1 = int(a * SR), min(N, int(b * SR)); e[i0:i1] = 1
    k = int(fade * SR); return np.convolve(e, np.hanning(k) / np.hanning(k).sum(), mode='same')
def wind(): return fast_lp(rng.standard_normal(N).astype(np.float32), 90) * (0.6 + 0.4 * np.sin(2 * np.pi * t / 9.0))
def crickets():
    g = (np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 28 * t) > 0.2) * (np.sin(2 * np.pi * 0.7 * t) > -0.1)).astype(np.float32); return g * 0.5
def birds():
    out = np.zeros(N, np.float32)
    for st in np.sort(rng.uniform(0, T, int(T / 5))):
        n = int(0.16 * SR); tt = np.arange(n) / SR; f = 2600 + 1400 * np.sin(2 * np.pi * 9 * tt) + 800 * tt * 6
        s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.hanning(n) * 0.5; i = int(st * SR); out[i:i + n] += s[:max(0, N - i)][:n] if i + n <= N else 0
    return out
def crackle():
    out = np.zeros(N, np.float32); idx = rng.integers(0, N, int(T * 14)); out[idx] = rng.uniform(0.3, 1, len(idx)); return fast_lp(out, 6) * 3 + fast_lp(rng.standard_normal(N).astype(np.float32), 40) * 0.4
def hum():
    beep = np.zeros(N, np.float32)
    for st in np.arange(0, T, 2.6):
        n = int(0.09 * SR); i = int(st * SR)
        if i + n < N: beep[i:i + n] = np.sin(2 * np.pi * 880 * np.arange(n) / SR) * np.hanning(n) * 0.5
    return np.sin(2 * np.pi * 100 * t) * 0.25 + beep
def murmur(): return fast_lp(rng.standard_normal(N).astype(np.float32), 30) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * t / 3.1)))
def room(): return fast_lp(rng.standard_normal(N).astype(np.float32), 160) * 0.5
KIND = {'village': lambda: wind() * 0.9 + birds() * 0.5, 'night': lambda: crickets() * 0.5 + wind() * 0.3, 'kitchen': lambda: crackle() * 0.8 + room() * 0.4,
        'hospital': hum, 'market': lambda: murmur() + birds() * 0.2, 'room': lambda: room() + wind() * 0.2}
SECT = [(0, 1, 'night'), (2, 2, 'kitchen'), (3, 21, 'village'), (22, 29, 'room'), (30, 31, 'village'), (32, 46, 'kitchen'), (47, 47, 'village'), (48, 52, 'kitchen'), (53, 61, 'village'), (62, 73, 'room'),
        (74, 99, 'room'), (100, 104, 'night'), (105, 129, 'hospital'), (130, 133, 'kitchen'), (134, 147, 'village'), (148, 165, 'night'), (166, 166, 'village'), (167, 172, 'market'),
        (173, 174, 'village'), (175, 189, 'room'), (190, 196, 'night')]
cache = {}; amb = np.zeros(N, np.float32)
for a, b, k in SECT:
    if k not in cache: cache[k] = KIND[k]()
    amb += cache[k] * env_between(ts(a) - 0.2 if a else 0, te(b) + 0.2 if b < 196 else T)
amb /= max(1e-6, np.abs(amb).max())
# soft music: slow pad + sparse pentatonic plucks (D minor pentatonic)
pent = [146.83, 174.61, 196.0, 220.0, 261.63, 293.66, 349.23]
pad = sum(np.sin(2 * np.pi * f * t) * 0.3 for f in (73.42, 110.0, 146.83)) * (0.6 + 0.4 * np.sin(2 * np.pi * t / 14))
mus = pad.astype(np.float32) * 0.5
for st in np.arange(2.0, T - 3, 4.3):
    f = pent[int(rng.integers(0, len(pent)))]; n = int(2.4 * SR); tt = np.arange(n) / SR
    pl = (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * 2 * f * tt)) * np.exp(-tt * 2.2) * 0.5; i = int(st * SR); mus[i:i + n] += pl[:max(0, min(n, N - i))] if i < N else 0
mus /= max(1e-6, np.abs(mus).max())
# sfx
sfx = np.zeros(N, np.float32)
def put(sig, at, g=1.0):
    i = int(at * SR)
    if 0 <= i < N: seg = sig[:N - i]; sfx[i:i + len(seg)] += seg * g
def step(): n = int(0.09 * SR); return fast_lp(rng.standard_normal(n).astype(np.float32), 24) * np.exp(-np.arange(n) / (0.02 * SR)) * 4
def clink(): n = int(0.5 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * 2400 * tt) + np.sin(2 * np.pi * 3700 * tt) * 0.6) * np.exp(-tt * 14) * 0.5
def cluck(): n = int(0.18 * SR); tt = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(500 + 300 * np.sin(2 * np.pi * 18 * tt)) / SR) * np.hanning(n) * 0.4
def ring():
    out = np.zeros(int(1.6 * SR), np.float32); tt = np.arange(len(out)) / SR
    for k in (0, 0.5): j = int(k * SR); m = int(0.35 * SR); out[j:j + m] += np.sin(2 * np.pi * 1400 * tt[:m]) * np.sin(2 * np.pi * 14 * tt[:m]) * np.hanning(m) * 0.4
    return out
def scribble(): n = int(0.4 * SR); return fast_lp(rng.standard_normal(n).astype(np.float32), 5) * np.hanning(n) * 0.5
def door(): n = int(0.4 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * 90 * tt) * np.exp(-tt * 12) + fast_lp(rng.standard_normal(n).astype(np.float32), 20) * np.exp(-tt * 20)) * 0.8
def walk(a, b, period=0.52):
    for k, s in enumerate(np.arange(a, b, period)): put(step(), s + (0.03 if k % 2 else 0), 0.8 if k % 2 else 1.0)
WALKS = [(3, 0.3, 4.4, .52), (16, 5.0, 9.8, .55), (18, -1.2, 1.8, .6), (30, -0.2, 7.3, .55), (46, 0.4, 7.5, .52), (61, 0.4, 4.8, .55), (85, -0.8, 2.2, .5), (105, -0.2, 6.2, .6), (109, 0, 4.6, .24),
         (110, 0.2, 9.0, .42), (139, 0.3, 9.6, .6), (141, 0.2, 4.5, .55), (166, 0.3, 6.4, .8), (167, 0.1, 9.5, .5), (172, 0.2, 9.5, .52), (186, 0.4, 2.7, .5)]
for ln, a, b, p in WALKS: walk(ts(ln) + a, ts(ln) + b, p)
for ln, off in [(50, 0.6), (51, 1.2), (49, 1.5), (48, 0.5), (1, 3.0), (2, 0.2)]: put(clink(), ts(ln) + off, 0.7)
for ln in (3, 30, 31, 12, 26): put(cluck(), ts(ln) + 0.5, 0.6)
for ln, off in [(17, 0.5), (17, 4), (17, 8)]: put(scribble(), ts(ln) + off, 0.6)
for ln in (61, 132 - 2): put(door(), te(ln) - 0.3, 0.7)
put(ring(), ts(175) - 0.8, 0.6)
sfx = np.clip(sfx, -1, 1)
# mix: narration is the master; bed is ducked under speech
e = np.abs(x); k = int(0.25 * SR); sm = np.convolve(e, np.ones(k) / k, mode='same'); duck = 1 - 0.65 * np.clip(sm / 0.12, 0, 1)
rms = lambda a: float(np.sqrt(np.mean(a ** 2)) + 1e-9)
nr = rms(x[np.abs(x) > 0.01]); amb_g = nr * 10 ** (-27 / 20) / rms(amb); mus_g = nr * 10 ** (-29 / 20) / rms(mus); sfx_g = nr * 10 ** (-20 / 20) / rms(sfx[np.abs(sfx) > 0.001])
bed = (amb * amb_g + mus * mus_g) * duck + sfx * sfx_g * (0.55 + 0.45 * duck)
out = x + bed.astype(np.float32); pk = np.abs(out).max()
if pk > 0.97: out *= 0.97 / pk
w = wave.open(sys.argv[3], 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
print(f"mix ok: dur {T:.2f}s, narration rms {nr:.4f}, bed/nar {rms(bed) / nr:.3f}, peak {pk:.3f}")
