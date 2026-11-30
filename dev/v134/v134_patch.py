#!/usr/bin/env python3
"""v133 -> v134: 맵·기본 인터페이스 — 처음 봐도 직관적으로
① 통로마다 바깥을 가리키는 바닥 화살표(맥박) + 그 너머 방 이름(가 본 방은 종류, 안 가 본 방은 '?', 출구는 '출구')
② 처음 들어간 방: 방 이름 밑에 그 방에 사는 것 한 줄(낫그늘 2 · 개구리 3 · 결정 5 …)
③ 먹이·사체·결정에 처음 다가가면 무엇인지·어떻게 먹는지 한 번 (PC는 W, 폰은 섭취 버튼)
사용: python3 dev/v134/v134_patch.py index.html"""
import sys, os
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v133</title>', '<title>공허 기생충 v134</title>')
rep("window.VP_VER='v133';", "window.VP_VER='v134';")
rep("this.ecoRecap(a);", "this.ecoRecap(a);this.v134Room(a);")
rep("this.v131U(dt);", "this.v131U(dt);this.v134U(dt);")
rep("\n hud(){\n", open(os.path.join(H, 'v134_methods.js'), encoding='utf-8').read() + "\n hud(){\n")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
