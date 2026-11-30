#!/usr/bin/env python3
"""v140 -> v141: ① 낫그늘 속도 — 이동은 느리게(배회 최고 150→78, 쫓기 135→80), 다리는 빨리(거리당 걸음 0.32→0.55) = 날렵한 종종걸음
② 숨었을 때 — 몸을 포탑처럼 돌리지 않음: 틈 바깥을 향해 고정, 진동을 느끼면 눈이 계속 빛나고 몸을 낮추고 다리를 움찔 · 뒤에서 다가오면 한 번 홱 돌아섬
③ 동굴 바닥(FLV2=4): 굴곡 명암 · 벽 그늘 · 젖은 얼룩 · 자연스러운 바위 틈 · 자갈 + 천장에서 물방울
④ 큰 광물 충돌: 2×2칸(80×80) → 그림마다 실제 밑동 자리(44~54×28, 뒤집힌 그림은 좌우 반대)
사용: python3 dev/v141/v141_patch.py index.html"""
import sys, os
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v140</title>', '<title>공허 기생충 v141</title>')
rep("window.VP_VER='v140';", "window.VP_VER='v141';")
rep("function v116Tex(s){", "const FLV2=4;\n// 큰 광물(2×2) 밑동: 그림(wtree 67×83 / wtree2 72×51, ×1.2)에서 실제로 땅에 닿는 덩어리 자리. 뒤집힌 그림은 좌우 반대\nfunction v141Foot(o){const g=o[3],t2=g%2,fl=g%3==1,bx=(o[5]+1)*C.T,by=(o[6]+2)*C.T,dx=t2?-17:-10;return [bx+(fl?-dx:dx),by-(t2?19:26),t2?22:27,14]}\nfunction v116Tex(s){")
# ① 속도
rep("const q=1-Math.max(0,m.tm)/m.gT,v=150*Math.sin(Math.PI*Math.min(1,q))+20;", "const q=1-Math.max(0,m.tm)/m.gT,v=78*Math.sin(Math.PI*Math.min(1,q))+12;")
rep("else{m.go=1;m.gT=m.tm=.3+Math.random()*.45;", "else{m.go=1;m.gT=m.tm=.22+Math.random()*.3;")
rep("if(m.go){m.go=0;m.tm=.5+Math.random()*1.4;", "if(m.go){m.go=0;m.tm=.7+Math.random()*1.5;")
rep("m.bt=(m.bt||0)-dt;if(m.bt<=0){m.bgo=!m.bgo;m.bt=m.bgo?.3+Math.random()*.2:.22+Math.random()*.35;", "m.bt=(m.bt||0)-dt;if(m.bt<=0){m.bgo=!m.bgo;m.bt=m.bgo?.22+Math.random()*.16:.3+Math.random()*.35;")
rep("v=E.chase*(d>110?1.35:1);", "v=E.chase*(d>110?.8:.62);")
rep("if(burst)this.steer(m,Math.atan2(fy,fx),(hg<40?120:85),dt)}else{this.steer(m,Math.atan2(fy,fx),240,dt);sy=1.12}", "if(burst)this.steer(m,Math.atan2(fy,fx),(hg<40?80:58),dt)}else{this.steer(m,Math.atan2(fy,fx),190,dt);sy=1.12}")
rep("this.steer(m,Math.atan2(h.y-m.y,h.x-m.x),E.chase*1.2,dt);face=", "this.steer(m,Math.atan2(h.y-m.y,h.x-m.x),E.chase*.95,dt);face=")
rep("this.mv(m,Math.cos(m.ua)*380*dt,Math.sin(m.ua)*380*dt,30);", "this.mv(m,Math.cos(m.ua)*330*dt,Math.sin(m.ua)*330*dt,30);")
rep("m.wph=(m.wph||0)+Math.min(mvd,8)*.32;", "m.wph=(m.wph||0)+Math.min(mvd,8)*.55;")
rep("m.bob=wk?-Math.abs(Math.sin(m.wph))*1.3:0;m.sway=wk?Math.sin(m.wph)*.045:0;", "m.bob=wk?-Math.abs(Math.sin(m.wph))*.8:0;m.sway=wk?Math.sin(m.wph)*.035:0;")
# 다리 그림: 숨은 채 움찔·홱 돌아설 때도 다리를 움직임
rep("const wk=mvd>.25,b0=this.skin(m,'kha'),fr=wk?(Math.sin(m.wph)>0?'_a':'_b'):'';", "const wk=mvd>.25||m.pv>0,b0=this.skin(m,'kha'),fr=wk?(Math.sin(m.wph)>0?'_a':'_b'):m.twk?'_a':'';")
# ② 숨기
i0 = s.index("  case 'hide':{const h=m.hs;"); i1 = s.index("  case 'idle':{", i0)
s = s[:i0] + open(os.path.join(H, 'hide_new.js'), encoding='utf-8').read() + s[i1:]
# ③ 동굴 바닥 + 물방울
rep("this.v136U(dt);this.v139U();", "this.v136U(dt);this.v139U();this.v141U(dt);")
# ④ 큰 광물: 4칸 벽 대신 밑동 하나 / blk도 밑동 기준
rep("const grp=new Map();a.obs.forEach(o=>{this.walls.create(...P(o[0],o[1]),'blk').setVisible(false);",
    "const grp=new Map();a.obs.forEach(o=>{if(o[2]==2){if(o[0]==o[5]&&o[1]==o[6]){const f=v141Foot(o),w=this.walls.create(f[0],f[1],'blk').setVisible(false);w.setDisplaySize(f[2]*2,f[3]*2);w.refreshBody()}}else this.walls.create(...P(o[0],o[1]),'blk').setVisible(false);")
