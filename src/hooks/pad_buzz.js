// [훅] G.prototype 메서드를 감싸거나(원래 함수를 부르고 앞뒤에 덧붙임) 새로 붙인다: hurt, kill, moltDone, end
(() => {
  const P = G.prototype,
    W = (name, f) => {
      const o = P[name];
      if (typeof o != 'function') return;
      P[name] = function (...a) {
        return f.call(this, o, a);
      };
    };
  W('hurt', function (o, a) {
    const e0 = this.en;
    const r = o.apply(this, a);
    if (this.en < e0 - 2) VPPAD.buzz(40, 0.7);
    return r;
  });
  W('kill', function (o, a) {
    if (a[0] && a[0].on) VPPAD.buzz(14, 0.3);
    return o.apply(this, a);
  });
  W('moltDone', function (o, a) {
    const m0 = this.molts;
    const r = o.apply(this, a);
    if (this.molts > m0) VPPAD.buzz([60, 50, 90], 0.6);
    return r;
  });
  W('end', function (o, a) {
    VPPAD.buzz(160, 0.9);
    return o.apply(this, a);
  });
})();
