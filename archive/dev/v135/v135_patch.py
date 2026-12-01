#!/usr/bin/env python3
"""v134 -> v135: 바닥 갈라짐 줄이기(F2 채택) · 작은 먹이 = 응애형 결정 진드기 3색(tools/v116_sdf/mite2.py) · 유생 숨기
바닥 시안 dev/v135/floor_cmp.png, 진드기 시안 mite_cmp.png
사용: python3 dev/v135/v135_patch.py index.html [바닥안 1|2|3, 기본 2]"""
import sys, os, base64
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
FLV = sys.argv[2] if len(sys.argv) > 2 else '2'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v134</title>', '<title>공허 기생충 v135</title>')
rep("window.VP_VER='v134';", "window.VP_VER='v135';")
rep("function v116Tex(s){", "const FLV=" + FLV + ";\n" + open(os.path.join(H, 'v135_global.js'), encoding='utf-8').read() + "function v116Tex(s){")
rep("Object.values(window.__v131Im||{}));", "Object.values(window.__v131Im||{}),Object.values(window.__v135Im||{}));")
rep("v128Tex(this);v131Tex(this);", "v128Tex(this);v131Tex(this);v135Tex(this);")
# 유생 숨기: 위협이 오면 가까운 바위 뒤로 가서 웅크려 숨고(반투명·바위 뒤), 위협이 떠나면 나옴. 숨을 곳 없이 몰리면 몸을 만다
rep("rk=this.nearCover(m,th,0);m.hd=this.steer(m,rk?", "rk=this.nearCover(m,th,0);{const dth=Math.hypot(ex,ey);if(rk&&Math.hypot(rk[0]-m.x,rk[1]-m.y)<36){m.st='hide';m.hdT=0;if(!this.v135H){this.v135H=1;this.dtx(m.x,m.y-16,'유생이 바위 뒤로 숨었다','#9fd8ff')}}else if(!rk&&dth<44){m.st='curl';m.tm=1.6;s.setTexture(this.skin(m,'gnac')).setRotation(0)}}m.hd=this.steer(m,rk?", 2)
rep("if(m.st=='curl'){sy=1+Math.sin(now/90)*.04;const pop=", "if(m.st=='hide'){const t2=this.threat(m.x,m.y,210,m,1);m.hdT=(m.hdT||0)+dt;s.setAlpha(.55).setDepth(1.95);sx=sy=.86+.02*Math.sin(now/70);if(t2&&Math.hypot(t2.x-m.x,t2.y-m.y)<28){m.st='curl';m.tm=1.4;s.setTexture(this.skin(m,'gnac')).setRotation(0).setAlpha(1).setDepth(6)}else if(!t2&&m.hdT>1.2){m.st='idle';m.tm=1;s.setAlpha(1).setDepth(6)}}\n  else if(m.st=='curl'){s.setAlpha(1).setDepth(6);sy=1+Math.sin(now/90)*.04;const pop=")
meth = open(os.path.join(H, 'floor_fn.js'), encoding='utf-8').read()
if os.path.exists(os.path.join(H, 'v135_methods.js')): meth += open(os.path.join(H, 'v135_methods.js'), encoding='utf-8').read()
rep("\n hud(){\n", meth + "\n hud(){\n")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P, FLV)
