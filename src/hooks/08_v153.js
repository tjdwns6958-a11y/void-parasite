// [훅] G.prototype 메서드를 감싸거나(원래 함수를 부르고 앞뒤에 덧붙임) 새로 붙인다: flee
(() => {
  const P = G.prototype,
    o = P.flee;
  P.flee = function (f, dt, p) {
    const r = o.call(this, f, dt, p);
    if (f.t == 'l' && f.st == 'sit' && f.spr && !this.over) {
      f.lsT = (f.lsT || 0) - dt;
      if (f.lsT <= 0) {
        f.lsT = 0.4;
        const q = this.cur.en.find(
          e => e.on && e.k == 'lsp' && e.spr && !e.wu && Math.hypot(e.x - f.x, e.y - f.y) < 50
        );
        if (q) this.v153Tongue(f, q);
      }
    }
    return r;
  };
})();
