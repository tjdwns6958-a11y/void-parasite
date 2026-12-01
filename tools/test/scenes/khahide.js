// 장면 녹화 예시: 낫그늘 숨기·매복 장면을 프레임 단위로 찍음. 사용: node tools/test/scenes/khahide.js [게임 파일=index.html] [태그=h] → $OUT/scenes
const OUT=process.env.OUT||'/tmp/vp-test';require('fs').mkdirSync(OUT+'/scenes',{recursive:true});
const {chromium}=require('playwright');const GF=process.argv[2]||'index.html',TAG=process.argv[3]||'h';
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
await p.addInitScript(()=>{window.__vpNoTree=1;window.__vpNoSave=1;window.__vpZ=1;let a=31;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
await p.goto('file://'+require('path').resolve(GF));await p.waitForFunction(()=>window.GAME&&GAME.scene.getScene('G')&&GAME.scene.getScene('G').pl,null,{timeout:30000});await p.waitForTimeout(1200);await p.mouse.click(400,338);await p.waitForTimeout(400);await p.mouse.click(400,338);await p.waitForTimeout(600);
const info=await p.evaluate(()=>{const G=GAME,s=G.scene.getScene('G');if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};G.loop.sleep();s.tweens.getDelta=function(){return 16.667*this.timeScale};window.__T=performance.now();window.STEP=n=>{for(let i=0;i<n;i++){__T+=16.667;G.step(__T,16.667)}};
 const a=s.lv.rooms.find(r=>r!==s.lv.start&&r.obs.filter(o=>o[2]==0).length>=4)||s.lv.rooms[1];a.en=[{st:'idle',t:0,cd:0,hit:0,on:1,avz:1,x:400,y:180,hp:40,hg:60,skn:.1}];a.food=[];s.enter(a);
 const m=s.cur.en[0];m.v140=1;let best=null;for(let k=0;k<30;k++){const h=s.khaSpot(m);if(h&&h.x>200&&h.x<600&&h.y>120&&h.y<260){best=h;break}}const h=best||s.khaSpot(m);m.x=h.x;m.y=h.y;m.hs=h;m.st='hide';m.rr=h.a;m.hf=h.a;s.khaHide(m,1);m.tm=99;window.__m=m;window.__h=h;
 window.__S=((Math.sin(h.a+1.3)<0)==(h.y>180))?1:-1;window.__ang=h.a+__S*1.3;s.pl.body.reset(h.x+Math.cos(__ang)*200,h.y+Math.sin(__ang)*200);STEP(20);return {h:[Math.round(h.x),Math.round(h.y),+h.a.toFixed(2)]}});
const L=[];for(let i=0;i<150;i++){const st=await p.evaluate(i=>{const s=GAME.scene.getScene('G'),m=__m,h=__h;
  // 0~40: 200→130으로 다가옴(옆에서), 40~100: 반지름 130으로 뒤쪽까지 돌아감, 100~: 뒤에서 105까지 다가가 멈춤
  let r,ang;if(i<40){r=200-70*i/40;ang=__ang}else if(i<100){r=130;ang=__ang+__S*(Math.PI-1.3+.2)*(i-40)/60}else{r=Math.max(100,130-(i-100)*2);ang=__ang+__S*(Math.PI-1.1)}
  const k=s.k;const tx=h.x+Math.cos(ang)*r,ty=h.y+Math.sin(ang)*r,ex=tx-s.pl.x,ey=ty-s.pl.y,go=m.st=='hide';k.LEFT.isDown=go&&ex<-3;k.RIGHT.isDown=go&&ex>3;k.UP.isDown=go&&ey<-3;k.DOWN.isDown=go&&ey>3;
  STEP(3);const dx=s.pl.x-m.x,dy=s.pl.y-m.y;return m.st+(m.hid?'*':'')+':'+Math.round(Math.hypot(dx,dy))+':sn'+(m.sn||0).toFixed(1)+':hf'+(m.hf||0).toFixed(1)+(m.pv>0?':PIV':'')+(m.twk?':tw':'')+':v'+Math.round(Math.hypot(s.vx||0,s.vy||0))},i);L.push(st);
 await p.screenshot({path:`${OUT}/scenes/${TAG}_${String(i).padStart(3,'0')}.png`})}
console.log(JSON.stringify(info));console.log(L.join(' '));console.log(errs);await b.close()})();
