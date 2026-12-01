#!/usr/bin/env python3
"""v151 -> v152 (생태 검토 묶음 1): 끼임·고갈·알림 정합
① 유생: 1.5초 동안 목표에 4px 넘게 못 가까워지면 그 결정을 8초 포기 · 먹기 시작 16→26px · 몸 방향은 초당 7rad로 돌고 위아래 뒤집힘은 0.4초 넘게 이어질 때만
② 칠성장어 배고픔(hg): 먹으면 +45, 초당 -1, 55 아래일 때만 사냥, 70 이상이면 소용돌이 곁(50~100px)에서 천천히 쉼
③ 화면 안에서도 진드기 다시 생김(3초마다 50%, 광물·나무 밑에서 기어 나옴, 알림 없음)
④ 땅울음: 물어서 배가 85 넘으면 쫓기를 멈추고 0.8초 뒤 땅속으로 · '배불러 쉬는 중' 알림은 실제로 쉬는 땅울음에만, 몸 위 46px
⑤ 화면 밖 개구리 다시 생김: 연못 방 35→50%, 연못 없는 방도 이웃에서 건너옴(25%) · 등짐 안내 조사(을/를)
사용: python3 dev/v152/v152_patch.py index.html"""
import sys, os
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
def rep_in(start, old, new):  # 마지막 정의(start)부터 다음 메서드 전까지에서만 바꿈
    global s
    i = s.rindex(start); j = s.index('\n ', i + len(start))
    while s[j+2] == ' ': j = s.index('\n ', j + 3)
    body = s[i:j]
    if body.count(old) != 1: raise SystemExit(f'anchor in {start!r} x{body.count(old)}: {old[:80]!r}')
    s = s[:i] + body.replace(old, new) + s[j:]
rep('<title>공허 기생충 v151</title>', '<title>공허 기생충 v152</title>')
rep("window.VP_VER='v151';", "window.VP_VER='v152';")
G = "\n gnaAI(m,dt,p){"
# ① 유생
rep_in(G, "for(const f of this.cur.food)if(f.on&&f.spr&&f.t=='c'){const q=Math.hypot(f.x-m.x,f.y-m.y);if(q<bd){bd=q;m.tg=f}}}",
          "if(!(now<m.ngT))for(const f of this.cur.food)if(f.on&&f.spr&&f.t=='c'&&!(f===m.bad&&now<m.badT)){const q=Math.hypot(f.x-m.x,f.y-m.y);if(q<bd){bd=q;m.tg=f}}m.pgT=0;m.pgD=null}")
rep_in(G, "if(ed<16){m.st='eat';m.tm=2.5}else{m.hd=this.steer(m,Math.atan2(ey,ex),G.v,dt,28)}}",
          "if(ed<26){m.st='eat';m.tm=2.5;m.hd=Math.atan2(ey,ex);m.pgT=0}else{m.hd=this.steer(m,Math.atan2(ey,ex),G.v,dt,28);m.pgT=(m.pgT||0)+dt;if(m.pgD==null)m.pgD=ed;if(m.pgT>=1.5){if(m.pgD-ed<4){m.bad=m.tg;m.badT=now+8000;m.ngT=now+2500;m.tg=null;m.go=1;m.tm=1.5+Math.random();m.hd=Math.atan2(-ey,-ex)+(Math.random()-.5)*1.6}m.pgT=0;m.pgD=null}}}")
rep_in(G, "if(m.hd!==undefined&&m.st!='curl')s.setRotation(m.hd+wob).setFlipY(Math.cos(m.hd)<0);",
          "if(m.hd!==undefined&&m.st!='curl'){const dh=Phaser.Math.Angle.Wrap(m.hd-(m.vh??m.hd));m.vh=(m.vh??m.hd)+Phaser.Math.Clamp(dh,-7*dt,7*dt);const fy=Math.cos(m.vh)<0;if(m.fy===undefined)m.fy=fy;if(fy!==m.fy){m.fyT=(m.fyT||0)+dt;if(m.fyT>.4){m.fy=fy;m.fyT=0}}else m.fyT=0;s.setRotation(m.vh+wob).setFlipY(m.fy)}")
