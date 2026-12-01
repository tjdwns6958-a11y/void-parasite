// [훅] G.prototype 메서드를 감싸거나(원래 함수를 부르고 앞뒤에 덧붙임) 새로 붙인다: recalc, end, recCard
(() => {
  const P = G.prototype,
    W = (name, f) => {
      const o = P[name];
      if (typeof o != 'function') return;
      P[name] = function (...a) {
        return f.call(this, o, a);
      };
    };
  W('recalc', function (o, a) {
    const r = o.apply(this, a);
    if (VPS.ST.easy) {
      this.dmt = (this.dmt || 1) * 0.6;
      this.__easy = 1;
    }
    return r;
  });
  W('end', function (o, a) {
    if (this.__easy && a[1]) a[1] += '  ·  쉬움';
    return o.apply(this, a);
  });
  W('recCard', function (o, a) {
    const r = o.apply(this, a);
    if (this.__easy) {
      try {
        const H = JSON.parse(localStorage.getItem('vp_rec') || '[]');
        if (H[0] && !H[0].easy) {
          H[0].easy = 1;
          localStorage.setItem('vp_rec', JSON.stringify(H));
        }
      } catch (e) {}
    }
    return r;
  });
})();
