
 // ===================== v143 제목 화면 · 설정 · 기록 =====================
 ttlOpen(){if(this.ttO)return;this.paused=true;this.physics.pause();if(this.pl)this.pl.setVelocity(0,0);if(this.hint){this.hint.destroy();this.hint=null}
  const O=this.ttO=[],A=o=>{O.push(o);return o},D=340,sv=this.loadSave();VPS.setDuck(1);
  this.hudVis(false);A(this.add.rectangle(400,180,800,360,0x06030c,.78).setDepth(D).setInteractive());
  // 아래·위 어둡게 + 가운데 공허 빛
  const g=A(this.add.graphics().setDepth(D+.1));g.fillGradientStyle(0x06030c,0x06030c,0x06030c,0x06030c,1,1,0,0);g.fillRect(0,0,800,70);g.fillGradientStyle(0x06030c,0x06030c,0x06030c,0x06030c,0,0,1,1);g.fillRect(0,290,800,70);
  if(!this.textures.exists('ttlGlow')){const ct=this.textures.createCanvas('ttlGlow',256,256),c=ct.getContext(),gr=c.createRadialGradient(128,128,0,128,128,128);gr.addColorStop(0,'rgba(150,90,255,.55)');gr.addColorStop(.35,'rgba(110,50,210,.28)');gr.addColorStop(.7,'rgba(70,25,150,.08)');gr.addColorStop(1,'rgba(40,10,90,0)');c.fillStyle=gr;c.fillRect(0,0,256,256);ct.refresh()}
  const glow=A(this.add.image(400,124,'ttlGlow').setDisplaySize(720,300).setDepth(D+.15).setBlendMode(Phaser.BlendModes.ADD));
  this.tweens.add({targets:glow,alpha:{from:.75,to:1},duration:2600,yoyo:true,repeat:-1,ease:'Sine.inOut'});
  // 떠다니는 공허 티끌
  for(let i=0;i<46;i++){const x=Math.random()*800,y=Math.random()*360,c=A(this.add.circle(x,y,Math.random()<.2?1.6:1,Math.random()<.3?0xc9a2ff:0x8a6ad0,.2+Math.random()*.5).setDepth(D+.2));
   this.tweens.add({targets:c,y:y-40-Math.random()*60,x:x+(Math.random()-.5)*30,alpha:0,duration:4000+Math.random()*5000,delay:Math.random()*3000,repeat:-1,onRepeat:()=>{c.y=330+Math.random()*30;c.x=Math.random()*800;c.alpha=.2+Math.random()*.5}})}
  // 제목
  const t1=A(this.add.text(400,96,'공허 기생충',ST({fontSize:'50px',fontStyle:'bold',color:'#f1e8ff',stroke:'#2a1450',strokeThickness:8})).setOrigin(.5).setDepth(D+1).setShadow(0,0,'#a46cff',18,true,true).setAlpha(0));
  this.tweens.add({targets:t1,alpha:1,y:92,duration:900,ease:'Cubic.out'});
  const t2=A(this.add.text(400,136,'먹고 · 변하고 · 살아남아라',ST({fontSize:'13px',color:'#b9a6e0',letterSpacing:4})).setOrigin(.5).setDepth(D+1).setAlpha(0));this.tweens.add({targets:t2,alpha:1,delay:500,duration:900});
  // 기생충: 마디마다 물결
  const wa=[];this.artWorm(o=>{wa.push(o);O.push(o);return o},446,192,{p:0,c:0,v:0},3.6,D+.9);wa.forEach((o,i)=>{const y0=o.y;o.setAlpha(0);this.tweens.add({targets:o,alpha:1,delay:300,duration:700});this.tweens.add({targets:o,y:y0-4,duration:900,delay:i*120,yoyo:true,repeat:-1,ease:'Sine.inOut'})});
  // 단추
  const btn=(x,y,lb,o,fn)=>{const b=A(this.add.text(x,y,lb,ST(Object.assign({fontSize:'16px',fontStyle:'bold',color:'#12091f',backgroundColor:'#a65cff',padding:{x:20,y:10}},o))).setOrigin(.5).setDepth(D+2).setInteractive({useHandCursor:true}));
   b.on('pointerover',()=>b.setScale(1.05));b.on('pointerout',()=>b.setScale(1));b.on('pointerdown',()=>{VPS.unlock();VPS.sfx('ui');this.time.delayedCall(10,fn)});return b};
  const go=()=>{this.ttlClose();if(!vpSeen())this.bsOpen(1)};
  this.ttMain=sv?()=>{this.ttlClose();this.resume(sv)}:go;
  if(sv){btn(325,246,'이어하기 ▶',{},this.ttMain);btn(490,246,'새로 시작',{backgroundColor:'#8a80a8'},()=>{this.clearSave();go()});
   A(this.add.text(400,275,'지난 판 Lv.'+sv.plv+' · '+(sv.zi>=3?'보스 앞':sv.zi+'구역'),ST({fontSize:'10px',color:'#8f84aa'})).setOrigin(.5).setDepth(D+1))}
  else btn(400,246,'시작하기 ▶',{fontSize:'18px',padding:{x:30,y:11}},go);
  const sb={fontSize:'12px',color:'#ded4f5',backgroundColor:'#241c38',padding:{x:0,y:7},fixedWidth:92,align:'center'};
  btn(296,312,'게임 방법',sb,()=>this.bsOpen(0));btn(400,312,'설정',sb,()=>this.setOpen());btn(504,312,'기록',sb,()=>this.recList());
  // 오른쪽 위 전체 화면, 아래 판 수·최고 기록·버전
  O.push(this.fsBtn(782,14,D+2));
  let H=[];try{H=JSON.parse(localStorage.getItem('vp_rec')||'[]')}catch(e){}
  if(H.length){const best=H.reduce((a,r)=>Math.max(a,r.t||0),0),end=H.filter(r=>/엔딩/.test(r.e||'')).length;A(this.add.text(16,342,'지난 기록 '+H.length+'판 · 엔딩 '+end+'번 · 가장 오래 '+Math.floor(best/60)+':'+String(best%60).padStart(2,'0'),ST({fontSize:'10px',color:'#7d7299'})).setOrigin(0,.5).setDepth(D+1))}
  A(this.add.text(784,342,window.VP_VER||'',ST({fontSize:'10px',color:'#5e5478'})).setOrigin(1,.5).setDepth(D+1));
  this.ttK=e=>{if(!this.ttO||this.setO||this.bsO||this.rlO)return;if(e.key=='Enter'||e.key==' '){VPS.unlock();this.ttMain()}};this.input.keyboard.on('keydown',this.ttK)}
 ttlClose(){if(!this.ttO)return;this.ttO.forEach(o=>{if(o.scene)o.destroy()});this.ttO=null;if(this.ttK)this.input.keyboard.off('keydown',this.ttK);this.hudVis(true);this.paused=false;this.physics.resume();this.t0=this.time.now}
 // 설정 창
 setOpen(){if(this.setO)return;const O=this.setO=[],A=o=>{O.push(o);return o},D=380,ST2=VPS.ST;
  A(this.add.rectangle(400,180,800,360,0x05030a,.7).setDepth(D).setInteractive());
  const g=A(this.add.graphics().setDepth(D+.1));g.fillStyle(0x16102a,.98).fillRoundedRect(180,34,440,292,14);g.lineStyle(2,0x7a5ab4,1).strokeRoundedRect(180,34,440,292,14);
  A(this.add.text(400,60,'설정',ST({fontSize:'20px',fontStyle:'bold'})).setOrigin(.5).setDepth(D+1));
  const lab=(y,t)=>A(this.add.text(206,y,t,ST({fontSize:'13px',color:'#d9cff0'})).setOrigin(0,.5).setDepth(D+1));
  const pill=(x,y,t,on,fn,w)=>{const b=A(this.add.text(x,y,t,ST({fontSize:w==22?'15px':'12px',fontStyle:'bold',color:on?'#12091f':'#cfc5e8',backgroundColor:on?'#a65cff':'#2a2342',padding:{x:10,y:5},fixedWidth:w||0,align:'center'})).setOrigin(.5).setDepth(D+2).setInteractive({useHandCursor:true}));b.on('pointerdown',()=>{fn();VPS.sfx('ui');this.time.delayedCall(10,()=>{this.setClose();this.setOpen()})});return b};
  const bar=(y,key)=>{const x0=330,w=200,v=ST2[key];g.fillStyle(0x2a2342,1).fillRoundedRect(x0,y-5,w,10,5);g.fillStyle(0xa65cff,1).fillRoundedRect(x0,y-5,Math.max(10,w*v),10,5);
   const z=A(this.add.zone(x0+w/2,y,w+16,28).setDepth(D+2).setInteractive());z.on('pointerdown',P=>{const px=P.x/VZ;ST2[key]=Math.round(Math.max(0,Math.min(1,(px-x0)/w))*10)/10;ST2.mute=0;VPS.save();VPS.apply();VPS.sfx(key=='s'?'hit':'ui');this.time.delayedCall(10,()=>{this.setClose();this.setOpen()})});
   pill(x0-20,y,'−',0,()=>{ST2[key]=Math.max(0,Math.round(ST2[key]*10-1)/10);ST2.mute=0;VPS.save();VPS.apply()},22);pill(x0+w+22,y,'+',0,()=>{ST2[key]=Math.min(1,Math.round(ST2[key]*10+1)/10);ST2.mute=0;VPS.save();VPS.apply()},22);
   A(this.add.text(x0+w+52,y,Math.round(v*100)+'%',ST({fontSize:'11px',color:'#a99fc2'})).setOrigin(0,.5).setDepth(D+1))};
  lab(102,'배경음');bar(102,'m');lab(138,'효과음');bar(138,'s');
  lab(176,'소리');pill(360,176,'켬',!ST2.mute,()=>{ST2.mute=0;VPS.save();VPS.apply()},60);pill(432,176,'끔',!!ST2.mute,()=>{ST2.mute=1;VPS.save();VPS.apply()},60);
  lab(214,'화면 흔들림');const sk=ST2.shk||0;[['켬',0],['약하게',1],['끔',2]].forEach(([t,v],i)=>pill(360+i*72,214,t,sk==v,()=>{ST2.shk=v;VPS.save()},60));
  let q='auto';try{q=localStorage.getItem('vp_q')||'auto'}catch(e){}
  lab(252,'화질');[['선명하게','auto'],['가볍게','lo']].forEach(([t,v],i)=>pill(372+i*96,252,t,q==v,()=>{try{localStorage.setItem('vp_q',v)}catch(e){}},84));
  A(this.add.text(560,252,q==(window.__vpQ0||'auto')?'':'다시 켜면 적용',ST({fontSize:'9px',color:'#ffd27a'})).setOrigin(0,.5).setDepth(D+1));
  const cb=A(this.add.text(400,298,'닫기',ST({fontSize:'14px',fontStyle:'bold',color:'#12091f',backgroundColor:'#a65cff',padding:{x:26,y:7}})).setOrigin(.5).setDepth(D+2).setInteractive({useHandCursor:true}));cb.on('pointerdown',()=>{VPS.sfx('ui');this.time.delayedCall(10,()=>this.setClose())});
  this.setK=e=>{if(e.key=='Escape'&&this.setO){this.setClose()}};this.input.keyboard.on('keydown',this.setK)}
 setClose(){if(!this.setO)return;this.setO.forEach(o=>{if(o.scene)o.destroy()});this.setO=null;if(this.setK)this.input.keyboard.off('keydown',this.setK)}
 // 기록 목록
 recList(){if(this.rlO)return;const O=this.rlO=[],A=o=>{O.push(o);return o},D=380;let H=[];try{H=JSON.parse(localStorage.getItem('vp_rec')||'[]')}catch(e){}
  A(this.add.rectangle(400,180,800,360,0x05030a,.7).setDepth(D).setInteractive());const g=A(this.add.graphics().setDepth(D+.1));g.fillStyle(0x16102a,.98).fillRoundedRect(110,30,580,300,14);g.lineStyle(2,0x7a5ab4,1).strokeRoundedRect(110,30,580,300,14);
  A(this.add.text(400,54,'지난 기록',ST({fontSize:'20px',fontStyle:'bold'})).setOrigin(.5).setDepth(D+1));
  const mm=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  if(!H.length)A(this.add.text(400,170,'아직 끝낸 판이 없다 — 첫 판을 시작해 보자',ST({fontSize:'13px',color:'#a99fc2'})).setOrigin(.5).setDepth(D+1));
  H.slice(0,8).forEach((r,i)=>{const y=88+i*26,d=new Date(r.d||0);g.fillStyle(i%2?0x1d1633:0x221a3c,1).fillRoundedRect(130,y-11,540,22,5);
   A(this.add.text(142,y,(d.getMonth()+1)+'/'+d.getDate(),ST({fontSize:'10px',color:'#7d7299'})).setOrigin(0,.5).setDepth(D+1));
   A(this.add.text(186,y,'「'+(r.ep||'?')+'」',ST({fontSize:'12px',fontStyle:'bold',color:/엔딩/.test(r.e||'')?'#ffd27a':'#e3d9f7'})).setOrigin(0,.5).setDepth(D+1));
   A(this.add.text(360,y,(r.e||'').replace(/\s+/g,' ').slice(0,22),ST({fontSize:'10px',color:'#a99fc2'})).setOrigin(0,.5).setDepth(D+1));
   A(this.add.text(658,y,'Lv.'+(r.lv||1)+' · '+mm(r.t||0),ST({fontSize:'10px',color:'#c8bfe0'})).setOrigin(1,.5).setDepth(D+1))});
  const cb=A(this.add.text(400,306,'닫기',ST({fontSize:'14px',fontStyle:'bold',color:'#12091f',backgroundColor:'#a65cff',padding:{x:26,y:7}})).setOrigin(.5).setDepth(D+2).setInteractive({useHandCursor:true}));cb.on('pointerdown',()=>{VPS.sfx('ui');this.time.delayedCall(10,()=>{O.forEach(o=>{if(o.scene)o.destroy()});this.rlO=null})})}
