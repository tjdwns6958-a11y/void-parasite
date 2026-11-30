#!/usr/bin/env python3
"""v143 -> v144: 화면 정돈(위쪽 알림 세 줄 간격 · 같은 내용 작은 글씨 빼기 · 끝 화면 뒤 안내 지우기) + 타격 멈춤(맞힘·처치·맞음)
사용: python3 dev/v144/v144_patch.py index.html"""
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
rep('<title>공허 기생충 v143</title>', '<title>공허 기생충 v144</title>')
rep("window.VP_VER='v143';", "window.VP_VER='v144';")
# 위쪽 알림: 방 이름(22) · 사는 것(48) · 알림(66→76) · 자리를 비운 사이(96→104)
rep("const tx=this.bHint=this.add.text(400,66,t,", "const tx=this.bHint=this.add.text(400,76,t,")
rep("const t=this.add.text(400,96,'자리를 비운 사이 — '", "const t=this.add.text(400,104,'자리를 비운 사이 — '")
# 생태 관찰: 가운데 알림이 뜨면 같은 내용의 작은 글씨는 생략
rep("if(x!=null)this.dtx(x,y-16,txt,'#9fe8c0');if(!this.boss&&!this.mbOn)this.dtx(400,64,", "const bn=!this.boss&&!this.mbOn;if(x!=null&&!bn)this.dtx(x,y-16,txt,'#9fe8c0');if(bn)this.dtx(400,64,")
# 가운데 알림이 뜨면 시작 조작 안내는 치움(겹침 방지)
rep(" dtx(x,y,t,c){if(x==400&&y<90){", " dtx(x,y,t,c){if(x==400&&y<90){if(this.hint){this.tweens.killTweensOf(this.hint);this.hint.destroy();this.hint=null}")
rep("window.__vpBoot=()=>{", rd('hooks144.js') + "window.__vpBoot=()=>{")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
