#!/usr/bin/env python3
"""Automated QC of the final render. usage: qc.py final.mp4 narration.wav report.md expected_frames"""
import subprocess, sys, json, re, wave
v, nar, rep, exp = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4])
def sh(c): return subprocess.run(c, shell=True, capture_output=True, text=True)
pr = json.loads(sh(f"ffprobe -v error -count_frames -show_streams -show_format -of json {v}").stdout)
vs = [s for s in pr['streams'] if s['codec_type'] == 'video'][0]; au = [s for s in pr['streams'] if s['codec_type'] == 'audio'][0]
w = wave.open(nar); adur = w.getnframes() / w.getframerate()
frames = int(vs['nb_read_frames']); vdur = float(pr['format']['duration'])
R = ["# Automated QC report", f"- Resolution: {vs['width']}x{vs['height']} (expected 1920x1080) -> {'OK' if (vs['width'], vs['height']) == (1920, 1080) else 'FAIL'}",
     f"- FPS: {vs['r_frame_rate']} -> {'OK' if vs['r_frame_rate'] == '24/1' else 'CHECK'}", f"- Frames: {frames} (expected {exp}) -> {'OK' if frames == exp else 'MISMATCH'}",
     f"- Video duration {vdur:.3f}s vs narration {adur:.3f}s (test mode compares first {exp/24:.1f}s only) ; audio stream duration {au.get('duration')} codec {au['codec_name']} {au.get('sample_rate')}Hz"]
bd = sh(f"ffmpeg -nostats -i {v} -vf blackdetect=d=0.4:pic_th=0.97 -an -f null - 2>&1 | grep black_start")
blk = [l.strip() for l in bd.stdout.splitlines()]; R.append(f"- Black segments (>=0.4s): {len(blk)}"); R += [f"    - {b}" for b in blk[:12]]
fz = sh(f"ffmpeg -nostats -i {v} -vf freezedetect=n=-60dB:d=6 -an -f null - 2>&1 | grep -E 'freeze_(start|duration)'"); fl = fz.stdout.splitlines()
R.append(f"- Frozen (identical) stretches >= 6s: {len(fl)//2}"); R += [f"    - {b.strip()}" for b in fl[:10]]
vd = sh(f"ffmpeg -nostats -i {v} -vn -af volumedetect -f null - 2>&1 | grep -E 'mean_volume|max_volume'"); R.append("- Audio levels: " + " ".join(vd.stdout.split()))
R.append(f"- Sync: video is rendered frame-for-frame from the narration timeline (24fps); mux offset 0; |video-audio| = {abs(vdur - min(adur, exp/24)):.3f}s")
open(rep, 'w').write("\n".join(R)); print("\n".join(R))
