#!/usr/bin/env python3
<<<<<<< HEAD
"""v151 -> v152: 아트 통일성 점검 1차 — 포자 풀숲
 - 네모 점선 테두리 → 변을 따라 불규칙한 간격의 포자 알갱이(2~3px, 어두운 받침), 바깥 모서리 근처에선 안쪽으로 휘어 둥글게
 - 이끼 가장자리 들쭉날쭉 + 바깥 모서리 둥글게 깎기
 - 잎: 바깥 모서리 근처는 솎고 작게, 바깥 변 근처는 작게, 윗변 줄 들쭉날쭉, 바깥으로 살짝 삐져나온 잎
 - 숨으면: 테두리 알파 1, 이끼가 은은하게 밝아짐(0.15초) / 평소 테두리 알파 .5~.7
 - 숨기 판정: 깎인 바깥 모서리(반지름 10px) 밖은 숨지 않음
 (검토: eco-reviewer · 화면·UX 비평 반영. 3구역 바닥 시안은 일반 플레이에서 보이지 않아 넣지 않음 — docs/art/AUDIT_v152.md)
사용: python3 dev/v152/v152_patch.py index.html"""
import sys
=======
"""v151 -> v152 (생태 검토 묶음 1): 끼임·고갈·알림 정합
① 유생: 1.5초 동안 목표에 4px 넘게 못 가까워지면 그 결정을 8초 포기 · 먹기 시작 16→26px · 몸 방향은 초당 7rad로 돌고 위아래 뒤집힘은 0.4초 넘게 이어질 때만
② 칠성장어 배고픔(hg): 먹으면 +45, 초당 -1, 55 아래일 때만 사냥, 70 이상이면 소용돌이 곁(50~100px)에서 천천히 쉼
③ 화면 안에서도 진드기 다시 생김(3초마다 50%, 광물·나무 밑에서 기어 나옴, 알림 없음)
④ 땅울음: 물어서 배가 85 넘으면 쫓기를 멈추고 0.8초 뒤 땅속으로 · '배불러 쉬는 중' 알림은 실제로 쉬는 땅울음에만, 몸 위 46px
⑤ 화면 밖 개구리 다시 생김: 연못 방 35→50%, 연못 없는 방도 이웃에서 건너옴(25%) · 등짐 안내 조사(을/를)
사용: python3 dev/v152/v152_patch.py index.html"""
import sys, os
>>>>>>> origin/ccr-f7e25b8b-06o06t
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
<<<<<<< HEAD

rep('<title>공허 기생충 v151</title>', '<title>공허 기생충 v152</title>')
rep("window.VP_VER='v151';", "window.VP_VER='v152';")

# 숨기 판정: 깎인 바깥 모서리 밖이면 숨지 않음
rep("zone(x,y){if((this.cur.pl||[]).some(q=>q.lb.some(l=>inL(l,x,y))))return 3;const c=x/C.T|0,r=y/C.T|0;return this.cur.zn.some(o=>o[0]==c&&o[1]==r&&o[2]==2)?2:0}",
    "zone(x,y){if((this.cur.pl||[]).some(q=>q.lb.some(l=>inL(l,x,y))))return 3;const c=x/C.T|0,r=y/C.T|0;if(!this.cur.zn.some(o=>o[0]==c&&o[1]==r&&o[2]==2))return 0;"
    "const K=this.bcvx;if(K&&K.rm===this.cur)for(const[cx,cy,sx,sy]of K.a){const ox=cx-sx*10,oy=cy-sy*10;if((x-ox)*sx>0&&(y-oy)*sy>0&&Math.hypot(x-ox,y-oy)>10)return 0}return 2}")

# 평소·숨었을 때 테두리 + 숨으면 이끼가 은은하게 밝아짐
rep("if(this.bol)this.bol.setAlpha(inB?.85:.3+.18*Math.sin(t*2.6));",
    "if(this.bol)this.bol.setAlpha(inB?1:.6+.1*Math.sin(t*2.6));if(this.bfx){this.bfa=(this.bfa||0)+((inB?.2:0)-(this.bfa||0))*Math.min(1,dt*7);this.bfx.setAlpha(this.bfa)}")

