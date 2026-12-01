#!/usr/bin/env python3
"""v149 -> v150: 배경음을 작곡된 반복 곡으로 — 구역·보스·엔딩마다 화음 진행 + 아르페지오 + (보스) 화음을 따라가는 베이스 · 화음이 바뀔 때 패드도 따라감
사용: python3 dev/v150/v150_patch.py index.html"""
import sys, os
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v149</title>', '<title>공허 기생충 v150</title>')
rep("window.VP_VER='v149';", "window.VP_VER='v150';")
i = s.index(" const MOD={"); j = s.index(" function setMode(m)")
assert s.count(" const MOD={") == 1 and j > i
s = s[:i] + open(os.path.join(H, 'music.js'), encoding='utf-8').read() + s[j:]
rep(" // ---------- 배경음 ----------\n", "")
rep("MB.gain.setTargetAtTime(ST.m*.42*duck,t,.3)", "MB.gain.setTargetAtTime(ST.m*.66*duck,t,.3)")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
