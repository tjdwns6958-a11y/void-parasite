// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // ===== 허기의 왕관 =====
  hcrAI(m, dt, p) {
    const now = this.time.now,
      gr = m.gr || 0,
      bs = 1 + 0.12 * gr,
      D = v => Math.round(v * m.df * (1 + 0.15 * gr) * HCR_DMGM),
      en = m.hp < m.mh * 0.3 ? 0.8 : 1;
    if (!m.g) m.g = this.add.graphics().setDepth(1.5);
    const g = m.g;
    g.clear();
    if (!m.jw) {
      m.jw = [];
      for (let i = 0; i < 6; i++)
        m.jw.push({
          i,
          o: this.add.image(m.x, m.y, 'hcrJ').setDepth(9.2),
          x: m.x,
          y: m.y,
          a: (i / 6) * 6.283,
          st: 'ring',
          fa: 0
        });
    }
    if (m.st == 'intro') {
      for (const j of m.jw) {
        j.x = m.x + Math.cos(j.a) * 88;
        j.y = m.y + Math.sin(j.a) * 58;
        j.fa = j.a;
        j.o.setPosition(j.x, j.y).setRotation(j.a);
      }
      return;
    }
    m.cd -= dt;
    m.tm -= dt;
    m.rot = (m.rot || 0) + dt * 0.45;
    if (m.st != 'inhale' && m.st != 'inhaleW') {
      const mf = m.st == 'spin' ? this.cur.food.find(f => f.hm && f.on && f.spr) : null,
        dx = (mf ? mf.spr.x : p.x) - m.x,
        dy = (mf ? mf.spr.y : p.y) - m.y,
        d = Math.hypot(dx, dy) || 1;
      if (d > (m.st == 'spin' ? 4 : 130)) {
        m.x += (dx / d) * (m.st == 'spin' ? (mf ? 52 : 78) : 26) * dt;
        m.y += (dy / d) * (m.st == 'spin' ? (mf ? 40 : 60) : 18) * dt;
      }
      m.x = Phaser.Math.Clamp(m.x, 190, 610);
      m.y = Phaser.Math.Clamp(m.y, 120, 230);
    }
    m.hk = Math.max(0, (m.hk || 0) - dt);
    if (m.hp0 != null && m.hp < m.hp0 - 0.5) this.hcHit(m, m.hp0 - m.hp);
    m.hp0 = m.hp;
    m.gone = m.st == 'scatter' || m.st == 'jrain' ? 0 : 1;
    m.spr
      .setPosition(m.x + (m.hk > 0 ? (Math.random() - 0.5) * 2 : 0), m.y)
      .setScale(
        (1 + 0.04 * Math.sin(now / 280)) * bs * (1 + 0.4 * m.hk),
        (1 + 0.04 * Math.sin(now / 280)) * bs * (1 - 0.4 * m.hk)
      );
    m.br = 44 * bs;
    m.spr.setAlpha(m.gone ? 0.9 : 1);
    if (!m.gone) {
      const pu = 0.5 + 0.5 * Math.sin(now / 90);
      g.lineStyle(2, 0xffe066, 0.4 + 0.4 * pu).strokeEllipse(m.x, m.y, 150 * bs, 104 * bs);
    }
    const sc = 1 + 0.18 * gr;
    for (const j of m.jw) {
      if (j.st == 'ring') {
        const a = j.a + m.rot,
          tx = m.x + Math.cos(a) * 88,
          ty = m.y + Math.sin(a) * 58,
          k = Math.min(1, dt * 5);
        j.x += (tx - j.x) * k;
        j.y += (ty - j.y) * k;
        j.fa = a;
      } else if (j.st == 'go') {
        const lx = j.tx - j.x,
          ly = j.ty - j.y,
          ll = Math.hypot(lx, ly);
        if (ll < 400 * dt) {
          j.x = j.tx;
          j.y = j.ty;
          j.st = 'hold';
        } else {
          j.x += (lx / ll) * 400 * dt;
          j.y += (ly / ll) * 400 * dt;
        }
        j.fa = Math.atan2(p.y - j.y, p.x - j.x);
      } else if (j.st == 'aim') {
        j.t -= dt;
        j.fa = Math.atan2(j.ty - j.y, j.tx - j.x);
        if (j.t <= 0) j.st = 'lunge';
      } else if (j.st == 'lunge') {
        const lx = j.tx - j.x,
          ly = j.ty - j.y,
          ll = Math.hypot(lx, ly),
          v = j.v || 460;
        if (ll < v * dt) {
          j.x = j.tx;
          j.y = j.ty;
          j.st = 'rest';
          j.t = j.rep > 0 ? 0.12 : m.st == 'scatter' ? 0.2 : 0.8 + Math.random() * 0.6;
          const r = this.add.circle(j.x, j.y, 10, 0xffd0f0, 0.5).setDepth(12);
          this.tweens.add({ targets: r, scale: 2, alpha: 0, duration: 220, onComplete: () => r.destroy() });
        } else {
          j.x += (lx / ll) * v * dt;
          j.y += (ly / ll) * v * dt;
        }
        j.fa = Math.atan2(ly, lx);
      } else if (j.st == 'rest') {
        j.t -= dt;
        if (j.t <= 0) {
          if (m.st == 'scatter') {
            if (j.rep > 0) this.hcLunge(m, j, en);
          } else j.st = 'ring';
        }
      } else if (j.st == 'spin') {
        const a = j.a + (m.srot || 0),
          R = m.spR || 54 * sc,
          tx = m.x + Math.cos(a) * R,
          ty = m.y + Math.sin(a) * R * 0.75,
          k = Math.min(1, dt * 10);
        j.x += (tx - j.x) * k;
        j.y += (ty - j.y) * k;
        j.fa = a + Math.PI / 2;
      } else if (j.st == 'up') {
        j.y -= 520 * dt;
        j.fa = -Math.PI / 2;
        if (j.y < -60) {
          j.y = -60;
          j.st = 'sky';
        }
      } else if (j.st == 'sky') {
        j.y = -60;
      } else if (j.st == 'fallW') {
        j.t -= dt;
        j.x = j.tx;
        j.fa = Math.PI / 2;
        j.y = j.t > 0.22 ? -60 : j.ty - (j.ty + 60) * (j.t / 0.22) ** 2;
        if (j.t <= 0) {
          j.st = 'land';
          j.y = j.ty;
          j.t = 0.5;
        }
      } else if (j.st == 'land') {
        j.t -= dt;
        if (j.t <= 0 && m.st != 'jrain') {
          if (j.rl && m.st == 'scatter') {
            j.st = 'rUp';
          } else {
            j.rl = 0;
            j.st = 'ring';
            j.safe = now + 800;
          }
        }
      } else if (j.st == 'rUp') {
        j.y -= 520 * dt;
        j.fa = -Math.PI / 2;
        if (j.y < -60) {
          j.y = -60;
          j.st = 'rSky';
          j.t = j.wt ?? 0.35;
          j.wt = 0.35;
        }
      } else if (j.st == 'rSky') {
        j.y = -60;
        j.t -= dt;
        if (j.t <= 0) {
          if (m.st == 'scatter' && m.tm > 0.7) this.hcRainStrike(m, j, en);
          else {
            j.rl = 0;
            j.st = 'ring';
            j.safe = this.time.now + 800;
          }
        }
      } else if (j.st == 'hold' && m.st != 'scatter' && m.st != 'clamp') j.st = 'ring';
      j.o.setPosition(j.x, j.y).setRotation(j.fa).setScale(sc);
      if (
        j.st != 'spin' &&
        j.st != 'up' &&
        j.st != 'sky' &&
        j.st != 'fallW' &&
        j.st != 'land' &&
        j.st != 'rUp' &&
        j.st != 'rSky' &&
        !(j.safe > now) &&
        Math.hypot(p.x - j.x, p.y - j.y) < 22 * sc &&
        !(j.hc > now)
      ) {
        j.hc = now + 1000;
        this.hurt(D(j.st == 'lunge' ? 8 : 5), '허기의 턱', m);
        if (!m.on) return;
      }
    }
    this.hcMarkU(m, dt, g);
    this.hcTeeth(m, now);
    const c = { now, gr, bs, D, en, g, sc };
    switch (m.st) {
      case 'crown':
        if (this.hcrAI_crown(m, dt, p, c)) return;
        break;
      case 'jrain':
        if (this.hcrAI_jrain(m, dt, p, c)) return;
        break;
      case 'spinW':
        if (this.hcrAI_spinW(m, dt, p, c)) return;
        break;
      case 'spin':
        if (this.hcrAI_spin(m, dt, p, c)) return;
        break;
      case 'scatter':
        if (this.hcrAI_scatter(m, dt, p, c)) return;
        break;
      case 'clamp':
        if (this.hcrAI_clamp(m, dt, p, c)) return;
        break;
      case 'inhaleW':
        if (this.hcrAI_inhaleW(m, dt, p, c)) return;
        break;
      case 'inhale':
        if (this.hcrAI_inhale(m, dt, p, c)) return;
        break;
    }
  }
  // 허기의 왕관 AI — 'crown' 상태(hcrAI에서 나눔)
  hcrAI_crown(m, dt, p, c) {
    const { now, D, en } = c;
if (m.cd <= 0) {
        const r = Math.random();
        m.ns = m.ns || 0;
        if (m.ns >= 2 || (m.ns >= 1 && r < 0.5)) {
          m.st = 'scatter';
          m.tm = 6.5;
          m.ns = 0;
          this.dtx(m.x, m.y - 50, '왕관이 풀렸다 — 지금 구멍을 물 것!', '#ffe066');
          m.pt = [0.3, 0.9, 1.5];
          m.pn = [0, 0, 0];
          m.cxN = 0;
          m.jw.forEach(j => {
            j.st = 'rest';
            j.t = 0;
            j.rep = 0;
          });
        } else if (!(m.spc > now) && r < 0.35) {
          m.ns++;
          m.st = 'spinW';
          m.tm = 0.8;
          m.spc = now + 8000;
          const mk = this.hcMarkable() && (this.hcMarkGo(m, 1), 1);
          this.dtx(
            m.x,
            m.y - 50,
            mk ? '회전 베기 — 표식 유충을 먼저 먹을 것!' : '회전 베기 — 원 밖으로!',
            '#ff5a7a'
          );
          m.jw.forEach(j => {
            j.st = 'spin';
          });
        } else if (!(m.jrc > now) && r < 0.62) {
          m.ns++;
          this.hcRain(m, en);
        } else {
          m.ns++;
          this.hcClamp(m, D, en);
        }
      }
  }
  // 허기의 왕관 AI — 'jrain' 상태(hcrAI에서 나눔)
  hcrAI_jrain(m, dt, p, c) {
    const { D, en } = c;
this.hcRainU(m, dt, D, en);
  }
  // 허기의 왕관 AI — 'spinW' 상태(hcrAI에서 나눔)
  hcrAI_spinW(m, dt, p, c) {
    const { g, sc } = c;
{
        const k = 1 - m.tm / 0.8;
        m.spR = 54 * sc;
        const R = m.spR + 12;
        g.lineStyle(2, 0xff3a5a, 0.35 + 0.5 * k).strokeEllipse(m.x, m.y, R * 2, R * 1.5);
        m.srot = (m.srot || 0) + dt * (2 + 3.5 * k);
        if (m.tm <= 0) {
          m.st = 'spin';
          m.tm = 4;
        }
      }
  }
  // 허기의 왕관 AI — 'spin' 상태(hcrAI에서 나눔)
  hcrAI_spin(m, dt, p, c) {
    const { now, bs, D, g, sc } = c;
{
        m.srot = (m.srot || 0) + dt * 6;
        const ph = (4 - m.tm) % 1,
          base = 54 * sc;
        m.spR += ((ph >= 0.7 ? base + 30 : base) - m.spR) * Math.min(1, dt * 18);
        if (ph >= 0.45 && ph < 0.7)
          g.lineStyle(2, 0xffffff, 0.35 + 0.5 * Math.sin(((ph - 0.45) / 0.25) * Math.PI)).strokeEllipse(
            m.x,
            m.y,
            (base + 42) * 2,
            (base + 42) * 1.5
          );
        const R = m.spR + 12,
          inr = ((p.x - m.x) / R) ** 2 + ((p.y - m.y) / (R * 0.75)) ** 2 < 1;
        g.lineStyle(2, 0xff3a5a, 0.4).strokeEllipse(m.x, m.y, R * 2, R * 1.5);
        if (inr && !(this.dshI > 0)) {
          const n = D(18);
          this.en -= n * dt * (this.dmt || 1);
          this.lastHit = { src: '허기의 회전 베기', t: now };
          m.spT = (m.spT || 0) - dt;
          if (m.spT <= 0) {
            m.spT = 0.5;
            this.dtx(p.x, p.y - 22, '-' + Math.round(n / 2), '#ff5a7a');
            (this.bd || []).forEach(o => o.setTint(0xff6a8a));
            this.time.delayedCall(120, () => (this.bd || []).forEach(o => o.clearTint()));
          }
        }
        for (const f of this.cur.food)
          if (
            f.on &&
            f.spr &&
            (f.t == 's' || f.t == 'l') &&
            ((f.spr.x - m.x) / R) ** 2 + ((f.spr.y - m.y) / (R * 0.75)) ** 2 < 1
          ) {
            if (f.hm) m.hp = Math.min(m.mh, m.hp + m.mh * 0.06);
            f.on = 0;
            const fs = f.spr;
            f.spr = null;
            this.tweens.add({
              targets: fs,
              x: m.x,
              y: m.y,
              scale: 0.2,
              alpha: 0,
              duration: 220,
              ease: 'Quad.in',
              onComplete: () => fs.destroy()
            });
            if ((m.gr || 0) < 3) {
              m.gr = (m.gr || 0) + 1;
              const rg = this.add
                .ellipse(m.x, m.y, 150 * bs, 104 * bs)
                .setStrokeStyle(3, 0xff9ac0, 0.9)
                .setDepth(12);
              this.tweens.add({
                targets: rg,
                scale: 1.35,
                alpha: 0,
                duration: 420,
                onComplete: () => rg.destroy()
              });
              m.hk = 0.35;
            }
          }
        if (m.tm <= 0) {
          m.st = 'crown';
          m.cd = 1;
          m.spR = 0;
          m.jw.forEach(j => {
            j.st = 'ring';
          });
          for (const f of this.cur.food) f.hm = 0;
        }
      }
  }
  // 허기의 왕관 AI — 'scatter' 상태(hcrAI에서 나눔)
  hcrAI_scatter(m, dt, p, c) {
    const { en } = c;
if (m.pt && m.tm > 0.9)
        for (let k = 0; k < 3; k++) {
          m.pt[k] -= dt;
          const A = m.jw[k],
            B = m.jw[k + 3];
          if (m.pt[k] <= 0 && [A, B].every(j => j.st == 'rest' && j.t <= 0 && !(j.rep > 0))) {
            const lvl = (m.df >= 2.1 ? 2 : m.df >= 1.5 ? 1 : 0) + (m.hp < m.mh * 0.5 ? 1 : 0);
            m.pt[k] = [2.6, 3.2, 2.8][k] * en - (k == 2 ? 0.2 * lvl : 0);
            this.hcPair(m, k, en);
          }
        }
      if (m.tm <= 0) {
        m.st = 'crown';
        m.cd = 1.2;
        m.jw.forEach(j => {
          j.rl = 0;
          if (j.st != 'fallW' && j.st != 'land') j.st = 'ring';
        });
      }
  }
  // 허기의 왕관 AI — 'clamp' 상태(hcrAI에서 나눔)
  hcrAI_clamp(m, dt, p, c) {
    const { en } = c;
if (m.tm <= 0) {
        m.st = 'crown';
        m.cd = 0.9 * en;
      }
  }
  // 허기의 왕관 AI — 'inhaleW' 상태(hcrAI에서 나눔)
  hcrAI_inhaleW(m, dt, p, c) {
    const { now, g } = c;
{
        const k = 1 - m.tm / 0.8;
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * 6.283 + now / 300,
            r = 220 - 160 * k;
          g.fillStyle(0xff5a7a, 0.8).fillCircle(m.x + Math.cos(a) * r, m.y + Math.sin(a) * r * 0.6, 2.5);
        }
        if (m.tm <= 0) {
          m.st = 'inhale';
          m.tm = 2.2;
          this.emPull = { x: m.x, y: m.y, v: 40 };
        }
      }
  }
  // 허기의 왕관 AI — 'inhale' 상태(hcrAI에서 나눔)
  hcrAI_inhale(m, dt, p, c) {
    const { gr, bs, D, g } = c;
{
        if (this.emPull) this.emPull.v = 40 + 38 * (1 - m.tm / 2.2);
        g.lineStyle(2, 0xff5a7a, 0.5).strokeEllipse(m.x, m.y, 150 * bs, 104 * bs);
        for (let i = 0; i < 3; i++) {
          const a = Math.random() * 6.283,
            r = 60 + Math.random() * 180,
            b = this.add
              .circle(m.x + Math.cos(a) * r, m.y + Math.sin(a) * r * 0.6, 1.5, 0xe8d8ff, 0.8)
              .setDepth(12);
          this.tweens.add({
            targets: b,
            x: m.x,
            y: m.y,
            alpha: 0,
            duration: 450,
            onComplete: () => b.destroy()
          });
        }
        for (const f of this.cur.food)
          if (f.on && f.spr) {
            const fx = m.x - f.x,
              fy = m.y - f.y,
              fd = Math.hypot(fx, fy);
            if (fd < 320) {
              f.x += (fx / fd) * 95 * dt;
              f.y += (fy / fd) * 95 * dt;
              f.spr.setPosition(f.x, f.y);
            }
            if (((f.x - m.x) / (75 * bs)) ** 2 + ((f.y - m.y) / (52 * bs)) ** 2 < 1) {
              f.on = 0;
              f.spr.destroy();
              f.spr = null;
              m.gr = Math.min(3, gr + 1);
              m.hp = Math.min(m.mh, m.hp + m.mh * 0.04);
              this.dtx(m.x, m.y - 56, '유충을 삼켰다 — 턱이 커지고 체력 회복', '#ff7a9a');
            }
          }
        if (m.tm <= 0) {
          this.emPull = null;
          if (((p.x - m.x) / (75 * bs)) ** 2 + ((p.y - m.y) / (52 * bs)) ** 2 < 1) {
            this.hurt(D(26), '허기의 들숨', m);
            if (!(this.dshI > 0)) {
              m.hp = Math.min(m.mh, m.hp + m.mh * 0.08);
              this.dtx(m.x, m.y - 56, '흡수 — 왕관의 체력 +8%', '#7be0a8');
            }
          }
          if (!m.on) return 1;
          m.st = 'crown';
          m.cd = 1;
        }
      }
  }
  // ===== v76: 허기의 왕관 — 맞물림 더 어렵게 (예고 0.75초, 닫힘 속도 760, 체력 60% 아래면 두 쌍이 엇갈려 닫힘 0.3초 차) =====
  hcClamp(m, D, en) {
    const p = this.pl,
      ring = m.jw.filter(j => j.st == 'ring');
    if (ring.length < 2) {
      m.st = 'crown';
      m.cd = 0.5;
      return;
    }
    const pair = (A, B, a, dl) => {
      const L = 120,
        ax = Math.cos(a),
        ay = Math.sin(a) * 0.8,
        x1 = Phaser.Math.Clamp(p.x + ax * L, 60, 740),
        y1 = Phaser.Math.Clamp(p.y + ay * L, 60, 300),
        x2 = Phaser.Math.Clamp(p.x - ax * L, 60, 740),
        y2 = Phaser.Math.Clamp(p.y - ay * L, 60, 300),
        mx = (x1 + x2) / 2,
        my = (y1 + y2) / 2;
      A.st = 'go';
      A.tx = x1;
      A.ty = y1;
      B.st = 'go';
      B.tx = x2;
      B.ty = y2;
      this.telAdd({
        k: 'l',
        x: x1,
        y: y1,
        x2,
        y2,
        w: 38 * (1 + 0.18 * (m.gr || 0)),
        t: 0.75 * en + dl,
        dmg: D(22),
        src: '허기의 턱 — 맞물림',
        m,
        on: () => {
          for (const J of [A, B]) {
            J.st = 'lunge';
            J.v = 760;
            J.tx = mx;
            J.ty = my;
          }
        }
      });
    };
    const a = Math.random() * 3.14;
    pair(ring[0], ring[Math.floor(ring.length / 2)], a, 0);
    m.st = 'clamp';
    m.tm = 1.5;
    if (m.hp < m.mh * 0.6 && ring.length >= 4) {
      const C = ring[1],
        E2 = ring[1 + Math.floor(ring.length / 2)] || ring[ring.length - 1];
      if (C !== E2) {
        pair(C, E2, a + Math.PI / 2, 0.3);
        m.tm = 1.8;
      }
    }
  }
  // ===== v77: 허기의 왕관 — 쌍마다 다른 돌진 (턱 번호 %3: 0 지금처럼 · 1 길게 · 2 난이도에 따라) =====
  // 난이도 단계 = 보스 df(레벨 배율) 1.5 / 2.1 기준 + 체력 50% 아래면 한 단계 더: 0 = 30px 앞에서 멈춤 · 1 = 2연속 · 2+ = 3연속(빠르게)
  hcLunge(m, j, en) {
    const p = this.pl,
      k = j.i % 3,
      vx = p.body.velocity.x,
      vy = p.body.velocity.y;
    let tx = p.x + vx * 0.1 + (Math.random() - 0.5) * 44,
      ty = p.y + vy * 0.1 + (Math.random() - 0.5) * 34,
      v = 500,
      t = 0.65 * en;
    if (k == 1) {
      const dx = p.x - j.x,
        dy = p.y - j.y,
        d = Math.hypot(dx, dy) || 1;
      tx = p.x + (dx / d) * 120;
      ty = p.y + (dy / d) * 120;
      v = 640;
      t = (0.65 + 0.05) * en;
    } else if (k == 2) {
      const lvl = (m.df >= 2.1 ? 2 : m.df >= 1.5 ? 1 : 0) + (m.hp < m.mh * 0.5 ? 1 : 0);
      if (j.rep > 0) j.rep--;
      else j.rep = Math.min(2, lvl);
      if (lvl == 0) {
        const dx = p.x - j.x,
          dy = p.y - j.y,
          d = Math.hypot(dx, dy) || 1;
        tx = p.x - (dx / d) * 30;
        ty = p.y - (dy / d) * 30;
      }
      t = (lvl >= 2 ? 0.41 : 0.5) * en;
      v = lvl >= 2 ? 620 : 540;
    }
    j.st = 'aim';
    j.t = t;
    j.v = v;
    j.tx = Phaser.Math.Clamp(tx, 60, 740);
    j.ty = Phaser.Math.Clamp(ty, 60, 300);
    this.telAdd({
      k: 'l',
      x: j.x,
      y: j.y,
      x2: j.tx,
      y2: j.ty,
      w: 30 * (1 + 0.18 * (m.gr || 0)),
      t: j.t,
      src: '',
      fx: 0
    });
  }
  // ===== v79: 허기의 왕관 — 흩어짐 단계를 쌍 단위로: 쌍마다 공격 텀(번갈아 덮침) · 1쌍은 두 번 돌진 대신 X자로 엇갈려 지나감 =====
  // 쌍 k = 턱 k와 k+3 (서로 반대편). 처음 0.3 / 0.9 / 1.5초에 차례로, 그 뒤 쌍마다 1.8 / 2.4 / 2.0(난이도 단계마다 −0.2)초 간격
  hcPair(m, k, en) {
    const A = m.jw[k],
      B = m.jw[k + 3];
    m.pn[k]++;
    if (k == 2) {
      this.hcPairRain(m, A, B, en);
      return;
    }
    if (k == 0 && m.pn[0] >= 2 && m.cxN < 2) {
      m.cxN++;
      this.hcCross(m, A, B, en);
      return;
    }
    this.hcLunge(m, A, en);
    this.hcLunge(m, B, en);
    B.t += 0.25;
    this.tel[this.tel.length - 1].t += 0.25;
    this.tel[this.tel.length - 1].t0 += 0.25;
  }
  // 허기의 왕관: 엇갈려 베기
  hcCross(m, A, B, en) {
    const p = this.pl,
      L = 125,
      P = {
        x: Phaser.Math.Clamp(p.x + p.body.velocity.x * 0.15, 90, 710),
        y: Phaser.Math.Clamp(p.y + p.body.velocity.y * 0.15, 80, 280)
      },
      a = Math.random() * 3.14,
      e = an => [
        Phaser.Math.Clamp(P.x + Math.cos(an) * L, 50, 750),
        Phaser.Math.Clamp(P.y + Math.sin(an) * L * 0.8, 50, 310)
      ],
      w = 30 * (1 + 0.18 * (m.gr || 0));
    let tt = 0;
    const go = (J, an) => {
      const s = e(an),
        t2 = e(an + Math.PI);
      J.st = 'go';
      J.tx = s[0];
      J.ty = s[1];
      J.cx = t2;
      tt = Math.max(tt, Math.hypot(s[0] - J.x, s[1] - J.y) / 400);
    };
    go(A, a);
    go(B, a + Math.PI / 2);
    const t = Math.max(0.7, tt + 0.3) * en;
    for (const J of [A, B])
      this.telAdd({
        k: 'l',
        x: J.tx,
        y: J.ty,
        x2: J.cx[0],
        y2: J.cx[1],
        w,
        t,
        src: '',
        fx: 0,
        on: () => {
          if (m.st != 'scatter' || !m.on) return;
          J.st = 'lunge';
          J.v = 720;
          J.tx = J.cx[0];
          J.ty = J.cx[1];
        }
      });
    this.dtx(P.x, P.y - 30, '엇갈림!', '#ffb0d0');
  }
  // 턱마다 톱날 이빨 한 쌍(픽셀): 평소 다물었다 벌렸다 · 겨눌 때 크게 벌림 · 달려들 때 콱 다묾 · 회전 베기 땐 반쯤
  hcTeeth(m, now) {
    const gb = m.gb || (m.gb = this.add.graphics().setDepth(9.35));
    gb.clear();
    const sc = 1 + 0.18 * (m.gr || 0);
    for (const j of m.jw) {
      const op =
          j.st == 'lunge'
            ? 0
            : j.st == 'aim'
              ? 1
              : j.st == 'spin'
                ? 0.3
                : 0.35 + 0.35 * Math.sin((now / 1000) * 5 + j.i * 1.3),
        c = Math.cos(j.fa),
        s = Math.sin(j.fa),
        K = 1.3 * sc,
        bx = j.x + c * 7 * sc,
        by = j.y + s * 7 * sc;
      for (const sg of [-1, 1]) {
        const rot = sg * (op * 0.6 - 0.06),
          rc = Math.cos(rot),
          rs = Math.sin(rot),
          Q = this.pjBlade(sg, 0).map(([x, y]) => {
            const lx = x + 1,
              ly = y - sg * 1.8;
            return [lx * rc - ly * rs, lx * rs + ly * rc];
          });
        this.pjPix(
          gb,
          Q,
          (X, Y) => Math.abs(Y + 0.5) < 1.3 && X > 1,
          (X, Y) => ({ x: bx + (X * c - Y * s) * K, y: by + (X * s + Y * c) * K }),
          1
        );
      }
    }
  }
  // ===== v87: 허기의 왕관 피격 — 살짝 움찔(눌림) · 분홍빛 번쩍 · 맞은 쪽에서 작은 불꽃 · 작은 피해 숫자 =====
  hcHit(m, d) {
    m.hk = 0.2;
    const p = this.pl,
      a = Math.atan2(p.y - m.y, p.x - m.x),
      bs = 1 + 0.12 * (m.gr || 0),
      x = m.x + Math.cos(a) * 40 * bs,
      y = m.y + Math.sin(a) * 28 * bs;
    if (m.spr) {
      m.spr.setTintFill(0xffd8e4);
      this.time.delayedCall(70, () => {
        if (m.spr) m.spr.clearTint();
      });
    }
    for (let i = 0; i < 6; i++) {
      const an = a + (Math.random() - 0.5) * 1.6,
        b = this.add
          .rectangle(x, y, 4, 1.6, i % 2 ? 0xffffff : 0xff9ac0, 0.95)
          .setRotation(an)
          .setDepth(12);
      this.tweens.add({
        targets: b,
        x: x + Math.cos(an) * (14 + Math.random() * 12),
        y: y + Math.sin(an) * (10 + Math.random() * 10),
        alpha: 0,
        duration: 220,
        onComplete: () => b.destroy()
      });
    }
    if (!(m.hnT > this.time.now)) {
      m.hnT = this.time.now + 120;
      const t = this.add
        .text(x, y - 8, '-' + Math.round(d), ST({ fontSize: '12px', fontStyle: 'bold', color: '#ffc8d6' }))
        .setOrigin(0.5)
        .setDepth(70);
      this.tweens.add({ targets: t, y: y - 24, alpha: 0, duration: 500, onComplete: () => t.destroy() });
    }
  }
  // ===== v105 허기의 왕관: 턱 비 · 허기 표식 =====
  // 턱 비: 턱 6개가 화면 위로 날아올랐다가, 나를 따라 찍히는 붉은 원(0.55초 예고) 위로 0.38초 간격으로 하나씩 내리꽂힘. 그동안 가운데 구멍이 열려 물 수 있음.
  hcRain(m, en) {
    m.st = 'jrain';
    m.rn = 0;
    m.rt = 0.7;
    m.jrc = this.time.now + 11000;
    m.jw.forEach(j => {
      j.st = 'up';
    });
    this.dtx(m.x, m.y - 50, '턱 비 — 멈추지 말 것!', '#ff5a7a');
  }
  // 허기의 왕관: 턱 비 진행
  hcRainU(m, dt, D, en) {
    const p = this.pl;
    m.rt -= dt;
    if (m.rn < 6 && m.rt <= 0) {
      const j = m.jw[m.rn],
        x = Phaser.Math.Clamp(p.x, 60, 740),
        y = Phaser.Math.Clamp(p.y, 70, 300),
        t = 0.55 * en;
      j.st = 'fallW';
      j.tx = x;
      j.ty = y;
      j.t = t;
      j.x = x;
      this.telAdd({
        k: 'c',
        x,
        y,
        r: 30,
        sy: 0.8,
        t,
        dmg: D(14),
        src: '허기의 턱 — 내리꽂기',
        m,
        fx: 0,
        on: () => {
          this.gdkDust ? this.gdkDust(x, y, 6) : 0;
          const r = this.add.ellipse(x, y, 60, 48).setStrokeStyle(2, 0xffd0e0, 0.9).setDepth(12);
          this.tweens.add({ targets: r, scale: 1.5, alpha: 0, duration: 220, onComplete: () => r.destroy() });
        }
      });
      m.rn++;
      m.rt = 0.38 * en;
    }
    if (m.rn >= 6 && m.rt <= -0.9) {
      m.st = 'crown';
      m.cd = 1;
      const nw = this.time.now;
      m.jw.forEach(j => {
        if (j.st != 'land') {
          j.st = 'ring';
          j.safe = nw + 800;
        }
      });
    }
  }
  // 허기 표식(v107~): 회전 베기를 시작할 때 유충 1마리에 표식 → 회전하는 동안 왕관이 그 유충 쪽으로 다가가 회전 원에 닿으면 삼키고 커짐(최대 3) + 체력 6% 회복. 내가 먼저 먹으면 끝.
  hcMarkable() {
    return this.cur.food.some(f => f.on && f.spr && (f.t == 's' || f.t == 'l') && !f.hm);
  }
  // 허기의 왕관: 먹이에 표식
  hcMarkGo(m) {
    const F = this.cur.food
      .filter(f => f.on && f.spr && (f.t == 's' || f.t == 'l') && !f.hm)
      .filter(f => !arguments[1] || Math.hypot(f.spr.x - m.x, f.spr.y - m.y) > 100)
      .sort(
        (a, b) =>
          (arguments[1] ? -1 : 1) *
          (Math.hypot(b.spr.x - m.x, b.spr.y - m.y) - Math.hypot(a.spr.x - m.x, a.spr.y - m.y))
      )
      .slice(0, 1);
    for (const f of F) {
      f.hm = 1;
      if (f.x == null) {
        f.x = f.spr.x;
        f.y = f.spr.y;
      }
      const r = this.add
        .circle(f.spr.x, f.spr.y, 16, 0xff3a5a, 0)
        .setStrokeStyle(2, 0xff5a7a, 1)
        .setDepth(12);
      this.tweens.add({
        targets: r,
        scale: { from: 2.2, to: 1 },
        duration: 300,
        onComplete: () => r.destroy()
      });
    }
    if (F.length && !arguments[1])
      this.dtx(m.x, m.y - 50, '허기 표식 — 표식 유충을 먼저 먹을 것!', '#ff9ac0');
  }
  // 허기의 왕관: 표식 진행
  hcMarkU(m, dt, g) {
    const now = this.time.now,
      gr = m.gr || 0,
      bs = 1 + 0.12 * gr;
    if (m.st == 'markW') {
      const k = 1 - Math.max(0, m.tm) / 0.6;
      g.lineStyle(3, 0xff3a5a, 0.3 + 0.6 * k).strokeEllipse(
        m.x,
        m.y,
        150 * bs * (1 + 0.15 * k),
        104 * bs * (1 + 0.15 * k)
      );
      if (m.tm <= 0) {
        this.hcMarkGo(m);
        m.st = 'crown';
        m.cd = 0.5;
      }
    }
    for (const f of this.cur.food) {
      if (!f.hm || !f.on || !f.spr) continue;
      f.x = f.spr.x;
      f.y = f.spr.y;
      const pu = 0.5 + 0.5 * Math.sin(now / 120);
      g.lineStyle(2, 0xff5a7a, 0.6 + 0.4 * pu).strokeCircle(f.x, f.y, 13);
      g.lineStyle(1, 0xff5a7a, 0.25).lineBetween(f.x, f.y, m.x, m.y);
      const RR = m.st == 'spin' ? (m.spR || 54) + 12 : 75 * bs;
      if (((f.x - m.x) / RR) ** 2 + ((f.y - m.y) / (m.st == 'spin' ? RR * 0.75 : 52 * bs)) ** 2 < 1) {
        f.on = 0;
        const s = f.spr;
        f.spr = null;
        this.tweens.add({
          targets: s,
          x: m.x,
          y: m.y,
          scale: 0.2,
          alpha: 0,
          duration: 220,
          onComplete: () => s.destroy()
        });
        if ((m.gr || 0) < 3) m.gr = (m.gr || 0) + 1;
        m.hp = Math.min(m.mh, m.hp + m.mh * 0.06);
        const rg = this.add
          .ellipse(m.x, m.y, 150 * bs, 104 * bs)
          .setStrokeStyle(3, 0xff9ac0, 0.9)
          .setDepth(12);
        this.tweens.add({
          targets: rg,
          scale: 1.35,
          alpha: 0,
          duration: 420,
          onComplete: () => rg.destroy()
        });
        m.hk = 0.35;
        this.dtx(m.x, m.y - 56, '표식 유충을 삼켰다', '#ff7a9a');
      }
    }
  }
  // ===== v106 허기의 왕관 흩어짐: 3번째 쌍(턱 2·5)은 돌진 대신 '턱 비' 반복 =====
  // 날아올라(rUp) → 위에서 잠깐 대기(rSky) → 나를 따라 찍히는 붉은 원(0.55초) 위로 내리꽂힘(fallW) → 0.5초 박혀 있다(land) → 다시 날아오름 … 흩어짐이 끝날 때까지. 두 턱은 엇갈려서.
  hcPairRain(m, A, B, en) {
    A.rl = 1;
    B.rl = 1;
    A.st = 'rUp';
    B.st = 'rUp';
    A.t = 0;
    B.t = 0;
    A.wt = 0.15;
    B.wt = 0.75;
  }
  // 허기의 왕관: 턱 비 한 번 내려찍기
  hcRainStrike(m, j, en) {
    const p = this.pl,
      x = Phaser.Math.Clamp(p.x, 60, 740),
      y = Phaser.Math.Clamp(p.y, 70, 300),
      t = 0.55 * en,
      D = v => Math.round(v * m.df * (1 + 0.15 * (m.gr || 0)));
    j.st = 'fallW';
    j.tx = x;
    j.ty = y;
    j.t = t;
    j.x = x;
    this.telAdd({
      k: 'c',
      x,
      y,
      r: 30,
      sy: 0.8,
      t,
      dmg: D(12),
      src: '허기의 턱 — 내리꽂기',
      m,
      fx: 0,
      on: () => {
        const r = this.add.ellipse(x, y, 60, 48).setStrokeStyle(2, 0xffd0e0, 0.9).setDepth(12);
        this.tweens.add({ targets: r, scale: 1.5, alpha: 0, duration: 220, onComplete: () => r.destroy() });
      }
    });
  }
