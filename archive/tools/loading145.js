const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoSave=1});
await p.goto('file:///home/claude/play/game145.html',{waitUntil:'domcontentloaded'});await p.waitForTimeout(150);await p.screenshot({path:'audit/ld0.png'});
await p.waitForTimeout(4000);console.log('ld left:',await p.evaluate(()=>!!document.getElementById('ld')),await p.evaluate(()=>document.querySelector('link[rel=icon]').href.length));await p.screenshot({path:'audit/ld1.png'});
// 엔진 차단 시
const p2=await b.newPage({viewport:{width:800,height:360}});await p2.route('**/phaser.min.js',r=>r.abort());await p2.goto('file:///home/claude/play/game145.html');await p2.waitForTimeout(1500);await p2.screenshot({path:'audit/ld_fail.png'});
console.log(errs);await b.close()})();
