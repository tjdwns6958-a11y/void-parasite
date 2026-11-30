  case 'hide':{const h=m.hs;
   if(!h||!this.cur.obs.length){m.st='idle';break}
   if(!m.hid){const hd=Math.hypot(h.x-m.x,h.y-m.y);if(hd>5){m.hb=(m.hb??.3)-dt;if(m.hb<-(m.hbp||.25)){m.hb=.35+Math.random()*.4;m.hbp=.12+Math.random()*.28}const go=m.hb>0;this.steer(m,Math.atan2(h.y-m.y,h.x-m.x),go?(hd<40?58:74)*Math.min(1,.45+m.hb*3):0,dt);face=Math.atan2(h.y-m.y,h.x-m.x);tr=go?8:3;if(m.tm<-7){m.st='idle';m.hs=null}break}this.khaHide(m,1);m.tm=8+Math.random()*10;m.hf=h.a;m.rr=m.rr??h.a}
   if(m.heal){m.hp=Math.min(m.mh||E.hp,m.hp+3*dt);m.lhp=m.hp;if(m.hp>=(m.mh||E.hp)*.7)m.heal=0}
   // 몸은 틈 바깥을 향해 고정 — 돌리지 않음. 진동을 느끼면: 눈이 계속 빛나고, 몸을 낮추고, 다리를 움찔
   const sense=d<165&&(mov||d<80);m.sn=sense?(m.sn||0)+dt:Math.max(0,(m.sn||0)-dt*.5);
   // 뒤쪽(시야 밖)에서 다가오면 한 번 홱 돌아섬(짧고 빠르게), 그 뒤엔 다시 고정
   // 단, 바위 쪽으로는 고개를 돌리지 않음(틈 바깥 ±35° 안에서만), 한 번 돈 뒤 2.5초는 그대로
   m.pcd=(m.pcd||0)-dt;if(sense&&d<125&&m.pcd<=0&&!(m.pv>0)&&Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(dy,dx)-m.hf))>1.6){const ta=h.a+Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(Math.atan2(dy,dx)-h.a),-.6,.6);if(Math.abs(Phaser.Math.Angle.Wrap(ta-m.hf))>.4){m.hf=ta;m.pv=.28;m.pcd=2.5}}
   if(m.pv>0){m.pv-=dt;face=m.hf;tr=11;m.wph=(m.wph||0)+dt*14}else{face=m.hf;tr=11}
   if(sense){sy=.95;m.tw2=(m.tw2??.8)-dt;if(m.tw2<=0){m.tw2=.6+Math.random()*.7;m.tw=.12}}else if(Math.random()<dt*.12)m.tw=.12;
   if(m.tw>0){m.tw-=dt;m.twk=1}else m.twk=0;
   // 눈: 느낄 때는 계속, 아닐 때는 가끔 반짝
   if(!m.eyeG||!m.eyeG.scene){m.eyeG=this.add.graphics();this.dec.push(m.eyeG)}m.eyeG.setDepth((s?s.depth:9)+.01);
   m.gl=(m.gl??(2+Math.random()*3))-dt;let ea=sense?.85:0;if(!sense&&m.gl<=0){m.gl=2.5+Math.random()*3.5;m.gk=.45}if(m.gk>0){m.gk-=dt;ea=Math.max(ea,Math.sin(Math.PI*(1-m.gk/.45))*.9)}
   {const a=m.rr||0,hx=m.x+Math.cos(a)*15,hy=m.y+Math.sin(a)*15,px=-Math.sin(a),py=Math.cos(a);m.eyeG.clear();if(ea>.02){m.eyeG.fillStyle(0xffa040,ea);for(const k of[-1,1])m.eyeG.fillRect(hx+px*k*2.5-1,hy+py*k*2.5-1,2,2)}}
   // 덮치기: 가까우면 / 가까이서 오래 머물면
   if(!m.heal&&((d<78&&m.cd<=0)||(d<115&&m.sn>2.2&&m.cd<=0))){this.khaHide(m,0);if(m.eyeG){m.eyeG.destroy();m.eyeG=null}m.st='ambush';m.tm=.3;m.ph=0;m.lx=p.x+(this.vx||0)*.15;m.ly=p.y+(this.vy||0)*.15;s.setTint(0xff7070);break}
   // 배고프면 먹이 사냥
   if(hg<40&&!m.heal){let b=null,bd=150;for(const f of this.cur.food)if(f.on&&f.spr&&(f.t=='s'||f.t=='l'||f.t=='h')){const q=Math.hypot(f.x-m.x,f.y-m.y);if(q<bd){bd=q;b=f}}if(b){this.khaHide(m,0);if(m.eyeG){m.eyeG.destroy();m.eyeG=null}m.st='hunt';m.prey=b;m.tm=8;break}}
   // 오래 숨어 있었고 주변이 조용하면 나와서 돌아다님
   if(m.tm<=0&&d>200&&!m.heal){this.khaHide(m,0);if(m.eyeG){m.eyeG.destroy();m.eyeG=null}m.st='idle';m.tm=0;m.bn=0}
   break}
