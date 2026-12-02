// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 변신·처치·겹 고리·별똥 은하
  // ---------- 변신: 여왕이 무리를 입는다 ----------
  swTrans(m) {
    m.ms = null;
    m.st = 'trans';
    m.tm = 0;
    m.sk = null;
    m.ex = 0;
    this.emPull = null;
    this.tel = this.tel.filter(q => q.m !== m);
    m.hp = Math.max(m.hp, m.mh * 0.5);
    this.inv = Math.max(this.inv, 3);
    const t1 = this.add
        .text(400, 74, '무리를 입은 여왕', ST({ fontSize: '24px', fontStyle: 'bold', color: '#ffc860' }))
        .setOrigin(0.5)
        .setDepth(151)
        .setAlpha(0),
      t2 = this.add
        .text(400, 104, '여왕이 거대한 유충이 된다', ST({ fontSize: '12px', color: '#e8d8c0' }))
        .setOrigin(0.5)
        .setDepth(151)
        .setAlpha(0);
    m.tt = [t1, t2];
    this.tweens.add({ targets: [t1, t2], alpha: 1, duration: 400 });
  }
  // 2페이즈로 넘어가는 연출
  swTransU(m, dt) {
    m.tm += dt;
    const t = m.tm,
      now = this.time.now / 1000;
    m.x += (400 - m.x) * Math.min(1, dt * 2);
    m.y += (170 - m.y) * Math.min(1, dt * 2);
    for (const q of m.P) {
      if (!q.on && t > 0.5 && Math.random() < 0.02) {
        q.on = 1;
        q.x = Math.random() * 800;
        q.y = Math.random() < 0.5 ? -10 : 370;
      }
      if (!q.on) continue;
      const a = Math.atan2(q.y - m.y, q.x - m.x) + dt * 4,
        r = Math.max(4, Math.hypot(q.x - m.x, q.y - m.y) * (t < 1.6 ? 0.95 : 1.0));
      q.tx = m.x + Math.cos(a) * r;
      q.ty = m.y + Math.sin(a) * r;
    }
    this.swMove(m, dt, 10);
    if (m.spr)
      m.spr
        .setPosition(m.x, m.y)
        .setScale(1.2 + 0.7 * Math.min(1, t / 2))
        .setRotation(t * 3)
        .setTint(0xffffff);
    if (t > 1.9 && !m.fl2) {
      m.fl2 = 1;
      this.cameras.main.flash(300, 255, 220, 160);
      this.cameras.main.shake(500, 0.012);
      m.N = 420;
      while (m.P.length < m.N) {
        const a = Math.random() * 6.283,
          r = Math.abs(Math.random() + Math.random() + Math.random() - 1.5) * 30;
        m.P.push({
          x: m.x,
          y: m.y,
          tx: m.x,
          ty: m.y,
          bx: Math.cos(a) * r,
          by: Math.sin(a) * r * 0.75,
          ph: Math.random() * 6.283,
          c: m.P.length % 2,
          on: 1,
          k: 2 + Math.random() * 2
        });
      }
      for (const q of m.P) q.on = 1;
    }
    this.swDraw(m);
    if (t > 2.8) {
      m.ph = 2;
      m.st = 'idle';
      m.cd = 1;
      m.hist = [];
      m.bag = null;
      m.seq = 0;
      if (m.spr) m.spr.clearTint();
      (m.tt || []).forEach(o =>
        this.tweens.add({ targets: o, alpha: 0, duration: 500, onComplete: () => o.destroy() })
      );
      m.tt = null;
    }
  }
  // ---------- 처치 ----------
  swDie(m) {
    if (!m.on) return;
    if (m.ph == 1) {
      if (m.st != 'trans') {
        m.hp = m.mh * 0.5;
        this.swTrans(m);
      }
      return;
    }
    m.on = 0;
    m.gone = 1;
    m.st = 'dead';
    if (this.rec && this.rec.sw0) this.rec.swT = Math.round((this.time.now - this.rec.sw0) / 1000);
    this.kc = (this.kc || 0) + 1;
    this.emPull = null;
    this.tel = this.tel.filter(q => q.m !== m);
    if (m.lvT) {
      m.lvT.destroy();
      m.lvT = null;
    }
    if (this.swNm) {
      this.swNm.destroy();
      this.swNm = null;
    }
    const x = m.x,
      y = m.y,
      s = m.spr;
    m.spr = null;
    if (m.tg) m.tg.clear();
    if (m.fg) m.fg.clear();
    const P = m.P.concat(...(m.MC || []).map(c => c.P)).filter(q => q.on);
    if (m.pg) m.pg.clear();
    m.MC = null;
    m.ms = null;
    this.gainXp(220);
    this.dtx(x, y - 50, '여왕이 무너진다', '#ffe066');
    this.swOn = null;
    this.time.delayedCall(30, () => {
      if (!this.over) this.swImplode(m, x, y, s, P);
    });
  }
  // 자동 테스트용: 지금 위험한 자리인가 (예고 포함)
  swDanger(x, y) {
    const m = this.swOn;
    if (!m || !m.on) return false;
    try {
      if (m.MC && m.MC.some(c => Math.hypot(x - c.x, y - c.y) < c.rad + 18)) return true;
      if (m.ms && m.ms.some(q => Math.hypot(x - q.x, y - q.y) < 34)) return true;
      if (m.hzF && m.hzF(x, y)) return true;
      for (const q of this.tel) if (q.dmg && this.telIn(q, x, y)) return true;
    } catch (e) {}
    return false;
  }
  // ===== v38: 1페이즈 세 겹 고리 (틈이 계단처럼 어긋난다) =====
  sw_ring30(m, p, K) {
    K.cx = Phaser.Math.Clamp(p.x, 60, 740);
    K.cy = Phaser.Math.Clamp(p.y, 60, 300);
    const b = Math.random() * 6.283,
      sd = Math.random() < 0.5 ? 1 : -1,
      st = () => sd * (0.62 + Math.random() * 0.18);
    K.R = [{ R0: 118, ga: b }];
    K.R.push({ R0: 183, ga: K.R[0].ga + st() });
    K.R.push({ R0: 248, ga: K.R[1].ga + st() });
    K.gw = 0.56;
    K.wu = 0.95;
    K.v = m.ph == 2 ? 88 : 76;
    K.ex = 1.3;
    K.src = '세 겹 고리';
    if ((m.r3N = (m.r3N || 0) + 1) <= 2) this.dtx(400, 64, '고리의 금빛 틈으로 피하시오', '#ffe066');
  }
  // 패턴: 세 겹 고리
  sw_ring3(m, dt, p, K) {
    const g = m.tg,
      pu = 0.5 + 0.5 * Math.sin(this.time.now / 70),
      tt = Math.max(0, K.t - K.wu);
    let alive = 0;
    const rs = K.R.map(r => {
      const R = r.R0 - tt * K.v;
      if (R > 14) alive++;
      return { R: Math.max(14, R), ga: r.ga, on: R > 14 };
    });
    if (!alive) return 1;
    for (const r of rs)
      if (r.on) this.swRingDraw(g, K.cx, K.cy, r.R, [[r.ga, K.gw]], K.t < K.wu ? 0.35 : 0.75, pu);
    const n = m.P.length,
      per = Math.ceil(n / 3);
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      const ri = j % 3,
        r = rs[ri];
      j++;
      if (!r.on) {
        q.tx = K.cx + q.bx * 0.4;
        q.ty = K.cy + q.by * 0.4;
        continue;
      }
      const a = r.ga + K.gw + ((((j / 3) | 0) % per) / per) * (6.283 - 2 * K.gw);
      q.tx = K.cx + Math.cos(a) * (r.R + Math.sin(q.ph) * 2);
      q.ty = K.cy + Math.sin(a) * (r.R + Math.sin(q.ph) * 2) * 0.8;
    }
    const out = rs[2],
      oa = out.ga + Math.PI;
    m.x = K.cx + Math.cos(oa) * out.R;
    m.y = K.cy + Math.sin(oa) * out.R * 0.8;
    m.gone = 1;
    K.kf = K.t < K.wu ? 4 : 12;
    if (K.t > K.wu)
      for (const r of rs)
        if (r.on && this.swOnRing(p.x, p.y, K.cx, K.cy, r.R, [[r.ga, K.gw]], 0.8, 10)) {
          this.swHurt(m, 9, K.src, 0.7);
          break;
        }
    m.hzF = (x, y) =>
      rs.some(r => {
        if (!r.on) return false;
        const d = Math.hypot(x - K.cx, (y - K.cy) / 0.8);
        return (
          d < r.R + 22 &&
          d > r.R - 46 &&
          !this.swInGap(Math.atan2((y - K.cy) / 0.8, x - K.cx), [[r.ga, K.gw * 0.8]])
        );
      });
  }
  // ===== v38: 세포 분열 무리가 다음 패턴이 끝날 때까지 남아 쫓아온다 =====
  swMcFrom(m, K) {
    const keep = [];
    const dead = new Set();
    for (const c of K.cl) {
      if (c.real) continue;
      const objs = c.ids.map(id => m.P[id]).filter(q => q && q.on),
        k = Math.max(4, Math.round(objs.length * 0.45)),
        P = objs.slice(0, k);
      if (P.length < 4) continue;
      P.forEach(q => dead.add(q));
      keep.push({ x: c.x, y: c.y, vx: c.vx, vy: c.vy, P, rad: Math.sqrt(P.length) * 1.9 + 4 });
    }
    m.P = m.P.filter(q => !dead.has(q));
    m.MC = keep.length ? keep : null;
    m.mcLeft = 2;
    if (m.MC && (m.mcN = (m.mcN || 0) + 1) <= 2) this.dtx(400, 84, '금빛 테두리 여왕을 무시오', '#9fe8b0');
  }
  // 분열한 작은 무리 쫓아오기
  swMcU(m, dt, p) {
    const now = this.time.now / 1000;
    for (const c of m.MC) {
      const dx = p.x - c.x,
        dy = p.y - c.y,
        d = Math.hypot(dx, dy) || 1,
        sp = 64;
      c.vx += ((dx / d) * sp - c.vx) * Math.min(1, dt * 1.4);
      c.vy += ((dy / d) * sp - c.vy) * Math.min(1, dt * 1.4);
      for (const o of m.MC)
        if (o !== c) {
          const ex = c.x - o.x,
            ey = c.y - o.y,
            ed = Math.hypot(ex, ey) || 1;
          if (ed < 46) {
            c.vx += (ex / ed) * 240 * dt;
            c.vy += (ey / ed) * 240 * dt;
          }
        }
      c.x = Phaser.Math.Clamp(c.x + c.vx * dt, 40, 760);
      c.y = Phaser.Math.Clamp(c.y + c.vy * dt, 40, 320);
      for (const q of c.P) {
        q.tx = c.x + (q.bx / 30) * c.rad + Math.sin(now * 3 + q.ph) * 1.5;
        q.ty = c.y + (q.by / 30) * c.rad;
        const f = Math.min(1, dt * 8);
        q.x += (q.tx - q.x) * f;
        q.y += (q.ty - q.y) * f;
      }
      if (Math.hypot(p.x - c.x, p.y - c.y) < c.rad * 0.8 + 5) this.swHurt(m, 7, '분열한 무리', 0.8);
    }
  }
  // 분열한 무리 다시 합치기
  swMcMerge(m) {
    if (!m.MC) return;
    for (const c of m.MC)
      for (const q of c.P) {
        q.tx = m.x;
        q.ty = m.y;
        m.P.push(q);
      }
    m.MC = null;
  }
  // 분열한 무리 물기
  swMcBite(m, fx, fy) {
    const p = this.pl;
    for (const c of m.MC.slice()) {
      const dx = c.x - p.x,
        dy = c.y - p.y,
        d = Math.hypot(dx, dy);
      if (d < C.BITE.range + c.rad && (dx * fx + dy * fy) / (d || 1) > 0.2) {
        m.MC.splice(m.MC.indexOf(c), 1);
        c.P.forEach(q => (q.on = 0));
        if (!m.MC.length) m.MC = null;
        this.swFood(m, c.x, c.y, Math.min(3, Math.max(1, (c.P.length / 12) | 0)));
        this.dtx(c.x, c.y - 16, '무리가 터졌다', '#9fe8b0');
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
        return 1;
      }
    }
    return 0;
  }
  // ===== v39: 1페이즈 R1 — 회전하는 세 겹 고리 =====
  sw_ringr0(m, p, K) {
    m.r3N = 9;
    this.sw_ring30(m, p, K);
    const s0 = Math.random() < 0.5 ? 1 : -1;
    K.R.forEach((r, i) => {
      r.w = (i % 2 ? -1 : 1) * s0 * (0.45 + i * 0.1);
    });
    K.src = '회전하는 세 겹 고리';
    K.wu = 1.0;
    if ((m.rrN = (m.rrN || 0) + 1) <= 2) this.dtx(400, 64, '도는 고리의 틈으로 피하시오', '#ffe066');
  }
  // 패턴: 회전하는 고리
  sw_ringr(m, dt, p, K) {
    const g = m.tg,
      pu = 0.5 + 0.5 * Math.sin(this.time.now / 70),
      tt = Math.max(0, K.t - K.wu);
    let alive = 0;
    const rs = K.R.map(r => {
      const R = r.R0 - tt * K.v;
      if (R > 14) alive++;
      return { R: Math.max(14, R), ga: r.ga + r.w * tt, w: r.w, on: R > 14 };
    });
    if (!alive) return 1;
    for (const r of rs)
      if (r.on) {
        this.swRingDraw(g, K.cx, K.cy, r.R, [[r.ga, K.gw]], K.t < K.wu ? 0.35 : 0.75, pu);
        // 틈이 도는 방향 (금빛 화살)
        const sg = Math.sign(r.w),
          a0 = r.ga + sg * (K.gw + 0.06),
          a1 = a0 + sg * 0.32,
          R2 = r.R + 9;
        g.lineStyle(2, 0xffe066, 0.55 + 0.4 * pu);
        g.beginPath();
        for (let k = 0; k <= 6; k++) {
          const a = a0 + ((a1 - a0) * k) / 6,
            x = K.cx + Math.cos(a) * R2,
            y = K.cy + Math.sin(a) * R2 * 0.8;
          if (k) g.lineTo(x, y);
          else g.moveTo(x, y);
        }
        g.strokePath();
        const ax = K.cx + Math.cos(a1) * R2,
          ay = K.cy + Math.sin(a1) * R2 * 0.8,
          ta = Math.atan2(Math.cos(a1) * R2 * 0.8 * sg, -Math.sin(a1) * R2 * sg);
        g.fillStyle(0xffe066, 0.55 + 0.4 * pu).fillTriangle(
          ax + Math.cos(ta) * 5,
          ay + Math.sin(ta) * 5,
          ax + Math.cos(ta + 2.4) * 4,
          ay + Math.sin(ta + 2.4) * 4,
          ax + Math.cos(ta - 2.4) * 4,
          ay + Math.sin(ta - 2.4) * 4
        );
      }
    const n = m.P.length,
      per = Math.ceil(n / 3);
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      const r = rs[j % 3];
      j++;
      if (!r.on) {
        q.tx = K.cx + q.bx * 0.4;
        q.ty = K.cy + q.by * 0.4;
        continue;
      }
      const a = r.ga + K.gw + ((((j / 3) | 0) % per) / per) * (6.283 - 2 * K.gw);
      q.tx = K.cx + Math.cos(a) * r.R;
      q.ty = K.cy + Math.sin(a) * r.R * 0.8;
    }
    const out = rs[2],
      oa = out.ga + Math.PI;
    m.x = K.cx + Math.cos(oa) * out.R;
    m.y = K.cy + Math.sin(oa) * out.R * 0.8;
    m.gone = 1;
    K.kf = K.t < K.wu ? 4 : 14;
    K.snap = K.t > K.wu;
    if (K.t > K.wu)
      for (const r of rs)
        if (r.on && this.swOnRing(p.x, p.y, K.cx, K.cy, r.R, [[r.ga, K.gw]], 0.8, 10)) {
          this.swHurt(m, 8, K.src, 0.7);
          break;
        }
    m.hzF = (x, y) =>
      rs.some(r => {
        if (!r.on) return false;
        const d = Math.hypot(x - K.cx, (y - K.cy) / 0.8);
        return (
          d < r.R + 22 &&
          d > r.R - 46 &&
          !this.swInGap(Math.atan2((y - K.cy) / 0.8, x - K.cx), [[r.ga + r.w * 0.25, K.gw * 0.75]])
        );
      });
  }
  // ===== v39: 2페이즈 R3 — 쫓아오는 고리 (어렵게) =====
  sw_ringc0(m, p, K) {
    K.rs = [];
    K.n = 0;
    K.N = 6;
    K.iv = 0.5;
    K.nx = 0;
    K.ex = 1.5;
    K.src = '쫓아오는 고리';
    K.gw = 0.48;
    K.v = 106;
    K.R0 = 126;
    K.wu = 0.42;
    if ((m.rcN = (m.rcN || 0) + 1) <= 2) this.dtx(400, 64, '쫓아오는 고리를 피하시오', '#ffe066');
  }
  // 패턴: 쫓아오는 고리
  sw_ringc(m, dt, p, K) {
    const g = m.tg,
      pu = 0.5 + 0.5 * Math.sin(this.time.now / 60),
      b = this.pl.body,
      vx = b ? b.velocity.x : 0,
      vy = b ? b.velocity.y : 0;
    K.nx -= dt;
    if (K.n < K.N && K.nx <= 0) {
      K.nx = K.iv;
      const lead = K.n % 2 ? 0.5 : 0.15;
      K.rs.push({
        x: Phaser.Math.Clamp(p.x + vx * lead, 40, 760),
        y: Phaser.Math.Clamp(p.y + vy * lead, 40, 320),
        ga: Math.random() * 6.283,
        t: 0
      });
      K.n++;
    }
    let act = 0;
    for (const r of K.rs) {
      r.t += dt;
      const tt = Math.max(0, r.t - K.wu);
      r.R = K.R0 - tt * K.v;
      r.on = r.R > 12;
      if (r.on) act++;
    }
    if (K.n >= K.N && !act) return 1;
    for (const r of K.rs)
      if (r.on) {
        this.swRingDraw(g, r.x, r.y, r.R, [[r.ga, K.gw]], r.t < K.wu ? 0.28 : 0.78, pu);
        if (r.t < K.wu) {
          g.fillStyle(0xff3b4f, 0.5).fillCircle(r.x, r.y, 3);
        }
      }
    const A = K.rs.filter(r => r.on),
      n = m.P.length;
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      if (!A.length) {
        q.tx = m.x + q.bx;
        q.ty = m.y + q.by;
        continue;
      }
      const r = A[j % A.length],
        k = (((j / A.length) | 0) % 60) / 60,
        a = r.ga + K.gw + k * (6.283 - 2 * K.gw);
      q.tx = r.x + Math.cos(a) * r.R;
      q.ty = r.y + Math.sin(a) * r.R * 0.8;
    }
    K.kf = 16;
    K.snap = 1;
    m.gone = 1;
    const L = K.rs[K.rs.length - 1];
    if (L) {
      m.x = L.x;
      m.y = L.y;
    }
    for (const r of A)
      if (r.t > K.wu && this.swOnRing(p.x, p.y, r.x, r.y, r.R, [[r.ga, K.gw]], 0.8, 10)) {
        this.swHurt(m, 8, K.src, 0.6);
        break;
      }
    m.hzF = (x, y) =>
      A.some(r => {
        const d = Math.hypot(x - r.x, (y - r.y) / 0.8);
        return (
          d < r.R + 22 &&
          d > r.R - 50 &&
          !this.swInGap(Math.atan2((y - r.y) / 0.8, x - r.x), [[r.ga, K.gw * 0.75]])
        );
      }) ||
      (K.n < K.N && Math.hypot(x - p.x, y - p.y) < 20);
  }
  // ===== v39: G3 별똥 은하 + 은하 끝의 금빛 유도탄 =====
  sw_gstar0(m, p, K) {
    K.cx = 400;
    K.cy = 180;
    K.rot = Math.random() * 6.283;
    K.mv = 0.7;
    K.wu = 1.0;
    K.dur = 5.6;
    K.ex = 2.4;
    K.food = 4;
    K.cn = 1.1;
    K.mn = 1.6;
    K.cm = [];
    K.dir = Math.random() < 0.5 ? 1 : -1;
    this.dtx(400, 64, '별똥과 금빛 유도탄을 피하시오', '#ffe066');
  }
  // 패턴: 금빛 별 유도탄
  sw_gstar(m, dt, p, K) {
    const g = m.tg,
      now = this.time.now / 1000,
      n = m.P.length,
      RM = 300,
      AK = 0.017,
      AR = 4,
      SP = 6.283 / AR;
    if (K.t < K.mv) {
      m.x += (K.cx - m.x) * Math.min(1, dt * 4);
      m.y += (K.cy - m.y) * Math.min(1, dt * 4);
      for (const q of m.P)
        if (q.on) {
          q.tx = m.x + q.bx;
          q.ty = m.y + q.by;
        }
      return;
    }
    const t = K.t - K.mv;
    if (t > K.dur + 0.2 && !K.cm.length) return 1;
    const sp = (0.5 + 0.25 * Math.min(1, t / K.dur)) * K.dir;
    K.rot += sp * dt;
    const tip = arm => K.rot + RM * AK + arm * SP,
      armHit = (x, y, th) => {
        const dx = x - K.cx,
          dy = (y - K.cy) / 0.62,
          r = Math.hypot(dx, dy);
        if (r < 22 || r > RM + 8) return false;
        const a = Math.atan2(dy, dx);
        for (let k = 0; k < AR; k++)
          if (Math.abs(Phaser.Math.Angle.Wrap(a - (K.rot + r * AK + k * SP))) * r < th) return true;
        return false;
      };
    // 팔 (4개)
    const al = t < K.wu ? 0.3 : 1;
    let j = 0;
    const CM = Math.floor(n * 0.06);
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      if (j <= CM && K.cm.length) {
        const c = K.cm[j % K.cm.length];
        if (c.t > 0) {
          const b = ((j % 8) / 8) * 40;
          q.tx = K.cx + Math.cos(c.a) * Math.max(20, c.r - b);
          q.ty = K.cy + Math.sin(c.a) * Math.max(20, c.r - b) * 0.62;
          q.cc = 2;
          continue;
        }
      }
      q.cc = q.c;
      const arm = i % AR,
        r = 24 + (((i / AR) | 0) / (n / AR)) * (RM - 24),
        a = K.rot + r * AK + arm * SP + Math.sin(now * 2 + q.ph) * 0.025;
      q.tx = K.cx + Math.cos(a) * r;
      q.ty = K.cy + Math.sin(a) * r * 0.62;
    }
    K.kf = t < K.wu ? 3 : 12;
    K.snap = t > K.wu + 0.3;
    m.x = K.cx;
    m.y = K.cy;
    m.gone = 1;
    if (t < K.wu)
      for (let arm = 0; arm < AR; arm++) {
        g.lineStyle(2, 0xff3b4f, 0.22);
        g.beginPath();
        for (let r = 24; r <= RM; r += 14) {
          const a = K.rot + r * AK + arm * SP,
            x = K.cx + Math.cos(a) * r,
            y = K.cy + Math.sin(a) * r * 0.62;
          if (r > 24) g.lineTo(x, y);
          else g.moveTo(x, y);
        }
        g.strokePath();
      }
    if (t >= K.wu && t < K.dur) {
      // 별똥: 팔 끝이 빛난 뒤 바깥 방향 직선으로 튀어 나간다
      K.cn -= dt;
      if (K.cn <= 0) {
        K.cn = 1.25;
        const arms = Phaser.Utils.Array.Shuffle([0, 1, 2, 3]).slice(0, 2);
        for (const arm of arms) {
          const a = tip(arm) + K.dir * 0.35;
          K.cm.push({ a, r: 30, t: -0.6, arm });
          this.telAdd({
            k: 'l',
            x: K.cx + Math.cos(a) * 30,
            y: K.cy + Math.sin(a) * 30 * 0.62,
            x2: K.cx + Math.cos(a) * 460,
            y2: K.cy + Math.sin(a) * 460 * 0.62,
            w: 20,
            t: 0.6,
            src: '',
            fx: 0,
            m
          });
        }
      }
      // 금빛 유도탄: 은하 끝에서
      K.mn -= dt;
      if (K.mn <= 0) {
        K.mn = 1.5;
        m.ms = m.ms || [];
        for (const arm of Phaser.Utils.Array.Shuffle([0, 1, 2, 3]).slice(0, 2)) {
          const a = tip(arm),
            x = K.cx + Math.cos(a) * RM,
            y = K.cy + Math.sin(a) * RM * 0.62;
          if (x < 20 || x > 780 || y < 20 || y > 340) continue;
          m.ms.push({ x, y, a: a + (K.dir * Math.PI) / 2, v: 115, t: 0, tr: [] });
          const fl = this.add.circle(x, y, 9, 0xffe066, 0.8).setDepth(12);
          this.tweens.add({
            targets: fl,
            scale: 2.2,
            alpha: 0,
            duration: 350,
            onComplete: () => fl.destroy()
          });
        }
      }
      if (armHit(p.x, p.y, 9)) this.swHurt(m, 6, '별똥 은하', 0.8);
    }
    for (const c of K.cm) {
      c.t += dt;
      if (c.t > 0) {
        c.r += 560 * dt;
        const hx = K.cx + Math.cos(c.a) * c.r,
          hy = K.cy + Math.sin(c.a) * c.r * 0.62;
        g.fillStyle(0xffe066, 0.9).fillCircle(hx, hy, 5);
        g.fillStyle(0xffc860, 0.35).fillCircle(hx, hy, 10);
        if (Math.hypot(p.x - hx, p.y - hy) < 15) this.swHurt(m, 10, '별똥', 0.6);
      }
    }
    K.cm = K.cm.filter(c => c.r < 480);
    // 끝: 팔이 고리로 굳어 조여 온다 (틈 넷 = 팔 사이)
    if (t >= K.dur) {
      const k = Math.min(1, (t - K.dur) / 1.4),
        R = RM * (1 - k) + 18 * k,
        G = [0, 1, 2, 3].map(i => [K.rot + RM * AK * 0.5 + i * SP + SP / 2, 0.36]);
      if (t - K.dur > 1.5 && !K.cm.length) return 1;
      this.swRingDraw(g, K.cx, K.cy, R, G, 0.6, 0.5 + 0.5 * Math.sin(now * 12), 0.62);
      let jj = 0;
      for (let i = 0; i < n; i++) {
        const q = m.P[i];
        if (!q.on) continue;
        jj++;
        let a = (jj / n) * 6.283;
        for (const [c, w] of G)
          if (Math.abs(Phaser.Math.Angle.Wrap(a - c)) < w)
            a = c + w * (Phaser.Math.Angle.Wrap(a - c) > 0 ? 1.05 : -1.05);
        q.tx = K.cx + Math.cos(a) * R;
        q.ty = K.cy + Math.sin(a) * R * 0.62;
        q.cc = q.c;
      }
      if (this.swOnRing(p.x, p.y, K.cx, K.cy, R, G, 0.62, 10)) this.swHurt(m, 9, '은하의 고리', 0.6);
      m.hzF = (x, y) => {
        const d = Math.hypot(x - K.cx, (y - K.cy) / 0.62);
        return (
          d < R + 24 &&
          d > R - 60 &&
          !this.swInGap(
            Math.atan2((y - K.cy) / 0.62, x - K.cx),
            G.map(([c, w]) => [c, w * 0.8])
          )
        );
      };
      return;
    }
    m.hzF = (x, y) =>
      armHit(x, y, 26) ||
      Math.hypot(x - K.cx, y - K.cy) < 30 ||
      K.cm.some(c => {
        const ux = Math.cos(c.a),
          uy = Math.sin(c.a) * 0.62,
          ul = Math.hypot(ux, uy),
          dx = x - K.cx,
          dy = y - K.cy,
          al = (dx * ux + dy * uy) / ul;
        return al > c.r * ul - 30 && Math.abs(dx * uy - dy * ux) / ul < 22;
      });
  }
  // 금빛 유도탄 (패턴이 끝나도 수명 동안 쫓아온다)
  swMsU(m, dt, p) {
    const f = m.fg;
    for (const q of m.ms) {
      q.t += dt;
      const ta = Math.atan2(p.y - q.y, p.x - q.x),
        turn = q.t < 0.5 ? 0 : 2.1;
      q.a += Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(ta - q.a), -turn * dt, turn * dt);
      q.v = Math.min(165, q.v + 30 * dt);
      q.x += Math.cos(q.a) * q.v * dt;
      q.y += Math.sin(q.a) * q.v * dt;
      q.tr.push([q.x, q.y]);
      if (q.tr.length > 9) q.tr.shift();
      q.tr.forEach(([x, y], i) => f.fillStyle(0xffc860, 0.08 + 0.05 * i).fillCircle(x, y, 2 + i * 0.25));
      f.fillStyle(0xfff0b0, 1).fillCircle(q.x, q.y, 4);
      f.lineStyle(1.5, 0xffb030, 0.9).strokeCircle(q.x, q.y, 6.5);
      if (Math.hypot(p.x - q.x, p.y - q.y) < 11) {
        q.dead = 1;
        this.swHurt(m, 8, '금빛 유도탄');
        const b = this.add.circle(q.x, q.y, 5, 0xffe066).setDepth(12);
        this.tweens.add({ targets: b, scale: 3, alpha: 0, duration: 260, onComplete: () => b.destroy() });
      }
      if (q.t > 4.2 || q.x < -20 || q.x > 820 || q.y < -20 || q.y > 380) q.dead = 1;
    }
    m.ms = m.ms.filter(q => !q.dead);
  }
