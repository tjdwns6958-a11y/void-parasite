
 // ===================== v132 광물 밑부분: 그 자리 바닥으로 그린다 =====================
 // 그림에는 결정만(땅 높이에서 잘림, 둘레에 반쯤 묻힌 조각). 밑은 부드러운 그림자(검은색 반투명 — 어떤 바닥색에도 맞음) + 결정 맥이 흐르는 어두운 균열(minVein)
 // 시안 비교(dev/v132/base_cmp.png): 가 그림자+균열(채택) · 나 들린 바닥 판석(각져 보이고, 바닥 그림을 조각마다 가려 쓰느라 무거워 브라우저가 멈춤 → 탈락) · 다 빛 고임(가와 차이 없음)
 minBase(x,y,s,sd){const g=this.add.graphics().setDepth(.56);this.dec.push(g);
  for(let k=5;k>=1;k--)g.fillStyle(0x000000,.07).fillEllipse(x,y,s*1.5*k/5+6,s*.55*k/5+3)}
 minSmall(x,y,g,i,r){const k='tree'+((g*3+i*7)%4),sc=.9+((g*5+i*3)%5)*.05,im=this.add.image(x,y+2,k).setOrigin(.5,1).setDepth(11+r*.01).setFlipX((g*7+i)%2==1).setScale(sc);this.dec.push(im);
  this.minBase(x,y-1,30*sc,g*17+i);
  const gl=this.add.image(x,y-12,'wglow').setDepth(.8).setTint(0x5ad8ff).setAlpha(.12).setScale(.5);this.dec.push(gl);this.tweens.add({targets:gl,alpha:{from:.06,to:.22},duration:1800+((g*13+i*7)%900),yoyo:true,repeat:-1,ease:'Sine.inOut'});
  this.minVein(x,y-2,3+(g+i)%3,26,g*17+i);(this.minPts||(this.minPts=[])).push([x,y-16])}
 minBig(x,y,g){const im=this.add.image(x,y+3,g%2?'wtree2':'wtree').setOrigin(.5,1).setDepth(11.5).setFlipX(g%3==1).setScale(1.2);this.dec.push(im);
  this.minBase(x,y-2,78,g*31+5);
  const gl=this.add.image(x,y-22,'wglow').setDepth(.8).setTint(0x5ad8ff).setAlpha(.3).setScale(1.4);this.dec.push(gl);this.tweens.add({targets:gl,alpha:{from:.18,to:.42},scale:{from:1.3,to:1.5},duration:2600,yoyo:true,repeat:-1,ease:'Sine.inOut'});
  this.minVein(x,y-3,7,70,g*31+5);(this.minPts||(this.minPts=[])).push([x,y-40],[x-14,y-24],[x+12,y-30])}
