// 시안(후) — 시험본에만 주입. 실제 게임 파일은 바꾸지 않는다.
window.__mockApply=()=>{const s=GAME.scene.getScene('G'),P=Object.getPrototypeOf(s);if(P.__mk)return;P.__mk=1;
// M1 일시정지: 코드 버튼 숨김, 막 진하게, HUD 숨김
const pz0=P.pz;P.pz=function(){pz0.call(this);if(this.paused){this.hudVis(false);this.children.list.forEach(o=>{if(o.type=='Text'&&/코드/.test(o.text))o.destroy();if(o.type=='Rectangle'&&o.depth==300)o.setFillStyle(0x0d0818,.97)})}else this.hudVis(true)};
// M2 게임 오버: 기록 카드 + 두 버튼 + 사체 연출
P.end=function(a,b,c,tip){this.clearSave();this.over=true;this.pl.setVelocity(0,0);this.pl.anims.stop();this.hudVis(false);
 this.add.rectangle(400,180,800,360,0x07040e,.93).setDepth(200);
 const g=this.add.graphics().setDepth(200.5);const cx=400,cy=96;for(let i=0;i<14;i++){g.fillStyle(0x5a2a7a,.05+.02*i);g.fillCircle(cx,cy,60-i*4)}
 const ws=['ws4','ws3','ws2','ws1'],segs=[];ws.forEach((k,i)=>segs.push(this.add.image(cx-36+i*12,cy+8+Math.sin(i)*2,k).setDepth(201).setTint(0x6a5a80).setAngle(-8+i*5)));this.add.image(cx+16,cy+12,'wh').setDepth(201).setTint(0x6a5a80).setAngle(24);
 this.add.text(400,40,a,ST({fontSize:'26px',fontStyle:'bold',color:'#f0e6ff'})).setOrigin(.5).setDepth(202);
 const it=b.split('·').map(t=>t.trim()).filter(Boolean),W=110,x0=400-(it.length*W+(it.length-1)*8)/2;
 it.forEach((t,i)=>{const x=x0+i*(W+8);g.fillStyle(0x1d1633,1).fillRoundedRect(x,150,W,50,8);g.lineStyle(1,0x3a2f57,1).strokeRoundedRect(x,150,W,50,8);const m=t.match(/^(.*?)\s*([0-9].*)$/)||[t,t,''];this.add.text(x+W/2,165,m[1]||'',ST({fontSize:'11px',color:'#8f86a8'})).setOrigin(.5).setDepth(202);this.add.text(x+W/2,184,m[2]||t,ST({fontSize:'16px',fontStyle:'bold',color:'#ece6f7'})).setOrigin(.5).setDepth(202)});
 if(tip){g.fillStyle(0x16102a,1).fillRoundedRect(150,214,500,40,8);this.add.text(170,234,'다음엔',ST({fontSize:'11px',fontStyle:'bold',color:'#ffd27a'})).setOrigin(0,.5).setDepth(202);this.add.text(222,234,tip,ST({fontSize:'11px',color:'#c8bfe0',wordWrap:{width:410,useAdvancedWrap:true}})).setOrigin(0,.5).setDepth(202)}
 this.add.text(320,298,c,ST({fontSize:'17px',color:'#12091f',fontStyle:'bold',backgroundColor:'#a65cff',padding:{x:26,y:11}})).setOrigin(.5).setDepth(202).setInteractive().on('pointerdown',()=>this.scene.restart());
 this.add.text(480,298,'제목으로',ST({fontSize:'17px',color:'#ece6f7',fontStyle:'bold',backgroundColor:'#3a2f57',padding:{x:26,y:11}})).setOrigin(.5).setDepth(202)};
// M3 출구: 분홍빨강 → 금색(빨강은 피해에만)
P.__exitGold=function(){if(!this.textures.exists('mkGold')){const ct=this.textures.createCanvas('mkGold',128,128),c=ct.getContext(),gr=c.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,214,130,.55)');gr.addColorStop(.5,'rgba(255,190,90,.18)');gr.addColorStop(1,'rgba(255,170,60,0)');c.fillStyle=gr;c.fillRect(0,0,128,128);ct.refresh()}
 this.children.list.forEach(o=>{if(o.visible&&Math.abs(o.x-400)<6&&Math.abs(o.y-180)<6&&o.depth<4&&o.depth>1)o.setVisible(false);if(o.type=='Text'&&/중앙에 1초/.test(o.text))o.setColor('#ffd27a')});
 this.add.image(400,180,'mkGold').setDisplaySize(150,150).setDepth(2.9).setBlendMode(Phaser.BlendModes.ADD);const g=this.add.graphics().setDepth(3);g.lineStyle(4,0xffd27a,1).strokeCircle(400,180,13);g.lineStyle(1,0x7a4a10,1).strokeCircle(400,180,15.5);g.fillStyle(0xfff2c8,1).fillCircle(400,180,5);g.fillStyle(0x3a2208,1).fillCircle(400,180,2)};
// M4 산호: 크기·기울기·위치·색 흔들기
const cor0=P.corMk;P.corMk=function(o,grow){cor0.call(this,o,grow);const h=((o.c*73856093)^(o.r*19349663))>>>0,r1=(h%1000)/1000,r2=((h>>10)%1000)/1000,r3=((h>>20)%1000)/1000;const im=o.im;if(!grow)im.setScale(.72+r1*.5);this.tweens.killTweensOf(im);const base=(r3-.5)*16;im.setAngle(base);this.tweens.add({targets:im,angle:{from:base-2.5,to:base+2.5},duration:1300+r2*900,yoyo:true,repeat:-1,ease:'Sine.inOut'});im.x+=(r2-.5)*10;im.setOrigin(.5+(r3-.5)*.25,1);if(!o.tmp&&o.hp>=3)im.setTint(Phaser.Display.Color.GetColor(230+r2*25,215+r3*40,235+r1*20))};
// M5 집게왕 결정 기둥: 광택 낮추고 크기·뒤집기 섞기
P.__gdkTone=function(){let i=0;this.children.list.forEach(o=>{if(o.texture&&o.texture.key=='gdkP'){i++;const r=((i*2654435761)>>>0)%1000/1000;o.setTint(0xb8cce0);o.setScale(o.scaleX*(.85+r*.25));o.setFlipX(r>.5)}})};
// M6 엔딩: HUD 숨김 + 틈 빛 배경
const en0=P.ending;P.ending=function(sub,pt){this.hudVis(false);en0.call(this,sub,pt);if(pt)return;if(!this.textures.exists('mkEndGl')){const ct=this.textures.createCanvas('mkEndGl',256,128),c=ct.getContext(),gr=c.createRadialGradient(128,128,0,128,128,128);gr.addColorStop(0,'rgba(255,240,200,.75)');gr.addColorStop(.25,'rgba(255,214,150,.35)');gr.addColorStop(.6,'rgba(200,150,255,.10)');gr.addColorStop(1,'rgba(120,80,200,0)');c.fillStyle=gr;c.fillRect(0,0,256,128);ct.refresh()}
 this.add.image(400,360,'mkEndGl').setOrigin(.5,1).setDisplaySize(760,240).setDepth(200.4).setBlendMode(Phaser.BlendModes.ADD);const g=this.add.graphics().setDepth(200.45);g.fillStyle(0xfff6d8,.95);g.beginPath();g.moveTo(400,262);g.lineTo(403,292);g.lineTo(399,320);g.lineTo(402,360);g.lineTo(397,360);g.lineTo(394,320);g.lineTo(398,292);g.closePath();g.fillPath();
 for(let i=0;i<40;i++){const c=this.add.circle(400+(Math.random()-.5)*200,300+Math.random()*60,1,0xffe8b0,.3+Math.random()*.5).setDepth(200.6)}};
// M8 구역 소개 배너: 화면 가운데 → 위쪽 띠, 작게
const nz0=P.nextZone;P.nextZone=function(){nz0.call(this);const T=this.children.list.filter(o=>o.type=='Text'&&o.depth==151);if(T.length<2)return;const [t1,t2]=T;t1.setFontSize(18).setY(92);t2.setFontSize(11).setY(116).setLineSpacing(1);const bd=this.add.rectangle(400,104,520,48,0x05030a,.62).setDepth(150.5);this.tweens.add({targets:bd,alpha:0,delay:2800,duration:700,onComplete:()=>bd.destroy()})};
// M7 탈피 창: 카드 아래 빈 곳에 단계 사다리 + 몸 미리보기
const mo0=P.moltOpen;P.moltOpen=function(){mo0.call(this);const M=this.molt;if(!M)return;const g=this.add.graphics().setDepth(401.5);M.o.push(g);const LC=[0xff7aa8,0x7ac8ff,0xc49bff];
 [0,1,2].forEach(i=>{const x0=24+i*254,cx=x0+123;g.fillStyle(0x16102a,1).fillRoundedRect(x0+12,236,222,92,8);
  for(let t=0;t<3;t++){const nx=x0+48+t*76,ny=254;g.lineStyle(2,t==0?LC[i]:0x3a2f57,1);if(t<2)g.lineBetween(nx+10,ny,nx+66,ny);g.fillStyle(t==0?LC[i]:0x2a2342,1).fillCircle(nx,ny,9);const tx=this.add.text(nx,ny,String(t+1),ST({fontSize:'10px',fontStyle:'bold',color:t==0?'#12091f':'#8a7fa8'})).setOrigin(.5).setDepth(402);M.o.push(tx)}
  const ks=['ws4','ws3','ws2','ws1'];ks.forEach((k,j)=>{const im=this.add.image(cx-30+j*12,300,k).setDepth(402).setScale(1.4).setTint(j%2?LC[i]:0xffffff);M.o.push(im)});const h=this.add.image(cx+24,300,'wh').setDepth(402).setScale(1.4).setTint(LC[i]);M.o.push(h);
  const lb=this.add.text(cx,320,'고르면 이 모습으로',ST({fontSize:'10px',color:'#8f86a8'})).setOrigin(.5).setDepth(402);M.o.push(lb)})};
};
