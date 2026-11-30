#!/usr/bin/env python3
"""v135 -> v136: ① 버그 — 땅울음이 땅속(둔덕)·파고드는 중에 죽으면 사체가 둔덕 그림으로 남던 것 → 죽기 전에 본래 모습으로
② 땅울음 땅속 모습: 좁고 납작하게, 바위는 바닥색·가장자리 번짐(tools/v116_sdf/mound3.py), 2구역은 더 어둡게 · 튀는 흙 → 바닥과 같은 돌가루·청록 결정 가루, 지나온 자리는 어두운 긁힘
③ 진드기 등짐: 결정 조각·공명 조각·이끼·균사 버섯·돌멩이를 등에 지고 다님(방 종류에 따라) · 광물·결정 곁에서 주움 · 먹으면 그만큼 더 얻음
+ 진드기 그림 방향(머리가 가는 쪽), 숨은 유생이 죽으면 반투명이 남던 것
사용: python3 dev/v136/v136_patch.py index.html"""
import sys, os, base64
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v135</title>', '<title>공허 기생충 v136</title>')
rep("window.VP_VER='v135';", "window.VP_VER='v136';")
K = ['mound', 'mound2']
d = {k: 'data:image/png;base64,' + base64.b64encode(open(os.path.join(H, 'img', k + '.png'), 'rb').read()).decode() for k in K}
g = 'const V136I={' + ','.join(f"{k}:'{v}'" for k, v in d.items()) + '};window.__v136Im={};for(const k in V136I){const im=new Image();im.src=V136I[k];__v136Im[k]=im}\n'
g += "function v136Tex(s){const L=window.__v136Im||{};for(const k in L){const im=L[k];if(!im.complete||!im.naturalWidth)continue;if(s.textures.exists(k)){if(s.textures.get(k).__v136)continue;s.textures.remove(k)}const t=s.textures.addImage(k,im);t.setFilter(Phaser.Textures.FilterMode.NEAREST);t.__v136=t.__v135=t.__v131=t.__v128=t.__v127=t.__v125=t.__v124=t.__v116=1}v136Carry(s)}\n"
rep("function v116Tex(s){", open(os.path.join(H, 'v136_global.js'), encoding='utf-8').read() + g + "function v116Tex(s){")
rep("Object.values(window.__v135Im||{}));", "Object.values(window.__v135Im||{}),Object.values(window.__v136Im||{}));")
rep("v131Tex(this);v135Tex(this);", "v131Tex(this);v135Tex(this);v136Tex(this);")
# ① 죽을 때 본래 모습으로 (땅울음 둔덕·파고들기, 숨은 유생의 반투명)
rep("const hs=this.deathFx(m);", "if(m.spr){if(m.k=='rek')m.spr.setTexture(this.skin(m,'rek')).setScale(1).setDepth(9);m.spr.setAlpha(1);m.spr.clearTint()}const hs=this.deathFx(m);")
# ② 둔덕: 2구역은 바닥이 어두워 살짝 어둡게
rep("s.setTexture(this.skin(m,'mound')).setDepth(1.6)", "s.setTexture(this.skin(m,'mound')).setDepth(1.6).setTint((this.zi||1)>=2?0xa098b8:0xffffff)", 2)
rep("e.spr=this.add.image(e.x,e.y,e.st=='up'?this.skin(e,'rek'):this.skin(e,'mound')).setDepth(e.st=='up'?9:1.6)", "e.spr=this.add.image(e.x,e.y,e.st=='up'?this.skin(e,'rek'):this.skin(e,'mound')).setDepth(e.st=='up'?9:1.6).setTint(e.st!='up'&&(this.zi||1)>=2?0xa098b8:0xffffff)")
rep("m.rest=1;for(let i=0;i<10;i++)this.rkClod(m.x,m.y,Math.random()*6.283,1.3);s.setTexture(this.skin(m,'rek'))", "m.rest=1;for(let i=0;i<10;i++)this.rkClod(m.x,m.y,Math.random()*6.283,1.3);s.clearTint().setTexture(this.skin(m,'rek'))", 2)
rep("m.rest=0;s.setTexture(this.skin(m,'rek'))", "m.rest=0;s.clearTint().setTexture(this.skin(m,'rek'))", 2)
# 튀는 흙: 바닥과 같은 돌가루(구역 색) + 가끔 청록 결정 가루, 테두리 없이
rep("const CL=[0x5c5068,0x6e6480,0x847a96,0x9a90aa],sz=3+Math.random()*2.4*pw,o=this.add.rectangle(x+Math.cos(a)*6,y+Math.sin(a)*4,sz,sz*(.7+Math.random()*.5),CL[Math.floor(Math.random()*4)]).setDepth(10).setStrokeStyle(1,0x16101e,.8);",
    "const Z2=(this.zi||1)>=2,CL=Z2?[0x2a2238,0x342b46,0x3e3454,0x1e1828]:[0x4a4458,0x56506a,0x625b78,0x3a3546],gl=Math.random()<.18,sz=(gl?1.5:2+Math.random()*1.8)*Math.min(1.4,pw),o=this.add.rectangle(x+Math.cos(a)*6,y+Math.sin(a)*4,sz,sz*(.7+Math.random()*.5),gl?0x7fdcff:CL[Math.floor(Math.random()*4)]).setDepth(10).setAlpha(gl?.9:.85);")
