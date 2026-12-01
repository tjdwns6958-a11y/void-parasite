// 장면 녹화 예시: 개체 겹침 점검 스크린샷. 사용: node tools/test/scenes/overlap.js [게임 파일=index.html] → $OUT/scenes
const OUT=process.env.OUT||'/tmp/vp-test';require('fs').mkdirSync(OUT+'/scenes',{recursive:true});
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoSave=1;window.__vpNoTitle=1});
await p.goto('file://'+require('path').resolve(process.argv[2]||'index.html'));await p.waitForTimeout(4000);await p.mouse.click(400,338);await p.waitForTimeout(800);await p.mouse.click(400,338);await p.waitForTimeout(1500);
await p.evaluate(()=>{const s=GAME.scene.scenes[0];const r=s.lv.rooms.find(r=>r!==s.lv.start&&r.en.length>=3&&r.tr);s.enter(r);s.pl.body.reset(400,300);const e=s.cur.en.find(e=>e.on);s.ecoNote('lmp','fl',e?e.x:300,60);r.eh={'kha>fs':2,'fl>fs':1};});
await p.waitForTimeout(700);await p.screenshot({path:OUT+'/scenes/ovl.png',clip:{x:150,y:0,width:500,height:130}});console.log(errs);await b.close()})();
