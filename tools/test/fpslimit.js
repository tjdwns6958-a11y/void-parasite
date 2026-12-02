// Phaser 프레임 상한이 실제로 맞는 프레임을 내는지 확인(IMP-01). 아주 가벼운 테스트 게임으로 잰다.
// 사용: node tools/test/fpslimit.js [게임 파일=index.html]   — 실패하면 종료 코드 1
// 배경: Phaser는 '쌓인 시간 ≥ 1000/limit'일 때만 그려서, limit이 화면 주기의 정수배와 같으면 경계에 걸려 프레임이 떨어진다
//       (60Hz에서 limit 60 → 38fps, 30 → 23fps). 게임 설정은 목표 + 1(61·31)이어야 한다. 이 도구는 헤드리스 60Hz 기준.
const {chromium}=require('playwright');
const GF=require('path').resolve(process.argv[2]||'index.html');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:800,height:360}});
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoSave=1;window.__vpNoTitle=1});
await p.goto('file://'+GF);await p.waitForTimeout(2500);
const cfg=await p.evaluate(()=>({limit:GAME.loop.fpsLimit,target:GAME.loop.targetFps}));
await p.evaluate(()=>GAME.loop.sleep());
const hz=await p.evaluate(()=>new Promise(r=>{let n=0,t0=performance.now();const f=()=>{n++;performance.now()-t0<2000?requestAnimationFrame(f):r(n/2)};requestAnimationFrame(f)}));
const meas=lim=>p.evaluate(lim=>new Promise(res=>{let n=0;const el=document.createElement('div');el.style.cssText='position:absolute;left:-999px';document.body.appendChild(el);
 const g=new Phaser.Game({type:Phaser.CANVAS,parent:el,width:32,height:32,fps:{target:lim>45?60:30,limit:lim},scene:{update(){n++}}});
 setTimeout(()=>{const n0=n;setTimeout(()=>{res((n-n0)/3);g.destroy(true)},3000)},800)}),lim);
let bad=0;const chk=(name,v,lo,hi)=>{const ok=v>=lo&&v<=hi;if(!ok)bad++;console.log((ok?'통과 ':'실패 ')+name+' = '+v.toFixed(1)+' (기대 '+lo+'~'+hi+')')};
console.log('화면 갱신 '+hz.toFixed(1)+'Hz · 게임 설정 target '+cfg.target+' / limit '+cfg.limit);
if(hz<55||hz>65){console.log('이 환경은 60Hz가 아니라 판정을 건너뜀');await b.close();return}
chk('설정 limit이 목표+1',cfg.limit-cfg.target,1,1);
chk('상한 61 → 60fps',await meas(61),55,62);
chk('상한 31 → 30fps',await meas(31),27,33);
await b.close();process.exit(bad?1:0)})();
