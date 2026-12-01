// [훅] G.prototype 메서드를 감싸거나(원래 함수를 부르고 앞뒤에 덧붙임) 새로 붙인다: bite, pprjU, slamF, orbShoot, kill, mbDie, hurt, dshFx, consume, feed, gulp, gainXp, moltDone, revive, fire, eshot, rkUp, enter, mbEnter, swStart, emStart, end, ending, v141U
// ===================== v142 소리 연결: 원래 함수는 그대로, 앞뒤 상태를 비교해 소리만 냄 =====================
(() => {
  const P = G.prototype,
    S = n => VPS.sfx(n),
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
  // 공격: 휘두름 + 맞으면 맞는 소리
  W('bite', function (o, a) {
    const h0 = hpSum(this);
    if (!this.slamS) S('bite');
    const r = o.apply(this, a);
    if (hpSum(this) < h0 - 0.01) S('hit');
    return r;
  });
  W('pprjU', function (o, a) {
    const h0 = hpSum(this);
    const r = o.apply(this, a);
    if (hpSum(this) < h0 - 0.01) S('hit');
    return r;
  });
  W('slamF', function (o, a) {
    S('slam');
    return o.apply(this, a);
  });
  W('orbShoot', function (o, a) {
    const r = o.apply(this, a);
    if (!a[0] && !(this.sil > 0)) S('orb');
    return r;
  });
  W('kill', function (o, a) {
    const m = a[0];
    if (m && m.on) S('kill');
    return o.apply(this, a);
  });
  W('mbDie', function (o, a) {
    if (a[0] && a[0].on) VPS.sfx('boss', { v: 0.7 });
    return o.apply(this, a);
  });
  // 맞음 / 피함
  W('hurt', function (o, a) {
    const e0 = this.en,
      dodge = this.dshI > 0;
    const r = o.apply(this, a);
    if (dodge) S('miss');
    else if (this.en < e0 - 0.01) S('hurt');
    return r;
  });
  W('dshFx', function (o, a) {
    S('dash');
    return o.apply(this, a);
  });
  // 먹기
  W('consume', function (o, a) {
    S('eat');
    return o.apply(this, a);
  });
  W('feed', function (o, a) {
    S('feast');
    return o.apply(this, a);
  });
  W('gulp', function (o, a) {
    S('feast');
    return o.apply(this, a);
  });
  // 성장
  W('gainXp', function (o, a) {
    const l0 = this.plv;
    const r = o.apply(this, a);
    if (this.plv > l0) S('lvup');
    return r;
  });
  W('moltDone', function (o, a) {
    const m0 = this.molts;
    const r = o.apply(this, a);
    if (this.molts > m0) S('molt');
    return r;
  });
  W('revive', function (o, a) {
    S('revive');
    return o.apply(this, a);
  });
  // 적
  W('fire', function (o, a) {
    VPS.sfx('shoot', { v: 0.7 });
    return o.apply(this, a);
  });
  W('eshot', function (o, a) {
    VPS.sfx('shoot', { v: 0.6 });
    return o.apply(this, a);
  });
  W('rkUp', function (o, a) {
    S('rumble');
    return o.apply(this, a);
  });
  // 방·보스·끝
  W('enter', function (o, a) {
    const r = o.apply(this, a);
    if (this.t0 && !this.over) S('room');
    return r;
  });
  W('mbEnter', function (o, a) {
    S('boss');
    return o.apply(this, a);
  });
  W('swStart', function (o, a) {
    S('boss');
    return o.apply(this, a);
  });
  W('emStart', function (o, a) {
    S('boss');
    return o.apply(this, a);
  });
  W('end', function (o, a) {
    S('over');
    this.__sndEnd = 0;
    return o.apply(this, a);
  });
  W('ending', function (o, a) {
    this.__sndEnd = 1;
    return o.apply(this, a);
  });
  // 천장 물방울: 새 방울이 생기면 떨어지는 시간 뒤에 '똑'
  W('v141U', function (o, a) {
    const d0 = this.drT;
    const r = o.apply(this, a);
    if (this.drT > (d0 ?? 0) + 0.5 && !this.over) VPS.sfx('drip', { d: 0.42 });
    return r;
  });
  // 배경음 고르기: 0.25초마다 상태를 봄
  setInterval(() => {
    const g = window.GAME;
    if (!g || !g.scene) return;
    const s = g.scene.scenes[0];
    if (!s || !s.sys || (!s.sys.isActive && !s.paused)) return;
    let m = 'z1';
    if (s.over) m = s.__sndEnd ? 'end' : 'over';
    else if (s.boss || s.swOn) m = 'boss';
    else if (s.mbOn) m = 'mb';
    else if ((s.zi || 1) >= 2) m = 'z2';
    VPS.setMode(m);
    VPS.setDuck(s.paused || s.pzo || s.bsO || s.molt ? 0.45 : 1);
  }, 250);
})();
