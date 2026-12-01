// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // ===== 숨 쉬는 산호 환초 =====
  atlGap(m, a) {
    for (const q of m.gp) if (Math.abs(Phaser.Math.Angle.Wrap(a - q.a)) < q.w / 2) return true;
    for (const q of m.cg) if (Math.abs(Phaser.Math.Angle.Wrap(a - q.a)) < q.w / 2) return true;
    return false;
  }
  atlAI(m, dt, p) {
    if (m.st == 'intro' && m.cs) return;
    const now = this.time.now,
      D = v => Math.round(v * m.df),
      en = m.hp < m.mh * 0.35 ? 0.8 : 1;
    if (!m.g) m.g = this.add.graphics().setDepth(1.5);
    const g = m.g;
    g.clear();
    if (!m.cs) {
      m.RX = 150;
      m.RY = 86;
      m.gp = [
        { a: 0.3, w: 0.5 },
        { a: 3.45, w: 0.5 }
      ];
      m.cg = [];
      m.cs = [];
      for (let k = 0; k < 28; k++) {
        const a = (k / 28) * 6.283;
        m.cs.push({ a, o: this.add.image(0, 0, 'emc').setOrigin(0.5, 1).setDepth(8) });
      }
      m.po = [];
      for (const a of [1.2, 2.6, 5.1])
        m.po.push({
          a,
          on: 1,
          hp: 3,
          o: this.add.image(0, 0, 'atlP').setDepth(9.3),
          st: 'idle',
          t: 0,
          ox: 0,
          oy: 0
        });
      m.lag = this.add.graphics().setDepth(0.95);
      this.dec.push(m.lag);
    }
    const br = 1 + 0.035 * Math.sin(now / 650),
      RX = m.RX * br,
      RY = m.RY * br;
    for (const q of m.gp) q.a += dt * 0.16;
    for (const q of m.cg) q.t -= dt;
    m.cg = m.cg.filter(q => q.t > 0);
    m.lag.clear();
    m.lag.fillStyle(0x04020a, 0.85).fillEllipse(m.x, m.y, RX * 1.8, RY * 1.8);
    for (let k = 1; k <= 3; k++)
      m.lag.lineStyle(1, 0x3a2a6a, 0.6).strokeEllipse(m.x, m.y, (RX * 1.8 * k) / 4, (RY * 1.8 * k) / 4);
    for (const c of m.cs) {
      const x = m.x + Math.cos(c.a) * RX,
        y = m.y + Math.sin(c.a) * RY;
      c.o
        .setPosition(x, y + 10)
        .setVisible(!this.atlGap(m, c.a))
        .setDepth(Math.sin(c.a) > 0 ? 9.6 : 8)
        .setScale(1, 1 + 0.08 * Math.sin(now / 300 + c.a * 3));
    }
    if (m.st == 'intro') return;
    m.cd -= dt;
    m.tm -= dt;
    // 고리를 가로지르는지 (틈이 아니면 막힘)
    const rr = Math.hypot((p.x - m.x) / RX, (p.y - m.y) / RY),
      ins = rr < 1;
    if (m.pin !== undefined && ins !== m.pin) {
      const a = Math.atan2((p.y - m.y) / RY, (p.x - m.x) / RX);
      if (!this.atlGap(m, a)) {
        p.body.reset(m.px, m.py);
        p.setVelocity(0, 0);
        this.vx = this.vy = 0;
        if (!(m.bkT > now)) {
          m.bkT = now + 700;
          this.dtx(p.x, p.y - 24, '산호에 막혔다 — 틈으로', '#e080ff');
        }
      } else m.pin = ins;
    } else m.pin = ins;
    m.px = p.x;
    m.py = p.y;
    const inside = Math.hypot((p.x - m.x) / RX, (p.y - m.y) / RY) < 1;
    m.gone = inside ? 0 : 1;
    const mk = inside ? 'atlMo' : 'atlM';
    if (m.spr.texture.key != mk) m.spr.setTexture(mk);
    m.spr.setPosition(m.x, m.y + Math.sin(now / 500) * 2);
    // 묶인 산호충
    for (const q of m.po) {
      const ax = m.x + Math.cos(q.a) * RX,
        ay = m.y + Math.sin(q.a) * RY;
      q.ax = ax;
      q.ay = ay;
      if (!q.on) {
        q.t -= dt;
        q.o.setVisible(false);
        if (q.t <= 0) {
          q.on = 1;
          q.hp = 3;
          q.st = 'idle';
          q.o.setVisible(true).setScale(0.2);
          this.tweens.add({ targets: q.o, scale: 1, duration: 400 });
        }
        continue;
      }
      const hx = ax + Math.cos(q.a) * 36,
        hy = ay + Math.sin(q.a) * 26;
      if (q.st == 'idle') {
        q.x = hx + Math.sin(now / 400 + q.a * 2) * 4;
        q.y = hy + Math.cos(now / 350 + q.a) * 3;
        q.t -= dt;
        if (q.t <= 0 && !inside && Math.hypot(p.x - ax, p.y - ay) < 150) {
          q.st = 'aim';
          q.t = 0.55;
          q.tx = p.x;
          q.ty = p.y;
          this.telAdd({ k: 'l', x: q.x, y: q.y, x2: q.tx, y2: q.ty, w: 26, t: 0.55, src: '', fx: 0 });
        }
      } else if (q.st == 'aim') {
        q.t -= dt;
        if (q.t <= 0) {
          q.st = 'lunge';
          q.lh = 0;
        }
      } else if (q.st == 'lunge') {
        const lx = q.tx - q.x,
          ly = q.ty - q.y,
          ll = Math.hypot(lx, ly);
        if (ll < 520 * dt) {
          q.st = 'back';
        } else {
          q.x += (lx / ll) * 520 * dt;
          q.y += (ly / ll) * 520 * dt;
        }
        if (!q.lh && Math.hypot(p.x - q.x, p.y - q.y) < 18) {
          q.lh = 1;
          this.hurt(D(10), '묶인 산호충', m);
          if (!m.on) return;
        }
      } else if (q.st == 'back') {
        const lx = hx - q.x,
          ly = hy - q.y,
          ll = Math.hypot(lx, ly);
        if (ll < 300 * dt) {
          q.st = 'idle';
          q.t = 2.2 + Math.random();
        } else {
          q.x += (lx / ll) * 300 * dt;
          q.y += (ly / ll) * 300 * dt;
        }
      }
      g.lineStyle(2, 0xc060f0, 0.8).lineBetween(ax, ay, q.x, q.y);
      q.o.setPosition(q.x, q.y).setVisible(true);
    }
    // 안에 있으면 가면이 눈빛을 쏜다
    m.bt = (m.bt ?? 2) - dt;
    if (inside && m.bt <= 0 && m.st == 'idle') {
      m.bt = 2 * en;
      const a = Math.atan2(p.y - m.y, p.x - m.x),
        L = 300;
      if (Math.hypot(p.x - m.x, p.y - m.y) >= 75 && Math.random() < 0.5) {
        for (let i = 0; i < 3; i++)
          this.telAdd({
            k: 'c',
            x: Phaser.Math.Clamp(p.x + (i ? (Math.random() - 0.5) * 100 : 0), 70, 730),
            y: Phaser.Math.Clamp(p.y + (i ? (Math.random() - 0.5) * 60 : 0), 70, 300),
            r: 30,
            sy: 0.8,
            t: 0.85 + i * 0.1,
            dmg: D(12),
            src: '석호의 물방울',
            m
          });
      } else if (Math.hypot(p.x - m.x, p.y - m.y) < 75)
        this.telAdd({ k: 'c', x: m.x, y: m.y, r: 78, sy: 0.8, t: 0.8, dmg: D(14), src: '가면의 눈빛', m });
      else
        this.telAdd({
          k: 'l',
          x: m.x,
          y: m.y - 8,
          x2: m.x + Math.cos(a) * L,
          y2: m.y - 8 + Math.sin(a) * L,
          w: 22,
          t: 0.75,
          dmg: D(14),
          src: '가면의 눈빛',
          m
        });
    }
    switch (m.st) {
      case 'idle':
        if (m.cd <= 0) {
          const r = Math.random();
          if (r < 0.55 || m.inc > now) {
            m.st = 'exhale';
            m.tm = 1;
            this.telAdd({
              k: 'b',
              x: m.x,
              y: m.y,
              rx: RX,
              ry: RY,
              k2: 1.42,
              t: 1,
              dmg: D(16),
              src: '환초의 숨',
              m
            });
            this.dtx(m.x, m.y - RY - 16, '고리가 부푼다 — 점선 밖이나 안으로!', '#ff9ac0');
          } else {
            m.st = 'inhaleW';
            m.tm = 0.8;
            m.inc = now + 9000;
            this.dtx(m.x, m.y - RY - 16, '가면의 들숨', '#ff9ac0');
          }
        }
        break;
      case 'exhale':
        if (m.tm <= 0) {
          m.st = 'idle';
          m.cd = 1.6 * en;
          for (let k = 0; k < 20; k++) {
            const a = (k / 20) * 6.283,
              b = this.add
                .rectangle(m.x + Math.cos(a) * RX, m.y + Math.sin(a) * RY, 3, 8, 0xe080ff)
                .setRotation(a + 1.57)
                .setDepth(12);
            this.tweens.add({
              targets: b,
              x: m.x + Math.cos(a) * RX * 1.42,
              y: m.y + Math.sin(a) * RY * 1.42,
              alpha: 0,
              duration: 260,
              onComplete: () => b.destroy()
            });
          }
        }
        break;
      case 'inhaleW':
        {
          const k = 1 - m.tm / 0.8;
          for (const q of m.gp)
            for (let i = 0; i < 3; i++) {
              const r = 1.6 - 0.6 * k + i * 0.15;
              g.fillStyle(0xff5a7a, 0.8).fillCircle(
                m.x + Math.cos(q.a) * RX * r,
                m.y + Math.sin(q.a) * RY * r,
                2.5
              );
            }
          if (m.tm <= 0) {
            m.st = 'inhale';
            m.tm = 2.2;
            this.emPull = { x: m.x, y: m.y, v: 40 };
          }
        }
        break;
      case 'inhale':
        {
          if (this.emPull) this.emPull.v = 40 + 35 * (1 - m.tm / 2.2);
          for (let i = 0; i < 3; i++) {
            const q = pick(m.gp),
              r = 1.5 + Math.random() * 0.5,
              b = this.add
                .circle(m.x + Math.cos(q.a) * RX * r, m.y + Math.sin(q.a) * RY * r, 1.5, 0xe8d8ff, 0.8)
                .setDepth(12);
            this.tweens.add({
              targets: b,
              x: m.x,
              y: m.y,
              alpha: 0,
              duration: 500,
              onComplete: () => b.destroy()
            });
          }
          if (m.tm <= 0) {
            this.emPull = null;
            if (Math.hypot(p.x - m.x, p.y - m.y) < 62) this.hurt(D(22), '가면의 들숨', m);
            if (!m.on) return;
            m.st = 'idle';
            m.cd = 1.2;
          }
        }
        break;
    }
  }
  atCut(m, q) {
    q.on = 0;
    q.t = 12;
    m.cg.push({ a: q.a, w: 0.55, t: 12 });
    this.dtx(q.x, q.y - 16, '줄기를 끊었다 — 고리가 무너진다', '#9fd8ff');
    this.cameras.main.shake(200, 0.006);
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * 6.283,
        b = this.add.rectangle(q.ax, q.ay, 3, 6, 0xe080ff).setRotation(a).setDepth(12);
      this.tweens.add({
        targets: b,
        x: q.ax + Math.cos(a) * 30,
        y: q.ay + Math.sin(a) * 20,
        alpha: 0,
        angle: 180,
        duration: 500,
        onComplete: () => b.destroy()
      });
    }
  }
