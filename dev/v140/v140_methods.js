
 // ===================== v140 낫그늘(전갈) AI — 실제 전갈처럼 =====================
 // 돌아다니기(짧게 내달림↔멈춤, 부드러운 회전) · 은신(바위·광물 가장자리에 반쯤 파묻힘, 어둡게, 체력바 숨김, 가끔 눈 반짝)
 // 숨어서 진동 감지(천천히 몸을 돌림) → 매복 덮치기(집게로 잡음, 잠깐 느려짐) → 꼬리 독침 · 쫓기(다가가기↔멈춤) · 다치면 위협 자세 후 은신처로 물러나 회복
 khaSpot(m){const p=this.pl,T=C.T,ob=this.cur.obs,occ=new Set(ob.map(o=>o[0]+','+o[1])),taken=this.cur.en.filter(o=>o!==m&&o.on&&!o.k&&o.hs).map(o=>o.hs);let best=null,bs=-1e9;
  for(const o of ob){if(o[2]>2)continue;const cx=(o[0]+.5)*T,cy=(o[1]+.5)*T,dm=Math.hypot(cx-m.x,cy-m.y);if(dm>300)continue;
   for(const[ddx,ddy]of[[1,0],[-1,0],[0,1],[0,-1]]){if(occ.has((o[0]+ddx)+','+(o[1]+ddy)))continue;const x=cx+ddx*15,y=cy+ddy*13+(o[2]>=1?-6:0);if(x<50||x>750||y<55||y>305)continue;
    if(taken.some(h=>Math.hypot(h.x-x,h.y-y)<70))continue;const sc=Math.min(Math.hypot(x-p.x,y-p.y),260)-dm*.6+Math.random()*30;if(sc>bs){bs=sc;best={x,y,a:Math.atan2(ddy,ddx),dp:o[2]==0?1.95:9}}}}
  return best}
 khaHide(m,on){const s=m.spr;if(!s)return;if(on){m.hid=1;s.setDepth(m.hs?m.hs.dp:1.95).setTint(0x77748c).setAlpha(.92)}else{if(m.hid){m.hid=0;s.setDepth(9).clearTint().setAlpha(1)}}}
 khaAI2(m,dt,p){const E=C.E,s=m.spr,now=this.time.now,dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy)||1;if(!s)return;if(m.kAim&&!m.kAim.scene)m.kAim=null;
  m.cd-=dt;m.cq=(m.cq||0)-dt;m.cw=(m.cw||0)-dt;m.tm=(m.tm||0)-dt;m.fcd=(m.fcd||0)-dt;m.hg=Math.max(0,(m.hg??70)-E.hd*dt*(m.hid?.4:1));const hg=m.hg;
  let face=null,sx=1,sy=1,tr=6;const pv=Math.hypot(this.vx||0,this.vy||0),mov=pv>40,dts=dt;
  if(m.lhp==null)m.lhp=m.hp;const hurtNow=m.hp<m.lhp-.01;m.lhp=m.hp;
  // 처음 방에 들어오면: 대부분 이미 숨어 있음(가까운 은신처로 바로), 나머지는 돌아다님
  if(!m.v140){m.v140=1;m.st=m.st=='chase'?'chase':'idle';if(Math.random()<.7){const h=this.khaSpot(m);if(h&&Math.hypot(h.x-m.x,h.y-m.y)<140){m.x=h.x;m.y=h.y;m.hs=h;m.st='hide';m.rr=h.a;this.khaHide(m,1);m.tm=6+Math.random()*8}}}
  if(m.st=='chase'&&m.hid)this.khaHide(m,0);
  // 다치면: 숨어 있었으면 튀어나와 집게 / 많이 다치면 위협 자세 → 물러남
  if(hurtNow&&m.hid){this.khaHide(m,0);m.st=d<55?'claw0':'chase';m.cq=0;this.exc(m)}
  if(m.hp<(m.mh||E.hp)*.3&&!['flee','threat','ambush','sting','claw'].includes(m.st)&&m.fcd<=0){this.khaHide(m,0);m.st='threat';m.tm=.6;if(m.kAim){m.kAim.destroy();m.kAim=null}this.pop('위협',m.x,m.y)}
  const notice=d<170&&this.los(m.x,m.y,p.x,p.y)&&(mov||d<90);
  switch(m.st){
  case 'hide':{const h=m.hs;
   if(!h||!this.cur.obs.length){m.st='idle';break}
   if(!m.hid){const hd=Math.hypot(h.x-m.x,h.y-m.y);if(hd>5){this.steer(m,Math.atan2(h.y-m.y,h.x-m.x),110,dt);face=Math.atan2(h.y-m.y,h.x-m.x);tr=7;if(m.tm<-4){m.st='idle';m.hs=null}break}this.khaHide(m,1);m.tm=8+Math.random()*10;m.rr=m.rr??h.a}
   if(m.heal){m.hp=Math.min(m.mh||E.hp,m.hp+3*dt);m.lhp=m.hp;if(m.hp>=(m.mh||E.hp)*.7)m.heal=0}
   // 진동 감지: 움직이는 대상 쪽으로 천천히 몸을 돌림(가만히 노려보지 않음 — 느낄 때만)
   if(d<165&&(mov||d<80)){m.sn=(m.sn||0)+dt;face=Math.atan2(dy,dx);tr=1.2}else{m.sn=Math.max(0,(m.sn||0)-dt*.5);face=h.a+Math.sin(now/1900+m.x)*.25;tr=.6}
   // 덮치기: 가까우면 / 가까이서 오래 머물면
   if(!m.heal&&((d<78&&m.cd<=0)||(d<115&&m.sn>2.2&&m.cd<=0))){this.khaHide(m,0);m.st='ambush';m.tm=.3;m.ph=0;m.lx=p.x+(this.vx||0)*.15;m.ly=p.y+(this.vy||0)*.15;s.setTint(0xff7070);break}
   // 배고프면 먹이 사냥
   if(hg<40&&!m.heal){let b=null,bd=150;for(const f of this.cur.food)if(f.on&&f.spr&&(f.t=='s'||f.t=='l'||f.t=='h')){const q=Math.hypot(f.x-m.x,f.y-m.y);if(q<bd){bd=q;b=f}}if(b){this.khaHide(m,0);m.st='hunt';m.prey=b;m.tm=8;break}}
   // 오래 숨어 있었고 주변이 조용하면 나와서 돌아다님
   if(m.tm<=0&&d>200&&!m.heal){this.khaHide(m,0);m.st='idle';m.tm=0;m.bn=0}
   // 가끔 집게를 움찔
   if(Math.random()<dt*.35)m.tw=.18;if(m.tw>0){m.tw-=dt;sx=1.06}
   // 눈 반짝
   m.gl=(m.gl??(2+Math.random()*3))-dt;if(m.gl<=0){m.gl=2.5+Math.random()*3.5;const a=m.rr||0,hx=m.x+Math.cos(a)*15,hy=m.y+Math.sin(a)*15,px=-Math.sin(a),py=Math.cos(a);for(const k of[-1,1]){const e=this.add.rectangle(hx+px*k*2.5,hy+py*k*2.5,2,2,0xffa040).setDepth(9.5).setAlpha(0);this.dec.push(e);this.tweens.add({targets:e,alpha:{from:0,to:.95},duration:140,yoyo:true,hold:220,onComplete:()=>e.destroy()})}}
   break}
  case 'idle':{
   // 플레이어를 느낌: 배부르면 숨으러 감 / 아니면 다가감(쫓기)
   if(notice){if(hg>=70){const h=this.khaSpot(m);if(h){m.hs=h;m.st='hide';m.tm=0;break}}else{m.st='chase';m.side=Math.random()<.5?1:-1;m.bt=0;if(!m.exd){m.exd=1;this.exc(m)}break}}
   // 배고프면 먹이
   if(hg<70){let b=null,bd=hg<40?9999:160;for(const f of this.cur.food)if(f.on&&f.spr&&(f.t=='s'||f.t=='l'||f.t=='h')){const q=Math.hypot(f.x-m.x,f.y-m.y);if(q<bd){bd=q;b=f}}for(const g of this.cur.en)if(g.on&&g.k=='lmp'&&g.spr){const q=Math.hypot(g.x-m.x,g.y-m.y)*1.2;if(q<bd){bd=q;b=g}}
    if(b&&(hg<40||Math.random()<dt*.4)){m.st='hunt';m.prey=b;m.tm=hg<40?8:4;break}}
   // 짧게 내달리고(속도가 붙었다 줄어듦) 멈춰서 더듬음
   if(m.tm<=0){if(m.go){m.go=0;m.tm=.5+Math.random()*1.4;m.bn=(m.bn||0)+1;if(m.bn>=3+Math.floor(Math.random()*3)&&Math.random()<.6){const h=this.khaSpot(m);if(h){m.hs=h;m.st='hide';m.tm=0;m.bn=0;break}}}
    else{m.go=1;m.gT=m.tm=.3+Math.random()*.45;let wa=(m.wa??Math.random()*6.283)+(Math.random()-.5)*2.2;const ok=this.cur.en.find(o=>o!==m&&o.on&&!o.k&&Math.hypot(o.x-m.x,o.y-m.y)<80);if(ok)wa=Math.atan2(m.y-ok.y,m.x-ok.x);m.wa=wa}}
   if(m.go){const q=1-Math.max(0,m.tm)/m.gT,v=150*Math.sin(Math.PI*Math.min(1,q))+20;face=m.wa;tr=7;if(Math.abs(Phaser.Math.Angle.Wrap(m.wa-(m.rr??m.wa)))<.6)m.wa=this.steer(m,m.wa,v,dt)}
   else{face=(m.wa??0)+Math.sin(now/420+m.y)*.3;tr=2}
   break}
  case 'hunt':{const f=m.prey;if(!f||!f.on||(!f.spr&&!f.k)){m.st='idle';m.prey=null;break}const fx=f.x-m.x,fy=f.y-m.y,fd=Math.hypot(fx,fy)||1;
   if(notice&&hg>=40){m.st='chase';m.prey=null;break}
   m.hph=(m.hph||0)+dt;const burst=Math.sin(m.hph*5)>-.3;if(fd>50){if(burst)this.steer(m,Math.atan2(fy,fx),(hg<40?120:85),dt)}else{this.steer(m,Math.atan2(fy,fx),240,dt);sy=1.12}face=Math.atan2(fy,fx);tr=8;
   if(fd<16){this.devour(m,f);const h=this.khaSpot(m);if(h){m.hs=h;m.st='hide';m.tm=0}}else if(m.tm<=0){m.st='idle';m.prey=null}break}
  case 'eat':{sy=1+Math.sin(now/60)*.06;if(m.tm<=0){const h=this.khaSpot(m);if(h){m.hs=h;m.st='hide';m.tm=0}else m.st='idle'}break}
  case 'chase':{m.lt=this.los(m.x,m.y,p.x,p.y)?0:(m.lt||0)+dt;if(m.lt>2.5||(hg>=85&&d>200)||d>300){const h=this.khaSpot(m);m.st=h?'hide':'idle';if(h){m.hs=h;m.tm=0}m.lt=0;break}
   face=Math.atan2(dy,dx);tr=8;
   // 다가가기 ↔ 멈춤(집게를 살짝 듦)
   m.bt=(m.bt||0)-dt;if(m.bt<=0){m.bgo=!m.bgo;m.bt=m.bgo?.3+Math.random()*.2:.22+Math.random()*.35;if(m.bgo&&Math.random()<.35)m.side=-(m.side||1)}
   if(m.bgo){const ofs=(m.side||1)*(d>110?.5:1.1),v=E.chase*(d>110?1.35:1);this.steer(m,Math.atan2(dy,dx)+ofs,v,dt)}else{sx=1.05}
   if(!m.lt){if(d<46&&m.cq<=0){m.st='claw0'}else if(d>=58&&d<100&&m.cw<=0){m.st='sting';m.tm=.45;m.lock=0;m.sa=Math.atan2(dy,dx);s.setTint(0xc070ff)}}
   break}
  case 'claw0':{m.st='claw';m.tm=.4;m.hits=0;s.setTint(0xff5a5a);m.ca=Math.atan2(dy,dx);const wg=this.add.graphics().setDepth(1.6);wg.fillStyle(0xff5a5a,.5).slice(m.x,m.y,52,m.ca-.9,m.ca+.9,false).fillPath();wg.lineStyle(2,0xff8a8a,.9).beginPath().arc(m.x,m.y,52,m.ca-.9,m.ca+.9,false).strokePath();this.tweens.add({targets:wg,alpha:{from:.35,to:1},duration:400,onComplete:()=>wg.destroy()});face=m.ca;tr=20;break}
  case 'claw':{face=Math.atan2(dy,dx);tr=10;
   if(m.hits==0){sx=.9;sy=1.1;if(m.tm<=0){m.hits=1;m.tm=.16;s.clearTint();this.slash(m,dx,dy,d)}}
   else if(m.hits==1){sx=1.18;sy=.86;if(m.tm<=0){m.hits=2;m.tm=.4;m.ca=null;this.slash(m,dx,dy,d)}}
   else{sx=1.08;sy=.92;if(m.tm<=0){m.st='chase';m.cq=2.2;m.bt=.5;m.bgo=0}}break}
  case 'ambush':{// 집게를 벌리고(0.3초) → 낮게 덮침
   if(m.ph==0){face=Math.atan2(m.ly-m.y,m.lx-m.x);tr=14;sx=1.14;sy=.88;if(!m.kAim){m.kAim=this.add.graphics().setDepth(1.6);this.dec.push(m.kAim)}const a=face;m.kAim.clear().fillStyle(0xff5a5a,.35).slice(m.x,m.y,70,a-.35,a+.35,false).fillPath();
    if(m.tm<=0){m.ph=1;m.tm=.22;m.ua=a;s.clearTint();if(m.kAim){m.kAim.destroy();m.kAim=null}for(let i=0;i<5;i++)this.rkClod&&this.rkClod(m.x,m.y,a+Math.PI+(Math.random()-.5)*1.4,.8)}}
   else{face=m.ua;tr=20;sx=.92;sy=1.16;this.mv(m,Math.cos(m.ua)*380*dt,Math.sin(m.ua)*380*dt,30);
    const pd=Math.hypot(p.x-m.x,p.y-m.y);if(pd<30||m.tm<=0){m.cd=4;if(pd<34){this.hurt(Math.round(E.claw*1.5*(m.df||1)),'낫그늘의 매복',m);this.slow=Math.max(this.slow||0,.7);m.hg=Math.min(100,m.hg+8);this.dtx(p.x,p.y-24,'집게에 붙잡혔다','#ff9a9a');m.st='sting';m.tm=.32;m.lock=0;m.sa=Math.atan2(p.y-m.y,p.x-m.x);s.setTint(0xc070ff)}else{m.st='rec';m.tm=.5}}}
   break}
  case 'sting':{// 꼬리를 치켜들고 조준(붉은 줄) → 찌르기
   if(!m.lock){m.sa=Math.atan2(dy,dx);if(m.tm<.12)m.lock=1}face=m.sa;tr=10;sy=1.1+Math.sin(now/40)*.03;
   if(!m.kAim){m.kAim=this.add.graphics().setDepth(1.6);this.dec.push(m.kAim)}const L=88;m.kAim.clear().fillStyle(m.lock?0xffffff:0xff5a7a,m.lock?.55:.3).fillRect(0,-6,L,12);m.kAim.setPosition(m.x,m.y).setRotation(m.sa);
   if(m.tm<=0){if(m.kAim){m.kAim.destroy();m.kAim=null}s.clearTint();const ux=Math.cos(m.sa),uy=Math.sin(m.sa),qx=p.x-m.x,qy=p.y-m.y,t=qx*ux+qy*uy,n=Math.abs(-qx*uy+qy*ux);
    const fx=this.add.rectangle(m.x+ux*L/2,m.y+uy*L/2,L,4,0xe0c0ff,.9).setRotation(m.sa).setDepth(12);this.tweens.add({targets:fx,alpha:0,scaleY:2,duration:200,onComplete:()=>fx.destroy()});
    if(t>-4&&t<L+8&&n<15){this.hurt(Math.round(E.dmg*.85*(m.df||1)),'낫그늘의 꼬리 독침',m);this.slow=Math.max(this.slow||0,.6);this.dtx(p.x,p.y-24,'독침','#c8a0ff')}
    m.cw=2.6;m.st='rec';m.tm=.45}
   break}
  case 'rec':{sx=1.12;sy=.86;face=m.rr;if(m.tm<=0){m.st=d<260?'chase':'idle';m.bt=.4;m.bgo=0}break}
  case 'threat':{// 집게와 꼬리를 치켜든 위협 자세
   face=Math.atan2(dy,dx);tr=10;const q=Math.sin(now/70)*.04;sx=1.16+q;sy=1.16-q;if(m.tm<=0){m.st='flee';m.tm=6;const h=this.khaSpot(m);m.hs=h;s.clearTint()}break}
  case 'flee':{const h=m.hs;if(h){const hd=Math.hypot(h.x-m.x,h.y-m.y);if(hd<8){m.st='hide';m.heal=1;m.fcd=8;break}this.steer(m,Math.atan2(h.y-m.y,h.x-m.x),E.chase*1.2,dt);face=Math.atan2(h.y-m.y,h.x-m.x)}
   else{this.steer(m,Math.atan2(-dy,-dx),E.chase*1.15,dt);face=Math.atan2(-dy,-dx);if(d>200)m.hp=Math.min(m.mh||E.hp,m.hp+3*dt)}tr=9;if(m.tm<=0){m.st='idle';m.fcd=8}break}
  default:{m.st='idle'}}
  if(m.st!='ambush'&&m.st!='sting'&&m.kAim){m.kAim.destroy();m.kAim=null}
  // 부드러운 회전
  if(face!=null){m.rr=m.rr??face;m.rr+=Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(face-m.rr),-tr*dts,tr*dts)}
  this.khaWalk(m,s);s.setRotation((m.rr??0)+Math.PI/2+(m.sway||0)).setScale(sx,sy).setPosition(m.x+(m.ox||0),m.y+(m.oy||0)+(m.bob||0))}
