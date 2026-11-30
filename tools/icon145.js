const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360}});
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoSave=1;window.__vpNoTitle=1});
await p.goto('file:///home/claude/play/game144.html');await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const s=GAME.scene.scenes[0];const src=k=>s.textures.get(k).getSourceImage();const out={};
 for(const N of[180,32]){const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  const g=x.createRadialGradient(N*.55,N*.45,0,N*.5,N*.5,N*.75);g.addColorStop(0,'#3a1a6e');g.addColorStop(.55,'#160b2a');g.addColorStop(1,'#07040e');x.fillStyle=g;x.fillRect(0,0,N,N);
  const h=src('wh'),u=N/180;const sc=Math.max(1,Math.round(330*u/Math.max(h.width,h.height))),w=h.width*sc,hh=h.height*sc;x.globalAlpha=.35;x.fillStyle='#a66cff';x.beginPath();x.arc(N/2,N/2,N*.42,0,7);x.fill();x.globalAlpha=1;x.drawImage(h,Math.round(N/2-w/2),Math.round(N/2-hh/2),w,hh);
  out[N]=c.toDataURL('image/png')}
 return out});
for(const N of[180,32])fs.writeFileSync(`icon${N}.png`,Buffer.from(r[N].split(',')[1],'base64'));console.log(r[180].length,r[32].length);await b.close()})();
