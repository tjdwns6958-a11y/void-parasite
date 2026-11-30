#!/usr/bin/env python3
"""v145 -> v146: 읽기 쉽게 — 게임 속 글자 최소 10px(8·9px 18곳 → 10px) · 잠김 회색 대비 올림
사용: python3 dev/v146/v146_patch.py index.html"""
import sys, os
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v145</title>', '<title>공허 기생충 v146</title>')
rep("window.VP_VER='v145';", "window.VP_VER='v146';")
rep("const ST=o=>Object.assign({fontFamily:FF,resolution:Math.max(2,VZ),color:'#ece6f7'},o);",
    "const ST=o=>{const r=Object.assign({fontFamily:FF,resolution:Math.max(2,VZ),color:'#ece6f7'},o);const f=parseFloat(r.fontSize);if(f&&f<10)r.fontSize='10px';return r};")
# 화면에 남은 영어 한 곳: 'miss' → '회피'
rep("add.text(p.x,p.y-18,'miss'", "add.text(p.x,p.y-18,'회피'")
# 잠김·비활성 회색 대비 올림(#6a5e86 → #8a7fa8)
s = s.replace("'#6a5e86'", "'#8a7fa8'")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
