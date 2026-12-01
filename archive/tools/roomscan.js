// 방 16개를 차례로 들어가 보며 오류·그림 누락 확인. 사용: node tools/roomscan.js gameNNN.html (게임 사본은 /home/claude/play/ 아래)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
const W=ms=>p.waitForTimeout(ms);const S=(f,a)=>p.evaluate(f,a);
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoTitle=1;window.__vpNoSave=1});
await p.goto('file:///home/claude/play/'+(process.argv[2]||'game.html'));await W(4500);await p.mouse.click(400,338);await W(800);await p.mouse.click(400,338);await W(1500);
const ks={};let lmp=0;
for(let i=0;i<16;i++){const r=await S(i=>{const s=GAME.scene.scenes[0];if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};s.enter(s.lv.rooms[i]);s.pl.body.reset(400,330);return s.cur.en.map(e=>e.spr?e.spr.texture.key:'-').concat(s.cur.food.map(f=>f.spr?f.spr.texture.key:'-'))},i);for(const k of r)ks[k]=(ks[k]||0)+1;await W(700)}
// 유생 웅크림 + 땅울음 올라옴 + 죽음 + 사체
const d=await S(()=>{const s=GAME.scene.scenes[0];let n=0;for(const a of s.lv.rooms){s.enter(a);for(const m of s.cur.en){if(m.k=='gna'&&m.spr){m.hp=1;s.dmgM?s.dmgM(m,99):0;n++}}}return n});await W(1500);
console.log(JSON.stringify(ks),'vpErr',await S(()=>window.__vpErrN||0),'errs',errs);await b.close()})();