# 지나온 자리: 네모 흙 대신 어두운 긁힘(바닥이 살짝 파인 자국)
rep("const a=(m.mh??0),bx=m.x-Math.cos(a)*13,by=m.y-Math.sin(a)*13,px=-Math.sin(a),py=Math.cos(a),CL=[0x4a4056,0x5c5068,0x6e6480,0x847a96];",
    "const a=(m.mh??0),bx=m.x-Math.cos(a)*13,by=m.y-Math.sin(a)*13,px=-Math.sin(a),py=Math.cos(a),Z2=(this.zi||1)>=2,CL=Z2?[0x0e0a18,0x161022]:[0x2a2534,0x302a3c];")
rep("const o=(Math.random()-.5)*14,sz=2.5+Math.random()*3,r=this.add.rectangle(bx+px*o+(Math.random()-.5)*4,by+py*o+(Math.random()-.5)*4,sz,sz*(.6+Math.random()*.5),CL[Math.floor(Math.random()*4)]).setDepth(1.5).setRotation(Math.random()*3).setStrokeStyle(1,0x16101e,.7);",
    "const o=(Math.random()-.5)*12,r=this.add.ellipse(bx+px*o+(Math.random()-.5)*4,by+py*o+(Math.random()-.5)*4,5+Math.random()*4,2+Math.random()*1.5,CL[Math.floor(Math.random()*2)]).setDepth(1.5).setRotation(a).setAlpha(.55);")
# ③ 진드기: 머리가 가는 쪽을 보게(그림은 위를 봄)
rep("s.setRotation(f.rot).setFlipY(Math.cos(f.rot)<0)}}", "s.setRotation(f.rot+Math.PI/2).setFlipY(false)}}", 2)
rep("\n consume(f){", "\n v136Consume0(f){")
rep("this.v134U(dt);", "this.v134U(dt);this.v136U(dt);")
# 균사에서 생긴 진드기는 버섯을 지고 나옴
rep("const q={t:'s',x:f.x+(Math.random()-.5)*22,y:f.y+(Math.random()-.5)*14,p:0,on:1,c:-1,r:-1};", "const q={t:'s',x:f.x+(Math.random()-.5)*22,y:f.y+(Math.random()-.5)*14,p:0,on:1,c:-1,r:-1,fu:1};")
rep("\n hud(){\n", open(os.path.join(H, 'v136_methods.js'), encoding='utf-8').read() + "\n hud(){\n")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
