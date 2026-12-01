// [훅] G.prototype 메서드를 감싸거나(원래 함수를 부르고 앞뒤에 덧붙임) 새로 붙인다: update, bite, hurt, end, ending, hstop
// ===================== v144 타격 멈춤 · 끝 화면 정리 =====================
(() => {
  const P = G.prototype,
    W = (name, f) => {
      const o = P[name];
      if (typeof o != 'function') return;
      P[name] = function (...a) {
        return f.call(this, o, a);
      };
    };
  const hpSum = s => {
    let h = 0;
    if (s.cur) for (const m of s.cur.en) if (m.on) h += m.hp || 0;
    return h;
  };
  // 아주 짧게 멈춤: 맞힘 35ms · 처치 65ms · 맞음 55ms (설정 '화면 흔들림 끔'이면 절반)
  P.hstop = function (sec) {
    if (this.over || this.paused || this.cine) return;
    sec *= VPS.ST.shk == 2 ? 0.5 : 1;
    if (!(this.__hs > 0)) {
      try {
        this.physics.world.pause();
      } catch (e) {}
    }
    this.__hs = Math.max(this.__hs || 0, sec);
  };
  W('update', function (o, a) {
    if (this.__hs > 0) {
      this.__hs -= (a[1] || 16) / 1000;
      if (this.__hs <= 0) {
        this.__hs = 0;
        if (!this.paused && !this.over)
          try {
            this.physics.world.resume();
          } catch (e) {}
      }
      return;
    }
    return o.apply(this, a);
  });
  W('bite', function (o, a) {
    const h0 = hpSum(this),
      k0 = this.kc || 0;
    const r = o.apply(this, a);
    if ((this.kc || 0) > k0) this.hstop(0.065);
    else if (hpSum(this) < h0 - 0.01) this.hstop(0.035);
    return r;
  });
  W('hurt', function (o, a) {
    const e0 = this.en;
    const r = o.apply(this, a);
    if (this.en < e0 - 2) this.hstop(0.055);
    return r;
  });
  // 끝 화면 뒤로 조작 안내·알림이 비치지 않게
  W('end', function (o, a) {
    for (const k of ['hint', 'bHint'])
      if (this[k]) {
        try {
          this.tweens.killTweensOf(this[k]);
          this[k].destroy();
        } catch (e) {}
        this[k] = null;
      }
    this.__hs = 0;
    return o.apply(this, a);
  });
  W('ending', function (o, a) {
    for (const k of ['hint', 'bHint'])
      if (this[k]) {
        try {
          this.tweens.killTweensOf(this[k]);
          this[k].destroy();
        } catch (e) {}
        this[k] = null;
      }
    this.__hs = 0;
    return o.apply(this, a);
  });
})();
