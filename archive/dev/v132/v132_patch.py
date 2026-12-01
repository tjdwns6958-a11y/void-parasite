#!/usr/bin/env python3
"""v131 -> v132: 광물 성장체 밑부분을 배경과 자연스럽게 — 그림은 결정만(땅 높이에서 잘림, tools/v116_sdf/mineral2.py),
밑은 게임에서 그 자리 바닥으로: 부드러운 그림자 + 결정 맥이 흐르는 어두운 균열 (시안 가·나·다 중 가 채택)
사용: python3 dev/v132/v132_patch.py index.html"""
import sys, os, base64
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v131</title>', '<title>공허 기생충 v132</title>')
rep("window.VP_VER='v131';", "window.VP_VER='v132';")
K = ['tree0', 'tree1', 'tree2', 'tree3', 'wtree', 'wtree2']
d = {k: 'data:image/png;base64,' + base64.b64encode(open(os.path.join(H, 'img', k + '.png'), 'rb').read()).decode() for k in K}
# v131 그림 자리를 그대로 새 그림으로 (같은 키·같은 로더)
i0 = s.index('const V131I={'); i1 = s.index('};', i0)
s = s[:i0] + 'const V131I={' + ','.join(f"{k}:'{v}'" for k, v in d.items()) + s[i1:]
# 결정 맥 밑에 어두운 균열 (맥이 바닥 틈을 따라 흐르게)
rep("   g.lineStyle(3,0x5ad8ff,.08);", "   g.lineStyle(2.5,0x000000,.32);g.beginPath();g.moveTo(pts[0][0],pts[0][1]+1);pts.forEach(p=>g.lineTo(p[0],p[1]+1));g.strokePath();\n   g.lineStyle(3,0x5ad8ff,.08);")
rep("\n hud(){\n", open(os.path.join(H, 'v132_methods.js'), encoding='utf-8').read() + "\n hud(){\n")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
