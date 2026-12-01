// [훅] G.prototype 메서드를 감싸거나(원래 함수를 부르고 앞뒤에 덧붙임) 새로 붙인다: bsClose, create
(() => {
  const P = G.prototype,
    bc = P.bsClose;
  P.bsClose = function (...a) {
    try {
      localStorage.setItem('vp_seen', '1');
    } catch (e) {}
    return bc.apply(this, a);
  };
  const cr = P.create;
  P.create = function (...a) {
    const r = cr.apply(this, a);
    const c = this.cameras.main,
      o = c.shake.bind(c);
    c.shake = (d, i, ...q) => {
      const k = [1, 0.45, 0][VPS.ST.shk || 0];
      if (!k) return c;
      return o(d, (i == null ? 0.005 : i) * k, ...q);
    };
    return r;
  };
})();
