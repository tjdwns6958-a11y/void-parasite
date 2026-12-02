// 생태 도감 VPDEX: 판이 끝나도 남는 기록(localStorage 'vp_dex')
// ===================== v149 생태 도감: 판이 끝나도 남는 기록(이 기기, localStorage 'vp_dex') =====================
const VPDEX = (() => {
  let d = { eco: {}, seen: {}, kill: {} };
  try {
    const o = JSON.parse(localStorage.getItem('vp_dex') || 'null');
    if (o && o.eco) d = Object.assign(d, o);
  } catch (e) {}
  let dirty = 0;
  const save = () => {
    if (!dirty) return;
    dirty = 0;
    try {
      localStorage.setItem('vp_dex', JSON.stringify(d));
    } catch (e) {}
  };
  setInterval(save, 3000);
  addEventListener('pagehide', save);
  const see = k => {
    if (k && ECO[k] && !d.seen[k]) {
      d.seen[k] = 1;
      dirty = 1;
    }
  };
  return {
    d,
    save: () => {
      dirty = 1;
      save();
    },
    see,
    eco: (p, q) => {
      see(p);
      see(q);
      const k = p + '>' + q;
      if (!d.eco[k]) {
        d.eco[k] = 1;
        dirty = 1;
      }
    },
    kill: k => {
      if (!ECO[k]) return;
      see(k);
      d.kill[k] = (d.kill[k] || 0) + 1;
      dirty = 1;
    }
  };
})();