BUSH = r'''
 // v152: 포자 풀숲 — 네모 점선 대신 불규칙한 포자 테두리, 바깥 모서리 둥글게, 잎 실루엣 들쭉날쭉
 bushMk(a){const T=C.T,cells=a.zn.filter(z=>z[2]==2),has=(c,r)=>cells.some(z=>z[0]==c&&z[1]==r);this.bl=[];this.bsp=[];this.bol=null;this.bfx=null;this.bfa=0;this.bcvx=null;if(!cells.length)return;
  let sd=(a.r*7+a.c*13+3)*2654435761%2147483647||7;const R=()=>{sd=sd*16807%2147483647;return sd/2147483647};
  // 바깥 모서리(이웃이 두 방향 다 없는 꼭짓점) — 반 해상도 좌표 [x,y,바깥x,바깥y]
  const cvx=[];for(const[c,r]of cells)for(const[dx,dy]of[[0,0],[1,0],[0,1],[1,1]]){const sx=dx?1:-1,sy=dy?1:-1;if(!has(c+sx,r)&&!has(c,r+sy)&&!has(c+sx,r+sy))cvx.push([(c+dx)*20,(r+dy)*20,sx,sy])}
  this.bcvx={rm:a,a:cvx.map(([x,y,sx,sy])=>[x*2,y*2,sx,sy])};
  const cn=(X,Y)=>{let m=0;for(const[px,py]of cvx){const d=Math.hypot(X-px*2,Y-py*2);if(d<14)m=Math.max(m,1-d/14)}return m},
   eg=(X,Y,c,r)=>{let d=99;if(!has(c,r-1))d=Math.min(d,Y-r*T);if(!has(c,r+1))d=Math.min(d,(r+1)*T-Y);if(!has(c-1,r))d=Math.min(d,X-c*T);if(!has(c+1,r))d=Math.min(d,(c+1)*T-X);return d};
  const key='bm152_'+(this.zi||1)+'_'+a.r+'_'+a.c;if(!this.textures.exists(key)){const W=400,H=180,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
   const dc=(cx,cy,r,col)=>{x.fillStyle=col;for(let yy=-Math.ceil(r);yy<=r;yy++)for(let xx=-Math.ceil(r);xx<=r;xx++)if(xx*xx+yy*yy<=r*r)x.fillRect(Math.round(cx+xx),Math.round(cy+yy),1,1)};
   for(const[c,r]of cells)for(let i=0;i<4;i++)dc(c*20+4+R()*12,r*20+5+R()*10,6+R()*1.5,'#2a1640');
   // 가장자리 들쭉날쭉: 바깥 변을 따라 작은 이끼 덩이를 안팎으로
   for(const[c,r]of cells)for(const[dx,dy]of[[0,-1],[0,1],[-1,0],[1,0]]){if(has(c+dx,r+dy))continue;for(let i=0;i<3;i++){const t=3+R()*14,o=(R()-.35)*4,ex=dx?(dx<0?c*20:(c+1)*20)+dx*o:c*20+t,ey=dy?(dy<0?r*20:(r+1)*20)+dy*o:r*20+t;dc(ex,ey,1.5+R()*2,R()<.5?'#2a1640':'#331a4e')}}
   // 바깥 모서리 둥글게 깎기
   x.globalCompositeOperation='destination-out';for(const[px,py,sx,sy]of cvx){const rr=5+R()*2;for(let yy=-4;yy<=rr+2;yy++)for(let xx=-4;xx<=rr+2;xx++){const cx=rr-xx,cy=rr-yy;if(cx>0&&cy>0&&cx*cx+cy*cy>rr*rr)x.fillRect(px-sx*xx-(sx>0?1:0),py-sy*yy-(sy>0?1:0),1,1)}}x.globalCompositeOperation='source-over';
   for(const[c,r]of cells){for(let i=0;i<3;i++)dc(c*20+5+R()*10,r*20+4+R()*9,3.5,'#4a2470');x.fillStyle='#c98bff';for(let i=0;i<5;i++)x.fillRect(Math.round(c*20+2+R()*16),Math.round(r*20+2+R()*16),1,1)}
   const b=document.createElement('canvas');b.width=W*2;b.height=H*2;const g=b.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(cv,0,0,W*2,H*2);this.textures.addCanvas(key,b).setFilter(Phaser.Textures.FilterMode.NEAREST)}
  this.dec.push(this.add.image(400,180,key).setDepth(.6));
  // 숨었을 때 이끼가 은은하게 밝아지는 겹 (모양은 이끼 그대로라 네모가 생기지 않음)
  this.bfx=this.add.image(400,180,key).setDepth(.61).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);this.dec.push(this.bfx);
  // 테두리: 변을 따라 4~7px 간격의 포자 알갱이(2~3px, 어두운 받침), 바깥 모서리 가까이선 안쪽으로 휘어 둥글게
  const ol=this.add.graphics().setDepth(.66);
  for(const[c,r]of cells)for(const[dx,dy]of[[0,-1],[0,1],[-1,0],[1,0]]){if(has(c+dx,r+dy))continue;let t=R()*4;while(t<T){const ex=dx?(dx<0?c*T:(c+1)*T):c*T+t,ey=dy?(dy<0?r*T:(r+1)*T):r*T+t,m=cn(ex,ey),ins=2+R()*3+m*m*9;
    const X=Math.round(ex-dx*ins),Y=Math.round(ey-dy*ins),z=R()<.25?3:2;ol.fillStyle(0x1a0d2b,.6);ol.fillRect(X-1,Y-1,z+2,z+2);ol.fillStyle(R()<.4?0xe0b4ff:0xc98bff,.75+R()*.25);ol.fillRect(X,Y,z,z);t+=4+R()*3}}
  this.bol=ol;this.dec.push(ol);
  const leaf=(bx,by,sc)=>{const im=this.add.image(bx,by,R()<.6?'bl0':'bl1').setOrigin(.5,1).setScale(sc).setDepth(.75+by/10000);this.dec.push(im);this.bl.push({im,bx,by,ph:R()*6.28,amp:7+R()*5,bend:0})};
  for(const[c,r]of cells){for(let i=0;i<9;i++){let bx=c*T+3+R()*34,by=r*T+10+R()*30;if(!has(c,r-1)&&by<r*T+18)by=r*T+18+R()*6;
    const m=cn(bx,by),e=eg(bx,by,c,r);let sc=.9+R()*.35;if(m>.15){if(R()<.7)continue;sc=.65+R()*.15}else if(e<6)sc*=.8;leaf(bx,by,sc)}
   // 바깥 변이 있는 칸: 잎 1~2개가 바깥으로 살짝 삐져나옴(작게)
   for(const[dx,dy]of[[0,1],[-1,0],[1,0]]){if(has(c+dx,r+dy)||R()<.45)continue;const t=8+R()*24,o=4+R()*4,bx=dx?(dx<0?c*T-o:(c+1)*T+o):c*T+t,by=dy?(r+1)*T+o:r*T+12+R()*24;if(cn(bx,by)>.1)continue;leaf(bx,by,.6+R()*.15)}
   for(let i=0;i<2;i++){const o=this.add.circle(c*T+6+R()*28,r*T+8+R()*28,1.6,0xe0a0ff,.9).setDepth(.8);this.dec.push(o);this.bsp.push({o,ph:R()*6.28})}}
 }
'''
rep(" // v151: 처음 한 번 난이도 고르기\n", BUSH + " // v151: 처음 한 번 난이도 고르기\n")
=======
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
>>>>>>> origin/ccr-f7e25b8b-06o06t
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
