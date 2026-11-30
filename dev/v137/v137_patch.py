#!/usr/bin/env python3
"""v136 -> v137: 작은 먹이(결정 진드기) 걸음 — 다리를 번갈아 딛는 그림 2장 + 걸음마다 살짝 들썩 + 좌우로 작게 흔들림 + 바닥 그림자 (옆으로 꿈틀대던 것 없앰)
등짐: 위에서 본 모양으로 등딱지 대부분을 덮고, 몸에 붙어 같이 움직임(따로 흔들림·반짝임 없음) · 등딱지 무늬(결정 점) 없앰
그림 dev/v137/img — tools/v116_sdf/mite3.py
사용: python3 dev/v137/v137_patch.py index.html"""
import sys, os
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v136</title>', '<title>공허 기생충 v137</title>')
rep("window.VP_VER='v136';", "window.VP_VER='v137';")
rep("function v116Tex(s){", open(os.path.join(H, 'v137_global.js'), encoding='utf-8').read() + open(os.path.join(H, 'v137_tex.js'), encoding='utf-8').read() + "function v116Tex(s){")
rep("Object.values(window.__v136Im||{}));", "Object.values(window.__v136Im||{}),Object.values(window.__v137Im||{}));")
rep("v135Tex(this);v136Tex(this);", "v135Tex(this);v136Tex(this);v137Tex(this);")
# 걸음: 멈췄다 가는 애벌레식 속도 → 고르게 종종걸음, 몸을 옆으로 늘이던 것 → 다리 그림 2장 번갈아 + 들썩
old = "if(nr||f.go){f.ph=(f.ph||0)+dt*(nr?10:5.5);const k=Math.sin(f.ph),v=(nr?95:34)*Math.max(0,k),x0=f.x,y0=f.y;\n    const sa=this.steer(f,f.hd,v,dt);if(!nr&&v>1)f.hd=sa;\n    sx=1+.3*k;sy=1-.22*k}"
new = "f.mv=0;if(nr||f.go){f.mv=1;f.ph=(f.ph||0)+dt*(nr?26:14);const k=Math.sin(f.ph),v=(nr?78:30)*(.8+.2*Math.abs(k)),x0=f.x,y0=f.y;\n    const sa=this.steer(f,f.hd,v,dt);if(!nr&&v>1)f.hd=sa;\n    oy=-Math.abs(k)*1.1;sx=1;sy=1+.03*Math.abs(k)}\n   {const b0=f.tex||'f_s',fr=f.mv?(Math.sin(f.ph)>0?'_a':'_b'):'';if(this.textures.exists(b0+'_a')&&s.texture.key!==b0+fr)s.setTexture(b0+fr)}"
rep(old, new, 2)
rep("s.setRotation(f.rot+Math.PI/2).setFlipY(false)}}", "s.setRotation(f.rot+Math.PI/2+(f.mv?Math.sin(f.ph)*.07:0)).setFlipY(false)}}", 2)
# 등짐: 몸에 고정(따로 흔들림·반짝임 없음), 등딱지 가운데 / 바닥 그림자
rep("const s=f.spr,r=s.rotation,bob=Math.sin(now/120+(f.x||0))*.6;f.crS.setPosition(s.x-Math.sin(r)*2.5,s.y+Math.cos(r)*2.5+bob-3).setRotation(r*.25).setAlpha(s.alpha).setScale(Math.abs(s.scaleX));",
    "const s=f.spr,r=s.rotation;f.crS.setPosition(s.x+Math.sin(r)*.5,s.y-Math.cos(r)*.5).setRotation(r).setAlpha(s.alpha).setScale(s.scaleX,s.scaleY);")
rep("if(f.cr=='res'&&f.crS.alpha>0)f.crS.setTint(Math.sin(now/180+(f.x||0))>0?0xffffff:0xd8c8ff)}}", "}}")
rep("  for(const f of this.cur.food){if(f.t!='s')continue;\n   if(!f.on||!f.spr){",
    "  for(const f of this.cur.food){if(f.t!='s')continue;\n   if(f.on&&f.spr){if(!f.shS||!f.shS.scene){f.shS=this.add.ellipse(f.x,f.y,13,5,0x000000,.28).setDepth(4.9);this.dec.push(f.shS)}f.shS.setPosition(f.x,f.y+4).setAlpha(.28*f.spr.alpha)}else if(f.shS){if(f.shS.scene)f.shS.destroy();f.shS=null}\n   if(!f.on||!f.spr){")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
