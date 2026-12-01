// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // ----- 각성한 낫그늘 -----
  kzbAI(m, dt, p) {
    if (m.st == 'intro') return;
    const s = m.spr,
      now = this.time.now,
      dx = p.x - m.x,
      dy = p.y - m.y,
      d = Math.hypot(dx, dy) || 1,
      en = m.hp < m.mh * 0.3 ? 0.75 : 1,
      D = v => Math.round(v * m.df);
    if (!m.g) m.g = this.add.graphics().setDepth(1.5);
    const g = m.g;
    g.clear();
    m.cd -= dt;
    m.tm -= dt;
    m.hc = (m.hc ?? 8) - dt;
    if (!m.rk && m.hp <= m.mh * 0.5) {
      m.rk = 1;
      this.mbRek();
    }
    const iso = !this.mbBushNear(p.x, p.y, 130);
    m.iso = iso;
    if (iso && m.st != 'hide' && m.st != 'ambush') {
      const pu = 0.5 + 0.5 * Math.sin(now / 90);
      g.lineStyle(2, 0xff3b4f, 0.45 + 0.4 * pu).strokeEllipse(p.x, p.y + 6, 44, 22);
      g.fillStyle(0xff3b4f, 0.6).fillTriangle(p.x - 5, p.y - 30, p.x + 5, p.y - 30, p.x, p.y - 22);
    }
    let face = Math.atan2(dy, dx);
    switch (m.st) {
      case 'stalk':
        {
          const want = 120,
            side = m.side || (m.side = 1);
          if (Math.random() < 0.004) m.side = -side;
          const rx = dx / d,
            ry = dy / d;
          let vx = -ry * side * 80 + rx * (d - want) * 1.4,
            vy = rx * side * 80 + ry * (d - want) * 1.4,
            l = Math.hypot(vx, vy);
          if (l > 170) {
            vx *= 170 / l;
            vy *= 170 / l;
          }
          if (m.y < 100 && vy < 0) vy = 40;
          this.mv(m, vx * dt, vy * dt, 26);
          if (m.cd <= 0) {
            if (iso && !(m.icd > now)) {
              m.st = 'mark';
              m.tm = 0.9;
              m.icd = now + 6500;
              this.dtx(p.x, p.y - 38, '고립되었다! — 덤불 곁으로', '#ff6a8a');
            } else if (m.hc <= 0) {
              const b = (this.cur.zn || [])
                .filter(z => z[2] == 2)
                .map(z => [(z[0] + 0.5) * C.T, (z[1] + 0.5) * C.T])
                .sort((a, b) => Math.hypot(a[0] - m.x, a[1] - m.y) - Math.hypot(b[0] - m.x, b[1] - m.y))[0];
              if (b) {
                m.st = 'hide';
                m.hx = b[0];
                m.hy = b[1];
              } else m.hc = 8;
            } else if (d < 105) {
              m.st = 'slash';
              m.tm = 0.7 * en;
              this.telAdd({
                k: 's',
                x: m.x,
                y: m.y,
                r: 92,
                a: face,
                h: 0.85,
                t: 0.7 * en,
                dmg: D(14),
                src: '낫그늘의 할퀴기',
                m
              });
            } else {
              m.st = 'spk';
              m.tm = 0.55 * en;
              m.sa = face;
              this.telAdd({
                k: 'l',
                x: m.x,
                y: m.y,
                x2: m.x + Math.cos(face) * 360,
                y2: m.y + Math.sin(face) * 360,
                w: 14,
                t: 0.5 * en,
                col: 0xa040ff,
                src: '',
                fx: 0
              });
            }
          }
        }
        break;
      case 'mark':
        if (m.tm <= 0) {
          m.ln = 0;
          this.kzLeap(m, en, D);
        }
        break;
      case 'leapW':
        face = Math.atan2(m.ty - m.y, m.tx - m.x);
        if (m.tm <= 0) {
          m.st = 'leap';
          m.lh = 0;
        }
        break;
      case 'leap':
        {
          const lx = m.tx - m.x,
            ly = m.ty - m.y,
            ll = Math.hypot(lx, ly),
            v = 700;
          face = Math.atan2(ly, lx);
          if (Math.random() < 0.7) {
            const b = this.add
              .image(m.x, m.y, 'kzb')
              .setDepth(8.9)
              .setAlpha(0.35)
              .setRotation(face + Math.PI / 2)
              .setTint(0xff7ab8);
            this.tweens.add({ targets: b, alpha: 0, duration: 240, onComplete: () => b.destroy() });
          }
          if (ll < v * dt) {
            m.x = m.tx;
            m.y = m.ty;
            m.ln++;
            const r = this.add
              .ellipse(m.x, m.y + 10, 60, 24)
              .setStrokeStyle(2, 0xff9ad0, 0.8)
              .setDepth(1.6);
            this.tweens.add({
              targets: r,
              scale: 1.6,
              alpha: 0,
              duration: 300,
              onComplete: () => r.destroy()
            });
            if (m.ln < 3) this.kzLeap(m, en, D);
            else {
              m.st = 'rest';
              m.tm = 1.6;
              this.dtx(m.x, m.y - 50, '지쳤다 — 지금!', '#ffe066');
            }
          } else {
            m.x += (lx / ll) * v * dt;
            m.y += (ly / ll) * v * dt;
          }
          if (!m.lh && Math.hypot(p.x - m.x, p.y - m.y) < 36) {
            m.lh = 1;
            this.hurt(D(18), '낫그늘의 도약', m);
          }
        }
        break;
      case 'rest':
        s.setAlpha(0.75 + 0.25 * Math.sin(now / 80));
        if (m.tm <= 0) {
          s.setAlpha(1);
          m.st = 'stalk';
          m.cd = 0.8;
        }
        break;
      case 'recover':
        if (m.tm <= 0) {
          m.st = 'stalk';
          m.cd = 0.5;
        }
        break;
      case 'slash':
        if (m.tm <= 0) {
          m.st = 'recover';
          m.tm = 0.6;
          m.cd = 0.75 * en;
          for (let i = 0; i < 5; i++) {
            const a = face - 0.9 + i * 0.45,
              b = this.add
                .rectangle(m.x + Math.cos(a) * 50, m.y + Math.sin(a) * 50, 14, 3, 0xffd0e4)
                .setRotation(a + 1.2)
                .setDepth(12);
            this.tweens.add({ targets: b, alpha: 0, duration: 220, onComplete: () => b.destroy() });
          }
        }
        break;
      case 'spk':
        face = m.sa;
        if (m.tm <= 0) {
          for (let i = -2; i <= 2; i++)
            this.mbShot(m.x, m.y, m.sa + i * 0.22, 280, D(9), '낫그늘의 공허 가시', m, 'emo');
          m.st = 'recover';
          m.tm = 0.45;
          m.cd = 0.9 * en;
        }
        break;
      case 'hide':
        {
          const hx = m.hx - m.x,
            hy = m.hy - m.y,
            hl = Math.hypot(hx, hy);
          face = Math.atan2(hy, hx);
          if (hl < 8) {
            m.st = 'ambush';
            m.gone = 1;
            m.tm = 1.4 + Math.random() * 1.2;
            this.tweens.add({ targets: s, alpha: 0.08, duration: 250 });
          } else {
            m.x += (hx / hl) * Math.min(hl, 280 * dt);
            m.y += (hy / hl) * Math.min(hl, 280 * dt);
          }
        }
        break;
      case 'ambush':
        if (!this.fxLow && Math.random() < 0.08) {
          const b = this.add
            .circle(m.x + (Math.random() - 0.5) * 30, m.y + (Math.random() - 0.5) * 20, 1.5, 0xff9ad0, 0.7)
            .setDepth(12);
          this.tweens.add({
            targets: b,
            y: b.y - 14,
            alpha: 0,
            duration: 500,
            onComplete: () => b.destroy()
          });
        }
        if (m.tm <= 0) {
          m.st = 'pounceW';
          m.tm = 0.5 * en;
          m.tx = Phaser.Math.Clamp(p.x, 70, 730);
          m.ty = Phaser.Math.Clamp(p.y, 70, 300);
          this.telAdd({ k: 'l', x: m.x, y: m.y, x2: m.tx, y2: m.ty, w: 40, t: 0.5 * en, src: '', fx: 0 });
          this.tweens.add({ targets: s, alpha: 1, duration: 200 });
        }
        break;
      case 'pounceW':
        face = Math.atan2(m.ty - m.y, m.tx - m.x);
        if (m.tm <= 0) {
          m.st = 'pounce';
          m.gone = 0;
          m.lh = 0;
        }
        break;
      case 'pounce':
        {
          const lx = m.tx - m.x,
            ly = m.ty - m.y,
            ll = Math.hypot(lx, ly),
            v = 780;
          face = Math.atan2(ly, lx);
          if (ll < v * dt) {
            m.x = m.tx;
            m.y = m.ty;
            m.st = 'stalk';
            m.cd = 0.9;
            m.hc = 9 + Math.random() * 3;
          } else {
            m.x += (lx / ll) * v * dt;
            m.y += (ly / ll) * v * dt;
          }
          if (!m.lh && Math.hypot(p.x - m.x, p.y - m.y) < 38) {
            m.lh = 1;
            this.hurt(D(20), '낫그늘의 매복', m);
          }
        }
        break;
    }
    s.setPosition(m.x, m.y).setRotation(face + Math.PI / 2);
  }
  kzLeap(m, en, D) {
    const p = this.pl;
    m.st = 'leapW';
    m.tm = (m.ln ? 0.42 : 0.55) * en;
    m.tx = Phaser.Math.Clamp(p.x, 70, 730);
    m.ty = Phaser.Math.Clamp(p.y, 70, 300);
    this.telAdd({ k: 'l', x: m.x, y: m.y, x2: m.tx, y2: m.ty, w: 44, t: m.tm, src: '', fx: 0 });
    this.telAdd({ k: 'c', x: m.tx, y: m.ty, r: 30, sy: 0.6, t: m.tm, src: '', fx: 0 });
  }
  // ----- 각성한 땅울음 -----
  rkbAI(m, dt, p) {
    const s = m.spr,
      now = this.time.now,
      dx = p.x - m.x,
      dy = p.y - m.y,
      d = Math.hypot(dx, dy) || 1,
      D = v => Math.round(v * m.df),
      en = m.hp < m.mh * 0.4 ? 0.8 : 1;
    if (!m.g) m.g = this.add.graphics().setDepth(1.5);
    const g = m.g;
    g.clear();
    m.cd -= dt;
    m.tm -= dt;
    m.trl = m.trl || [];
    for (const q of m.trl) {
      q.t -= dt;
      g.fillStyle(0x3a2856, Math.max(0, q.t / 2) * 0.8).fillEllipse(q.x, q.y, 10, 5);
    }
    m.trl = m.trl.filter(q => q.t > 0);
    switch (m.st) {
      case 'under':
        {
          m.gone = 1;
          if (s.texture.key != 'rkbm') s.setTexture('rkbm');
          s.setAlpha(0.85);
          const v = 125 / en;
          m.x += (dx / d) * Math.min(d, v * dt);
          m.y += (dy / d) * Math.min(d, v * dt);
          m.x = Phaser.Math.Clamp(m.x, 70, 730);
          m.y = Phaser.Math.Clamp(m.y, 70, 300);
          m.tt = (m.tt || 0) - dt;
          if (m.tt <= 0) {
            m.tt = 0.1;
            m.trl.push({ x: m.x + (Math.random() - 0.5) * 10, y: m.y + 6, t: 2 });
          }
          if (m.tm <= 0 || d < 36) {
            if (!(m.lc > now) && d > 120) {
              m.lc = now + 7000;
              const a = Math.atan2(dy, dx);
              m.st = 'line';
              m.tm = 1.6;
              for (let i = 0; i < 4; i++) {
                const x = Phaser.Math.Clamp(m.x + Math.cos(a) * (50 + i * 62), 70, 730),
                  y = Phaser.Math.Clamp(m.y + Math.sin(a) * (50 + i * 62), 70, 300);
                this.telAdd({
                  k: 'c',
                  x,
                  y,
                  r: 36,
                  sy: 0.7,
                  t: 0.7 + i * 0.22,
                  dmg: D(16),
                  src: '땅울음의 굴 줄기',
                  m,
                  on: q => this.rkPop(q.x, q.y)
                });
                m.lx = x;
                m.ly = y;
              }
            } else {
              m.st = 'warn';
              m.tm = 0.75 * en;
              this.telAdd({
                k: 'c',
                x: m.x,
                y: m.y,
                r: 58,
                sy: 0.7,
                t: 0.75 * en,
                dmg: D(24),
                src: '각성한 땅울음의 솟구치기',
                m,
                hit: () => {
                  const kx = p.x - m.x,
                    ky = p.y - m.y,
                    kl = Math.hypot(kx, ky) || 1;
                  p.setVelocity((kx / kl) * 420, (ky / kl) * 420);
                }
              });
            }
          }
        }
        break;
      case 'warn':
        if (m.tm <= 0) {
          this.rkUp(m);
        }
        break;
      case 'line':
        if (m.tm <= 0) {
          m.x = m.lx;
          m.y = m.ly;
          this.rkUp(m);
        }
        break;
      case 'up':
        {
          const fa = Math.atan2(dy, dx);
          if (d < 96 && m.cd <= 0) {
            m.cd = 1.3;
            this.telAdd({
              k: 's',
              x: m.x,
              y: m.y,
              r: 96,
              a: fa,
              h: 0.8,
              t: 0.5,
              dmg: D(14),
              src: '각성한 땅울음의 물기',
              m
            });
          }
          if (m.tm <= 0) {
            m.st = 'dive';
            m.tm = 0.35;
            this.tweens.add({ targets: s, scaleY: 0.3, alpha: 0.5, duration: 300 });
          }
        }
        break;
      case 'dive':
        if (m.tm <= 0) {
          s.setScale(1);
          m.st = 'under';
          m.tm = 2.4 + Math.random();
          m.gone = 1;
        }
        break;
    }
    s.setPosition(m.x, m.y);
  }
  rkPop(x, y) {
    const r = this.add.ellipse(x, y, 60, 28, 0xc8b8f0, 0.4).setDepth(12);
    this.tweens.add({ targets: r, scale: 1.5, alpha: 0, duration: 300, onComplete: () => r.destroy() });
    for (let i = 0; i < 6; i++) {
      const a = Math.random() * 6.283,
        b = this.add.rectangle(x, y, 4, 3, 0x6a4a9a).setDepth(12);
      this.tweens.add({
        targets: b,
        x: x + Math.cos(a) * 30,
        y: y + Math.sin(a) * 16 - 10,
        alpha: 0,
        duration: 400,
        onComplete: () => b.destroy()
      });
    }
  }
  rkUp(m) {
    const s = m.spr;
    m.st = 'up';
    m.tm = 2.2;
    m.gone = 0;
    m.cd = 0.6;
    s.setTexture('rkb').setAlpha(1).setScale(1, 0.2);
    this.tweens.add({ targets: s, scaleY: 1, duration: 220, ease: 'Back.out' });
    this.cameras.main.shake(200, 0.008);
    this.rkPop(m.x, m.y);
  }
  // ----- 결정 여왕 -----
  qnbAI(m, dt, p) {
    const s = m.spr,
      now = this.time.now,
      dx = p.x - m.x,
      dy = p.y - m.y,
      d = Math.hypot(dx, dy) || 1,
      D = v => Math.round(v * m.df),
      en = m.hp < m.mh * 0.35 ? 0.8 : 1;
    if (!m.g) m.g = this.add.graphics().setDepth(1.5);
    const g = m.g;
    g.clear();
    if (!m.pl) {
      m.pl = [];
      for (let i = 0; i < 6; i++)
        m.pl.push({ a: (i / 6) * 6.283, on: 1, o: this.add.image(m.x, m.y, 'qcr').setDepth(9.5) });
    }
    if (m.st != 'intro') {
      m.x = 400 + Math.sin(now / 2600) * 150;
      m.y = 118 + Math.sin(now / 1700) * 16;
    }
    s.setPosition(m.x, m.y + Math.sin(now / 400) * 2);
    for (const q of m.pl) {
      q.a += dt * 0.9;
      q.x = m.x + Math.cos(q.a) * 82;
      q.y = m.y + 8 + Math.sin(q.a) * 34;
      if (q.o) {
        q.o
          .setPosition(q.x, q.y)
          .setDepth(Math.sin(q.a) > 0 ? 9.5 : 8.5)
          .setVisible(q.on);
      }
    }
    if (m.st == 'intro') return;
    m.cd -= dt;
    m.tm -= dt;
    const nOn = m.pl.filter(q => q.on).length;
    if (nOn == 0 && !(m.ex > 0) && !m.rg) {
      m.ex = 6;
      this.dtx(m.x, m.y - 60, '결정 갑옷이 모두 깨졌다 — 지금 물 것!', '#ffe066');
      this.cameras.main.shake(300, 0.008);
    }
    if (m.ex > 0) {
      m.ex -= dt;
      s.setTint(Math.floor(now / 120) % 2 ? 0xffd0f0 : 0xffffff);
      g.lineStyle(2, 0xffe066, 0.5 + 0.3 * Math.sin(now / 80)).strokeEllipse(m.x, m.y + 4, 100, 120);
      if (m.ex <= 0) {
        s.clearTint();
        m.rg = 1;
        const n = m.hp < m.mh * 0.35 ? 4 : 6;
        m.pl.forEach((q, i) => {
          if (i < n) {
            q.on = 1;
            q.o.setScale(0.1);
            this.tweens.add({ targets: q.o, scale: 1, duration: 600, ease: 'Back.out' });
          }
        });
        this.dtx(m.x, m.y - 60, '결정 갑옷이 다시 자란다', '#9fd8ff');
        this.time.delayedCall(700, () => {
          m.rg = 0;
        });
      }
    }
    if (m.cg) {
      const C2 = m.cg;
      C2.t -= dt;
      const k = Math.max(0, 1 - C2.t / C2.t0),
        rr = C2.t > 0 ? 74 : 74 * (1 + C2.t / 0.3);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * 6.283;
        if (Math.abs(Phaser.Math.Angle.Wrap(a - C2.gap)) < 0.45) continue;
        const x = C2.x + Math.cos(a) * rr,
          y = C2.y + Math.sin(a) * rr * 0.6;
        g.lineStyle(2, 0xe080ff, 0.9).lineBetween(x, y, x, y - 8 - 4 * k);
        g.fillStyle(0xfff0ff, 1).fillCircle(x, y - 9 - 4 * k, 1.5);
      }
      g.lineStyle(1.5, 0xff5a7a, 0.5 + 0.3 * k).strokeEllipse(C2.x, C2.y, 148, 148 * 0.6);
      const pd = Math.hypot(p.x - C2.x, (p.y - C2.y) / 0.6),
        pa = Math.atan2((p.y - C2.y) / 0.6, p.x - C2.x);
      if (
        C2.t > 0 &&
        Math.abs(pd - 74) < 10 &&
        Math.abs(Phaser.Math.Angle.Wrap(pa - C2.gap)) > 0.45 &&
        !(C2.sc > now)
      ) {
        C2.sc = now + 500;
        this.hurt(D(8), '산호 감옥의 가시', m);
        this.slow = 1;
      }
      if (C2.t <= -0.3) {
        if (pd < 74) this.hurt(D(22), '산호 감옥', m);
        const r = this.add.ellipse(C2.x, C2.y, 40, 24, 0xffd0ff, 0.6).setDepth(12);
        this.tweens.add({ targets: r, scale: 2, alpha: 0, duration: 300, onComplete: () => r.destroy() });
        m.cg = null;
      }
    }
    if (m.cd <= 0 && m.st == 'idle') {
      const r = Math.random();
      if (r < 0.46) {
        m.st = 'volley';
        m.vn = 0;
        m.tm = 0.2;
      } else if (r < 0.64 && !(m.cgc > now) && !m.cg) {
        m.cgc = now + 9000;
        m.cg = { x: p.x, y: p.y, gap: Math.random() * 6.283, t: 1.5 * en, t0: 1.5 * en };
        this.dtx(p.x, p.y - 40, '산호 감옥 — 틈으로 빠질 것', '#e080ff');
        m.cd = 0.8;
      } else if (r < 0.82 && d < 230) {
        const a = Math.atan2(dy, dx);
        this.telAdd({
          k: 's',
          x: m.x,
          y: m.y + 20,
          r: 170,
          a,
          h: 0.36,
          t: 0.8 * en,
          dmg: D(18),
          src: '여왕의 촉수',
          m
        });
        m.cd = 1.2 * en;
      } else {
        for (let i = 0; i < 4; i++)
          this.telAdd({
            k: 'c',
            x: Phaser.Math.Clamp(p.x + (i ? (Math.random() - 0.5) * 130 : 0), 70, 730),
            y: Phaser.Math.Clamp(p.y + (i ? (Math.random() - 0.5) * 80 : 0), 70, 300),
            r: 30,
            sy: 0.7,
            t: 0.9 + i * 0.1,
            dmg: D(14),
            src: '결정 비',
            m
          });
        m.cd = 1.1 * en;
      }
    }
    if (m.st == 'volley' && m.tm <= 0) {
      m.vn++;
      m.tm = 0.28;
      const a = Math.atan2(p.y - m.y - 10, p.x - m.x);
      this.mbShot(m.x, m.y + 10, a + (m.vn - 2) * 0.32, 175, D(10), '여왕의 산호 가시', m);
      const f = this.add.circle(m.x, m.y + 10, 8, 0xe080ff, 0.7).setDepth(12);
      this.tweens.add({ targets: f, scale: 2, alpha: 0, duration: 250, onComplete: () => f.destroy() });
      if (m.vn >= 3) {
        m.st = 'idle';
        m.cd = 1.0 * en;
      }
    }
  }
  qnBreak(m, q) {
    q.on = 0;
    const x = q.x,
      y = q.y;
    for (let i = 0; i < 8; i++) {
      const a = Math.random() * 6.283,
        b = this.add.rectangle(x, y, 4, 6, 0x8ad8ff).setRotation(a).setDepth(12);
      this.tweens.add({
        targets: b,
        x: x + Math.cos(a) * 30,
        y: y + Math.sin(a) * 20,
        angle: 200,
        alpha: 0,
        duration: 500,
        onComplete: () => b.destroy()
      });
    }
    this.dtx(x, y - 14, '갑옷 파괴!', '#8ad8ff');
  }