# ② 칠성장어
L = "\n lmpAI(m,dt,p){"
rep_in(L, "if(m.hp<m.lhp&&m.st!='flee')", "if(m.hg==null){m.hg=25+Math.random()*30;m.hr=.75+Math.random()*.5}m.hg=Math.max(0,m.hg-dt*(m.hr||1));const full=m.hg>=70;if(m.hp<m.lhp&&m.st!='flee')")
rep_in(L, "let an=m.ha??Math.random()*6.283,v=Q.v;", "let an=m.ha??Math.random()*6.283,v=Q.v*(full&&m.st=='swim'?.55:1);")
rep_in(L, "for(let j=0;j<12;j++){const x=80+Math.random()*640,y=80+Math.random()*200;if(Math.hypot(x-vx,y-vy)>130&&!this.blk(x,y,10)){m.wx=x;m.wy=y;break}}",
          "for(let j=0;j<12;j++){let x,y;if(full){const aa=Math.random()*6.283,rr=60+Math.random()*40;x=vx+Math.cos(aa)*rr;y=vy+Math.sin(aa)*rr*.7}else{x=80+Math.random()*640;y=80+Math.random()*200}if((full||Math.hypot(x-vx,y-vy)>130)&&x>60&&x<740&&y>60&&y<300&&!this.blk(x,y,10)){m.wx=x;m.wy=y;break}}")
rep_in(L, "else if(m.cd<=0){m.ecT=(m.ecT||0)-dt;", "else if(m.cd<=0&&m.hg<55){m.ecT=(m.ecT||0)-dt;")
rep_in(L, "this.ecoEatFood(m,q,'lmp');", "this.ecoEatFood(m,q,'lmp');m.hg=Math.min(100,m.hg+40+Math.random()*10);m.tm=0;")
rep_in(L, "if(cd<95&&m.st!='dart')", "if(cd<(full&&m.st=='swim'?50:95)&&m.st!='dart')")
# ③ 화면 안 진드기
rep("\n ecoLive(a){this.ecoBase(a);const T=C.T;\n",
    "\n ecoLive(a){this.ecoBase(a);const T=C.T;\n  {const ns=a.food.filter(f=>f.on&&f.t=='s').length;if(ns<(a.s0??4)&&Math.random()<.5&&!this.over){const tr=a.obs.filter(o=>o[2]>=1);let x,y;for(let j=0;j<6;j++){if(tr.length){const o=pick(tr);x=(o[0]+.5)*T+(Math.random()-.5)*40;y=(o[1]+1.3)*T}else{x=80+Math.random()*640;y=80+Math.random()*200}if(x>60&&x<740&&y>60&&y<300&&!this.blk(x,y,14)&&Math.hypot(x-this.pl.x,y-this.pl.y)>90)break;x=null}\n   if(x!=null){const q={t:'s',x,y,p:0,on:1,c:-1,r:-1};q.spr=this.add.image(x,y-8,this.fTex(q)).setDepth(5).setAlpha(0).setScale(.5);this.tweens.add({targets:q.spr,alpha:1,scale:1,y,duration:900,ease:'Quad.out'});a.food.push(q)}}}\n")
# ④ 땅울음
rep("if(d<46){this.hurt(Math.round(R.dmg*(m.df||1)),'땅울음의 솟구치기',m);m.hg=Math.min(100,m.hg+15)}const q=m.prey;",
    "if(d<46){this.hurt(Math.round(R.dmg*(m.df||1)),'땅울음의 솟구치기',m);m.hg=Math.min(100,m.hg+15);if(m.hg>=85){m.rest=1;m.tm=Math.min(m.tm,.8)}}const q=m.prey;", 2)
rep("this.hurt(Math.round(R.bite*(m.df||1)),'땅울음의 물기',m);m.hg=Math.min(100,m.hg+8)}}",
    "this.hurt(Math.round(R.bite*(m.df||1)),'땅울음의 물기',m);m.hg=Math.min(100,m.hg+8);if(m.hg>=85){m.rest=1;m.tm=Math.min(m.tm,.8)}}}")
rep("if((!m.k||m.k=='rek')&&!m.hid&&(m.hg??70)>=85&&(m.k!='rek'||m.st=='up'||m.st=='under')){",
    "if((!m.k||m.k=='rek')&&!m.hid&&(m.hg??70)>=85&&(m.k!='rek'||(m.st=='up'&&m.rest))&&(m.k||['idle','rest','eat','hide'].includes(m.st))){")
rep("this.dtx(m.spr.x,m.spr.y-22,(m.k?'땅울음':'낫그늘')+'은 배불러 쉬는 중 — 지금은 덜 공격한다','#c8b8ff')",
    "this.dtx(m.spr.x,m.spr.y-46,(m.k?'땅울음':'낫그늘')+'은 배불러 쉬는 중 — 지금은 덜 공격한다','#c8b8ff')")
# ⑤ 개구리 · 조사
rep("if(live('l').length<a.l0&&Math.random()<.35&&a.pl&&a.pl.length){", "if(live('l').length<a.l0&&!(a.pl&&a.pl.length)&&Math.random()<.25){const[x,y]=spot();addF('l',x,y)}\n  if(live('l').length<a.l0&&Math.random()<.5&&a.pl&&a.pl.length){")
rep("'등에 '+n+'을 진 진드기 — '+e", "'등에 '+n+(((n.charCodeAt(n.length-1)-0xAC00)%28)>0?'을':'를')+' 진 진드기 — '+e")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
