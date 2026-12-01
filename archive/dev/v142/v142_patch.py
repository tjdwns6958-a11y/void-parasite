#!/usr/bin/env python3
"""v141 -> v142: 소리 — WebAudio 합성 효과음 21종 · 구역/보스/엔딩 배경음 · 동굴 잔향 · 일시정지 창 '소리' 버튼
사용: python3 dev/v142/v142_patch.py index.html"""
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
rep('<title>공허 기생충 v141</title>', '<title>공허 기생충 v142</title>')
rep("window.VP_VER='v141';", "window.VP_VER='v142';")
# 소리 모듈 + 연결 (G 클래스 정의 바로 뒤)
rep("window.__vpBoot=()=>{", rd('snd.js') + rd('hooks.js') + "window.__vpBoot=()=>{")
# 일시정지 창: 소리 켬/끔
rep("o.push(b1,b2,b3,b4,this.fsBtn(782,14,301));", "o.push(b1,b2,b3,b4,this.fsBtn(782,14,301),this.sndBtn(782,52,301));")
rep("\n hud(){\n", """
 sndBtn(x,y,dp){const lb=()=>VPS.ST.mute?'소리: 끔':'소리: 켬';const b=this.add.text(x,y,lb(),ST({fontSize:'13px',fontStyle:'bold',color:'#ece6f7',backgroundColor:'#2a2342',padding:{x:10,y:6}})).setOrigin(1,0).setDepth(dp).setInteractive();
  b.on('pointerup',()=>{VPS.ST.mute=VPS.ST.mute?0:1;VPS.save();VPS.apply();b.setText(lb());VPS.sfx('ui')});return b}
 hud(){
""")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
