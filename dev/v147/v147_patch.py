#!/usr/bin/env python3
"""v146 -> v147: 게임패드(표준 배치, 메뉴까지) · 진동(폰·패드, 설정에서 끔) · 설정 창에 진동·정보 줄
사용: python3 dev/v147/v147_patch.py index.html"""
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
rep('<title>공허 기생충 v146</title>', '<title>공허 기생충 v147</title>')
rep("window.VP_VER='v146';", "window.VP_VER='v147';")
rep("window.__vpBoot=()=>{", rd('pad.js') + "window.__vpBoot=()=>{")
# 설정 창: 줄 간격을 좁히고 진동 · 정보 줄 추가
rep("lab(102,'배경음');bar(102,'m');lab(138,'효과음');bar(138,'s');", "lab(92,'배경음');bar(92,'m');lab(122,'효과음');bar(122,'s');")
rep("lab(176,'소리');pill(360,176,'켬',!ST2.mute,()=>{ST2.mute=0;VPS.save();VPS.apply()},60);pill(432,176,'끔',",
    "lab(154,'소리');pill(360,154,'켬',!ST2.mute,()=>{ST2.mute=0;VPS.save();VPS.apply()},60);pill(432,154,'끔',")
rep("lab(214,'화면 흔들림');const sk=ST2.shk||0;[['켬',0],['약하게',1],['끔',2]].forEach(([t,v],i)=>pill(360+i*72,214,",
    "lab(184,'화면 흔들림');const sk=ST2.shk||0;[['켬',0],['약하게',1],['끔',2]].forEach(([t,v],i)=>pill(360+i*72,184,")
rep("lab(252,'화질');[['선명하게','auto'],['가볍게','lo']].forEach(([t,v],i)=>pill(372+i*96,252,", "lab(214,'화질');[['선명하게','auto'],['가볍게','lo']].forEach(([t,v],i)=>pill(372+i*96,214,")
rep("A(this.add.text(560,252,q==(window.__vpQ0||'auto')?'':'다시 켜면 적용',", "lab(244,'진동');const vb=ST2.vib!==0;pill(360,244,'켬',vb,()=>{ST2.vib=1;VPS.save();VPPAD.buzz(30,.5)},60);pill(432,244,'끔',!vb,()=>{ST2.vib=0;VPS.save()},60);\n  A(this.add.text(400,312,'공허 기생충 '+(window.VP_VER||'')+' · 비상업 연습 작품 · 엔진 Phaser 3 (MIT) · 게임패드 지원',ST({fontSize:'10px',color:'#6f6590'})).setOrigin(.5).setDepth(D+1));\n  A(this.add.text(560,214,q==(window.__vpQ0||'auto')?'':'다시 켜면 적용',")
rep("const cb=A(this.add.text(400,298,'닫기',ST({fontSize:'14px'", "const cb=A(this.add.text(400,280,'닫기',ST({fontSize:'14px'")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
