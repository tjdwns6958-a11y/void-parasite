#!/usr/bin/env python3
"""v148 -> v149: 생태 도감(판이 끝나도 남음) — 만난 생물 9 · 처치 수 · 먹이 관계 14. 제목 화면 '도감' 단추
사용: python3 dev/v149/v149_patch.py index.html"""
import sys, os
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rd = lambda f: open(os.path.join(H, f), encoding='utf-8').read()
rep('<title>공허 기생충 v148</title>', '<title>공허 기생충 v149</title>')
rep("window.VP_VER='v148';", "window.VP_VER='v149';")
rep("window.__vpBoot=()=>{", rd('dex.js') + "window.__vpBoot=()=>{")
rep("\n hud(){\n", rd('v149_methods.js') + "\n hud(){\n")
# 제목 단추 4개
rep("btn(296,312,'게임 방법',sb,()=>this.bsOpen(0));btn(400,312,'설정',sb,()=>this.setOpen());btn(504,312,'기록',sb,()=>this.recList());",
    "btn(244,312,'게임 방법',sb,()=>this.bsOpen(0));btn(348,312,'도감',sb,()=>this.dexOpen());btn(452,312,'설정',sb,()=>this.setOpen());btn(556,312,'기록',sb,()=>this.recList());")
rep("if(!this.ttO||this.setO||this.bsO||this.rlO)return;", "if(!this.ttO||this.setO||this.bsO||this.rlO||this.dxO)return;")
# 게임패드: 도감 창 닫기
rep("const menu=s.ttO||s.bsO||s.setO||s.rlO||", "const menu=s.ttO||s.dxO||s.bsO||s.setO||s.rlO||")
rep("   if(s.setO||s.rlO){", "   if(s.dxO){if(jd(0)||jd(1))s.dexClose()}\n   else if(s.setO||s.rlO){")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
