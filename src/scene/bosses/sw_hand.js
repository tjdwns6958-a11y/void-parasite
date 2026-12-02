// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 손 공격·엔딩 직전
  // ===== v39 손 공격: 쓸어 가는 손(P1) → 기어 오는 손(P4) =====
  // ① 화면 끝에서 거대한 손이 손가락 다섯 줄로 바닥을 쓴다 (손가락 사이 틈 줄이 안전, 2페이즈는 반대쪽에서 한 번 더)
  // ② 그 손이 손가락 끝으로 서서 나를 따라 걸어오며 찍는다 → 박혀 있는 손끝마디를 물면 터지고 느려진다 → 다섯 개를 다 터뜨리면 멈추고 무너진다
  sw_hand0(m, p, K) {
    const P2 = m.ph == 2;
    K.dir = p.x < 400 ? -1 : 1;
    K.sw = 0;
    K.nsw = P2 ? 2 : 1;
    K.st = 'sweep';
    K.t0 = 0;
    K.pop = 0;
    K.sp = 1;
    K.stp = 0;
    K.maxS = P2 ? 7 : 6;
    K.ex = 2;
    K.food = 2;
    this.swHandLanes(K);
    if ((m.hdN = (m.hdN || 0) + 1) <= 2) this.dtx(400, 64, '손가락을 피하시오', '#ffe066');
  }
  // 손 쓸기 줄 위치
  swHandLanes(K) {
    const o = (Math.random() - 0.5) * 30 + (K.sw % 2 ? 31 : 0);
    K.L = [0, 1, 2, 3, 4].map(i => 50 + i * 64 + o);
  }
  // 패턴: 따라 걷는 손
  sw_hand(m, dt, p, K) {
    if (K.st != 'sweep') return this.swHandWalk(m, dt, p, K);
    const g = m.tg,
      n = m.P.length,
      now = this.time.now / 1000,
      t = K.t - K.t0,
      TEL = K.sw ? 0.8 : 0.9,
      EXT = 0.5,
      HOLD = 0.18,
      RET = 0.42,
      X1 = K.dir < 0 ? 14 : 786,
      PX = K.dir < 0 ? 772 : 28;
    let tip;
    if (t < TEL) tip = PX;
    else if (t < TEL + EXT) {
      const k = (t - TEL) / EXT;
      tip = PX + (X1 - PX) * (k * k * (3 - 2 * k));
    } else if (t < TEL + EXT + HOLD) tip = X1;
    else {
      const k = Math.min(1, (t - TEL - EXT - HOLD) / RET);
      tip = X1 + (PX - X1) * k * k;
    }
    const pu = 0.5 + 0.5 * Math.sin(now * 14);
    for (const l of K.L) {
      g.fillStyle(0xff3b4f, t < TEL ? 0.08 + 0.16 * (t / TEL) : 0.1).fillRect(0, l - 14, 800, 28);
      g.lineStyle(1.5, 0xff5a7a, t < TEL ? 0.45 + 0.4 * pu : 0.3).strokeRect(-4, l - 14, 808, 28);
    }
    if (t >= TEL) {
      const lo = Math.min(tip, PX),
        hi = Math.max(tip, PX);
      for (const l of K.L) {
        g.fillStyle(0x3a1d66, 0.55).fillRoundedRect(lo, l - 11, hi - lo, 22, 10);
        g.lineStyle(1, 0xc8a8ff, 0.5).strokeRoundedRect(lo, l - 11, hi - lo, 22, 10);
      }
    }
    if (t < TEL)
      for (let i = 0; i < 4; i++) {
        const y = (K.L[i] + K.L[i + 1]) / 2;
        for (let x = 16; x < 790; x += 24) g.lineStyle(1.5, 0xffe066, 0.55).lineBetween(x, y, x + 11, y);
      }
    // 점: 손등은 화면 끝, 손가락 다섯 줄은 손끝까지
    let j = 0;
    const pa = Math.floor(n * 0.3);
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      if (j <= pa) {
        q.tx = PX - K.dir * (16 + Math.abs(q.bx) * 1.3);
        q.ty = K.L[2] + q.by * 3.2;
      } else {
        const f = j % 5,
          u = ((j * 7) % 37) / 37;
        q.tx = PX + (tip - PX) * u + K.dir * Math.sin(q.ph) * 3;
        q.ty = K.L[f] + Math.sin(q.ph + u * 9) * 6;
      }
    }
    // 손끝 (금빛 손톱)
    if (t >= TEL)
      for (const l of K.L) {
        m.fg.fillStyle(0xffe8b0, 0.9).fillCircle(tip, l, 5);
        m.fg.lineStyle(2, 0xffffff, 0.5).strokeCircle(tip, l, 8);
      }
    K.kf = t < TEL ? 6 : t < TEL + EXT ? 22 : 14;
    m.gone = 1;
    m.x = PX;
    m.y = K.L[2];
    const lo = Math.min(tip, PX),
      hi = Math.max(tip, PX);
    if (t >= TEL && p.x > lo - 6 && p.x < hi + 6 && K.L.some(l => Math.abs(p.y - l) < 16))
      this.swHurt(m, 10, '쓸어 가는 손가락', 1.0);
    m.hzF = (x, y) => K.L.some(l => Math.abs(y - l) < 26) && (t < TEL || (x > lo - 30 && x < hi + 30));
    if (t >= TEL + EXT + HOLD + RET) {
      K.sw++;
      if (K.sw < K.nsw) {
        K.dir = -K.dir;
        this.swHandLanes(K);
        K.t0 = K.t;
        return;
      }
      this.swHandStart(m, p, K);
    }
  }
  // 손 패턴 시작
  swHandStart(m, p, K) {
    K.st = 'walk';
    const mir = Math.random() < 0.5 ? 1 : -1;
    K.F = [
      [-1.2, 0.72],
      [-0.48, 0.95],
      [-0.16, 1.05],
      [0.16, 0.98],
      [0.48, 0.82]
    ].map(([da, l]) => ({ da: da * mir, l, on: 1 }));
    const x = K.dir < 0 ? 690 : 110,
      y = Phaser.Math.Clamp(p.y, 110, 250);
    K.H = { x, y, a: Math.atan2(p.y - y, p.x - x) };
    K.tp = this.swHandTipsAt(K, K.H);
    this.swHandStep(m, p, K);
    if ((m.hwN = (m.hwN || 0) + 1) <= 2) this.dtx(400, 64, '금색 손끝마디를 무시오', '#ffe066');
  }
  // 손가락 끝 위치
  swHandTipsAt(K, H) {
    return K.F.map(f => ({
      x: H.x + Math.cos(H.a + f.da) * (26 + 62 * f.l),
      y: H.y + Math.sin(H.a + f.da) * (26 + 62 * f.l) * 0.85
    }));
  }
  // 손 한 걸음
  swHandStep(m, p, K) {
    const H = K.H,
      P2 = m.ph == 2,
      sp = K.sp;
    K.T = (P2 ? 1.25 : 1.45) / sp;
    K.ft = 0;
    K.stomped = 0;
    const vx = P2 && p.body ? p.body.velocity.x * 0.25 : 0,
      vy = P2 && p.body ? p.body.velocity.y * 0.25 : 0,
      tx = p.x + vx,
      ty = p.y + vy,
      dx = tx - H.x,
      dy = ty - H.y,
      d = Math.hypot(dx, dy) || 1;
    const mv = Math.min(Math.max(0, d - 80), (P2 ? 100 : 88) * sp),
      nx = Phaser.Math.Clamp(H.x + (dx / d) * mv, 80, 720),
      ny = Phaser.Math.Clamp(H.y + (dy / d) * mv, 80, 280);
    K.H0 = { x: H.x, y: H.y, a: H.a };
    K.H1 = { x: nx, y: ny, a: Math.atan2(ty - ny, tx - nx) };
    K.nt = this.swHandTipsAt(K, K.H1);
    K.stp++;
  }
  // 손 걷기 진행
  swHandWalk(m, dt, p, K) {
    const g = m.tg,
      n = m.P.length,
      now = this.time.now / 1000,
      H = K.H;
    if (K.st == 'fall') {
      K.fa += dt;
      for (const q of m.P)
        if (q.on) {
          q.tx = H.x + q.bx * 1.9;
          q.ty = H.y + q.by * 1.7 + K.fa * 24;
        }
      K.kf = 4;
      m.gone = K.fa < 0.3 ? 1 : 0;
      m.x = H.x;
      m.y = H.y;
      m.hzF = null;
      return K.fa > 0.5;
    }
    K.ft += dt;
    const LIFT = 0.48,
      f = K.ft / K.T;
    if (f < LIFT) {
      const k = f / LIFT,
        e = k * k * (3 - 2 * k);
      H.x = K.H0.x + (K.H1.x - K.H0.x) * e;
      H.y = K.H0.y + (K.H1.y - K.H0.y) * e;
      H.a = K.H0.a + Phaser.Math.Angle.Wrap(K.H1.a - K.H0.a) * e;
    } else if (!K.stomped) {
      K.stomped = 1;
      H.x = K.H1.x;
      H.y = K.H1.y;
      H.a = K.H1.a;
      K.tp = K.nt;
      this.cameras.main.shake(110, 0.004);
      let hit = 0;
      K.F.forEach((fg, i) => {
        if (!fg.on) return;
        const c = K.tp[i];
        if (!hit && ((p.x - c.x) / 25) ** 2 + ((p.y - c.y) / 19) ** 2 < 1) {
          hit = 1;
          this.swHurt(m, 10, '손끝 찍기');
        }
        const r = this.add.ellipse(c.x, c.y, 30, 20).setStrokeStyle(2, 0xe8d6ff, 0.7).setDepth(12);
        this.tweens.add({
          targets: r,
          scaleX: 2,
          scaleY: 2,
          alpha: 0,
          duration: 320,
          onComplete: () => r.destroy()
        });
      });
    }
    const lift = f < LIFT ? Math.sin((Math.PI * f) / LIFT) : 0,
      cur = f < LIFT ? this.swHandTipsAt(K, H) : K.tp,
      al = K.F.map((x, i) => (x.on ? i : -1)).filter(i => i >= 0);
    if (f < LIFT) {
      const k = f / LIFT;
      for (const i of al) {
        const c = K.nt[i];
        g.fillStyle(0xff3b4f, 0.08 + 0.2 * k).fillEllipse(c.x, c.y, 54, 40);
        g.lineStyle(2, 0xff5a7a, 0.5 + 0.4 * k).strokeEllipse(c.x, c.y, 54, 40);
      }
    } else
      for (const i of al) {
        const c = K.tp[i],
          pu = 0.5 + 0.5 * Math.sin(now * 10 + i);
        g.fillStyle(0xffe066, 0.22 + 0.2 * pu).fillCircle(c.x, c.y, 9);
        m.fg.lineStyle(2, 0xffe066, 0.55 + 0.35 * pu).strokeCircle(c.x, c.y, 10 + 2 * pu);
      }
    // 점: 손바닥(들림) + 남은 손가락
    let j = 0;
    const pa = Math.floor(n * (0.34 + (0.12 * (5 - al.length)) / 5));
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      if (j <= pa || !al.length) {
        q.tx = H.x + q.bx * 1.05;
        q.ty = H.y + q.by * 1.05 - lift * 6;
      } else {
        const fi = al[j % al.length],
          c = cur[fi],
          da = K.F[fi].da,
          bx = H.x + Math.cos(H.a + da) * 22,
          by = H.y + Math.sin(H.a + da) * 22 * 0.85,
          u = ((j * 7) % 29) / 29;
        q.tx = bx + (c.x - bx) * u + Math.sin(q.ph) * 2;
        q.ty = by + (c.y - by) * u - lift * 18 * Math.sin(Math.PI * Math.min(1, u * 1.1));
      }
    }
    m.gone = 1;
    m.x = H.x;
    m.y = H.y;
    K.kf = f < LIFT ? 10 : 16;
    m.hzF = f < LIFT ? (x, y) => al.some(i => Math.hypot(x - K.nt[i].x, y - K.nt[i].y) < 36) : null;
    if (K.ft >= K.T) {
      if (K.stp >= K.maxS) {
        K.ex = 2;
        K.food = 2;
        K.st = 'fall';
        K.fa = 0;
        this.dtx(H.x, H.y - 40, '손이 지쳐 무너진다', '#c8b8e8');
        return;
      }
      this.swHandStep(m, p, K);
    }
  }
  // 박혀 있는 손끝마디 (자동 테스트·물기 판정용)
  swHandTips() {
    const m = this.swOn;
    if (!m || !m.on || m.st != 'sk' || !m.sk || m.sk.k != 'hand') return null;
    const K = m.sk;
    if (K.st != 'walk' || K.ft / K.T < 0.48 || !K.tp) return null;
    return K.F.map((f, i) => (f.on ? K.tp[i] : null)).filter(Boolean);
  }
  // 손가락 끝 물기
  swHandBite(m, fx, fy) {
    const K = m.sk;
    if (!this.swHandTips()) return 0;
    const p = this.pl;
    for (let i = 0; i < 5; i++) {
      const fg = K.F[i];
      if (!fg.on) continue;
      const c = K.tp[i],
        dx = c.x - p.x,
        dy = c.y - p.y,
        d = Math.hypot(dx, dy);
      if (d < 50 && (dx * fx + dy * fy) / (d || 1) > 0.1) {
        fg.on = 0;
        K.pop++;
        K.sp = 1 - 0.1 * K.pop;
        let k = 0;
        for (const q of m.P)
          if (q.on && k < 14 && Math.hypot(q.x - c.x, q.y - c.y) < 40) {
            q.on = 0;
            k++;
          }
        this.swFood(m, c.x, c.y, 1);
        m.hp = Math.max(1, m.hp - m.mh * 0.02);
        this.dtx(c.x, c.y - 18, '손끝마디가 터졌다 (' + K.pop + '/5)', '#ffe066');
        for (let s = 0; s < 10; s++) {
          const a = (s / 10) * 6.283,
            b = this.add.circle(c.x, c.y, 2, 0xffe066).setDepth(12);
          this.tweens.add({
            targets: b,
            x: c.x + Math.cos(a) * 28,
            y: c.y + Math.sin(a) * 20,
            alpha: 0,
            duration: 300,
            onComplete: () => b.destroy()
          });
        }
        if (K.pop >= 5) {
          K.st = 'fall';
          K.fa = 0;
          K.ex = 3.2;
          K.food = 4;
          this.cameras.main.shake(260, 0.008);
          this.dtx(K.H.x, K.H.y - 46, '지금 여왕을 무시오', '#ffe066');
        }
        return 1;
      }
    }
    return 0;
  }
  // 블랙홀: 손바닥 없이 무리가 바로 소용돌이치며 빨려 든다
  sw_hole0(m, p, K) {
    const n0 = m.paN;
    m.paN = 9;
    this.sw_palms0(m, p, K);
    m.paN = n0;
    if ((m.hoN = (m.hoN || 0) + 1) <= 2) this.dtx(400, 64, '소용돌이를 피하시오', '#ffe066');
  }
  // 패턴: 블랙홀
  sw_hole(m, dt, p, K) {
    const t = K.t,
      FORM = 0.55,
      RUN = 1.25,
      MERGE = FORM + RUN;
    if (t < MERGE) {
      const g = m.tg,
        c = K.c,
        now = this.time.now / 1000,
        k = t < FORM ? 0 : Math.min(1, (t - FORM) / RUN),
        e = k * k * (3 - 2 * k),
        pu = 0.5 + 0.5 * Math.sin(now * 14);
      g.fillStyle(0xff3b4f, 0.08 + 0.14 * (t / MERGE)).fillEllipse(c.x, c.y, K.R * 2, K.R * 1.44);
      g.lineStyle(2, 0xff5a7a, 0.6 + 0.3 * pu).strokeEllipse(c.x, c.y, K.R * 2, K.R * 1.44);
      let j = 0;
      const n = m.P.length;
      for (const q of m.P) {
        if (!q.on) continue;
        j++;
        const a = (j / n) * 6.283 * 3 + t * (2 + 5 * e),
          r = (250 * (1 - e) + 10) * (0.6 + (0.4 * ((j * 13) % 17)) / 17);
        q.tx = c.x + Math.cos(a) * r;
        q.ty = c.y + Math.sin(a) * r * 0.75;
      }
      K.kf = t < FORM ? 5 : 10;
      m.gone = 1;
      m.x = c.x;
      m.y = c.y - 200;
      m.hzF = (x, y) => ((x - c.x) / (K.R + 18)) ** 2 + ((y - c.y) / (K.R * 0.72 + 14)) ** 2 < 1;
      return;
    }
    return this.sw_palms(m, dt, p, K);
  }
  // ===== v39 엔딩 직전: 빨려 드는 정적 (E1) — 무리가 여왕 한 점으로 빨려 들고, 빛이 꺼진 뒤 그 한 점에서 끝난다 =====
  swImplode(m, x, y, s, P) {
    if (this.impS || this.over) return;
    const cam = this.cameras.main,
      g = this.add.graphics().setDepth(8.7),
      dk = this.add.rectangle(400, 180, 800, 360, 0x000000, 1).setDepth(8.4).setAlpha(0),
      pt = this.add.graphics().setDepth(8.8);
    const I = (this.impS = { g, dk, pt, P }),
      CX = 400,
      CY = 168,
      sc0 = s ? s.scaleX : 1.9;
    for (const q of P) {
      q.r = Math.hypot(q.x - x, (q.y - y) / 0.8);
      q.a = Math.atan2((q.y - y) / 0.8, q.x - x);
    }
    if (s) {
      s.clearTint();
      s.setTint(0xffe8a0);
    }
    const drawPt = (px, py, r, al) => {
      pt.clear();
      pt.fillStyle(0xfff4dc, 0.07 * al).fillCircle(px, py, r * 7);
      pt.fillStyle(0xfff4dc, 0.18 * al).fillCircle(px, py, r * 3.2);
      pt.fillStyle(0xffffff, al).fillCircle(px, py, r);
    };
    const kill = () => {
      if (s && s.scene) s.destroy();
      s = null;
    };
    this.cineStart(
      4.6,
      (t, dt) => {
        dt = dt || 0.016;
        const now = this.time.now / 1000;
        if (t < 2.1) {
          const k = t / 2.1,
            w = 1.5 + 9 * k * k,
            sh = Math.exp(-dt * (0.15 + 9 * k * k * k * k));
          g.clear();
          for (const q of P) {
            if (q.r <= 0) continue;
            q.a += w * dt * (60 / (q.r + 40));
            q.r *= sh;
            if (q.r < 6) q.r = 0;
            q.x = x + Math.cos(q.a) * q.r;
            q.y = y + Math.sin(q.a) * q.r * 0.8;
            g.fillStyle(q.c ? 0xa46ef2 : 0x7ae698, Math.min(1, q.r / 30 + 0.25)).fillRect(
              q.x - 1,
              q.y - 1,
              q.r > 40 ? 3 : 2,
              2
            );
          }
          dk.setAlpha(0.9 * k * k);
          if (s) s.setScale(sc0 * (1 - 0.55 * k)).setRotation(t * t * 2);
        } else if (t < 2.45) {
          g.clear();
          const k = (t - 2.1) / 0.35;
          dk.setAlpha(0.9 + 0.1 * k);
          if (s) s.setScale(sc0 * 0.45 * (1 - k)).setAlpha(1 - k * 0.5);
          drawPt(x, y, 1.2 + 1.2 * k, k);
        } else if (t < 3.1) {
          kill();
          g.clear();
          dk.setAlpha(1);
          drawPt(x, y, 2.4, 1);
        } else {
          kill();
          g.clear();
          dk.setAlpha(1);
          const k = Math.min(1, (t - 3.1) / 1.3),
            e = k * k * (3 - 2 * k);
          drawPt(x + (CX - x) * e, y + (CY - y) * e, 2.4 + 0.4 * Math.sin(now * 2.2), 1);
        }
        if (t > 0.3 && t < 0.32) cam.zoomTo(VZ * 1.1, 2200, 'Sine.easeInOut');
        if (t > 3.1 && t < 3.12) cam.zoomTo(VZ * 1, 1300, 'Sine.easeInOut');
      },
      () => {
        kill();
        g.clear();
        dk.setAlpha(1);
        cam.zoomTo(VZ * 1, 300);
        this.hudVis(false);
        this.ending('흩어진 무리가 빨려 든 자리에, 빛 한 점만이 남았다.', 2);
        let tt = 0;
        I.ev = this.time.addEvent({
          delay: 16,
          loop: true,
          callback: () => {
            tt += 0.016;
            if (!pt.scene) {
              I.ev.remove();
              return;
            }
            drawPt(CX, CY, 2.4 + 0.4 * Math.sin(tt * 2.2), 1);
          }
        });
      }
    );
  }

