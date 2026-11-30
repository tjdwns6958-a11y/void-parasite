const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoSave=1;const pad={connected:true,id:'fake',index:0,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))};window.__pad=pad;navigator.getGamepads=()=>[pad]});
const W=ms=>p.waitForTimeout(ms),S=(f,a)=>p.evaluate(f,a);
const btn=async(i,ms=120)=>{await S(i=>{__pad.buttons[i].pressed=true},i);await W(ms);await S(i=>{__pad.buttons[i].pressed=false},i);await W(150)};
const st=()=>S(()=>{const s=GAME.scene.scenes[0];return {ttl:!!s.ttO,bs:!!s.bsO,paused:!!s.paused,pz:!!s.pzo,molt:!!s.molt,over:!!s.over,x:Math.round(s.pl.x),molts:s.molts,dsh:!!(s.dsh||s.dshI>0)}});
await p.goto('file:///home/claude/play/game151.html');await W(4500);const L=[];L.push(['시작',await st()]);
await btn(0);await W(500);L.push(['A(제목)→난이도',await S(()=>!!GAME.scene.scenes[0].dfO)]);await btn(0);await W(500);L.push(['A(쉬움)',await st()]);await btn(0);await W(500);await btn(0);await W(1200);L.push(['A,A(설명)',await st()]);
const x0=(await st()).x;await S(()=>{__pad.axes[0]=1});await W(900);await S(()=>{__pad.axes[0]=0});await W(200);L.push(['스틱 오른쪽',(await st()).x-x0]);
await S(()=>{window.__bc=0;const s=GAME.scene.scenes[0],o=s.bite.bind(s);s.bite=(...a)=>{__bc++;return o(...a)}});await btn(0);await W(300);L.push(['A 공격 횟수',await S(()=>__bc)]);
await btn(9);await W(500);L.push(['START',await st()]);await p.screenshot({path:'audit/pad_pause.png'});await btn(9);await W(500);L.push(['START 다시',await st()]);
await S(()=>{const s=GAME.scene.scenes[0];s.org=s.mn=s.ve=50;s.moltOpen()});await W(500);await S(()=>{__pad.buttons[15].pressed=true});await W(120);await S(()=>{__pad.buttons[15].pressed=false});await W(200);L.push(['탈피 창 오른쪽→선택',await S(()=>GAME.scene.scenes[0].molt&&GAME.scene.scenes[0].molt.sel)]);
await btn(0);await W(1500);L.push(['A 확정',await st()]);
await S(()=>{const s=GAME.scene.scenes[0];s.en=0});await W(2500);L.push(['게임 오버',await st()]);await btn(0);await W(2500);L.push(['A 다시 시작',await st()]);
// 설정 창(진동 줄)
await S(()=>{GAME.scene.scenes[0].setOpen()});await W(500);await p.screenshot({path:'audit/pad_set.png'});
for(const l of L)console.log(JSON.stringify(l));console.log(errs);await b.close()})();
