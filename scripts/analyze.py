#!/usr/bin/env python3
"""Narration analysis: script-driven pause alignment (no ASR; Bengali ASR is unreliable).
Narration audio is the master timeline. Output: src/data/timeline.json
usage: analyze.py narration.wav script.txt out.json"""
import wave, json, re, sys, math
try:
    import audioop
    def rms_chunks(raw, hop):
        return [audioop.rms(raw[i*hop*2:(i+1)*hop*2], 2) for i in range(len(raw)//(hop*2))]
except ImportError:  # Python 3.13+
    import numpy as np
    def rms_chunks(raw, hop):
        a = np.frombuffer(raw, dtype=np.int16).astype(np.float64); n = len(a)//hop
        return np.sqrt((a[:n*hop].reshape(n, hop)**2).mean(axis=1)).astype(int).tolist()
FPS = 24
wav_p, script_p, out_p = sys.argv[1:4]
w = wave.open(wav_p); SR = w.getframerate(); assert w.getnchannels() == 1 and w.getsampwidth() == 2
raw = w.readframes(w.getnframes()); T = w.getnframes() / SR
HOP = SR // 100  # 10 ms
n = len(raw) // (HOP * 2)
rms = rms_chunks(raw, HOP)
sm = [sum(rms[max(0,i-1):i+2]) / len(rms[max(0,i-1):i+2]) for i in range(n)]
db = [20*math.log10(x+1) for x in sm]
sd = sorted(db); floor = sd[int(.08*n)]; hi = sd[int(.92*n)]
thr = floor + 0.22*(hi-floor)
print(f"T={T:.2f}s floor={floor:.1f}dB hi={hi:.1f}dB thr={thr:.1f}")
# gaps
gaps = []; i = 0
while i < n:
    if db[i] < thr:
        j = i
        while j < n and db[j] < thr: j += 1
        if j - i >= 10: gaps.append([i/100, j/100])
        i = j
    else: i += 1
lead = gaps[0][1] if gaps and gaps[0][0] < 0.05 else 0.0
tail = gaps[-1][0] if gaps and gaps[-1][1] > T - 0.05 else T
gaps = [g for g in gaps if g[0] > 0.05 and g[1] < T - 0.05]
print("gaps:", len(gaps), "speech onset", lead, "offset", tail)
# script
txt = open(script_p, encoding='utf-8-sig').read().replace('\r', '')
lines = [l.strip() for l in txt.split('\n') if l.strip()]
def W(l): return len(re.findall(r'[\u0985-\u09B9\u09DC-\u09DF]', l)) + 0.6*len(re.findall(r'[\u09BE-\u09CC]', l)) + 2
def solve(L):
    K = len(L); ws = [W(l) for l in L]; M = len(gaps)
    G = [(lead, lead)] + [tuple(g) for g in gaps] + [(tail, tail)]   # boundary 0 and K
    rate = sum(ws) / (tail - lead - 0.4*K)
    INF = 1e18; WIN = 45
    dp = [[INF]*(M+2) for _ in range(K+1)]; bp = [[-1]*(M+2) for _ in range(K+1)]
    dp[0][0] = 0
    for k in range(1, K+1):
        exp = ws[k-1] / rate; den = 0.28*exp + 0.5
        plist = range(1, M+2) if k < K else [M+1]
        for p in plist:
            best = INF; bq = -1; sp = G[p][0]
            for q in range(max(0, p-WIN), p):
                if dp[k-1][q] >= INF: continue
                d = sp - G[q][1]
                if d < 0.2: continue
                c = dp[k-1][q] + ((d-exp)/den)**2
                if c < best: best = c; bq = q
            if bq >= 0:
                gl = G[p][1]-G[p][0]
                dp[k][p] = best - (1.6*min(gl, 1.0) if p <= M else 0); bp[k][p] = bq
    # backtrack
    b = [M+1]; p = M+1
    for k in range(K, 0, -1): p = bp[k][p]; b.append(p)
    b.reverse()
    return dp[K][M+1], [(G[b[k]][1], G[b[k+1]][0]) for k in range(K)], rate
cA, spA, rA = solve(lines); cB, spB, rB = solve(lines[1:])
print(f"cost with title {cA/len(lines):.2f}  without title {cB/(len(lines)-1):.2f}")
title_spoken = (cA/len(lines)) <= (cB/(len(lines)-1))*1.0
spans = spA if title_spoken else [(0.0, 0.0)] + spB
rate = rA if title_spoken else rB
print("title spoken:", title_spoken, "rate", round(rate, 2))
# per-frame mouth envelope (24fps), normalised
env = []
nf = math.ceil(T*FPS)
for f in range(nf):
    a = int(f/FPS*100); b = max(a+1, int((f+1)/FPS*100))
    env.append(sum(sm[a:b]) / max(1, len(sm[a:b])))
ref = sorted(env)[int(.95*len(env))] or 1
env = [min(100, int(100*e/ref)) for e in env]
# words
out = []; flags = []
internal = lambda s, e: [g for g in gaps if g[0] > s and g[1] < e]
for idx, (l, (s, e)) in enumerate(zip(lines, spans)):
    toks = l.split(' '); inq = False; ws_ = []
    for t in toks:
        if t.count('"') % 2 == 1 and not inq: inq = True; q = True
        elif t.count('"') % 2 == 1 and inq: q = True; end_after = True
        else: q = inq
        ws_.append([t.replace('"', ''), q])
        if t.count('"') % 2 == 1 and q and not (t.startswith('"')): inq = False
    if not any(x[0] for x in ws_): continue
    ig = internal(s, e)
    # speech-time warp: remove internal gaps
    segs = []; cur = s
    for g in ig: segs.append((cur, g[0])); cur = g[1]
    segs.append((cur, e)); tot = sum(b-a for a, b in segs) or 1e-3
    wts = [W(x[0]) - 1 for x in ws_]; sw = sum(wts); acc = 0; words = []
    def real(sp):  # speech-time -> real time
        for a, b in segs:
            if sp <= b-a + 1e-9: return a + sp
            sp -= (b-a)
        return e
    for (t, q), wt in zip(ws_, wts):
        a = real(acc/sw*tot); acc += wt; b = real(acc/sw*tot)
        words.append({"w": t, "s": round(a, 3), "e": round(b, 3), "q": q})
    out.append({"i": idx, "text": l, "s": round(s, 3), "e": round(e, 3), "words": words})
# sanity report
bad = []
for o in out:
    cps = W(o["text"]) / max(.2, o["e"]-o["s"])
    if cps < rate*0.6 or cps > rate*1.6: bad.append((o["i"], round(cps/rate, 2), o["text"][:30]))
print("outlier lines:", len(bad)); [print(" ", b) for b in bad[:40]]
json.dump({"fps": FPS, "duration": round(T, 3), "frames": nf, "titleSpoken": title_spoken, "lines": out, "env": env},
          open(out_p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print("lines", len(out), "frames", nf)
