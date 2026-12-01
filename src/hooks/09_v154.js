// [훅] 생태 행동 소리: esfx(가까울수록 크게) · ecoNote(포식) · laser(감시자 광선) · rkBurst(땅울음 솟구침)
(() => {
  const P = G.prototype,
    W = (name, f) => {
      const o = P[name];
      if (typeof o != 'function') return;
      P[name] = function (...a) {
        return f.call(this, o, a);
      };
    };
  // 소리 하나를 (x,y)에서 냄: 플레이어에게서 350px 밖이면 안 냄, 가까울수록 크게
  P.esfx = function (n, x, y, base) {
    if (!this.pl || this.over) return;
    const d = Math.hypot(x - this.pl.x, y - this.pl.y);
    if (d > 350) return;
    VPS.sfx(n, { v: (base ?? 1) * (1 - d / 350) });
  };
  // 포식 순간: 먹은 쪽마다 다른 소리 (감시자는 광선 소리로 대신)
  const SN = { spn: ['snap', 1], gna: ['gnaw', 0.8], lsp: ['spore', 1], fl: ['chomp', 0.5], kha: ['chomp', 0.6], rek: ['chomp', 0.7], lmp: ['chomp', 0.5], qn: ['chomp', 0.6] };
  W('ecoNote', function (o, a) {
    const [p, q, x, y] = a;
    if (x != null && this.cur && !this.boss && !this.mbOn) {
      const s = p == 'fl' && q == 'lsp' ? ['tongue', 0.9] : SN[p];
      if (s) this.esfx(s[0], x, y, s[1]);
    }
    return o.apply(this, a);
  });
  W('laser', function (o, a) {
    const m = a[0];
    if (m) this.esfx('zap', m.x, m.y, a[1] ? 0.7 : 1);
    return o.apply(this, a);
  });
  W('rkBurst', function (o, a) {
    const m = a[0];
    if (m) this.esfx('rumble', m.x, m.y, 0.8);
    return o.apply(this, a);
  });
})();
// [훅] v155: 방에 들어오면 3초 동안은 첫 안내(wTip)를 띄우지 않음 — 방 이름·사는 것 줄과 겹치지 않게
(() => {
  const P = G.prototype,
    o = P.enter;
  P.enter = function (...a) {
    const r = o.apply(this, a);
    if (this.time) this.tipNext = Math.max(this.tipNext || 0, this.time.now + 3000);
    return r;
  };
})();
