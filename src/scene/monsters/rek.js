// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // 땅울음 AI: 땅속 이동·진동 추적·솟구쳐 물기(상태 m.st)
  rekAI(m, dt, p) {
    const R = C.R,
      now = this.time.now,
      dx = p.x - m.x,
      dy = p.y - m.y,
      d = Math.hypot(dx, dy) || 1,
      s = m.spr;
    m.tm = (m.tm || 0) - dt;
    m.cd = (m.cd || 0) - dt;
    m.hg = Math.max(0, (m.hg ?? 70) - R.hd * dt);
    const hg = m.hg,
      sense = R.sense * (hg >= 70 ? 0.5 : hg < 40 ? 1.2 : 1);
    const pm = Math.hypot(this.vx, this.vy) > 70;
    if (m.hp < (m.mh || R.hp) * 0.3 && m.st == 'up' && !m.hl) {
      m.st = 'dig';
      m.tm = 0.3;
      m.heal = 1;
      m.hl = 1;
    }
    if (m.heal && m.st == 'under') {
      m.hp = Math.min(m.mh || R.hp, m.hp + 3 * dt);
      if (m.hp >= (m.mh || R.hp) * 0.7) m.heal = 0;
    } // 땅울림 감지: 움직이는 대상만 느낀다
    if (m.st == 'under') {
      if (!m.heal && pm && d < sense) {
        m.lx = p.x + this.vx * 0.5;
        m.ly = p.y + this.vy * 0.5;
        m.trk = 1.2;
      } else m.trk = (m.trk || 0) - dt;
      let tx, ty, v;
      if (m.trk > 0) {
        tx = m.lx;
        ty = m.ly;
        v = R.v;
        m.prey = null;
      } else {
        if (!m.heal && hg < 40 && (!m.prey || !m.prey.on)) {
          let b = null,
            bd = 9999;
          for (const f of this.cur.food)
            if (f.on && f.spr && (f.t == 's' || f.t == 'l')) {
              const q = Math.hypot(f.x - m.x, f.y - m.y);
              if (q < bd) {
                bd = q;
                b = f;
              }
            }
          if (hg < 15)
            for (const g of this.cur.en)
              if (g.on && (g.k == 'gna' || g.k == 'lmp')) {
                const q = Math.hypot(g.x - m.x, g.y - m.y);
                if (q < bd) {
                  bd = q;
                  b = g;
                }
              }
          m.prey = b;
        }
        if (m.prey && m.prey.on) {
          tx = m.prey.x;
          ty = m.prey.y;
          v = R.v * 0.8;
        } else {
          m.prey = null;
          if (m.tm <= 0 || m.wx == null) {
            m.tm = 1.5 + Math.random() * 2;
            m.wx = m.heal ? Phaser.Math.Clamp(800 - p.x, 80, 720) : 80 + Math.random() * 640;
            m.wy = m.heal ? Phaser.Math.Clamp(360 - p.y, 70, 290) : 70 + Math.random() * 220;
          }
          tx = m.wx;
          ty = m.wy;
          v = m.heal ? 70 : 40;
        }
      }
      const ex = tx - m.x,
        ey = ty - m.y,
        ed = Math.hypot(ex, ey) || 1;
      if (ed > 4) {
        m.x = Phaser.Math.Clamp(m.x + (ex / ed) * v * dt, 60, 740);
        m.y = Phaser.Math.Clamp(m.y + (ey / ed) * v * dt, 60, 300);
      }
      m.du = (m.du || 0) - dt;
      if (m.du <= 0) {
        m.du = v > 50 ? 0.07 : 0.2;
        const b = this.add
          .circle(m.x + (Math.random() - 0.5) * 14, m.y + 5, 2 + Math.random() * 2, 0x6a5a7a, 0.8)
          .setDepth(1);
        this.tweens.add({ targets: b, alpha: 0, scale: 0.3, duration: 600, onComplete: () => b.destroy() });
      }
      s.setScale(1 + Math.sin(now / (v > 50 ? 50 : 110)) * 0.1, 1).setPosition(m.x, m.y);
      if (ed > 4) {
        const ta = Math.atan2(ey, ex);
        m.mh = m.mh == null ? ta : m.mh + Phaser.Math.Angle.Wrap(ta - m.mh) * Math.min(1, dt * 6);
        m.cl = (m.cl || 0) - dt;
        if (m.cl <= 0) {
          m.cl = v > 50 ? 0.035 : 0.09;
          for (let i = 0; i < 2; i++)
            this.rkClod(m.x, m.y, m.mh + Math.PI + (Math.random() - 0.5) * 2.6, v > 50 ? 1 : 0.7);
        }
        m.tr = (m.tr || 0) - dt;
        if (m.tr <= 0) {
          m.tr = v > 50 ? 0.04 : 0.08;
          this.rkTrail(m);
        }
      }
      s.setRotation(
        (m.mh ?? -Math.PI / 2) + Math.PI / 2 + (ed > 4 ? Math.sin(now / (v > 50 ? 45 : 90)) * 0.08 : 0)
      );
      if (
        ((m.trk > 0 && d < 70) || (m.prey && m.prey.on && Math.hypot(m.prey.x - m.x, m.prey.y - m.y) < 22)) &&
        m.cd <= 0 &&
        !this.blk(m.x, m.y, 24)
      ) {
        m.st = 'warn';
        m.tm = R.erupt;
        m.ring = this.add.circle(m.x, m.y, 44, 0xff3060, 0.18).setStrokeStyle(2, 0xff6a8a).setDepth(1.5);
        this.tweens.add({ targets: m.ring, scale: { from: 0.4, to: 1 }, duration: R.erupt * 1000 });
      } else if (m.trk <= 0 && !m.prey && m.tm <= 0 && Math.random() < 0.25 && !this.blk(m.x, m.y, 24)) {
        m.st = 'up';
        m.tm = 2;
        m.rest = 1;
        for (let i = 0; i < 10; i++) this.rkClod(m.x, m.y, Math.random() * 6.283, 1.3);
        s.clearTint().setTexture(this.skin(m, 'rek')).setDepth(9).setScale(1);
      }
    } else if (m.st == 'warn') {
      const wq = 1 - Math.max(0, m.tm) / R.erupt;
      s.setPosition(
        m.x + (Math.random() - 0.5) * (3 + wq * 5),
        m.y + (Math.random() - 0.5) * wq * 3
      ).setScale(1.1 + wq * 0.25, 1.05 + wq * 0.15);
      m.du = (m.du || 0) - dt;
      if (m.du <= 0) {
        m.du = 0.09;
        this.dirt(m.x + (Math.random() - 0.5) * 20, m.y + (Math.random() - 0.5) * 10);
        if (Math.random() < 0.6) this.rkClod(m.x, m.y, Math.random() * 6.283, 0.6);
      }
      if (m.tm <= 0) {
        if (m.ring) {
          m.ring.destroy();
          m.ring = null;
        }
        m.st = 'up';
        m.tm = R.up;
        m.rest = 0;
        s.clearTint()
          .setTexture(this.skin(m, 'rek'))
          .setDepth(9)
          .setScale(1.5)
          .setRotation(Math.atan2(dy, dx) + Math.PI / 2);
        this.tweens.add({ targets: s, scale: 1, duration: 250 });
        this.rkBurst(m);
        for (let i = 0; i < 22; i++)
          this.rkClod(m.x, m.y, (i / 22) * 6.283 + Math.random() * 0.3, 1.8 + Math.random() * 0.8);
        if (d < 46) {
          this.hurt(Math.round(R.dmg * (m.df || 1)), '땅울음의 솟구치기', m);
          m.hg = Math.min(100, m.hg + 15);
          if (m.hg >= 85) {
            m.rest = 1;
            m.tm = Math.min(m.tm, 0.8);
          }
        }
        const q = m.prey;
        if (q && q.on && Math.hypot(q.x - m.x, q.y - m.y) < 44) this.rekEat(m, q);
        else this.exc(m);
      }
    } else if (m.st == 'up') {
      let lx = 0,
        ly = 0;
      m.lg = Math.max(0, (m.lg || 0) - dt);
      if (!m.rest && d < 220) {
        this.steer(m, Math.atan2(dy, dx), 45, dt, 26);
        const fa = Math.atan2(dy, dx);
        s.setRotation(fa + Math.PI / 2 + Math.sin(now / 55) * 0.07);
        if (!m.lg) s.setScale(1 + Math.sin(now / 55) * 0.035, 1 - Math.sin(now / 55) * 0.025);
        if (d < 34 && m.cd <= 0) {
          m.cd = 1.2;
          m.lg = 0.2;
          m.lga = fa;
          this.hurt(Math.round(R.bite * (m.df || 1)), '땅울음의 물기', m);
          m.hg = Math.min(100, m.hg + 8);
          if (m.hg >= 85) {
            m.rest = 1;
            m.tm = Math.min(m.tm, 0.8);
          }
        }
      } else {
        s.setRotation(s.rotation + Math.sin(now / 300) * 0.01);
        if (!m.lg) s.setScale(1 + Math.sin(now / 420) * 0.03, 1 + Math.sin(now / 420) * 0.03);
      }
      if (m.lg) {
        const q = Math.sin(Math.PI * (1 - m.lg / 0.2));
        lx = Math.cos(m.lga) * q * 8;
        ly = Math.sin(m.lga) * q * 8;
        s.setScale(1 - q * 0.12, 1 + q * 0.16);
      }
      s.setPosition(m.x + lx, m.y + ly);
      if (m.rest && pm && d < sense) m.tm = Math.min(m.tm, 0.2);
      if (m.tm <= 0) {
        m.st = 'dig';
        m.tm = 0.5;
      }
    } else if (m.st == 'dig') {
      s.setScale(1, Math.max(0.3, 0.5 + m.tm))
        .setPosition(m.x + (Math.random() - 0.5) * 2, m.y)
        .setRotation(s.rotation + Math.sin(now / 40) * 0.05);
      m.du = (m.du || 0) - dt;
      if (m.du <= 0) {
        m.du = 0.07;
        this.dirt(m.x + (Math.random() - 0.5) * 18, m.y + 4 + (Math.random() - 0.5) * 8);
        this.rkClod(m.x, m.y, Math.random() * 6.283, 0.8);
      }
      if (m.tm <= 0) {
        m.st = 'under';
        m.cd = 3.5;
        m.tm = 0;
        m.mh = s.rotation - Math.PI / 2;
        s.setTexture(this.skin(m, 'mound'))
          .setDepth(1.6)
          .setTint((this.zi || 1) >= 2 ? 0xa098b8 : 0xffffff)
          .setScale(1)
          .setRotation(s.rotation);
      }
    }
  }
  // v127 흙덩이: 포물선으로 튀었다가 떨어져 사라짐 (pw = 세기)
  rkClod(x, y, a, pw = 1) {
    const Z2 = (this.zi || 1) >= 2,
      CL = Z2 ? [0x2a2238, 0x342b46, 0x3e3454, 0x1e1828] : [0x4a4458, 0x56506a, 0x625b78, 0x3a3546],
      gl = Math.random() < 0.18,
      sz = (gl ? 1.5 : 2 + Math.random() * 1.8) * Math.min(1.4, pw),
      o = this.add
        .rectangle(
          x + Math.cos(a) * 6,
          y + Math.sin(a) * 4,
          sz,
          sz * (0.7 + Math.random() * 0.5),
          gl ? 0x7fdcff : CL[Math.floor(Math.random() * 4)]
        )
        .setDepth(10)
        .setAlpha(gl ? 0.9 : 0.85);
    this.dec.push(o);
    const x0 = o.x,
      y0 = o.y,
      ds = (8 + Math.random() * 16) * pw,
      h = (5 + Math.random() * 9) * pw,
      dx = Math.cos(a) * ds,
      dy = Math.sin(a) * ds * 0.75,
      rt = (Math.random() - 0.5) * 10;
    this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: (260 + Math.random() * 200) * Math.sqrt(pw),
      onUpdate: t => {
        if (!o.scene) return;
        const q = t.getValue();
        o.setPosition(x0 + dx * q, y0 + dy * q - h * 4 * q * (1 - q)).setRotation(rt * q);
      },
      onComplete: () => {
        if (!o.scene) return;
        this.tweens.add({ targets: o, alpha: 0, duration: 240, onComplete: () => o.destroy() });
      }
    });
  }
  // v128 지나온 길의 흙덩이 자국: 둔덕 뒤쪽 바닥에 흙덩이를 깔고 천천히 사라짐(잔상)
  rkTrail(m) {
    const a = m.mh ?? 0,
      bx = m.x - Math.cos(a) * 13,
      by = m.y - Math.sin(a) * 13,
      px = -Math.sin(a),
      py = Math.cos(a),
      Z2 = (this.zi || 1) >= 2,
      CL = Z2 ? [0x0e0a18, 0x161022] : [0x2a2534, 0x302a3c];
    for (let i = 0; i < 2; i++) {
      const o = (Math.random() - 0.5) * 12,
        r = this.add
          .ellipse(
            bx + px * o + (Math.random() - 0.5) * 4,
            by + py * o + (Math.random() - 0.5) * 4,
            5 + Math.random() * 4,
            2 + Math.random() * 1.5,
            CL[Math.floor(Math.random() * 2)]
          )
          .setDepth(1.5)
          .setRotation(a)
          .setAlpha(0.55);
      this.dec.push(r);
      this.tweens.add({
        targets: r,
        alpha: 0,
        scale: 0.6,
        delay: 500 + Math.random() * 400,
        duration: 1300 + Math.random() * 500,
        onComplete: () => r.destroy()
      });
    }
  }
