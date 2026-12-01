// 장면 녹화 예시: 제목 화면에서 도감 열기. 사용: node tools/test/scenes/dex.js [게임 파일=index.html] → $OUT/scenes
const OUT=process.env.OUT||'/tmp/vp-test';require('fs').mkdirSync(OUT+'/scenes',{recursive:true});
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
const W=ms=>p.waitForTimeout(ms),S=(f,a)=>p.evaluate(f,a);
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoSave=1});
await p.goto('file://'+require('path').resolve(process.argv[2]||'index.html'));await W(4500);await p.screenshot({path:OUT+'/scenes/dex_title.png'});
await p.mouse.click(348,312);await W(600);await p.screenshot({path:OUT+'/scenes/dex0.png'});await p.mouse.click(745,30);await W(300);
// 판을 조금 해서 기록이 쌓이는지
await p.mouse.click(400,246);await W(800);await p.mouse.click(400,338);await W(700);await p.mouse.click(400,338);await W(1200);
await S(()=>{const s=GAME.scene.scenes[0];for(const r of s.lv.rooms.slice(0,6))s.enter(r);const r=s.cur;s.ecoNote('kha','fl',300,200);s.ecoNote('fu','h',300,200);const m=s.cur.en.find(e=>e.on);if(m)s.kill(m);VPDEX.save()});await W(500);
const d=await S(()=>JSON.parse(localStorage.getItem('vp_dex')));console.log(JSON.stringify(d));
await p.reload();await W(4500);await p.mouse.click(348,312);await W(600);await p.screenshot({path:OUT+'/scenes/dex1.png'});
console.log(errs);await b.close()})();
