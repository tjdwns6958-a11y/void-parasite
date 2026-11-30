#!/usr/bin/env python3
"""v132 -> v133: 광물 밑부분(그림자·균열) 다양화 — 광물마다 그림자 모양·균열 종류 4가지·맥 색(청록/연보라)·밝기·굵기·부스러기가 다르게
사용: python3 dev/v133/v133_patch.py index.html"""
import sys, os
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v132</title>', '<title>공허 기생충 v133</title>')
rep("window.VP_VER='v132';", "window.VP_VER='v133';")
rep("\n hud(){\n", open(os.path.join(H, 'v133_methods.js'), encoding='utf-8').read() + "\n hud(){\n")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
