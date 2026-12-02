// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 손바닥 패턴·2페이즈 분열·고리·밀물
  // ---------- 손바닥 ② 누르기 ----------
  sw_press0(m, p, K) {
    K.n = m.ph == 2 ? 2 : 1;
    K.i = 0;
    K.ex = m.ph == 2 ? 2.4 : 2.6;
    K.food = 3;
    this.swPressNew(m, p, K);
    if ((m.prN = (m.prN || 0) + 1) <= 2) this.dtx(400, 64, '손바닥을 피하시오', '#ffe066');
  }
  // 누르기 손 새로
  swPressNew(m, p, K) {
    K.H = {
      x: Phaser.Math.Clamp(p.x + (this.jx || 0) * 30, 110, 690),
      y: Phaser.Math.Clamp(p.y + (this.jy || 0) * 20, 90, 270),
      s: 78,
      a: Math.random() * 6.283,
      cl: 0
    };
    K.t0 = K.t;
    K.hit = 0;
  }
  // 패턴: 손바닥 누르기
  sw_press(m, dt, p, K) {
    const g = m.tg,
      t = K.t - K.t0,
      H = K.H,
      FALL = 1.25,
      n = m.P.length;
    const k = Math.min(1, t / FALL),
      sh = { x: H.x, y: H.y, a: H.a, s: H.s * (0.6 + 0.4 * k), cl: 0 };
    if (t < FALL) {
      this.swPalmDraw(g, sh, 0x000000, 0.28 + 0.3 * k);
      this.swPalmDraw(g, { ...sh, s: sh.s }, 0xff3b4f, 0.1 + 0.16 * k);
      this.swToPalm(m, { ...H, s: H.s * (0.5 + 0.5 * k) }, 0, n, -110 * (1 - k) * (1 - k));
      K.kf = 5 + 6 * k;
      m.gone = 1;
      m.x = H.x;
      m.y = H.y - 60 * (1 - k);
    } else {
      if (!K.hit) {
        K.hit = 1;
        this.cameras.main.shake(220, 0.009);
        if (this.swHitPalm(p.x, p.y, H)) this.swHurt(m, 22, '무리의 손바닥 — 누르기');
        for (let i = 0; i < 3; i++) {
          const r = this.add.ellipse(H.x, H.y, 60, 36).setStrokeStyle(2, 0xffffff, 0.6).setDepth(12);
          this.tweens.add({
            targets: r,
            scaleX: 3 + i,
            scaleY: 3 + i,
            alpha: 0,
            duration: 420 + i * 120,
            onComplete: () => r.destroy()
          });
        }
      }
      this.swToPalm(m, H, 0, n, 0);
      K.kf = 20;
      this.swPalmDraw(g, H, 0xffffff, Math.max(0, 0.25 - (t - FALL)));
      m.x = H.x;
      m.y = H.y;
      m.gone = 0;
      if (t > FALL + 0.45) {
        K.i++;
        if (K.i < K.n) {
          this.swPressNew(m, p, K);
          return;
        }
        return 1;
      }
    }
    m.hzF = t < FALL ? (x, y) => this.swHitPalm(x, y, { ...H, s: H.s * 1.08 }) : null;
  }
  // ---------- 손바닥 ③ 밑에서 잡아채기 ----------
  sw_grab0(m, p, K) {
    K.n = m.ph == 2 ? 3 : 1;
    K.i = 0;
    K.ex = 2.2;
    K.food = 3;
    this.swGrabNew(m, p, K);
    if ((m.grN = (m.grN || 0) + 1) <= 2) this.dtx(400, 64, '발밑 물결을 피하시오', '#ffe066');
  }
  // 잡기 손 새로
  swGrabNew(m, p, K) {
    K.c = { x: p.x, y: p.y };
    K.t0 = K.t;
    K.hit = 0;
    K.wu = K.i ? 0.8 : 1.0;
  }
  // 패턴: 잡기
  sw_grab(m, dt, p, K) {
    const g = m.tg,
      t = K.t - K.t0,
      c = K.c,
      n = m.P.length,
      now = this.time.now / 1000,
      RX = 46,
      RY = 32,
      W = K.wu,
      UP = W + 0.35;
    if (t < UP) {
      const k = Math.min(1, t / W);
      g.fillStyle(0xff3b4f, 0.06 + 0.16 * k).fillEllipse(c.x, c.y, RX * 2, RY * 2);
      g.lineStyle(2, 0xff5a7a, 0.9).strokeEllipse(c.x, c.y, RX * 2, RY * 2);
      for (let r = 0; r < 3; r++) {
        const rr = (now * 1.6 + r / 3) % 1;
        g.lineStyle(1.5, 0xe8d6ff, 0.7 * (1 - rr)).strokeEllipse(c.x, c.y, RX * 2 * rr, RY * 2 * rr);
      }
      // 손가락 끝 다섯이 솟는다
      const tips = [-2.75, -2.2, -1.6, -1.0, 0.35],
        up = Phaser.Math.Clamp((t - W * 0.75) / (UP - W * 0.75), 0, 1);
      let j = 0;
      for (let i = 0; i < n; i++) {
        const q = m.P[i];
        if (!q.on) continue;
        j++;
        if (j % 3 == 0 && up > 0) {
          const a = tips[j % 5],
            h = ((j % 11) / 11) * 14 * up;
          q.tx = c.x + Math.cos(a) * RX * 0.85;
          q.ty = c.y + Math.sin(a) * RY * 0.85 - h;
        } else {
          q.tx = c.x + q.bx * 1.6 + Math.cos(now + q.ph) * 40;
          q.ty = c.y + 60 + q.by;
        }
      }
      K.kf = 6;
      m.gone = 1;
      m.x = c.x + 60;
      m.y = c.y - 20;
      m.hzF = (x, y) => ((x - c.x) / (RX + 14)) ** 2 + ((y - c.y) / (RY + 12)) ** 2 < 1;
    } else {
      if (!K.hit) {
        K.hit = 1;
        this.cameras.main.shake(160, 0.007);
        if (((p.x - c.x) / RX) ** 2 + ((p.y - c.y) / RY) ** 2 < 1) {
          this.swHurt(m, 18, '밑에서 잡아채는 손');
          this.slow = Math.max(this.slow || 0, 0.9);
        }
      }
      const H = { x: c.x, y: c.y - 18, a: 0, s: 50, cl: 1 };
      this.swToPalm(m, H, 0, n, 0);
      K.kf = 18;
      m.x = c.x + 46;
      m.y = c.y - 34;
      m.gone = 0;
      if (K.i + 1 < K.n && t > UP + 0.25) {
        K.i++;
        this.swGrabNew(m, p, K);
        return;
      }
      if (t > UP + 0.3) return 1;
    }
  }
  // ---------- 2페이즈: 손바닥 ① 달려와 합쳐지기 (+ 블랙홀 → 초신성) ----------
  sw_palms0(m, p, K) {
    K.hole = K.k == 'hole';
    const r = m.hp / m.mh;
    K.np = K.hole ? (r < 0.3 ? 5 : 4) : r < 0.3 ? 6 : r < 0.4 ? 4 : 3;
    K.c = { x: Phaser.Math.Clamp(p.x, 90, 710), y: Phaser.Math.Clamp(p.y, 80, 280) };
    K.base = Math.random() * 6.283;
    K.ex = K.hole ? 2.8 : 2.4;
    K.food = K.hole ? 5 : 4;
    K.R = 50;
    if ((m.paN = (m.paN || 0) + 1) <= 2) this.dtx(400, 64, '손바닥들을 피하시오', '#ffe066');
  }
  // 패턴: 두 손바닥
  sw_palms(m, dt, p, K) {
    const g = m.tg,
      t = K.t,
      c = K.c,
      n = m.P.length,
      FORM = 0.55,
      RUN = 1.25,
      MERGE = FORM + RUN,
      now = this.time.now / 1000,
      D0 = 240;
    if (t < MERGE) {
      const k = t < FORM ? 0 : Math.min(1, (t - FORM) / RUN),
        e = k * k * (3 - 2 * k),
        rr = D0 * (1 - e) + 8 * e,
        pu = 0.5 + 0.5 * Math.sin(now * 14);
      g.fillStyle(0xff3b4f, 0.08 + 0.14 * (t / MERGE)).fillEllipse(c.x, c.y, K.R * 2, K.R * 1.44);
      g.lineStyle(2, 0xff5a7a, 0.6 + 0.3 * pu).strokeEllipse(c.x, c.y, K.R * 2, K.R * 1.44);
      const per = Math.floor(n / K.np),
        Hs = [];
      for (let h = 0; h < K.np; h++) {
        const a = K.base + (h / K.np) * 6.283,
          hx = c.x + Math.cos(a) * rr * 1.15,
          hy = c.y + Math.sin(a) * rr * 0.8,
          H = { x: hx, y: hy, s: 40, a: Math.atan2(c.x - hx, -(c.y - hy)), cl: 0.0 };
        Hs.push(H);
        if (t > FORM * 0.5) this.swPalmDraw(g, H, 0x5a2a90, 0.32);
        g.lineStyle(1, 0xff5a7a, 0.22).lineBetween(
          c.x + Math.cos(a) * D0 * 1.15,
          c.y + Math.sin(a) * D0 * 0.8,
          c.x,
          c.y
        );
        this.swToPalm(m, H, h * per, per, 0);
      }
      K.kf = t < FORM ? 5 : 14;
      m.gone = 1;
      m.x = c.x;
      m.y = c.y - 200;
      if (t > FORM)
        for (const H of Hs)
          if (this.swHitPalm(p.x, p.y, H)) {
            this.swHurt(m, 10, '달려드는 손바닥', 0.6);
            break;
          }
      m.hzF = (x, y) =>
        ((x - c.x) / (K.R + 18)) ** 2 + ((y - c.y) / (K.R * 0.72 + 14)) ** 2 < 1 ||
        Hs.some(H => this.swHitPalm(x, y, { ...H, s: H.s * 1.3 }));
      return;
    }
    if (!K.m) {
      K.m = 1;
      this.cameras.main.shake(260, 0.01);
      if (((p.x - c.x) / K.R) ** 2 + ((p.y - c.y) / (K.R * 0.72)) ** 2 < 1) {
        this.swHurt(m, 24, '손바닥에 삼켜졌다');
        this.slow = Math.max(this.slow || 0, 1.2);
      }
      m.x = c.x;
      m.y = c.y;
      if (K.hole) {
        K.G = [
          [Math.random() * 6.283, 0.34],
          [0, 0.34]
        ];
        K.G[1][0] = K.G[0][0] + 2.4 + Math.random() * 1.4;
      }
    }
    if (!K.hole) {
      for (const q of m.P)
        if (q.on) {
          q.tx = c.x + q.bx * 1.5;
          q.ty = c.y + q.by * 1.5;
        }
      K.kf = 16;
      m.gone = t < MERGE + 0.3 ? 1 : 0;
      return t > MERGE + 0.35;
    }
    // 블랙홀: 끌어당긴다 → 초신성 고리 (틈 둘은 미리 금빛으로 보인다)
    const th = t - MERGE,
      PULL = 2.2;
    if (th < PULL) {
      this.emPull = { x: c.x, y: c.y, v: 50 + 40 * (th / PULL) };
      const pu = 0.5 + 0.5 * Math.sin(now * 10);
      for (let r = 0; r < 5; r++) {
        const rr = 1 - ((now * 0.8 + r / 5) % 1);
        g.lineStyle(1.5, 0xb07aff, 0.5 * rr).strokeEllipse(c.x, c.y, 320 * rr, 200 * rr);
      }
      g.fillStyle(0x000000, 0.9).fillCircle(c.x, c.y, 10 + 4 * pu);
      this.swRingDraw(g, c.x, c.y, 90, K.G, 0.0, pu, 0.8);
      for (const [a, w] of K.G) {
        g.lineStyle(2, 0xffe066, 0.35 + 0.3 * pu).lineBetween(
          c.x + Math.cos(a) * 30,
          c.y + Math.sin(a) * 24,
          c.x + Math.cos(a) * 380,
          c.y + Math.sin(a) * 300
        );
      }
      for (const q of m.P)
        if (q.on) {
          const a = Math.atan2(q.y - c.y, q.x - c.x) + dt * 3,
            r = Math.max(6, Math.hypot(q.x - c.x, q.y - c.y) * 0.96);
          q.tx = c.x + Math.cos(a) * r;
          q.ty = c.y + Math.sin(a) * r * 0.8;
        }
      K.kf = 12;
      for (const f of this.cur.food)
        if (f.on && f.spr) {
          const fx = c.x - f.x,
            fy = c.y - f.y,
            fd = Math.hypot(fx, fy) || 1;
          if (fd < 320) {
            f.x += (fx / fd) * 60 * dt;
            f.y += (fy / fd) * 60 * dt;
            f.spr.setPosition(f.x, f.y);
          }
        }
      if (Math.hypot(p.x - c.x, p.y - c.y) < 22) this.swHurt(m, 8, '블랙홀', 0.5);
      m.gone = 1;
      m.hzF = (x, y) => Math.hypot(x - c.x, y - c.y) < 60;
      if (th < 0.1 && !K.ht) {
        K.ht = 1;
        this.dtx(c.x, c.y - 50, '금빛 틈 쪽으로 버티시오', '#ffe066');
      }
      return;
    }
    this.emPull = null;
    const k = Math.min(1, (th - PULL) / 1.4),
      R = 24 + k * 440;
    if (th - PULL > 1.45) return 1;
    this.swRingDraw(g, c.x, c.y, R, K.G, 0.8, 0.8, 0.8);
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      let a = (j / n) * 6.283;
      for (const [gc, w] of K.G) if (Math.abs(Phaser.Math.Angle.Wrap(a - gc)) < w) a = gc + w * 1.05;
      q.tx = c.x + Math.cos(a) * R;
      q.ty = c.y + Math.sin(a) * R * 0.8;
      q.x = q.tx;
      q.y = q.ty;
    }
    if (this.swOnRing(p.x, p.y, c.x, c.y, R, K.G, 0.8, 12)) this.swHurt(m, 18, '초신성', 0.8);
    m.hzF = (x, y) => {
      const d = Math.hypot(x - c.x, (y - c.y) / 0.8);
      return (
        d > R - 14 &&
        d < R + 70 &&
        !this.swInGap(
          Math.atan2((y - c.y) / 0.8, x - c.x),
          K.G.map(([a, w]) => [a, w * 0.8])
        )
      );
    };
    m.x = c.x;
    m.y = c.y;
    m.gone = 0;
  }
  // ---------- 2페이즈: 세포 분열 + 진짜 여왕 ----------
  sw_mitosis0(m, p, K) {
    K.cl = [{ x: m.x, y: m.y, vx: 0, vy: 0, ids: m.P.map((q, i) => i), real: 1 }];
    K.stg = 0;
    K.ex = 1.6;
    K.food = 2;
    this.dtx(400, 64, '금빛 테두리 여왕을 무시오', '#ffe066');
  }
  // 패턴: 세포 분열
  sw_mitosis(m, dt, p, K) {
    const g = m.tg,
      t = K.t,
      now = this.time.now / 1000;
    const want = t < 0.4 ? 1 : t < 1.9 ? 2 : t < 3.4 ? 4 : 8;
    while (K.cl.length < want && K.stg < 3) {
      const nc = [];
      for (const c of K.cl) {
        const a = Math.random() * 6.283,
          h = c.ids.length >> 1,
          A = {
            x: c.x,
            y: c.y,
            vx: Math.cos(a) * 160,
            vy: Math.sin(a) * 120,
            ids: c.ids.slice(0, h),
            real: 0
          },
          B = {
            x: c.x,
            y: c.y,
            vx: -Math.cos(a) * 160,
            vy: -Math.sin(a) * 120,
            ids: c.ids.slice(h),
            real: 0
          };
        if (c.real) (Math.random() < 0.5 ? A : B).real = 1;
        nc.push(A, B);
      }
      K.cl = nc;
      K.stg++;
      this.cameras.main.shake(120, 0.004);
    }
    const sp = 46 + 12 * K.stg;
    for (const c of K.cl) {
      const dx = p.x - c.x,
        dy = p.y - c.y,
        d = Math.hypot(dx, dy) || 1;
      c.vx += ((dx / d) * sp - c.vx) * Math.min(1, dt * 1.6);
      c.vy += ((dy / d) * sp - c.vy) * Math.min(1, dt * 1.6);
      for (const o of K.cl)
        if (o !== c) {
          const ex = c.x - o.x,
            ey = c.y - o.y,
            ed = Math.hypot(ex, ey) || 1;
          if (ed < 50) {
            c.vx += (ex / ed) * 90 * dt * 4;
            c.vy += (ey / ed) * 90 * dt * 4;
          }
        }
      c.x = Phaser.Math.Clamp(c.x + c.vx * dt, 50, 750);
      c.y = Phaser.Math.Clamp(c.y + c.vy * dt, 50, 310);
      const rad = Math.sqrt(c.ids.length) * 1.7 + 4;
      c.rad = rad;
      for (const id of c.ids) {
        const q = m.P[id];
        if (!q.on) continue;
        q.tx = c.x + (q.bx / 30) * rad;
        q.ty = c.y + (q.by / 30) * rad;
      }
      if (c.real) {
        const pu = 0.5 + 0.5 * Math.sin(now * 9);
        g.lineStyle(2, 0xffe066, 0.5 + 0.4 * pu).strokeCircle(c.x, c.y, rad + 7);
        m.x = c.x;
        m.y = c.y;
        m.vx = c.vx;
        m.vy = c.vy;
      }
      if (Math.hypot(p.x - c.x, p.y - c.y) < rad * 0.8 + 4) this.swHurt(m, 7, '분열한 무리', 0.8);
    }
    K.kf = 7;
    m.gone = 0;
    m.ex = 1;
    m.hzF = (x, y) => K.cl.some(c => Math.hypot(x - c.x, y - c.y) < (c.rad || 10) + 18);
    if (t > 7.2) {
      m.ex = 0;
      this.swMcFrom(m, K);
      for (const q of m.P)
        if (q.on) {
          q.tx = m.x;
          q.ty = m.y;
        }
      m.hist = [];
      return 1;
    }
  }
  // 무는 동작: 가짜 무리는 터져 먹이가 된다
  swBite(fx, fy) {
    const m = this.swOn;
    if (m && m.on && m.MC && this.swMcBite(m, fx, fy)) return 1;
    if (m && m.on && m.st == 'sk' && m.sk && m.sk.k == 'hand' && this.swHandBite(m, fx, fy)) return 1;
    if (!m || !m.on || m.st != 'sk' || !m.sk || m.sk.k != 'mitosis') return 0;
    const p = this.pl,
      K = m.sk;
    let hit = 0;
    for (const c of K.cl.slice()) {
      if (c.real) continue;
      const dx = c.x - p.x,
        dy = c.y - p.y,
        d = Math.hypot(dx, dy);
      if (d < C.BITE.range + (c.rad || 8) && (dx * fx + dy * fy) / (d || 1) > 0.2) {
        K.cl.splice(K.cl.indexOf(c), 1);
        let k = 0;
        for (const id of c.ids) {
          const q = m.P[id];
          if (q.on && k < 3) {
            k++;
          }
          q.on = 0;
        }
        this.swFood(m, c.x, c.y, Math.min(3, Math.max(1, (c.ids.length / 25) | 0)));
        this.dtx(c.x, c.y - 16, '가짜 무리가 터졌다', '#9fe8b0');
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * 6.283,
            b = this.add.circle(c.x, c.y, 2, 0x7ae698).setDepth(12);
          this.tweens.add({
            targets: b,
            x: c.x + Math.cos(a) * 30,
            y: c.y + Math.sin(a) * 22,
            alpha: 0,
            duration: 300,
            onComplete: () => b.destroy()
          });
        }
        hit = 1;
        break;
      }
    }
    return hit;
  }
  // ---------- 2페이즈: 행성 고리 + 펄서 ----------
  sw_orbit0(m, p, K) {
    K.cx = 400;
    K.cy = 180;
    K.wu = 1.1;
    K.dur = 6.2;
    K.ex = 2.6;
    K.food = 4;
    K.b0 = Math.atan2(p.y - 180, p.x - 400) + 1.6;
    this.dtx(400, 64, '행성 고리를 피하시오', '#ffe066');
  }
  // 패턴: 행성 궤도
  sw_orbit(m, dt, p, K) {
    const g = m.tg,
      t = K.t,
      now = this.time.now / 1000,
      n = m.P.length;
    if (t < 0.6) {
      m.x += (K.cx - m.x) * Math.min(1, dt * 4);
      m.y += (K.cy - m.y) * Math.min(1, dt * 4);
      this.swBody(m, dt, p, 0);
      return;
    }
    const tt = t - 0.6;
    if (tt > K.dur) return 1;
    const RG = [
        [235, 58, 0.35 * tt + 0.2],
        [165, 96, -0.28 * tt + 1.1]
      ],
      ba = K.b0 + tt * (0.5 + 0.04 * tt),
      pt = (r, a) => {
        const [rx, ry, ti] = r,
          x = Math.cos(a) * rx,
          y = Math.sin(a) * ry;
        return [K.cx + x * Math.cos(ti) - y * Math.sin(ti), K.cy + x * Math.sin(ti) + y * Math.cos(ti)];
      };
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      if (j % 10 < 6) {
        const r = RG[j % 2],
          a = (j / n) * 6.283 * 3 + now * 0.4,
          w = pt(r, a);
        q.tx = w[0];
        q.ty = w[1];
        q.cc = q.c;
      } else {
        const s = j % 2 ? 1 : -1,
          L = 20 + (((j * 37) % 170) / 170) * 380,
          a = ba + (s < 0 ? Math.PI : 0);
        q.tx = K.cx + Math.cos(a) * L;
        q.ty = K.cy + Math.sin(a) * L * 0.62;
        q.cc = 2;
      }
    }
    K.kf = tt < K.wu ? 3 : 12;
    K.snap = tt > K.wu * 0.8;
    m.x = K.cx;
    m.y = K.cy;
    m.gone = 0;
    if (tt >= K.wu) {
      for (const r of RG) {
        g.lineStyle(6, 0xa46ef2, 0.18);
        g.beginPath();
        for (let k = 0; k <= 48; k++) {
          const w = pt(r, (k / 48) * 6.283);
          if (k) g.lineTo(w[0], w[1]);
          else g.moveTo(w[0], w[1]);
        }
        g.strokePath();
      }
      for (const s of [0, Math.PI])
        g.lineStyle(10, 0xffc860, 0.22).lineBetween(
          K.cx,
          K.cy,
          K.cx + Math.cos(ba + s) * 400,
          K.cy + Math.sin(ba + s) * 400 * 0.62
        );
    }
    if (tt < K.wu) {
      for (const r of RG) {
        g.lineStyle(2, 0xff3b4f, 0.25);
        g.beginPath();
        for (let k = 0; k <= 40; k++) {
          const w = pt(r, (k / 40) * 6.283);
          if (k) g.lineTo(w[0], w[1]);
          else g.moveTo(w[0], w[1]);
        }
        g.strokePath();
      }
      for (const s of [0, Math.PI])
        g.lineStyle(2, 0xffe066, 0.3).lineBetween(
          K.cx,
          K.cy,
          K.cx + Math.cos(ba + s) * 400,
          K.cy + Math.sin(ba + s) * 400 * 0.62
        );
    }
    const onR = (x, y, th) => {
        for (const r of RG)
          for (let k = 0; k < 48; k++) {
            const w = pt(r, (k / 48) * 6.283);
            if (Math.hypot(x - w[0], y - w[1]) < th) return true;
          }
        return false;
      },
      onB = (x, y, th) => {
        for (const s of [0, Math.PI]) {
          const ux = Math.cos(ba + s),
            uy = Math.sin(ba + s) * 0.62,
            ul = Math.hypot(ux, uy),
            dx = x - K.cx,
            dy = y - K.cy,
            al = (dx * ux + dy * uy) / ul;
          if (al > 20 && Math.abs(dx * uy - dy * ux) / ul < th) return true;
        }
        return false;
      };
    if (tt >= K.wu) {
      if (onR(p.x, p.y, 10)) this.swHurt(m, 8, '행성 고리', 0.6);
      else if (onB(p.x, p.y, 9)) this.swHurt(m, 10, '펄서', 0.6);
    }
    if (Math.hypot(p.x - K.cx, p.y - K.cy) < 26) this.swHurt(m, 7, '거대 유충의 몸', 0.8);
    m.hzF = (x, y) => onR(x, y, 24) || onB(x, y, 26) || Math.hypot(x - K.cx, y - K.cy) < 40;
  }
  // ---------- 2페이즈 (체력 15% 이하): 밀물 + 잡아채는 손 ----------
  sw_tide0(m, p, K) {
    m.tided = 1;
    K.isl = [
      { x: 230, y: 110 },
      { x: 560, y: 96 },
      { x: 400, y: 240 },
      { x: 660, y: 262 },
      { x: 150, y: 262 }
    ];
    K.L2R = Math.random() < 0.5;
    K.ex = 3.0;
    K.food = 5;
    K.gt = 0;
    K.gc = null;
    this.dtx(400, 64, '바위 섬 위로 피하시오', '#ffe066');
  }
  // 패턴: 밀물
  sw_tide(m, dt, p, K) {
    const g = m.tg,
      t = K.t,
      n = m.P.length,
      now = this.time.now / 1000,
      IN = 3.0,
      HOLD = 6.2,
      OUT = 7.6;
    if (t > OUT) return 1;
    const fr = t < IN ? t / IN : t < HOLD ? 1 : Math.max(0, 1 - (t - HOLD) / (OUT - HOLD)),
      edge = K.L2R ? -40 + fr * 880 : 840 - fr * 880,
      inT = x => (K.L2R ? x < edge : x > edge);
    for (const s of K.isl) {
      g.fillStyle(0x5a5070, 1).fillEllipse(s.x, s.y + 4, 80, 52);
      g.fillStyle(0x857aa0, 1).fillEllipse(s.x, s.y, 76, 48);
      g.lineStyle(1.5, 0xc8c0e0, 0.8).strokeEllipse(s.x, s.y, 76, 48);
    }
    g.fillStyle(0x3a8a5a, 0.18).fillRect(
      K.L2R ? 0 : Math.max(0, edge),
      0,
      K.L2R ? Math.max(0, edge) : 800 - Math.max(0, edge),
      360
    );
    const onIsl = (x, y) => K.isl.find(s => ((x - s.x) / 38) ** 2 + ((y - s.y) / 24) ** 2 < 1);
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      const yy = 20 + (((j * 53) % n) / n) * 320,
        band = K.L2R ? Math.max(0, edge) : 800 - Math.max(0, 800 - edge);
      let xx;
      if (j % 3 == 0) xx = edge + Math.sin(now * 3 + yy * 0.05) * 10;
      else {
        const w = K.L2R ? Math.max(10, edge) : Math.max(10, 800 - edge);
        xx = K.L2R ? (((j * 97) % 1000) / 1000) * w : 800 - (((j * 97) % 1000) / 1000) * w;
      }
      const isl = onIsl(xx, yy);
      if (isl) xx += xx < isl.x ? -40 : 40;
      q.tx = xx;
      q.ty = yy;
    }
    K.kf = 6;
    m.gone = 1;
    m.x = K.L2R ? Math.max(40, edge - 30) : Math.min(760, edge + 30);
    m.y = 180;
    if (inT(p.x) && !onIsl(p.x, p.y)) this.swHurt(m, 3, '밀물', 0.8);
    // 서 있는 섬 밑에서 손이 올라온다
    if (t > IN + 0.3 && t < HOLD) {
      K.gt -= dt;
      const me = onIsl(p.x, p.y);
      if (!K.gc && K.gt <= 0 && me) {
        K.gc = { s: me, t: 0 };
        K.gt = 1.7;
      }
      if (K.gc) {
        const G = K.gc;
        G.t += dt;
        const k = Math.min(1, G.t / 0.9),
          pu = 0.5 + 0.5 * Math.sin(now * 14);
        g.fillStyle(0xff3b4f, 0.1 + 0.2 * k).fillEllipse(G.s.x, G.s.y, 70, 44);
        g.lineStyle(2, 0xff5a7a, 0.6 + 0.3 * pu).strokeEllipse(G.s.x, G.s.y, 70, 44);
        if (G.t >= 0.9 && !G.h) {
          G.h = 1;
          this.cameras.main.shake(140, 0.006);
          if (onIsl(p.x, p.y) === G.s) {
            this.swHurt(m, 16, '섬 밑에서 잡아채는 손');
            this.slow = Math.max(this.slow || 0, 0.8);
          }
        }
        if (G.t > 1.5) K.gc = null;
      }
    }
    m.hzF = (x, y) => (inT(x) && !onIsl(x, y)) || (K.gc && onIsl(x, y) === K.gc.s);
  }
