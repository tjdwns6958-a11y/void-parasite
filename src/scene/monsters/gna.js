// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // 제르사이 유생 AI: 결정 갉기·숨기·웅크리기(상태 m.st)
  gnaAI(m, dt, p) {
    const G = C.G,
      now = this.time.now,
      s = m.spr;
    m.tm = (m.tm || 0) - dt;
    let sx = 1,
      sy = 1,
      ox = 0,
      oy = 0,
      wob = 0;
    if (m.st == 'curl' && m.pst != 'curl') m.ct = 0;
    m.pst = m.st;
    m.ct = (m.ct || 0) + dt;
    const th = m.st == 'curl' ? null : this.threat(m.x, m.y, 140, m, 1);
    if (m.st == 'hide') {
      const t2 = this.threat(m.x, m.y, 210, m, 1);
      m.hdT = (m.hdT || 0) + dt;
      s.setAlpha(0.55).setDepth(1.95);
      sx = sy = 0.86 + 0.02 * Math.sin(now / 70);
      if (t2 && Math.hypot(t2.x - m.x, t2.y - m.y) < 28) {
        m.st = 'curl';
        m.tm = 1.4;
        s.setTexture(this.skin(m, 'gnac')).setRotation(0).setAlpha(1).setDepth(6);
      } else if (!t2 && m.hdT > 1.2) {
        m.st = 'idle';
        m.tm = 1;
        s.setAlpha(1).setDepth(6);
      }
    } else if (m.st == 'curl') {
      s.setAlpha(1).setDepth(6);
      sy = 1 + Math.sin(now / 90) * 0.04;
      const pop = Math.max(0, 1 - m.ct / 0.18);
      sx = sy = sy + pop * 0.35;
      s.setRotation(Math.sin(now / 260 + m.x) * 0.18 + (m.ct < 0.18 ? (Math.random() - 0.5) * 0.3 : 0));
      if (m.tm < 0.35 && m.tm > 0) ox = (Math.random() - 0.5) * 2.4;
      if (m.tm <= 0) {
        m.st = 'idle';
        s.setTexture(this.skin(m, 'gna'));
      }
    } else if (th) {
      if (m.st == 'eat') m.st = 'idle';
      const ex = m.x - th.x,
        ey = m.y - th.y,
        rk = this.nearCover(m, th, 0);
      {
        const dth = Math.hypot(ex, ey);
        if (rk && Math.hypot(rk[0] - m.x, rk[1] - m.y) < 36) {
          m.st = 'hide';
          m.hdT = 0;
          if (!this.v135H) {
            this.v135H = 1;
            this.dtx(m.x, m.y - 16, '유생이 바위 뒤로 숨었다', '#9fd8ff');
          }
        } else if (!rk && dth < 44) {
          m.st = 'curl';
          m.tm = 1.6;
          s.setTexture(this.skin(m, 'gnac')).setRotation(0);
        }
      }
      m.hd = this.steer(m, rk ? Math.atan2(rk[1] - m.y, rk[0] - m.x) : Math.atan2(ey, ex), G.v * 1.8, dt, 28);
      m.ph = (m.ph || 0) + dt * 18;
      sx = 1 + Math.sin(m.ph) * 0.1;
      wob = Math.sin(m.ph) * 0.2;
      oy = -Math.abs(Math.sin(m.ph)) * 1.6;
      m.du = (m.du || 0) - dt;
      if (m.du <= 0) {
        m.du = 0.12;
        const b = this.add
          .circle(
            m.x - Math.cos(m.hd) * 10 + (Math.random() - 0.5) * 4,
            m.y - Math.sin(m.hd) * 10 + 3,
            1.6 + Math.random(),
            0x8a809a,
            0.7
          )
          .setDepth(5);
        this.tweens.add({ targets: b, alpha: 0, scale: 0.3, duration: 380, onComplete: () => b.destroy() });
      }
    } else if (m.st == 'eat') {
      const c = m.tg;
      if (!c || !c.on || !c.spr) {
        m.st = 'idle';
        m.tg = null;
      } else {
        m.ph = (m.ph || 0) + dt * 14;
        sy = 1 + Math.sin(m.ph) * 0.08;
        {
          const k = Math.max(0, Math.sin(m.ph)) * 2;
          ox = Math.cos(m.hd || 0) * k;
          oy = Math.sin(m.hd || 0) * k;
        }
        c.spr.setScale(Math.max(0.35, m.tm / 2.5));
        if (Math.random() < dt * 6) {
          const b = this.add.circle(c.x + (Math.random() - 0.5) * 10, c.y - 4, 1.5, 0x9fd8ff).setDepth(12);
          this.tweens.add({
            targets: b,
            y: b.y - 12,
            alpha: 0,
            duration: 400,
            onComplete: () => b.destroy()
          });
        }
        if (m.tm <= 0) {
          this.ecoNote('gna', 'fc', c.x, c.y);
          c.on = 0;
          c.spr.destroy();
          c.spr = null;
          m.sz = Math.min(1.5, (m.sz || 1) + 0.15);
          m.st = 'idle';
          m.tg = null;
          m.tm = 1.5;
        }
      }
    } else {
      if (!m.tg || !m.tg.on) {
        m.tg = null;
        let bd = 220;
        if (!(now < m.ngT))
          for (const f of this.cur.food)
            if (f.on && f.spr && f.t == 'c' && !(f === m.bad && now < m.badT)) {
              const q = Math.hypot(f.x - m.x, f.y - m.y);
              if (q < bd) {
                bd = q;
                m.tg = f;
              }
            }
        m.pgT = 0;
        m.pgD = null;
      }
      if (m.tg) {
        const ex = m.tg.x - m.x,
          ey = m.tg.y - m.y,
          ed = Math.hypot(ex, ey) || 1;
        if (ed < 26) {
          this.esfx('gnaw', m.x, m.y, 0.6);
          m.st = 'eat';
          m.tm = 2.5;
          m.hd = Math.atan2(ey, ex);
          m.pgT = 0;
        } else {
          m.hd = this.steer(m, Math.atan2(ey, ex), G.v, dt, 28);
          m.pgT = (m.pgT || 0) + dt;
          if (m.pgD == null) m.pgD = ed;
          if (m.pgT >= 1.5) {
            if (m.pgD - ed < 4) {
              m.bad = m.tg;
              m.badT = now + 8000;
              m.ngT = now + 2500;
              m.tg = null;
              m.go = 1;
              m.tm = 1.5 + Math.random();
              m.hd = Math.atan2(-ey, -ex) + (Math.random() - 0.5) * 1.6;
            }
            m.pgT = 0;
            m.pgD = null;
          }
        }
      } else {
        if (m.tm <= 0) {
          m.tm = 2 + Math.random() * 2;
          m.hd = Math.random() * 6.283;
          m.go = Math.random() < 0.6;
        }
        if (m.go) m.hd = this.steer(m, m.hd, G.v * 0.6, dt, 28);
      }
      const mv = m.tg || m.go;
      m.ph = (m.ph || 0) + dt * (mv ? 10 : 3);
      sx = 1 + Math.sin(m.ph) * 0.05;
      if (mv) {
        wob = Math.sin(m.ph) * 0.13;
        oy = -Math.abs(Math.sin(m.ph)) * 1;
      }
    }
    if (m.hd !== undefined && m.st != 'curl') {
      const dh = Phaser.Math.Angle.Wrap(m.hd - (m.vh ?? m.hd));
      m.vh = (m.vh ?? m.hd) + Phaser.Math.Clamp(dh, -7 * dt, 7 * dt);
      const fy = Math.cos(m.vh) < 0;
      if (m.fy === undefined) m.fy = fy;
      if (fy !== m.fy) {
        m.fyT = (m.fyT || 0) + dt;
        if (m.fyT > 0.4) {
          m.fy = fy;
          m.fyT = 0;
        }
      } else m.fyT = 0;
      // v154: 새 그림은 머리가 위(꼬리가 아래로 김) → +90°, 뒤집지 않음. 움직이면 걸음 2장 번갈아
      s.setRotation(m.vh + Math.PI / 2 + wob).setFlipY(false);
      const mvd = Math.hypot(m.x - (m.gox ?? m.x), m.y - (m.goy ?? m.y)),
        b0 = this.skin(m, 'gna');
      m.gox = m.x;
      m.goy = m.y;
      m.gph = (m.gph || 0) + Math.min(mvd, 6) * 0.6;
      const fr = mvd > 0.2 ? b0 + (Math.sin(m.gph) > 0 ? '_a' : '_b') : b0;
      if (this.textures.exists(fr) && s.texture.key !== fr) s.setTexture(fr);
    }
    const z = m.sz || 1;
    // 새 그림은 몸 길이가 세로(y) → 몸을 늘이고 줄이는 sx를 세로에 씀 (몸을 만 그림은 예전대로)
    if (m.st != 'curl' && s.texture.key.indexOf('gnac') < 0) s.setScale(sy * z, sx * z).setPosition(m.x + ox, m.y + oy);
    else s.setScale(sx * z, sy * z).setPosition(m.x + ox, m.y + oy);
  }
