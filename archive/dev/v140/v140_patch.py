#!/usr/bin/env python3
"""v139 -> v140: 낫그늘(전갈) AI를 실제 전갈처럼 — 돌아다니기(짧게 내달림↔멈춤, 부드러운 회전) · 바위·광물 가장자리에 반쯤 파묻혀 은신(어둡게, 체력바 숨김, 가끔 눈 반짝)
· 숨어서 진동 감지(움직임을 느낄 때만 천천히 몸을 돌림) · 매복 덮치기(집게로 잡음·잠깐 느려짐) → 꼬리 독침 · 쫓기(다가가기↔멈춤) · 다치면 위협 자세 후 은신처로 물러나 회복
공허 가시(원거리)·도약 없앰. 처음 방에 들어오면 대부분 이미 숨어 있음(가만히 서서 노려보던 것 없앰).
사용: python3 dev/v140/v140_patch.py index.html"""
import sys, os
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v139</title>', '<title>공허 기생충 v140</title>')
rep("window.VP_VER='v139';", "window.VP_VER='v140';")
rep("if(m.k){try{this[m.k+'AI'](m,dt,p)}catch(e){vpErr(e,m.k+'AI '+(m.st||''))}continue}", "if(m.k){try{this[m.k+'AI'](m,dt,p)}catch(e){vpErr(e,m.k+'AI '+(m.st||''))}continue}try{this.khaAI2(m,dt,p)}catch(e){vpErr(e,'khaAI2 '+(m.st||''))}continue;")
# 숨어 있을 때: 체력바·Lv·몬스터 소개·소화 거품 숨김
rep("for(const m of this.cur.en)if(m.on&&m.spr&&!(m.k=='rek'&&m.st!='up'&&m.st!='dig')){if(m.k=='rw')", "for(const m of this.cur.en)if(m.on&&m.spr&&!m.hid&&!(m.k=='rek'&&m.st!='up'&&m.st!='dig')){if(m.k=='rw')")
rep("if(!m.on||!m.spr||!m.spr.visible||(m.k=='rek'&&m.st=='under'))continue;const k=m.k||'kha';", "if(!m.on||!m.spr||!m.spr.visible||m.hid||(m.k=='rek'&&m.st=='under'))continue;const k=m.k||'kha';")
rep("if((!m.k||m.k=='rek')&&(m.hg??70)>=85&&(m.k!='rek'||m.st=='up'||m.st=='under'))", "if((!m.k||m.k=='rek')&&!m.hid&&(m.hg??70)>=85&&(m.k!='rek'||m.st=='up'||m.st=='under'))")
# 몬스터 소개 글
rep("kha:['낫그늘','덤불·광물 뒤에 숨어 기다리는 사냥꾼 · 개구리·진드기·칠성장어를 먹고 배부르면 쉰다(덜 공격) · 붉은 부채꼴 = 할퀴기 · 발톱 자국 = 도약']",
    "kha:['낫그늘','바위·광물 틈에 숨어 진동을 느끼는 매복 사냥꾼 · 숨은 곳에서 가끔 눈이 빛난다 · 다가오면 덮쳐 집게로 잡고 꼬리 독침(붉은 줄) · 붉은 부채꼴 = 집게']")
rep("\n hud(){\n", open(os.path.join(H, 'v140_methods.js'), encoding='utf-8').read() + "\n hud(){\n")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
