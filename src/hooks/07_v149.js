// [훅] G.prototype 메서드를 감싸거나(원래 함수를 부르고 앞뒤에 덧붙임) 새로 붙인다: ecoNote, kill, enter
(() => {
  const P = G.prototype,
    W = (name, f) => {
      const o = P[name];
      if (typeof o != 'function') return;
      P[name] = function (...a) {
        return f.call(this, o, a);
      };
    };
  W('ecoNote', function (o, a) {
    this.__ecoNew = !!(ECO[a[0]] && ECO[a[1]] && !VPDEX.d.eco[a[0] + '>' + a[1]]); // 도감에 처음 남는 관계인지(가운데 알림은 이때만)
    if (ECO[a[0]] && ECO[a[1]]) VPDEX.eco(a[0], a[1]);
    return o.apply(this, a);
  });
  W('kill', function (o, a) {
    const m = a[0];
    if (m && m.on && !m.mb) VPDEX.kill(m.k || 'kha');
    return o.apply(this, a);
  });
  W('enter', function (o, a) {
    const r = o.apply(this, a);
    try {
      const R = this.cur;
      if (R) {
        for (const e of R.en) if (e.on) VPDEX.see(e.k || 'kha');
        const F = { l: 'fl', s: 'fs', c: 'fc' };
        for (const f of R.food) if (f.on && F[f.t]) VPDEX.see(F[f.t]);
      }
    } catch (e) {}
    return r;
  });
})();
