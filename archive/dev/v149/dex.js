// ===================== v149 생태 도감: 판이 끝나도 남는 기록(이 기기, localStorage 'vp_dex') =====================
const VPDEX=(()=>{let d={eco:{},seen:{},kill:{}};try{const o=JSON.parse(localStorage.getItem('vp_dex')||'null');if(o&&o.eco)d=Object.assign(d,o)}catch(e){}
 let dirty=0;const save=()=>{if(!dirty)return;dirty=0;try{localStorage.setItem('vp_dex',JSON.stringify(d))}catch(e){}};setInterval(save,3000);addEventListener('pagehide',save);
 const see=k=>{if(k&&ECO[k]&&!d.seen[k]){d.seen[k]=1;dirty=1}};
 return {d,save:()=>{dirty=1;save()},see,eco:(p,q)=>{see(p);see(q);const k=p+'>'+q;if(!d.eco[k]){d.eco[k]=1;dirty=1}},kill:k=>{if(!ECO[k])return;see(k);d.kill[k]=(d.kill[k]||0)+1;dirty=1}};
})();
(()=>{const P=G.prototype,W=(name,f)=>{const o=P[name];if(typeof o!='function')return;P[name]=function(...a){return f.call(this,o,a)}};
 W('ecoNote',function(o,a){if(ECO[a[0]]&&ECO[a[1]])VPDEX.eco(a[0],a[1]);return o.apply(this,a)});
 W('kill',function(o,a){const m=a[0];if(m&&m.on&&!m.mb)VPDEX.kill(m.k||'kha');return o.apply(this,a)});
 W('enter',function(o,a){const r=o.apply(this,a);try{const R=this.cur;if(R){for(const e of R.en)if(e.on)VPDEX.see(e.k||'kha');const F={l:'fl',s:'fs',c:'fc'};for(const f of R.food)if(f.on&&F[f.t])VPDEX.see(F[f.t])}}catch(e){}return r});
})();
