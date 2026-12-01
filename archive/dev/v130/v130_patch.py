#!/usr/bin/env python3
"""v129 -> v130: 방 이름에 맞는 바닥 장식 + 공허 생태계(먹이 관계·균 분해·화면 밖에서도 돌아감)
- 바닥 장식 ecoBg: 둥지 이끼 · 번식지 알·막 · 광맥 결정 줄기 · 독 늪 진흙·물결 · 소용돌이 물살 · 포식자 둥지 뼈·발톱 자국 · 암흑 발광 균 · 산호 숲 모래·산호 조각 · 감시탑 돌바닥·그을음
- 먹이 관계 ECO/ECOW(14개): 낫그늘>개구리·진드기·칠성장어·사체 / 땅울음>진드기·개구리·유생·칠성장어 / 칠성장어>진드기·개구리 / 개구리>진드기 / 유생>결정 / 균사>사체 / 진드기>균사
- 화면 안: 개구리가 진드기를 노려 뜀, 칠성장어가 진드기·개구리 사냥, 낫그늘이 칠성장어 사냥, 사체에 균사(버섯)가 자라 분해 → 진드기
- 화면 밖: 다른 방도 3초마다 같은 관계로 계산(ecoSimRoom) · 결정·칠성장어·유생 다시 생김
- 처음 본 관계마다 '생태 관찰 n/14' 알림 · 다시 들어온 방은 '자리를 비운 사이 —' 한 줄 요약(ecoRecap)
사용: python3 dev/v130/v130_patch.py index.html"""
import sys, os
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v129</title>', '<title>공허 기생충 v130</title>')
rep("window.VP_VER='v129';", "window.VP_VER='v130';")
rep("function v116Tex(s){", open(os.path.join(H, 'v130_global.js'), encoding='utf-8').read() + "function v116Tex(s){")
# 원래 먹기 함수는 이름을 바꿔 두고, 새 devour/rekEat가 관찰 기록을 붙여 부른다
rep("\n devour(m,f){", "\n ecoDevour0(m,f){")
rep("\n rekEat(m,q){", "\n ecoRekEat0(m,q){")
# 낫그늘: 배고프면 칠성장어도 사냥 대상
rep("if(hg<70){let b=null,bd=hg<40?9999:160;for(const f of this.cur.food)if(f.on&&f.spr&&(f.t=='s'||f.t=='l'||f.t=='h')){const q=Math.hypot(f.x-m.x,f.y-m.y);if(q<bd){bd=q;b=f}}",
    "if(hg<70){let b=null,bd=hg<40?9999:160;for(const f of this.cur.food)if(f.on&&f.spr&&(f.t=='s'||f.t=='l'||f.t=='h')){const q=Math.hypot(f.x-m.x,f.y-m.y);if(q<bd){bd=q;b=f}}for(const g of this.cur.en)if(g.on&&g.k=='lmp'&&g.spr){const q=Math.hypot(g.x-m.x,g.y-m.y)*1.2;if(q<bd){bd=q;b=g}}")
# 땅울음: 굶주리면 유생뿐 아니라 칠성장어도
rep("if(hg<15)for(const g of this.cur.en)if(g.on&&g.k=='gna')", "if(hg<15)for(const g of this.cur.en)if(g.on&&(g.k=='gna'||g.k=='lmp'))", 2)
# 유생이 결정을 다 먹음 → 관찰 기록
rep("if(m.tm<=0){c.on=0;c.spr.destroy();c.spr=null;m.sz=", "if(m.tm<=0){this.ecoNote('gna','fc',c.x,c.y);c.on=0;c.spr.destroy();c.spr=null;m.sz=", 2)
# 사체: 사라지는 대신 균사가 자라 분해 → 진드기
rep("if(f.t=='h'&&f.die<t){f.on=0;const hs=f.spr;f.spr=null;this.tweens.add({targets:hs,alpha:0,duration:600,onComplete:()=>hs.destroy()});continue}",
    "if(f.t=='h'){this.ecoFu(f,t);if(f.die<t){this.ecoRot(f);continue}}")
# 개구리: 위협이 없으면 가까운 진드기 쪽으로 뛰고, 내려앉을 때 닿으면 먹는다
rep(":Math.random()*6.283;if(jk>=2){const pp=this.nearPool(f,th)", ":(f.mt=this.ecoMite(f,95))?Math.atan2(f.mt.y-f.y,f.mt.x-f.x):Math.random()*6.283;if(jk>=2){const pp=this.nearPool(f,th)", 2)
rep("else if(f.st=='land'){ft('flj');", "else if(f.st=='land'){ft('flj');if(f.mt){const q=f.mt;f.mt=null;if(q.on&&q.spr&&Math.hypot(q.x-f.x,q.y-f.y)<24)this.ecoEatFood(f,q,'fl')}")
# 칠성장어: 플레이어가 멀면 진드기·개구리를 사냥
rep("{m.st='dart';m.tm=1.3;this.exc(m)}}\n  else if(m.st=='dart')",
    "{m.st='dart';m.tm=1.3;this.exc(m)}else if(m.cd<=0){m.ecT=(m.ecT||0)-dt;if(m.ecT<=0){m.ecT=1.2;const q=this.ecoNear(m.x,m.y,['s','l'],150);if(q){m.st='prey';m.pr=q;m.tm=2.4}}}}\n  else if(m.st=='prey'){const q=m.pr;if(!q||!q.on||!q.spr||m.tm<=0){m.st='swim';m.wx=null;m.pr=null}else{an=Math.atan2(q.y-m.y,q.x-m.x);v=Q.dart*.75;if(Math.hypot(q.x-m.x,q.y-m.y)<16){this.ecoEatFood(m,q,'lmp');m.st='flee';m.tm=1.4;m.cd=5;m.fa=an+Math.PI;m.pr=null}}}\n  else if(m.st=='dart')")
# 매 프레임: 생태 갱신
rep("this.regen(dt);", "this.regen(dt);this.ecoU(dt);")
# 방 만들 때: 칠성장어 방에는 먹이(진드기)와 칠성장어를 노리는 낫그늘도
assert s.index("const near=(a,t,[cx,cy],rg=2)=>") < s.index("P(a,{k:'lmp',x,y,hp:C.LM.hp,st:'swim'});break}}")
rep("P(a,{k:'lmp',x,y,hp:C.LM.hp,st:'swim'});break}}", "P(a,{k:'lmp',x,y,hp:C.LM.hp,st:'swim'});break}}\n // v130 생태: 칠성장어가 사는 방에는 먹이(진드기)도, 칠성장어를 노리는 낫그늘도\n for(const a of rooms)if(a.en.some(e=>e.k=='lmp')){for(let i=0;i<3;i++)near(a,'s',[3+rnd(14),2+rnd(5)],2);if(Math.random()<.6&&a!==start)for(let j=0;j<30;j++){const x=90+Math.random()*620,y=80+Math.random()*200,c=Math.floor(x/C.T),r=Math.floor(y/C.T);if(Math.hypot(x-(a.vx??400),y-(a.vy??180))<170||a.obs.some(o=>Math.abs(o[0]-c)<=1&&Math.abs(o[1]-r)<=1))continue;P(a,{x,y,hp:C.E.hp});break}}")
# 방에 들어갈 때: 바닥 장식
rep("this.v117Frame(a);", "this.v117Frame(a);this.ecoBg(a);this.ecoRecap(a);")
rep("\n hud(){\n", open(os.path.join(H, 'v130_methods.js'), encoding='utf-8').read() + "\n hud(){\n")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
