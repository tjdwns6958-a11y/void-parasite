const {chromium}=require('playwright');
// 렌더 배율(VZ)별 한 프레임 비용 측정 — 발열 개선 전후 비교용(IMP-01).
// 사용: node tools/test/perf.js [게임 파일=index.html] [배율 목록=1,2,3]
// 주의: 헤드리스는 소프트웨어 GL이라 '절대 시간'이 아니라 배율 사이의 상대 비교로만 본다. 실제 발열은 폰에서 개발자가 확인.
const GF=require('path').resolve(process.argv[2]||'index.html');const ZS=(process.argv[3]||'1,2,3').split(',').map(Number);
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});
for(const Z of ZS){
 const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(z=>{window.__vpZ=z;window.__vpNoSave=1;window.__vpNoTitle=1;},Z);
 await p.goto('file://'+GF);await p.waitForTimeout(4500);await p.mouse.click(400,338);await p.waitForTimeout(800);await p.mouse.click(400,338);await p.waitForTimeout(1500);
 await p.evaluate(()=>{const s=GAME.scene.scenes[0];if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};
  window.__st=[];const L=GAME.loop,cb=L.callback;L.callback=function(t,d){const a=performance.now();cb.call(this,t,d);window.__st.push(performance.now()-a)}});
 await p.waitForTimeout(8000);
 const r=await p.evaluate(()=>{const a=window.__st.slice(10).sort((x,y)=>x-y);const n=a.length;const s=GAME.scene.scenes[0];
  const objs=s.children.list.length, gfx=s.children.list.filter(o=>o.type==='Graphics').length;
  return {frames:n,avg:+(a.reduce((x,y)=>x+y,0)/n).toFixed(2),p50:+a[n>>1].toFixed(2),p95:+a[Math.floor(n*.95)].toFixed(2),canvas:GAME.canvas.width+'x'+GAME.canvas.height,renderer:GAME.renderer.type==2?'WebGL':'Canvas',objs,gfx}});
 console.log('VZ',Z,JSON.stringify(r),errs.length?errs:'');await p.close()}
await b.close()})();
