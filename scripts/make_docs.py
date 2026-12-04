#!/usr/bin/env python3
"""Generate SRT, timestamped transcript and storyboard from timeline.json and shot code."""
import json, re, sys, math
tl = json.load(open('src/data/timeline.json')); FPS = 24; L = {l['i']: l for l in tl['lines']}
ts = lambda s: f"{int(s//3600):02d}:{int(s%3600//60):02d}:{int(s%60):02d},{int(round((s%1)*1000)):03d}"
out = []; n = 1
for l in tl['lines']:
    segs = []; cur = []
    for w in l['words']:
        cur.append(w)
        if len(cur) >= 9 or re.search(r'[।?!,]$', w['w']) and len(cur) >= 4 or w is l['words'][-1]: segs.append(cur); cur = []
    for sg in segs:
        a, b = sg[0]['s'], max(sg[-1]['e'], sg[0]['s'] + 0.6)
        out.append(f"{n}\n{ts(a)} --> {ts(b)}\n{' '.join(x['w'] for x in sg)}\n"); n += 1
open('docs/subtitles.srt', 'w', encoding='utf-8').write("\n".join(out))
tt = lambda s: f"{int(s//60):02d}:{s%60:06.3f}"
T = [f"# Narration transcript with timestamps (master timeline: {tl['duration']}s, {tl['frames']} frames @ {FPS}fps)\n", "Method: energy-based pause detection + script-driven dynamic-programming alignment (see scripts/analyze.py). Word times inside a line are interpolated over speech-time.\n"]
for l in tl['lines']:
    T.append(f"[{tt(l['s'])} - {tt(l['e'])}] #{l['i']:03d}  {l['text']}")
    dur = l['e'] - l['s']; T.append(f"    words: " + " ".join(f"{w['w']}@{w['s']:.2f}" for w in l['words']) )
open('docs/transcript_timestamps.md', 'w', encoding='utf-8').write("\n".join(T))
# storyboard from code
src = open('src/scenes/shots1.tsx', encoding='utf-8').read() + open('src/scenes/shots2.tsx', encoding='utf-8').read()
LS = lambda i: round(L[i]['s'] * FPS); LE = lambda i: round(L[i]['e'] * FPS); TOTAL_FRAMES = tl['frames']
mid = lambda a, b, f=0.5: round(a + (b - a) * f)
parts = src.split('  S("')[1:]
rows = ["# Storyboard (generated from the shot code; narration lines drive every cut)\n", "Format 1920x1080, 24fps. Each shot: narration range -> set, cast, camera, lighting. Camera = zoom start>end, focus start>end.\n"]
for p in parts:
    sid = p.split('"')[0]; m = re.match(r'[\w]+", ([^,]+(?:\([^)]*\))?[^,]*), ([^,]+(?:\([^)]*\))?[^,]*), \(t\)', p)
    if not m: continue
    try: a = int(eval(m.group(1))); b = int(eval(m.group(2)))
    except Exception: continue
    sets = re.findall(r'<(Yard|Kitchen|Veranda|Room|Hospital|Road|Market)\b', p); cast = sorted(set(re.findall(r'(?:A|Mv)\("(\w+)"', p) + re.findall(r'who="(\w+)"', p)))
    cm = re.search(r'cam: cam\(([^)]*)\)', p); tod = re.search(r'tod: "(\w+)"', p); fl = 'flashback grade' if 'flash: true' in p else ''
    props = [k for k in ('Hari', 'Hen', 'Plate', 'Dala', 'Khata', 'Shirt', 'Phone', 'Drip', 'Mat', 'Caption', 'Tag') if f'<{k}' in p]
    lines = [i for i in L if a <= round(L[i]['s'] * FPS) < b]
    rows.append(f"## {sid}  |  frames {a}-{b}  |  {a/FPS:.2f}s - {b/FPS:.2f}s")
    rows.append(f"- Set: {', '.join(dict.fromkeys(sets)) or 'composite'}  | Lighting: {tod.group(1) if tod else 'gold'} {fl}")
    rows.append(f"- Cast: {', '.join(cast)}  | Props/graphics: {', '.join(props) or '-'}")
    if cm: rows.append(f"- Camera (zoom, focus): {cm.group(1)}")
    for i in lines: rows.append(f"  - narration #{i}: {L[i]['text']}")
    rows.append("")
open('docs/STORYBOARD.md', 'w', encoding='utf-8').write("\n".join(rows))
print('srt cues', n - 1, 'storyboard shots', sum(1 for r in rows if r.startswith('## ')))
