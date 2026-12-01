#!/usr/bin/env python3
"""v138 -> v139: 낫그늘(전갈) 걸음 — 다리 4쌍을 번갈아 딛는 그림 2장(꼬리 끝·집게도 살짝) + 들썩 + 좌우로 조금 + 바닥 그림자
진드기 등짐: 게임 속 실제 물건과 같은 모습(먹는 결정·보라 공명 결정·사체 버섯·빛이끼·돌멩이, 3D로 작게) · 늘 바로 서 있음 · 처음 다가가면 무엇인지 한 번
그림 dev/v139/img — tools/v116_sdf/kha_walk.py · carry3d.py
사용: python3 dev/v139/v139_patch.py index.html"""
import sys, os, base64
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v138</title>', '<title>공허 기생충 v139</title>')
rep("window.VP_VER='v138';", "window.VP_VER='v139';")
K = ['kha','kha_a','kha_b','kha2','kha2_a','kha2_b','kha3','kha3_a','kha3_b','mc_cry','mc_res','mc_mush','mc_moss','mc_peb']
d = {k: 'data:image/png;base64,' + base64.b64encode(open(os.path.join(H, 'img', k + '.png'), 'rb').read()).decode() for k in K}
g = 'const V139I={' + ','.join(f"{k}:'{v}'" for k, v in d.items()) + '};window.__v139Im={};for(const k in V139I){const im=new Image();im.src=V139I[k];__v139Im[k]=im}\n'
g += "function v139Tex(s){const L=window.__v139Im||{};for(const k in L){const im=L[k];if(!im.complete||!im.naturalWidth)continue;if(s.textures.exists(k)){if(s.textures.get(k).__v139)continue;s.textures.remove(k)}const t=s.textures.addImage(k,im);t.setFilter(Phaser.Textures.FilterMode.NEAREST);t.__v139=t.__v137=t.__v136=t.__v135=t.__v131=t.__v128=t.__v127=t.__v125=t.__v124=t.__v116=1}}\n"
rep("function v116Tex(s){", g + "function v116Tex(s){")
rep("Object.values(window.__v137Im||{}));", "Object.values(window.__v137Im||{}),Object.values(window.__v139Im||{}));")
rep("v136Tex(this);v137Tex(this);", "v136Tex(this);v137Tex(this);v139Tex(this);")
# 낫그늘 걸음 (foe 끝, 낫그늘 그리기)
rep("  if(rot!==null)s.setRotation(rot+Math.PI/2);\n  s.setScale(sx,sy).setPosition(m.x+(m.ox||0),m.y+(m.oy||0))}",
    "  this.khaWalk(m,s);if(rot!==null)s.setRotation(rot+Math.PI/2+(m.sway||0));\n  s.setScale(sx,sy).setPosition(m.x+(m.ox||0),m.y+(m.oy||0)+(m.bob||0))}")
# 진드기 등짐: 바로 선 채 등 위에 (회전 없음, 따로 움직임 없음)
rep("const s=f.spr,r=s.rotation;f.crS.setPosition(s.x+Math.sin(r)*.5,s.y-Math.cos(r)*.5).setRotation(r).setAlpha(s.alpha).setScale(s.scaleX,s.scaleY);",
    "const s=f.spr;f.crS.setOrigin(.5,.78).setPosition(s.x,s.y+2).setRotation(0).setAlpha(s.alpha).setScale(.8);")
rep("this.v136U(dt);", "this.v136U(dt);this.v139U();")
rep("\n hud(){\n", open(os.path.join(H, 'v139_methods.js'), encoding='utf-8').read() + "\n hud(){\n")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
