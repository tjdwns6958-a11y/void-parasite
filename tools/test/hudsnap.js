// HUD 그리기 결과 스냅숏: 게임 루프를 멈춘 채 방·상태를 바꿔 가며 hud()를 한 번씩 불러, 그리기 명령(gfx·gL·gR)과 화면 글자를 통째로 기록한다.
// 시간·난수를 고정하므로 같은 코드면 결과가 글자 그대로 같다 → 정리 전후 HUD가 달라졌는지 비교(compare.sh). 사용: node tools/test/hudsnap.js [게임 파일=index.html]
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
const W=ms=>p.waitForTimeout(ms);
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoTitle=1;window.__vpNoSave=1;let a=7919*13;window.__seed=n=>{a=7919*n};Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
await p.goto('file://'+require('path').resolve(process.argv[2]||'index.html'));await W(4500);await p.mouse.click(400,338);await W(800);await p.mouse.click(400,338);await W(1500);
const out=await p.evaluate(raw=>{window.__raw=raw;
  const s=GAME.scene.scenes[0];GAME.loop.sleep();s.hint&&s.hint.destroy();
  const snap=()=>{const gs=['gfx','gL','gR'].map(k=>s[k]&&s[k].commandBuffer?JSON.stringify(s[k].commandBuffer.map(x=>typeof x=='number'?Math.round(x*1000)/1000:x)):'-');
    const tx=s.children.list.filter(o=>o.type=='Text').map(o=>[o.text,Math.round(o.x),Math.round(o.y),o.visible?1:0,Math.round((o.alpha||0)*100)]);
    return {raw:window.__raw?['gfx','gL','gR'].map(k=>s[k].commandBuffer.map(x=>typeof x=='number'?Math.round(x*1000)/1000:x)):undefined,gs:gs.map(x=>x.length+':'+x.split('').reduce((h,c)=>(h*31+c.charCodeAt(0))|0,7)),tx}};
  const res=[];
  const states=[{},{en:12},{lin:{p:3,c:0,v:0}},{lin:{p:0,c:3,v:0}},{lin:{p:0,c:0,v:3},en:40}];
  const keep={en:s.en,lin:{...s.lin}};
  for(let pass=0;pass<2;pass++)for(let i=0;i<s.lv.rooms.length;i++){
    for(let k=0;k<states.length;k++){
      window.__seed(100+i*10+k);
      s.en=keep.en;s.lin={...keep.lin};
      s.inv=1e9;s.enter(s.lv.rooms[i]);s.pl.body.reset(400,330);s.vx=0;s.vy=0;s.jx=0;s.jy=0;s.hA={L:1,R:1};s.bA=null;s.slowMo=0;
      if(states[k].en)s.en=states[k].en;if(states[k].lin)s.lin={...states[k].lin};
      s.time.now=50000+i*100+k;
      try{for(let z=0;z<80;z++)s.hud();if(pass==1)res.push([i,k,snap()])}catch(e){if(pass==1)res.push([i,k,'ERR '+e.message.slice(0,80)])}
    }}
  return res},process.env.RAW==='1');
console.log(JSON.stringify(out));console.log('hudsnap',out.length,'errs',errs.length?JSON.stringify(errs):'[]');await b.close()})();
