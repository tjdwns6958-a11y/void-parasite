// 전체 게임 자동 플레이: 1구역 → (특수 퀘스트 · 중간 보스) → 2구역 → 최종 보스 → 엔딩
// 사용: [GAME=index.html] [OUT=/tmp/vp-test] [ASSIST=1] node tools/test/fullx.js <태그> <계통 p|c|v> <판수> [시드 시작] [렌더 간격 프레임]
// 멈춤 감시: JS 오류 · 루프 오류(vpErr) · 페이지 충돌 · 같은 자리에 오래 머묾 · 연출/진화창이 안 끝남 · 너무 긴 전투
const {chromium}=require('playwright');const fs=require('fs');
const [tag='full',LIN='p',N='1',SEED='1',RE='4',EXIT='200']=process.argv.slice(2);const OUT=(process.env.OUT||'/tmp/vp-test')+'/rounds',GAMEF=require('path').resolve(process.env.GAME||'index.html');fs.mkdirSync(OUT+'/'+tag,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--enable-precise-memory-info']});
 for(let r=0;r<+N;r++){const seed=+SEED+r,p=await b.newPage({viewport:{width:800,height:360}});const errs=[];let crash=0;
  p.on('pageerror',e=>errs.push('JS '+e.message+' @'+((e.stack||'').split('\n')[1]||'').trim()));p.on('console',m=>{if(m.type()=='error'&&errs.length<12)errs.push('C '+m.text().split('\n').slice(0,2).join(' ').slice(0,220))});p.on('crash',()=>crash=1);
  await p.addInitScript(sd=>{window.__vpNoTree=1;window.__vpNoSave=1;let a=sd*7919;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},seed);
  await p.goto('file://'+GAMEF);await p.waitForFunction(()=>window.GAME&&GAME.scene.getScene('G')&&GAME.scene.getScene('G').pl,null,{timeout:30000});await p.waitForTimeout(600);await p.addScriptTag({path:__dirname+'/bot.js'});await p.addScriptTag({path:__dirname+'/fullbot.js'});
  await p.evaluate(([LIN,EXIT,pick,AS])=>{botInstall({exitAfter:+EXIT,guide:1,lin:LIN});BOTSTAT.on=true;fullInstall({endPick:pick,assist:AS});GAME.__vpNoDog=1},[LIN,EXIT,r%2?'밖으로 나간다':'공허에 남는다',+(process.env.ASSIST||0)]);
  const t0=Date.now(),mon=[],flags=[],FBX={};let last=null,sig=null,sigT=0,cineT=0,moltT=0,shot=0,res='timeout';
  for(let i=0;i<520;i++){let st;try{st=await p.evaluate(([re])=>{const o=ff(5,+re);const s=GAME.scene.getScene('G'),S=BOTSTAT,pm=performance.memory;
     return {...o,zi:s.zi||1,room:s.cur?s.cur.r+','+s.cur.c:'',x:Math.round(s.pl.x),y:Math.round(s.pl.y),en:Math.round(s.en),emax:s.emax,lv:s.plv,lin:Object.entries(s.lin||{}).map(([a,b])=>a+b).join(''),mb:s.mbOn||'',mbRO:s.mbRO||0,sw:!!s.swOn,swph:s.swOn?s.swOn.ph:0,swhp:s.swOn?Math.round(s.swOn.hp/s.swOn.mh*100):'',cine:!!s.cine,molt:!!s.molt,tr:!!s.tr,mode:S.mode,
      ch:s.children.list.length,tx:Object.keys(GAME.textures.list).length,tw:s.tweens.getTweens().length,te:s.time._active.length+s.time._pendingInsertion.length,heap:pm?Math.round(pm.usedJSHeapSize/1e6):0,err:document.getElementById('vpErrBox')?.textContent?.slice(0,160)||'',ev:FB.ev.length,chose:FB.chose||'',endT:FB.endT!=null}},[RE])}
   catch(e){errs.push('EVAL '+e.message.slice(0,160));res=crash?'crash':'eval-error';break}
   last=st;const t=+st.t;
   if(i%12==0)mon.push([Math.round(t),st.zi,st.lv,st.lin,st.ch,st.tx,st.tw,st.te,st.heap]);
   // 멈춤 감시
   const sg=[st.zi,st.room,st.lv,st.lin,st.mb,st.sw].join('|');if(sg!==sig){sig=sg;sigT=t}else if(t-sigT>120&&!st.over&&!st.sw&&!st.mb&&!st.cine){const a=await p.evaluate(()=>{const s=GAME.scene.getScene('G'),S=BOTSTAT;const info=`방${s.cur.r},${s.cur.c} (${Math.round(s.pl.x)},${Math.round(s.pl.y)}) ${S.mode} pts${s.moltPts?s.moltPts():'?'} 탈피가능${['p','c','v'].filter(k=>s.nodeOk&&s.nodeOk(k)).join('')}`;
    const ok=['p','c','v'].filter(k=>s.nodeOk&&s.nodeOk(k));if(ok.length&&s.moltPts&&s.moltPts()>=3&&s.moltSafe&&s.moltSafe()){s.moltOpen();if(s.molt){const pr=S.pickK&&S.pickK();s.molt.sel=ok.includes(pr)?pr:ok[0];s.moltDone(1)}return '탈피 '+info}
    const lim=(s.zi||1)>=2?5:3;if(s.lv.exit&&(s.molts||0)>=lim&&!s.mq){s.enter(s.lv.exit);for(let k=0;k<120;k++){s.pl.body.reset(400,180);s.pl.setVelocity(0,0);window.__T+=16.667;GAME.scene.update(window.__T,16.667)}return '출구로 '+info}
    const D={N:[-1,0],S:[1,0],W:[0,-1],E:[0,1]},nb=Object.keys(D).filter(k=>s.cur.d[k]).map(k=>s.lv.at(s.cur.r+D[k][0],s.cur.c+D[k][1])).filter(Boolean);if(nb.length){const b=nb[Math.floor(Math.random()*nb.length)];s.enter(b);s.pl.body.reset(400,180);s.pl.setVelocity(0,0);return '옆 방으로 '+info}return '그대로 '+info});
   (FBX.ast=FBX.ast||[]).push(`${Math.round(t)}초 봇 보조: ${a}`);sigT=t}
   if(st.cine){cineT+=5;if(cineT>20){flags.push(`${Math.round(t)}초: 연출이 20초 넘게 안 끝남`);cineT=-1e9}}else cineT=0;
   if(st.molt){moltT+=5;if(moltT>20){flags.push(`${Math.round(t)}초: 진화 창이 안 닫힘`);moltT=-1e9}}else moltT=0;
   if(st.err&&!flags.some(f=>f.includes('오류 표시')))flags.push(`${Math.round(t)}초: 오류 표시 — ${st.err}`);
   if((i%24==12)&&shot<14){await p.evaluate(()=>{const s=GAME.scene.getScene('G');s.children.list.forEach(o=>{})}).catch(()=>{});await p.evaluate(()=>snap()).catch(()=>{});await p.screenshot({path:`${OUT}/${tag}/${LIN}${seed}_${String(shot++).padStart(2,'0')}_t${Math.round(t)}.png`}).catch(()=>{})}
   if(st.chose){await p.evaluate(()=>ff(3,1)).catch(()=>{});await p.screenshot({path:`${OUT}/${tag}/${LIN}${seed}_end.png`}).catch(()=>{});res='ending';break}
   if(st.over&&!st.endT){res='dead';break}
   if(t>2500){flags.push("42분 넘게 안 끝남");break}}
  const F=await p.evaluate(()=>{const g=GAME.scene.getScene('G');return {ev:FB.ev,mb:FB.mb,sw:FB.sw,stats:stats(),chose:FB.chose||null,eco:Object.keys(g.ecoSeen||{}),ecoN:g.ecoN||0,ecoOff:g.ecoSt||{}}}).catch(e=>({err:e.message}));
  const out={tag,lin:LIN,seed,res,wall:Math.round((Date.now()-t0)/1000),t:last&&+last.t,lv:last&&last.lv,linEnd:last&&last.lin,ended:F.stats&&F.stats.ended,ev:F.ev,mb:F.mb&&{k:F.mb.k,win:!!F.mb.win,time:F.mb.time,minE:+(F.mb.minE||0).toFixed(2)},sw:F.sw&&{win:!!F.sw.win,time:F.sw.time,ph2:F.sw.ph2,minE:+(F.sw.minE||0).toFixed(2),hp:last&&last.swhp},dmgTop:F.stats&&Object.entries(F.stats.dmg).sort((a,b)=>b[1]-a[1]).slice(0,5),flags,eco:F.eco,ecoN:F.ecoN,ecoOff:F.ecoOff,assist:FBX.ast||[],errs:errs.slice(0,8),mon:mon.slice(-1)[0],monMax:mon.reduce((a,m)=>[Math.max(a[0],m[4]),Math.max(a[1],m[5]),Math.max(a[2],m[6]),Math.max(a[3],m[7]),Math.max(a[4],m[8])],[0,0,0,0,0])};
  fs.writeFileSync(`${OUT}/${tag}/${LIN}${seed}.json`,JSON.stringify({...out,monAll:mon},null,1));console.log(JSON.stringify(out));await p.close()}
 await b.close()})();