rep("blk(x,y,m,nc){return this.cur.obs.some(([c,r])=>Math.abs(x-(c+.5)*C.T)<m&&Math.abs(y-(r+.5)*C.T)<m)",
    "blk(x,y,m,nc){return this.cur.obs.some(o=>{if(o[2]==2){if(o[0]!=o[5]||o[1]!=o[6])return false;const f=v141Foot(o);return Math.abs(x-f[0])<m-20+f[2]&&Math.abs(y-f[1])<m-20+f[3]}return Math.abs(x-(o[0]+.5)*C.T)<m&&Math.abs(y-(o[1]+.5)*C.T)<m})")
# 낫그늘 은신처: 큰 광물은 밑동 둘레로
rep("""for(const o of ob){if(o[2]>2)continue;const cx=(o[0]+.5)*T,cy=(o[1]+.5)*T,dm=Math.hypot(cx-m.x,cy-m.y);if(dm>300)continue;
   for(const[ddx,ddy]of[[1,0],[-1,0],[0,1],[0,-1]]){if(occ.has((o[0]+ddx)+','+(o[1]+ddy)))continue;const x=cx+ddx*15,y=cy+ddy*13+(o[2]>=1?-6:0);""",
    """for(const o of ob){if(o[2]>2||(o[2]==2&&(o[0]!=o[5]||o[1]!=o[6])))continue;const F=o[2]==2?v141Foot(o):null,cx=F?F[0]:(o[0]+.5)*T,cy=F?F[1]:(o[1]+.5)*T,dm=Math.hypot(cx-m.x,cy-m.y);if(dm>300)continue;
   for(const[ddx,ddy]of[[1,0],[-1,0],[0,1],[0,-1]]){if(F?ddy>0:occ.has((o[0]+ddx)+','+(o[1]+ddy)))continue;const x=F?cx+ddx*(F[2]+8):cx+ddx*15,y=F?cy+ddy*(F[3]+6):cy+ddy*13+(o[2]>=1?-6:0);if(F&&this.blk(x,y,24))continue;""")
rep("\n hud(){\n", open(os.path.join(H, 'floor141.js'), encoding='utf-8').read() + open(os.path.join(H, 'v141_methods.js'), encoding='utf-8').read() + "\n hud(){\n")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
