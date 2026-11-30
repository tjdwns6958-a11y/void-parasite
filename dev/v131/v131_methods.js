
 // ===================== v131 광물 성장체(옛 '결정 나무') =====================
 // 바닥에서 솟은 바위 + 안에서 빛나는 어두운 결정. 흔들리지 않고(무기물) 빛만 맥박처럼 · 바닥으로 빛나는 결정 맥이 뻗음 · 가끔 빛 알갱이
 minSmall(x,y,g,i,r){const k='tree'+((g*3+i*7)%4),sc=.9+((g*5+i*3)%5)*.05,im=this.add.image(x,y,k).setOrigin(.5,1).setDepth(11+r*.01).setFlipX((g*7+i)%2==1).setScale(sc);this.dec.push(im);
  const gl=this.add.image(x,y-12,'wglow').setDepth(.8).setTint(0x5ad8ff).setAlpha(.14).setScale(.55);this.dec.push(gl);this.tweens.add({targets:gl,alpha:{from:.08,to:.26},duration:1800+((g*13+i*7)%900),yoyo:true,repeat:-1,ease:'Sine.inOut'});
  this.minVein(x,y-4,3+(g+i)%3,26,g*17+i);(this.minPts||(this.minPts=[])).push([x,y-18])}
 minBig(x,y,g){const im=this.add.image(x,y,g%2?'wtree2':'wtree').setOrigin(.5,1).setDepth(11.5).setFlipX(g%3==1).setScale(1.25);this.dec.push(im);
  const gl=this.add.image(x,y-20,'wglow').setDepth(.8).setTint(0x5ad8ff).setAlpha(.35).setScale(1.5);this.dec.push(gl);this.tweens.add({targets:gl,alpha:{from:.22,to:.5},scale:{from:1.4,to:1.6},duration:2600,yoyo:true,repeat:-1,ease:'Sine.inOut'});
  this.minVein(x,y-6,7,70,g*31+5);(this.minPts||(this.minPts=[])).push([x,y-40],[x-14,y-24],[x+12,y-30])}
 // 바닥의 빛나는 결정 맥: 뿌리처럼 바깥으로 갈라지며 뻗고 천천히 숨쉬듯 밝아졌다 어두워짐
 minVein(x,y,n,len,sd){let a=(sd*9301+49297)%233280;const R=()=>(a=(a*9301+49297)%233280)/233280,g=this.add.graphics().setDepth(.55);this.dec.push(g);
  for(let k=0;k<n;k++){let px=x,py=y,an=k/n*6.283+R()*.8;const L=len*(.6+R()*.6),st=6,pts=[[px,py]];for(let d=0;d<L;d+=st){an+=(R()-.5)*.8;px+=Math.cos(an)*st;py+=Math.sin(an)*st*.55;pts.push([px,py])}
   g.lineStyle(3,0x5ad8ff,.08);g.beginPath();g.moveTo(pts[0][0],pts[0][1]);pts.forEach(p=>g.lineTo(p[0],p[1]));g.strokePath();
   g.lineStyle(1,0x7fe6ff,.4);g.beginPath();g.moveTo(pts[0][0],pts[0][1]);pts.forEach(p=>g.lineTo(p[0],p[1]));g.strokePath();
   if(R()<.6){const q=pts[(pts.length*.6)|0];g.lineStyle(1,0x7fe6ff,.3);g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[0]+Math.cos(an+1)*10,q[1]+Math.sin(an+1)*5);g.strokePath()}}
  this.tweens.add({targets:g,alpha:{from:.55,to:1},duration:2200+(sd%7)*300,yoyo:true,repeat:-1,ease:'Sine.inOut'})}
 // ===================== v131 생태 특성 (매 프레임) =====================
 v131U(dt){if(this.boss||this.mbOn||!this.cur)return;const now=this.time.now,a=this.cur;
  // 광물에서 빛 알갱이
  this.mnT=(this.mnT||0)-dt;if(this.mnT<=0&&this.minPts&&this.minPts.length){this.mnT=.35+Math.random()*.4;const[x,y]=pick(this.minPts),b=this.add.rectangle(x+(Math.random()-.5)*14,y+(Math.random()-.5)*10,2,2,0x9fefff).setDepth(12).setAlpha(.9);this.tweens.add({targets:b,y:b.y-14-Math.random()*10,alpha:0,duration:900+Math.random()*500,onComplete:()=>b.destroy()})}
  this.trT=(this.trT||0)-dt;if(this.trT>0)return;this.trT=1.1;
  for(const m of a.en){if(!m.on||!m.spr)continue;
   // 배부른 포식자: 쉬며 소화(거품) — 이때는 플레이어를 잘 쫓지 않는다
   if((!m.k||m.k=='rek')&&(m.hg??70)>=85&&(m.k!='rek'||m.st=='up'||m.st=='under')){const b=this.add.circle(m.spr.x+(Math.random()-.5)*10,m.spr.y-10,2,0xc8b8ff,.7).setDepth(12);this.tweens.add({targets:b,y:b.y-14,alpha:0,scale:1.6,duration:900,onComplete:()=>b.destroy()});
    if(!this.trSeen){this.trSeen=1;this.dtx(m.spr.x,m.spr.y-22,(m.k?'땅울음':'낫그늘')+'은 배불러 쉬는 중 — 지금은 덜 공격한다','#c8b8ff')}}}
  // 개구리 울음주머니: 가끔 목이 부풀며 둥근 파문
  const fr=a.food.filter(f=>f.on&&f.spr&&f.t=='l'&&f.st=='sit');if(fr.length&&Math.random()<.45){const f=pick(fr),r=this.add.circle(f.spr.x,f.spr.y-6,4,0x9fe8c0,0).setStrokeStyle(1,0x9fe8c0,.6).setDepth(6);this.tweens.add({targets:r,scale:3.2,alpha:0,duration:700,onComplete:()=>r.destroy()});this.tweens.add({targets:f.spr,scaleX:1.12,duration:140,yoyo:true})}}
 // 칠성장어의 집 = 소용돌이 쪽 각도
 lmpHome(m){const a=this.cur;if(!a.vt)return Math.random()*6.283;const[vx,vy]=this.vtxC(a);return Math.atan2(vy-m.y,vx-m.x)}
 // 개구리: 먹을 진드기가 없으면 연못 쪽으로 돌아간다(멀리 있을 때)
 frogHome(f){const a=this.cur;if(a.pl&&a.pl.length){let b=null,bd=1e9;for(const q of a.pl)for(const l of q.lb){const d=Math.hypot(l.x-f.x,l.y-f.y);if(d<bd){bd=d;b=l}}if(b&&bd>70)return Math.atan2(b.y-f.y,b.x-f.x)+(Math.random()-.5)*.6}return Math.random()*6.283}
 // 진드기: 균사가 덮은 사체 쪽으로 모여 갉는다
 ecoFuNear(f){let b=null,bd=150;for(const q of this.cur.food)if(q.on&&q.t=='h'&&q.fuS){const d=Math.hypot(q.x-f.x,q.y-f.y);if(d<bd&&d>10){bd=d;b=q}}return b}
