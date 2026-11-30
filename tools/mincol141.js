const {chromium}=require('playwright');const GF=process.argv[2]||'game141.html',TAG=process.argv[3]||'m';
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
await p.addInitScript(()=>{window.__vpNoTree=1;window.__vpNoSave=1;window.__vpZ=1;let a=7;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
await p.goto('file:///home/claude/play/'+GF);await p.waitForFunction(()=>window.GAME&&GAME.scene.getScene('G')&&GAME.scene.getScene('G').pl,null,{timeout:30000});await p.waitForTimeout(1200);await p.mouse.click(400,338);await p.waitForTimeout(400);await p.mouse.click(400,338);await p.waitForTimeout(600);
await p.evaluate(()=>{const G=GAME,s=G.scene.getScene('G');if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};G.loop.sleep();s.tweens.getDelta=function(){return 16.667*this.timeScale};window.__T=performance.now();window.STEP=n=>{for(let i=0;i<n;i++){__T+=16.667;G.step(__T,16.667)}}});
// 여러 층을 돌며 (그림 종류, 뒤집힘) 조합마다 하나씩
const cases=[];for(let lv=0;lv<6&&cases.length<4;lv++){const got=await p.evaluate(()=>{const s=GAME.scene.getScene('G');const out=[];s.lv.rooms.forEach((r,ri)=>{if(r===s.lv.start)return;for(const o of r.obs)if(o[2]==2&&o[0]==o[5]&&o[1]==o[6])out.push([ri,o[3]%2,o[3]%3==1?1:0])});return out});
 for(const c of got){const key=c[1]+'_'+c[2];if(!cases.some(x=>x.key==key)){cases.push({key,ri:c[0],lv});}}
 if(cases.length<4){await p.evaluate(()=>{const s=GAME.scene.getScene('G');s.lvN=(s.lvN||1);try{s.next?s.next():s.nextLv()}catch(e){}STEP(60)});}
 break}
console.log(JSON.stringify(cases));
for(const cs of cases){const info=await p.evaluate(ri=>{const s=GAME.scene.getScene('G');const a=s.lv.rooms[ri];a.en=[];a.food=[];s.enter(a);const o=a.obs.find(o=>o[2]==2&&o[0]==o[5]&&o[1]==o[6]);window.__o=o;const T=40;window.__c=[(o[5]+1)*T,(o[6]+2)*T];const f=typeof v141Foot=='function'?v141Foot(o):[__c[0],__c[1]-40,40,40];window.__f=f;return {o,f}},cs.ri);
 const res=[];const [fx,fy,hw,hh]=info.f;const dirs=[['L',-hw-40,0,'RIGHT'],['R',hw+40,0,'LEFT'],['D',0,hh+40,'UP'],['U',0,-hh-60,'DOWN']];
 for(const [n,ox,oy,key] of dirs){const r=await p.evaluate(([ox,oy,key])=>{const s=GAME.scene.getScene('G');const [fx,fy]=__f;s.pl.body.reset(fx+ox,fy+oy);s.pl.setVelocity(0,0);for(const k of['LEFT','RIGHT','UP','DOWN'])s.k[k].isDown=false;s.k[key].isDown=true;STEP(80);s.k[key].isDown=false;STEP(2);return [Math.round(s.pl.x),Math.round(s.pl.y)]},[ox,oy,key]);res.push([n,...r])}
 // 플레이어를 앞쪽(아래) 멈춘 자리에 세워 두고 찍기
 await p.evaluate(([res])=>{const s=GAME.scene.getScene('G');const d=res.find(r=>r[0]=='D');s.pl.body.reset(d[1],d[2]);const g=s.add.graphics().setDepth(200);const [fx,fy,hw,hh]=__f;g.lineStyle(1,0xff4040,1).strokeRect(fx-hw,fy-hh,hw*2,hh*2);for(const r of res)g.fillStyle(0x40ff80,1).fillCircle(r[1],r[2],2);window.__g=g;STEP(2)},[res]);
 const c=await p.evaluate(()=>__c);await p.screenshot({path:`k141/${TAG}_${cs.key}.png`,clip:{x:Math.max(0,c[0]-110),y:Math.max(0,c[1]-140),width:220,height:200}});
 await p.evaluate(()=>{__g.destroy()});console.log(cs.key,JSON.stringify(info.f),JSON.stringify(res))}
console.log(errs);await b.close()})();
