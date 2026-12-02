// 보스·몬스터 AI 시뮬레이션: 코드 플레이로 보스 방에 들어간 뒤 게임 루프를 멈추고, 시간과 난수를 고정한 채 update를 직접 N번 부른다.
// 일정 간격마다 보스·몬스터·플레이어 상태를 기록 → 같은 코드면 글자 그대로 같다(정리 전후 AI가 달라졌는지 비교: compare.sh).
// 흐름 시험(flow.js)은 보스 체력을 0으로 만들어 AI를 안 돌리므로 이 시험이 보스 AI를 본다. 사용: node tools/test/aisim.js [게임 파일=index.html] [보스 p|c|v|sw=c] [걸음=2400]
const {chromium}=require('playwright');
const GF=process.argv[2]||'index.html',B=process.argv[3]||'c',N=+(process.argv[4]||2400);
const CFG={p:{p:3,c:0,v:0},c:{p:0,c:3,v:0},v:{p:0,c:0,v:3},sw:{p:3,c:3,v:3}};
(async()=>{const br=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const pg=await br.newPage({viewport:{width:800,height:360}});const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));
await pg.addInitScript(([b,cfg])=>{window.__vpZ=1;window.__vpNoSave=1;window.__vpNoTitle=1;window.__vpCodeQ={b,p:cfg.p,c:cfg.c,v:cfg.v,lv:b=='sw'?14:9};let a=7919*17;window.__seed=n=>{a=7919*n};Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},[B,CFG[B]]);
await pg.goto('file://'+require('path').resolve(GF));await pg.waitForFunction(()=>{const s=window.GAME&&GAME.scene.scenes[0];return s&&(s.mbOn||s.boss)&&s.cur},null,{polling:'raf',timeout:60000});   // 보스 방에 들어가자마자(실제 시간 전투가 거의 진행되기 전에) 멈춘다
const out=await pg.evaluate(async ([N,Q])=>{
  const s=GAME.scene.scenes[0];GAME.loop.sleep();window.__seed(1);
  for(const q of s.mbb||[])q.o&&q.o.destroy&&q.o.destroy();s.mbb=[];s.tel=[];s.eprj=[];   // 멈추기 전 실제 시간 동안 쌓인 발사체·예고 제거
  s.time.now=1000;s.codeRun(Q);   // 멈춘 뒤 보스 방에 다시 들어가 시작 상태를 고정(루프를 멈추기 전 프레임 수에 따른 차이 제거)
  const R=x=>typeof x=='number'?Math.round(x*100)/100:x;
  const snap=()=>{const ms=(s.cur&&s.cur.en||[]).filter(e=>e.on).map(e=>[e.k,e.st,e.ph,R(e.hp),R(e.x),R(e.y),R(e.tm)]);
    return JSON.stringify({ms,pl:[R(s.pl.x),R(s.pl.y)],en:R(s.en),mbb:(s.mbb||[]).length,tel:(s.tel||[]).length,boss:!!s.boss,cine:!!s.cine,over:!!s.over,mbOn:s.mbOn||null,rec:s.rec&&s.rec.mb?1:0})};
  const log=[];let t=s.time.now||1000;
  for(let i=0;i<N;i++){
    t+=16.7;s.time.now=t;
    if(!s.over)s.en=s.emax;                       // 죽지 않게(보스 공격은 그대로 처리됨)
    if(i==900||i==1500){for(const m of s.cur.en)if(m.on&&(m.mb||m.k=='sw'))m.hp=Math.max(1,m.mh*(i==900?0.45:0.14))}  // 후반 페이즈로
    const px=400+Math.round(Math.sin(i/80)*140),py=210+Math.round(Math.cos(i/110)*60);
    if(s.pl&&s.pl.body&&!s.cine)s.pl.body.reset(px,py);
    try{s.update(t,16.7)}catch(e){log.push('ERR '+i+' '+e.message.slice(0,100));break}
    if(i%40==0)log.push(i+' '+snap());
  }
  return log},[N,{b:B,p:CFG[B].p,c:CFG[B].c,v:CFG[B].v,lv:B=='sw'?14:9}]);
console.log(out.join('\n'));console.log('aisim',B,N,'errs',JSON.stringify(errs));await br.close()})();
