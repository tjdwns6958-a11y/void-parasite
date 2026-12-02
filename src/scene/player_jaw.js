// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 포식 턱·삼키기·송곳니·수정 방어
  // ===== v58: 포식 턱이 실제로 다문다 =====
  // 포식 1단계부터 머리 그림(whj_)에는 갈고리 턱·큰 입을 그리지 않고, 여기서 매 프레임 직접 그림 (진화 창 미리보기 wh_는 예전 그대로).
  // 평소 살짝 벌림(.25) → 물기: 크게 벌렸다(0~.35) → '딱' 다묾(.35~.52) → 천천히 평소로. 포식이면 공통 송곳니(jawDraw)는 안 그림.
  // 1단계 갈고리 한 쌍 · 2단계 갈고리 1.3배 · 3단계 갈고리 + 큰 입(검은 쐐기·흰 이빨)이 같이 벌어졌다 닫힘.
  // ===== v69: 포식 턱 = 낫 모양 칼날(톱니) + 평소에도 씹는 움직임 · 갑각 특수 스킬 = 수정 돌진 =====
  // 칼날 턱 한쪽(머리 기준 좌표, sg=±1 위/아래): 밑동이 두껍고 바깥으로 휘었다가 끝이 날카롭게 안쪽으로 — 안쪽 날에 톱니 둘
  pjBlade(sg, r) {
    return [
      [r - 1.5, 4],
      [r + 0.8, 4.6],
      [r + 3, 4.1],
      [r + 5.4, 1.4],
      [r + 4.5, 2.3],
      [r + 3.9, 1.7],
      [r + 3.4, 2.6],
      [r + 2.8, 2],
      [r + 2.2, 2.9],
      [r + 1.6, 2.3],
      [r + 1, 3.1],
      [r + 0.4, 2.5],
      [r - 0.3, 3.2],
      [r - 1.3, 3.1]
    ].map(([x, y]) => [x, sg * y]);
  }
  // 픽셀 칼날 (v75): 머리 기준 좌표의 다각형 Q를 1칸 격자로 채움 — 정지 그림 skBlade와 같은 규칙(흰 날 wf · 둘레 어두운 테두리). toW = 칸 좌표 → 화면 좌표
  pjPix(g, Q, wf, toW, al) {
    const xs = Q.map(p => p[0]),
      ys = Q.map(p => p[1]),
      x0 = Math.floor(Math.min(...xs)) - 1,
      x1 = Math.ceil(Math.max(...xs)) + 1,
      y0 = Math.floor(Math.min(...ys)) - 1,
      y1 = Math.ceil(Math.max(...ys)) + 1;
    const ins = (X, Y) => {
      let k = false;
      for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) {
        const [a1, b1] = Q[i],
          [a2, b2] = Q[j];
        if (b1 > Y != b2 > Y && X < ((a2 - a1) * (Y - b1)) / (b2 - b1) + a1) k = !k;
      }
      return k;
    };
    const quad = (X, Y, col) => {
      g.fillStyle(col, al).fillPoints([toW(X, Y), toW(X + 1, Y), toW(X + 1, Y + 1), toW(X, Y + 1)], true);
    };
    for (let X = x0; X <= x1; X++)
      for (let Y = y0; Y <= y1; Y++) {
        if (ins(X + 0.5, Y + 0.5)) quad(X, Y, wf(X, Y) ? 0xffffff : 0xf0c8d8);
        else if (
          ins(X + 1.5, Y + 0.5) ||
          ins(X - 0.5, Y + 0.5) ||
          ins(X + 0.5, Y + 1.5) ||
          ins(X + 0.5, Y - 0.5)
        )
          quad(X, Y, 0x3d1b6b);
      }
  }
  // 포식 계통 턱 그리기(매 프레임 후)
  pjU() {
    const g = this.pjG;
    if (!g || !g.scene) return;
    g.clear();
    const L = this.lin,
      hd = this.hd;
    if (!L || L.p < 1 || !hd || !hd.visible || !hd.scene) return;
    const E = this.brFx && this.brFx.k == 'p' ? this.brFx : null,
      q = E ? Math.min(1, E.t / 0.24) : -1,
      T = this.time.now / 1000,
      ph = T % 3.2;
    // 평소: 천천히 씹음(±.1) + 3.2초마다 '딱딱' 두 번 / 물 때: 크게 벌렸다(0~.35) 딱 다묾(.35~.52)
    const idle =
        ph < 0.36 ? 0.18 + 0.4 * Math.abs(Math.sin((ph / 0.18) * Math.PI)) : 0.22 + 0.1 * Math.sin(T * 4.5),
      op =
        q < 0
          ? idle
          : q < 0.35
            ? idle + ((1 - idle) * q) / 0.35
            : q < 0.52
              ? 1 - (q - 0.35) / 0.17
              : idle * Math.min(1, (q - 0.52) / 0.48);
    const a = hd.rotation,
      fx = Math.cos(a),
      fy = Math.sin(a),
      u = hd.displayWidth / 24,
      al = hd.alpha,
      r = 4.9 * (1 + (L.p >= 3 ? 0.16 : L.p >= 2 ? 0.06 : 0) + (L.c >= 3 ? 0.08 : 0));
    const W = (x, y) => ({ x: hd.x + (fx * x - fy * y) * u, y: hd.y + (fy * x + fx * y) * u });
    const big =
        q >= 0 && L.p >= 2
          ? (q < 0.52
              ? Math.max(0, op - idle) / Math.max(0.1, 1 - idle)
              : Math.max(0, 1 - (q - 0.52) / 0.3)) * (L.p >= 3 ? 1 : 0.55)
          : 0,
      S = (L.p >= 3 ? 1.15 : L.p >= 2 ? 0.92 : 0.72) * (1 + 0.35 * big);
    for (const sg of [-1, 1]) {
      const bx = r - 1,
        by = sg * 3,
        an = sg * (op * (0.6 + 0.18 * big) - 0.06),
        c = Math.cos(an),
        s = Math.sin(an);
      const Q = this.pjBlade(sg, r).map(([x, y]) => {
        const dx = (x - bx) * S * 0.86,
          dy = (y - by) * S;
        return [bx + dx * c - dy * s, by + dx * s + dy * c];
      });
      this.pjPix(
        g,
        Q,
        (X, Y) => Math.abs(Y + 0.5) < 2.6 && X > r,
        (X, Y) => W(X, Y),
        al
      );
    }
    if (q >= 0.5 && q < 0.66) {
      const t = W(r + 5.5 * S, 0);
      g.fillStyle(0xffffff, (1 - Math.abs(q - 0.58) / 0.08) * al).fillCircle(t.x, t.y, 1.1 * u);
    }
  }
  // ===== v70: 포식 특수 스킬 = 통째 삼키기 (포식 돌진 대체) =====
  // 앞 ±55°·80px 안 적 하나 → 큰 칼날 턱 둘이 위아래에서 감쌌다(0~0.14초) 콱 닫힘(0.14~0.24초).
  // 닫히는 순간: 체력 30% 이하 일반 몬스터 = 통째로 삼킴(gulp) + 체력 25% 회복 / 그 밖 = 물기 ×3 피해 + 출혈 + 체력 6. 재사용 6초(빗나가면 2.5초)
  dvUse() {
    const p = this.pl,
      a = this.ang;
    let best = null,
      bd = 1e9;
    for (const m of this.cur.en) {
      if (
        !m.on ||
        m.gone ||
        !m.spr ||
        m.spr.visible === false ||
        (m.k == 'rek' && (m.st == 'under' || m.st == 'warn'))
      )
        continue;
      const dx = m.x - p.x,
        dy = m.y - p.y,
        d = Math.hypot(dx, dy) - (m.br || 0);
      if (d > 80) continue;
      const da = Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(dy, dx) - a));
      if (da > 0.95) continue;
      const sc = d + da * 30;
      if (sc < bd) {
        bd = sc;
        best = m;
      }
    }
    const tx = best ? best.x : p.x + Math.cos(a) * 50,
      ty = best ? best.y : p.y + Math.sin(a) * 50;
    if (best) {
      this.ang = Math.atan2(ty - p.y, tx - p.x);
      if (this.hd) this.hd.setRotation(this.ang);
    }
    this.dvr = { t: 0, m: best, x: tx, y: ty, an: this.ang, done: 0, rm: this.cur };
    this.skCd = best ? 6 : 2.5;
    this.inv = Math.max(this.inv, 0.3);
    this.moStart('bite');
    this.mo.bk = 'p';
    this.brFx = { t: 0, x: p.x, y: p.y, an: this.ang, k: 'p' };
  }
  // 삼키기(삼키는 중인 적) 연출 갱신
  dvU(dt) {
    const D = this.dvr,
      g = this.dvG || (this.dvG = this.add.graphics().setDepth(12.5));
    g.clear();
    if (!D) return;
    if (this.over || D.rm !== this.cur) {
      this.dvr = null;
      return;
    }
    D.t += dt;
    const m = D.m;
    if (m && m.on && m.spr) {
      D.x = m.x;
      D.y = m.y;
    }
    const T = D.t,
      op = T < 0.14 ? T / 0.14 : T < 0.24 ? 1 - (T - 0.14) / 0.1 : 0,
      K = 3.8 * (m && m.mb ? 1.5 : 1) * (1 + 0.2 * Math.min(1, T / 0.14)),
      al = T < 0.3 ? 1 : Math.max(0, 1 - (T - 0.3) / 0.15),
      c = Math.cos(D.an),
      s = Math.sin(D.an);
    if (al > 0)
      for (const sg of [-1, 1]) {
        const rot = sg * (op * 0.75 - 0.08),
          rc = Math.cos(rot),
          rs = Math.sin(rot),
          bx = D.x - c * K * 2.2,
          by = D.y - s * K * 2.2;
        const Q = this.pjBlade(sg, 0).map(([x, y]) => {
          const lx = x + 1,
            ly = y - sg * 1.8;
          return [lx * rc - ly * rs, lx * rs + ly * rc];
        });
        this.pjPix(
          g,
          Q,
          (X, Y) => Math.abs(Y + 0.5) < 1.3 && X > 1,
          (X, Y) => ({ x: bx + (X * c - Y * s) * K, y: by + (X * s + Y * c) * K }),
          al
        );
      }
    if (T >= 0.22 && !D.done) {
      D.done = 1;
      g.fillStyle(0xffffff, 0.9).fillCircle(D.x, D.y, 6);
      if (m && m.on) {
        const mh = m.mh || MON(m.k).hp,
          boss = m.mb || { sw: 1, em: 1, rw: 1, qn: 1, wd: 1 }[m.k];
        if (!boss && m.hp <= mh * 0.3) {
          this.gulp(m);
          this.en = Math.min(this.emax, this.en + this.emax * 0.25);
        } else {
          this.dmgM(m, this.bdmg * 3);
          if (m.on) {
            m.bl = 3;
            if (m.spr) {
              m.spr.setTintFill(0xffffff);
              this.time.delayedCall(90, () => {
                if (m.spr) m.spr.clearTint();
              });
            }
            this.bmAdd(m, D.an);
          }
          this.en = Math.min(this.emax, this.en + 6);
          this.dtx(D.x, D.y - 24, '물어뜯기!', '#ff9ad0');
        }
      }
    }
    if (T > 0.45) this.dvr = null;
  }
  // 갑각 수정 돌진: 짧게(약 110px) 돌진, 처음 부딪힌 적에게 큰 피해 + 멀리 밀쳐 냄 + 충격 고리·수정 파편, 부딪히면 그 자리에서 멈춤
  cdU(dt) {
    const p = this.pl,
      D = this.cdsh;
    if (D) {
      D.t -= dt;
      p.setVelocity(D.vx, D.vy);
      if (!this.fxLow && Math.random() < 0.9) {
        const b = this.add
          .rectangle(
            p.x + (Math.random() - 0.5) * 8,
            p.y + (Math.random() - 0.5) * 8,
            3,
            3,
            Math.random() < 0.5 ? 0xbfeaff : 0xffffff,
            0.8
          )
          .setAngle(45)
          .setDepth(9);
        this.tweens.add({ targets: b, scale: 0.2, alpha: 0, duration: 280, onComplete: () => b.destroy() });
      }
      for (const m of this.cur.en)
        if (
          m.on &&
          !m.gone &&
          !(m.k == 'rek' && (m.st == 'under' || m.st == 'warn')) &&
          Math.hypot(m.x - p.x, m.y - p.y) < 30 + (m.br || 0)
        ) {
          const l = Math.hypot(D.vx, D.vy) || 1,
            ux = D.vx / l,
            uy = D.vy / l,
            an = Math.atan2(uy, ux);
          const k = this.dmgM(m, this.bdmg * 2.6 + 8);
          if (m.spr) {
            m.spr.setTintFill(0xffffff);
            this.time.delayedCall(110, () => {
              if (m.spr) m.spr.clearTint();
            });
          }
          this.dtx(m.x, m.y - 22, '수정 돌진!', '#9fd8ff');
          if (!k && !m.mb && !{ spn: 1, qn: 1, wd: 1, rw: 1, em: 1, sw: 1 }[m.k])
            (this.kbL = this.kbL || []).push({ m, vx: ux * 500, vy: uy * 500, t: 0.22 });
          this.slamS = 1;
          this.bmAdd(m, an);
          this.slamS = 0;
          p.setVelocity(-ux * 90, -uy * 90);
          this.cdsh = null;
          this.inv = Math.max(this.inv, 0.3);
          break;
        }
      if (this.cdsh && D.t <= 0) this.cdsh = null;
    }
    if (this.kbL && this.kbL.length)
      this.kbL = this.kbL.filter(o => {
        o.t -= dt;
        if (!o.m.on || o.t <= 0) return false;
        const f = o.t / 0.22;
        this.mv(o.m, o.vx * dt * f, o.vy * dt * f, 30);
        if (o.m.spr) o.m.spr.setPosition(o.m.x, o.m.y);
        return true;
      });
  }
  // 포식 턱 그리기 켜기
  pjOn() {
    if (this.pjG && this.pjG.scene) return;
    this.pjG = this.add.graphics().setDepth(10.05);
    this.events.off('postupdate', this.pjU, this);
    this.events.on('postupdate', this.pjU, this);
  }
  // ===== v53: 송곳니 한 쌍 — 서로 절대 교차하지 않게 다시 그림 =====
  // 각 송곳니 = 머리 앞의 2차 곡선(밑동 → 바깥쪽으로 볼록 → 끝). 가운데 선에서 잰 옆 거리가 모든 점에서 ≥ 2.4px(다물었을 때 끝) → 중심선 사이 ≥ 4.8px.
  // 테두리도 끝으로 갈수록 가늘게(3.2→1.0) → 테두리까지 포함해 눈에 보이는 틈 ≥ 약 3.8px.
  fangPts(sg, op) {
    const L = 8,
      b = 3.5,
      P = [],
      B = { x: 0, y: b },
      Cc = { x: L * 0.6, y: b + 1.5 + op * 5 },
      T = { x: L * 0.95, y: 2.4 + op * 4.6 };
    for (let i = 0; i <= 8; i++) {
      const t = i / 8,
        u = 1 - t;
      P.push({
        x: u * u * B.x + 2 * u * t * Cc.x + t * t * T.x,
        y: sg * (u * u * B.y + 2 * u * t * Cc.y + t * t * T.y)
      });
    }
    return P;
  }
  // 턱 모양 그리기(열림 정도)
  jawDraw(g, q, al) {
    const hd = this.hd,
      S = this.bsc || 1,
      a = this.ang,
      fx = Math.cos(a),
      fy = Math.sin(a),
      px = -fy,
      py = fx;
    if (!hd || !hd.visible) return;
    const op = q < 0.35 ? q / 0.35 : q < 0.52 ? 1 - (q - 0.35) / 0.17 : 0,
      snap = q >= 0.5 && q < 0.66 ? 1 - Math.abs(q - 0.58) / 0.08 : 0,
      hx = hd.x + fx * 7 * S,
      hy = hd.y + fy * 7 * S;
    for (const sg of [-1, 1]) {
      const P = this.fangPts(sg, op).map(p => ({
        x: hx + (fx * p.x + px * p.y) * S,
        y: hy + (fy * p.x + py * p.y) * S
      }));
      for (let i = 1; i < P.length; i++) {
        g.lineStyle((3.2 - (2.2 * i) / P.length) * S, 0x3d1b6b, 1).lineBetween(
          P[i - 1].x,
          P[i - 1].y,
          P[i].x,
          P[i].y
        );
      }
      for (let i = 1; i < P.length; i++) {
        g.lineStyle((2.2 - (1.8 * i) / P.length) * S, 0xfff0f8, 1).lineBetween(
          P[i - 1].x,
          P[i - 1].y,
          P[i].x,
          P[i].y
        );
      }
    }
    if (snap > 0) g.fillStyle(0xffffff, snap).fillCircle(hd.x + fx * 17 * S, hd.y + fy * 17 * S, 2.2 * S);
  }
  // 땅울음 솟구치기 (v51): 화면 흔들림은 가까울 때만 약하게, 대신 솟은 자리에 땅 갈라짐 + 흙 튐
  rkBurst(m) {
    const p = this.pl,
      d = Math.hypot(m.x - p.x, m.y - p.y);
    if (d < 170) this.cameras.main.shake(90, 0.0022 * (1 - d / 170) + 0.0006);
    const g = this.add.graphics().setDepth(1.6);
    let sd = (m.x * 7 + m.y * 13) | 0;
    const R = () => {
      sd = (sd * 16807 + 11) % 2147483647;
      return (sd % 1000) / 1000;
    };
    g.lineStyle(2.2, 0x2a1a3a, 0.95);
    for (let i = 0; i < 7; i++) {
      let a = (i / 7) * 6.283 + R() * 0.6,
        x = m.x,
        y = m.y + 6;
      g.beginPath().moveTo(x, y);
      for (let j = 0; j < 3; j++) {
        a += (R() - 0.5) * 0.8;
        const L = 8 + R() * 10;
        x += Math.cos(a) * L;
        y += Math.sin(a) * L * 0.6;
        g.lineTo(x, y);
      }
      g.strokePath();
    }
    g.fillStyle(0x1a1024, 0.55).fillEllipse(m.x, m.y + 6, 46, 22);
    this.tweens.add({ targets: g, alpha: 0, delay: 350, duration: 700, onComplete: () => g.destroy() });
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * 6.283,
        b = this.add.rectangle(m.x, m.y + 4, 3 + R() * 2, 3, i % 2 ? 0x8a7aa0 : 0x5a4a70).setDepth(12);
      this.tweens.add({
        targets: b,
        x: m.x + Math.cos(a) * (26 + R() * 18),
        y: m.y + Math.sin(a) * (14 + R() * 10) - 10,
        alpha: 0,
        angle: R() * 180,
        duration: 420,
        ease: 'Quad.out',
        onComplete: () => b.destroy()
      });
    }
  }
  // 몸 위 작은 체력: 최근 2.5초 안에 맞았거나 체력 35% 미만일 때만
  bodyHp(g) {
    if (this.over || this.cine || this.molt || !this.pl) return;
    const now = this.time.now,
      r = Math.max(0, this.en / this.emax),
      lh = this.lastHit && !this.lastHit.blk ? now - this.lastHit.t : 1e9,
      low = r < 0.35;
    let a = low ? 0.9 : lh < 2000 ? 1 : lh < 2500 ? (2500 - lh) / 500 : 0;
    if (a <= 0.01) return;
    const p = this.pl,
      w = 38,
      x = Math.round(p.x - w / 2),
      y = Math.round(p.y - 30),
      gr = Math.min(1, (this.enG ?? this.en) / this.emax);
    g.fillStyle(0x07040e, 0.75 * a).fillRoundedRect(x - 2, y - 2, w + 4, 8, 3);
    if (gr > r) g.fillStyle(0xffffff, 0.55 * a).fillRect(x, y, w * gr, 4);
    const pu = 0.5 + 0.5 * Math.sin(now / 150);
    g.fillStyle(r < 0.25 ? (pu > 0.5 ? 0xff3a5a : 0xd94f8c) : 0xd94f8c, a).fillRect(x, y, w * r, 4);
  }
  // ===== v108 갑각 수정 = 1회 방어 =====
  // 갑각 2단계부터 결정을 먹으면 등에 수정 1개(최대 3). 맞으면 수정 1개가 깨지며 그 공격을 통째로 막고(피해 0 · 0.5초 무적), 막은 피해의 일부를 공격자에게 반사.
  // 반사 비율 CRR(테스트로 정함). window.__vpCR로 바꿔 볼 수 있음.
  cryBlock(d, src, m) {
    const L = this.lin,
      R = window.__vpCR ?? CRR,
      p = this.pl,
      h = this.hd || p,
      x = h.x,
      y = h.y;
    this.cry--;
    this.inv = 0.5;
    this.lastHit = { src: src || '공격', t: this.time.now, blk: 1 };
    const g = this.add.circle(x, y, 20, 0x9fd8ff, 0.35).setStrokeStyle(3, 0xdff4ff, 0.95).setDepth(12);
    this.tweens.add({ targets: g, scale: 1.8, alpha: 0, duration: 280, onComplete: () => g.destroy() });
    for (let i = 0; i < 10; i++) {
      const an = Math.random() * 6.283,
        dd = 22 + Math.random() * 26,
        s = this.add
          .triangle(x, y, 0, -5, 3, 0, 0, 5, [0x9fd8ff, 0xdff4ff, 0xb07aff][i % 3])
          .setDepth(12)
          .setRotation(an);
      this.tweens.add({
        targets: s,
        x: x + Math.cos(an) * dd,
        y: y + Math.sin(an) * dd * 0.8,
        angle: Math.random() * 360,
        alpha: 0,
        duration: 380 + Math.random() * 160,
        ease: 'Quad.out',
        onComplete: () => s.destroy()
      });
    }
    this.bd.forEach(o => o.setTintFill(0xdff4ff));
    this.time.delayedCall(90, () => this.bd.forEach(o => o.clearTint()));
    this.blkN = (this.blkN || 0) + 1;
    const phy = m && !NPHY.has(src) && Math.hypot(p.x - m.x, p.y - m.y) <= (m.br || 40) + 100;
    this.pblkN = (this.pblkN || 0) + (phy ? 1 : 0);
    const CP = window.__vpCP ?? (L.c >= 3 ? C3P : CRP);
    if (m && m.on && d > 0 && CP > 0 && phy && this.dmul(m) > 0) {
      const rd = (m.mh || MON(m.k).hp || 40) * CP,
        h0 = m.hp;
      const kd = this.dmgM(m, rd, 1);
      const real = Math.max(0, h0 - Math.max(0, m.hp));
      this.rflD = (this.rflD || 0) + real;
      const ln = this.add.graphics().setDepth(12);
      ln.lineStyle(2, 0xbfeaff, 0.9).lineBetween(x, y, m.x, m.y);
      this.tweens.add({ targets: ln, alpha: 0, duration: 220, onComplete: () => ln.destroy() });
      if (real >= 0.5) this.dtx(m.x, m.y - 18, '반사 ' + Math.round(real), '#9fd8ff');
      if (kd && L.c >= 3 && this.cry < CRM) this.cry++;
    }
    if (phy && m && m.on && m.k == 'gdk') this.gdkStunB(m);
  }
  // 등의 수정: 더 크고 진한 테두리(옅은 갑각 몸 위에서도 보이게) · 살짝 반짝임
  cryBTex() {
    if (this.textures.exists('cryB')) return;
    tex(this, 'cryB', 9, 12, 2, x => {
      const P = [
        [4, 0],
        [7, 4],
        [6, 10],
        [4, 11],
        [2, 10],
        [1, 4]
      ];
      x.fillStyle = '#14203a';
      x.beginPath();
      x.moveTo(P[0][0] + 0.5, P[0][1]);
      P.forEach(q => x.lineTo(q[0] + 0.5, q[1] + 0.5));
      x.closePath();
      x.fill();
      x.fillStyle = '#2f86d0';
      x.fillRect(2, 4, 5, 6);
      x.fillRect(3, 2, 3, 9);
      x.fillStyle = '#6fc8ff';
      x.fillRect(3, 3, 2, 7);
      x.fillStyle = '#dff6ff';
      x.fillRect(3, 3, 1, 4);
      x.fillStyle = '#ffffff';
      x.fillRect(4, 1, 1, 2);
    });
  }
  // 갑각 계통 등 수정 장식
  wormDeco() {
    const L = this.lin;
    if (L.c < 2) {
      if (this.cryS) this.cryS.forEach(o => o.setVisible(false));
      return;
    }
    this.cryBTex();
    if (!this.cryS || !this.cryS[0].scene)
      this.cryS = [0, 1, 2].map(() => this.add.image(0, 0, 'cryB').setDepth(9.6));
    const now = this.time.now;
    this.cryS.forEach((o, i) => {
      const sg = this.sg[i];
      o.setVisible(i < this.cry)
        .setPosition(sg.x, sg.y - 8 * this.bsc)
        .setScale(this.bsc * (1 + 0.07 * Math.sin(now / 260 + i * 1.3)));
    });
  }
  // 먹이 섭취: 결정이면 보상 선택 처리
  consume(f) {
    const cr = f.t == 's' && f.cr,
      x = f.spr ? f.spr.x : f.x,
      y = f.spr ? f.spr.y : f.y;
    f.eatenByPl = 1;
    this.v136Consume0(f);
    if (!cr) return;
    const B = {
      cry: [
        '무기 +2',
        () => {
          this.mn += 2;
        }
      ],
      res: [
        '공허 정수 +1',
        () => {
          this.ess(1);
        }
      ],
      moss: [
        '유기 +2',
        () => {
          this.org += 2;
        }
      ],
      mush: [
        '체력 +4',
        () => {
          this.en = Math.min(this.emax, this.en + 4);
        }
      ],
      peb: ['등에 진 건 돌멩이였다', () => {}]
    }[cr];
    B[1]();
    const t = this.add
      .text(x, y - 24, B[0], ST({ fontSize: '12px', color: cr == 'peb' ? '#a89fc0' : '#bfeaff' }))
      .setOrigin(0.5)
      .setDepth(70);
    this.tweens.add({ targets: t, y: y - 48, alpha: 0, duration: 1000, onComplete: () => t.destroy() });
  }

