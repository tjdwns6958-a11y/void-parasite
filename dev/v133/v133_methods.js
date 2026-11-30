
 // ===================== v133 광물 밑부분 다양화 =====================
 // 광물마다 seed로 정해짐: 그림자 모양(비뚤게 겹친 타원) · 균열 종류 4가지(사방/한 줄로 길게/거미줄/짧게 몇 개) · 맥 색(청록/연보라)·밝기·굵기 · 부스러기·흙 얼룩
 minBase(x,y,s,sd){let a=(sd*7919+13)%233280;const R=()=>(a=(a*9301+49297)%233280)/233280,g=this.add.graphics().setDepth(.56);this.dec.push(g);
  // 그림자: 중심을 조금씩 비튼 타원 2~3개
  const nb=2+(R()*2|0);for(let b=0;b<nb;b++){const ox=(R()-.5)*s*.35,oy=(R()-.5)*s*.12,sx=.8+R()*.5,sy=.8+R()*.45;for(let k=4;k>=1;k--)g.fillStyle(0x000000,.06).fillEllipse(x+ox,y+oy,(s*1.3*k/4+5)*sx,(s*.5*k/4+3)*sy)}
  // 흙 얼룩·부스러기
  for(let k=0;k<4+(R()*5|0);k++){const an=R()*6.283,d=s*(.45+R()*.5),px=x+Math.cos(an)*d,py=y+Math.sin(an)*d*.45;g.fillStyle(0x000000,.18+R()*.15).fillRect(px|0,py|0,1+(R()*2|0),1)}
  const vc=R()<.3?0xb8a0ff:0x7fe6ff,va=.22+R()*.3,ty=sd%4,line=(pts,w,c,al)=>{g.lineStyle(w,c,al);g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const p of pts)g.lineTo(p[0],p[1]);g.strokePath()};
  const crack=(sx,sy,an,L,wob,w)=>{const pts=[[sx,sy]];let px=sx,py=sy;for(let d=0;d<L;d+=5){an+=(R()-.5)*wob;px+=Math.cos(an)*5;py+=Math.sin(an)*5*.5;pts.push([px,py])}line(pts,w+1.5,0x000000,.34);if(R()<.7)line(pts,1,vc,va);return pts};
  if(ty==1){const an=R()*6.283,L=Math.min(80,s*1.4+R()*s*.8);const p1=crack(x,y,an,L,.5,1.2),p2=crack(x,y,an+Math.PI,L*.7,.5,1.2);for(const P of[p1,p2])for(let k=0;k<2;k++){const q=P[(P.length*(.4+R()*.5))|0];crack(q[0],q[1],an+(R()<.5?1:-1)*(.8+R()*.6),s*.3+R()*s*.3,.7,.6)}}
  else if(ty==2){const n=5+(R()*3|0);for(let k=0;k<n;k++)crack(x,y,k/n*6.283+R()*.4,Math.min(60,s*.6+R()*s*.5),.25,.8);for(let r=1;r<=2;r++){const rr=s*.38*r;g.lineStyle(1.2,0x000000,.28);g.beginPath();const a0=R()*6.283,a1=a0+1.5+R()*2.5;for(let t=a0;t<=a1;t+=.2){const px=x+Math.cos(t)*rr*(1+(R()-.5)*.15),py=y+Math.sin(t)*rr*.45;t==a0?g.moveTo(px,py):g.lineTo(px,py)}g.strokePath()}}
  else if(ty==3){for(let k=0;k<3+(R()*3|0);k++){const an=R()*6.283,d=s*(.3+R()*.3);crack(x+Math.cos(an)*d,y+Math.sin(an)*d*.45,an+(R()-.5),s*.25+R()*s*.25,.9,.6)}}
  // (ty==0: 기존처럼 minVein의 사방 균열만)
 }
 minVein(x,y,n,len,sd){let a=(sd*9301+49297)%233280;const R=()=>(a=(a*9301+49297)%233280)/233280,g=this.add.graphics().setDepth(.55);this.dec.push(g);
  const vc=R()<.3?0xb8a0ff:0x7fe6ff,va=.25+R()*.3,wd=R()<.3?1.6:1,glow=R()<.5;
  for(let k=0;k<n;k++){let px=x,py=y,an=k/n*6.283+R()*.8;const L=len*(.5+R()*.8),st=6,pts=[[px,py]];for(let d=0;d<L;d+=st){an+=(R()-.5)*.8;px+=Math.cos(an)*st;py+=Math.sin(an)*st*.55;pts.push([px,py])}
   g.lineStyle(2.5*wd,0x000000,.32);g.beginPath();g.moveTo(pts[0][0],pts[0][1]+1);pts.forEach(p=>g.lineTo(p[0],p[1]+1));g.strokePath();
   if(glow){g.lineStyle(3,vc,.08);g.beginPath();g.moveTo(pts[0][0],pts[0][1]);pts.forEach(p=>g.lineTo(p[0],p[1]));g.strokePath()}
   if(R()<.85){g.lineStyle(wd,vc,va);g.beginPath();g.moveTo(pts[0][0],pts[0][1]);pts.forEach(p=>g.lineTo(p[0],p[1]));g.strokePath()}
   if(R()<.6){const q=pts[(pts.length*.6)|0];g.lineStyle(1,vc,va*.7);g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[0]+Math.cos(an+1)*10,q[1]+Math.sin(an+1)*5);g.strokePath()}}
  this.tweens.add({targets:g,alpha:{from:.5+R()*.2,to:1},duration:1800+(sd%9)*300,yoyo:true,repeat:-1,ease:'Sine.inOut'})}
