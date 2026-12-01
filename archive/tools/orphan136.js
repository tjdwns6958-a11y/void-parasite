// 전체 플레이 봇을 돌리며 '주인 없는 몬스터 그림'을 찾는다
const {chromium}=require('playwright');const LIN=process.argv[2]||'c',SEED=+process.argv[3]||1,GF=process.argv[4]||'game135.html';
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.addInitScript(sd=>{window.__vpNoTree=1;window.__vpNoSave=1;let a=sd*7919;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},SEED);
await p.goto('file:///home/claude/play/'+GF);await p.waitForFunction(()=>window.GAME&&GAME.scene.getScene('G')&&GAME.scene.getScene('G').pl,null,{timeout:30000});await p.waitForTimeout(600);await p.addScriptTag({path:'/home/claude/play/bot.js'});await p.addScriptTag({path:'/home/claude/play/fullbot.js'});
await p.evaluate(LIN=>{botInstall({exitAfter:200,guide:1,lin:LIN});BOTSTAT.on=true;fullInstall({endPick:'x',assist:1});GAME.__vpNoDog=1;
 window.ORPH=[];window.orph=()=>{const s=GAME.scene.getScene('G');if(s.boss||s.mbOn)return;const own=new Set();for(const e of s.cur.en){if(e.spr)own.add(e.spr);(e.sg||[]).forEach(o=>own.add(o))}for(const f of s.cur.food)if(f.spr)own.add(f.spr);
  const MK=/^(kha|rek|mound|gna|lmp|spn|qn|wd|vdl|lsp)/;for(const o of s.children.list){if(o.type!='Image'||!o.texture||!o.visible||o.alpha<.2)continue;const k=o.texture.key;if(!MK.test(k)||own.has(o))continue;if(o.tintTopLeft!==0xffffff&&o.isTinted)continue; // 사체(회색 틴트)는 제외
   ORPH.push({t:+BOTSTAT.t.toFixed(0),k,x:Math.round(o.x),y:Math.round(o.y),d:o.depth,room:s.cur.r+','+s.cur.c})}}},LIN);
let shot=0;for(let i=0;i<300;i++){const r=await p.evaluate(()=>{const o=ff(3,0);orph();return {t:o.t,over:o.over,n:ORPH.length,last:ORPH[ORPH.length-1]}});
 if(r.n>0&&shot<3){await p.evaluate(()=>snap());await p.screenshot({path:`orph_${LIN}${SEED}_${shot++}.png`});console.log('ORPHAN',JSON.stringify(r.last))}
 if(r.over||+r.t>900)break}
const R=await p.evaluate(()=>({n:ORPH.length,first:ORPH.slice(0,8),kinds:[...new Set(ORPH.map(o=>o.k))]}));console.log(LIN,SEED,JSON.stringify(R),errs);await b.close()})();
