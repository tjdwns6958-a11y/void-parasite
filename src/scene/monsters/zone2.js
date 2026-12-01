// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  eshot(x, y, a, o) {
    const im = this.add
      .image(x, y, o.tx)
      .setDepth(o.dp || 11)
      .setRotation(a);
    this.eprj.push(Object.assign({ o: im, x, y, a, t: 1.7 }, o));
  }
  eprjU(dt, p) {
    if (!this.eprj.length) return;
    for (const q of this.eprj) {
      q.t -= dt;
      q.x += Math.cos(q.a) * q.v * dt;
      q.y += Math.sin(q.a) * q.v * dt;
      q.o.setPosition(q.x, q.y);
      if (!this.fxLow && Math.random() < 0.45) {
        const b = this.add.circle(q.x, q.y, 1.3, q.c, 0.7).setDepth(q.dp || 10.5);
        this.tweens.add({ targets: b, alpha: 0, scale: 0.3, duration: 220, onComplete: () => b.destroy() });
      }
      if (Math.hypot(q.x - p.x, q.y - p.y) < 13) {
        this.hurt(q.dmg, q.src, q.m);
        q.t = 0;
      } else if (this.blk(q.x, q.y, 17) || q.x < 28 || q.x > 772 || q.y < 28 || q.y > 332) q.t = 0;
      if (q.t <= 0) {
        const r = this.add.circle(q.x, q.y, 8, q.c, 0.5).setDepth(q.dp || 11);
        this.tweens.add({ targets: r, scale: 1.8, alpha: 0, duration: 200, onComplete: () => r.destroy() });
        q.o.destroy();
      }
    }
    this.eprj = this.eprj.filter(q => q.t > 0);
  }
  // 가시 산호충: 산호 속(받는 피해 ×0.5)에서 노란 조준선 0.55초 → 가시 3연발 · 산호가 부서지면 2초 기절 후 노출
  spnAI(m, dt, p) {
    const S = C.SP,
      s = m.spr,
      now = this.time.now;
    m.cd -= dt;
    m.tm = (m.tm || 0) - dt;
    const dx = p.x - m.x,
      dy = p.y - m.y,
      d = Math.hypot(dx, dy) || 1,
      hid = m.st == 'hide';
    if (m.st == 'stun') {
      s.setPosition(m.x + Math.sin(now / 35) * 2, m.y).setRotation(Math.sin(now / 80) * 0.4);
      if (m.tm <= 0) {
        m.st = 'out';
        m.cd = Math.max(m.cd, 0.8);
      }
      return;
    }
    m.fu = (m.fu || 0) - dt;
    if (m.dg > 0 && !m.wu && !m.bn) {
      m.dg -= dt;
      const k = Math.sin(Math.min(1, (4 - m.dg) / 4) * Math.PI);
      s.setScale(1 + 0.18 * k, 1 + 0.12 * k).setPosition(m.x, m.y + (hid ? -3 : 0));
      if (m.dg <= 0) s.setScale(1);
      return;
    }
    if (m.wu > 0) {
      m.wu -= dt;
      const k = Math.min(1, 1 - m.wu / 0.55);
      if (m.aim) m.aim.forEach(r => r.setAlpha(0.15 + 0.55 * k));
      s.setScale(1 + 0.2 * k);
      if (m.wu <= 0) {
        if (m.aim) {
          m.aim.forEach(r => r.destroy());
          m.aim = null;
        }
        s.setScale(1);
        m.bn = 3;
        m.bt = 0;
      }
    } else if (m.bn > 0) {
      m.bt -= dt;
      if (m.bt <= 0) {
        m.bn--;
        m.bt = 0.17;
        m.fa += Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(Math.atan2(dy, dx) - m.fa), -0.1, 0.1);
        const o = hid ? 30 : 12;
        this.eshot(m.x + Math.cos(m.fa) * o, m.y + Math.sin(m.fa) * o, m.fa, {
          tx: 'ndl',
          v: S.v,
          dmg: Math.round(S.dmg * (m.df || 1)),
          src: '가시 산호충의 가시',
          m,
          c: 0xe0a0ff
        });
        if (m.bn <= 0) m.cd = S.cd + (hid ? 0 : 0.5) + Math.random() * 0.4;
      }
    } else if (this.spnHunt(m, dt, p, d, hid)) {
    } else {
      if (!hid && d < 150) this.mv(m, (-dx / d) * 34 * dt, (-dy / d) * 34 * dt, 16);
      if (m.cd <= 0 && d < 280 && this.spnLos(m, p, hid)) {
        m.wu = 0.55;
        m.fa = Math.atan2(dy, dx);
        const o = hid ? 30 : 12;
        m.aim = [
          this.add
            .rectangle(m.x + Math.cos(m.fa) * o, m.y + Math.sin(m.fa) * o, 240, 2, 0xffe066, 0.2)
            .setOrigin(0, 0.5)
            .setRotation(m.fa)
            .setDepth(1.4),
          this.add.circle(m.x, m.y + (hid ? -3 : 1), 6, 0xffe066, 0.2).setDepth(8.8)
        ];
      }
    }
    s.setPosition(m.x, m.y + (hid ? -3 : 0) + Math.sin(now / 300 + m.x) * 1);
    if (!m.wu && !m.bn) s.setRotation(Math.sin(now / 500 + m.y) * 0.15);
  }
  spnLos(m, p, hid) {
    const a = Math.atan2(p.y - m.y, p.x - m.x),
      o = hid ? 34 : 0;
    return this.los(m.x + Math.cos(a) * o, m.y + Math.sin(a) * o, p.x, p.y);
  }
  // 빛 포자: 플레이어가 빛줄기에 닿아 있을 때만 0.4초 예고 후 빛 화살
  lspAI(m, dt, p) {
    const S = C.LS,
      s = m.spr,
      now = this.time.now;
    m.cd -= dt;
    m.tm = (m.tm || 0) - dt;
    const dx = p.x - m.x,
      dy = p.y - m.y,
      d = Math.hypot(dx, dy) || 1;
    if (m.wu > 0) {
      m.wu -= dt;
      const k = Math.min(1, 1 - m.wu / 0.4);
      s.setScale(1.3 + 0.7 * k);
      if (m.aim) m.aim.forEach(r => r.setAlpha(0.15 + 0.5 * k));
      if (m.wu <= 0) {
        if (m.aim) {
          m.aim.forEach(r => r.destroy());
          m.aim = null;
        }
        s.setScale(1.3);
        this.eshot(m.x, m.y, m.fa, {
          tx: 'lar',
          v: S.v,
          dmg: Math.round(S.dmg * (m.df || 1)),
          src: '빛 포자의 빛 화살',
          m,
          c: 0xffe066,
          dp: 41
        });
        m.cd = S.cd + Math.random() * 0.5;
      }
    } else {
      if (m.tm <= 0 || m.wx == null) {
        m.tm = 2 + Math.random() * 2.5;
        const lt = Math.random() < 0.4 ? this.v153Glow(m) : null;
        if (lt) {
          m.wx = lt[0];
          m.wy = lt[1];
        } else {
          m.wx = 80 + Math.random() * 640;
          m.wy = 70 + Math.random() * 220;
        }
      }
      let tx = m.wx - m.x,
        ty = m.wy - m.y;
      const L = this.lit && d < 340;
      if (L) {
        const k = d < 140 ? -1 : d > 220 ? 1 : 0;
        tx = dx * k - dy * 0.7;
        ty = dy * k + dx * 0.7;
      }
      const tl = Math.hypot(tx, ty) || 1,
        v = L ? 50 : 26;
      m.x = Phaser.Math.Clamp(m.x + (tx / tl) * v * dt, 50, 750);
      m.y = Phaser.Math.Clamp(m.y + (ty / tl) * v * dt, 50, 310);
      if (L && m.cd <= 0 && this.los(m.x, m.y, p.x, p.y)) {
        m.wu = 0.4;
        m.fa = Math.atan2(dy, dx);
        m.aim = [
          this.add
            .rectangle(m.x, m.y, Math.min(d, 300), 1.5, 0xffe066, 0.2)
            .setOrigin(0, 0.5)
            .setRotation(m.fa)
            .setDepth(40.5)
        ];
      }
      s.setScale(1.3 + Math.sin(now / 200 + m.x) * 0.12);
    }
    s.setPosition(m.x, m.y + Math.sin(now / 350 + m.y) * 3);
  }
  // 산호 여왕 (정예): 거리를 두고 맴돌다 7.5초마다 분홍 원 1초 예고 → 산호 감옥 + 감옥 벽에 가시 산호충 소환 · 붙으면 물기
  qnAI(m, dt, p) {
    const Q = C.QN,
      s = m.spr,
      now = this.time.now;
    m.cd -= dt;
    m.tm = (m.tm || 0) - dt;
    m.bc2 = (m.bc2 || 0) - dt;
    const dx = p.x - m.x,
      dy = p.y - m.y,
      d = Math.hypot(dx, dy) || 1;
    if (m.st == 'idle' || m.st == 'qeat') {
      this.qnIdle(m, dt, d);
    } else if (m.st == 'fight') {
      const w = d < 125 ? -1 : d > 200 ? 1 : 0;
      if (Math.random() < dt * 0.4) m.side = -(m.side || 1);
      const an = Math.atan2(dy, dx) + (w < 0 ? 0.6 : 0.35) * (m.side || 1);
      if (w) {
        const ox = m.x,
          oy = m.y;
        this.mv(m, Math.cos(an) * w * 44 * dt, Math.sin(an) * w * 44 * dt, 26, 1);
        if (Math.hypot(m.x - ox, m.y - oy) < 44 * dt * 0.3) {
          m.stk = (m.stk || 0) + dt;
          if (m.stk > 0.6) {
            m.side = -(m.side || 1);
            m.stk = 0;
          }
        } else m.stk = 0;
      }
      if (d < 46 && m.bc2 <= 0) {
        m.st = 'bite';
        m.tm = 0.45;
        s.setTint(0xff6a8a);
        const ca = (m.ba = Math.atan2(dy, dx)),
          wg = this.add.graphics().setDepth(1.6);
        wg.fillStyle(0xff5a7a, 0.45)
          .slice(m.x, m.y, 60, ca - 0.8, ca + 0.8, false)
          .fillPath();
        wg.lineStyle(2, 0xff8aa0, 0.9)
          .beginPath()
          .arc(m.x, m.y, 60, ca - 0.8, ca + 0.8, false)
          .strokePath();
        this.tweens.add({
          targets: wg,
          alpha: { from: 0.35, to: 1 },
          duration: 450,
          onComplete: () => wg.destroy()
        });
      } else if (m.cd <= 0 && d < 360) {
        m.st = 'cast';
        m.tm = 1;
        m.cx = p.x;
        m.cy = p.y;
        m.ring = this.add.ellipse(p.x, p.y, 150, 136).setStrokeStyle(3, 0xff8ad8, 0.9).setDepth(1.5);
        this.tweens.add({
          targets: m.ring,
          scale: { from: 1.35, to: 1 },
          alpha: { from: 0.3, to: 1 },
          duration: 900
        });
      }
    } else if (m.st == 'bite') {
      if (m.tm <= 0) {
        s.clearTint();
        m.st = 'fight';
        m.bc2 = 1.5;
        const r = this.add
          .circle(m.x + Math.cos(m.ba) * 26, m.y + Math.sin(m.ba) * 26, 16, 0xffd0e8, 0.5)
          .setDepth(12);
        this.tweens.add({ targets: r, alpha: 0, scale: 1.5, duration: 180, onComplete: () => r.destroy() });
        if (d < 60 && Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(dy, dx) - m.ba)) < 0.95)
          this.hurt(Math.round(Q.dmg * (m.df || 1)), '산호 여왕의 물기', m);
      }
    } else if (m.st == 'cast') {
      if (m.tm <= 0) {
        if (m.ring) {
          m.ring.destroy();
          m.ring = null;
        }
        this.cage(m, m.cx, m.cy);
        m.st = 'fight';
        m.cd = 7.5;
      }
    }
    s.setPosition(m.x, m.y + Math.sin(now / 400) * 2).setScale(
      m.st == 'cast' ? 1 + Math.sin(now / 50) * 0.04 : 1
    );
  }
  cage(m, cx, cy) {
    const a = this.cur,
      T = C.T,
      p = this.pl,
      made = [];
    a.cor = a.cor || [];
    for (let r = 1; r <= 7; r++)
      for (let c = 1; c <= 18; c++) {
        const x = (c + 0.5) * T,
          y = (r + 0.5) * T,
          q = Math.hypot(x - cx, (y - cy) * 1.1);
        if (q < 50 || q > 98) continue;
        if (a.obs.some(o => o[0] == c && o[1] == r) || a.cor.some(o => o.c == c && o.r == r)) continue;
        if (Math.abs(p.x - x) < 36 && Math.abs(p.y - y) < 36) continue;
        if (a.en.some(e => e.on && e.k != 'spn' && e.k != 'lsp' && Math.hypot(e.x - x, e.y - y) < 34))
          continue;
        if (a.food.some(f => f.on && f.x != null && Math.hypot(f.x - x, f.y - y) < 24)) continue;
        if (Object.values(a.hp || {}).some(h => h[0] == c && h[1] == r)) continue;
        const o = { c, r, hp: 2, on: 1, tmp: this.time.now + 9000 };
        a.cor.push(o);
        this.corMk(o, true);
        made.push(o);
      }
    if (made.length) {
      const sh = this.add.circle(cx, cy, 90, 0xff8ad8, 0.25).setDepth(1.5);
      this.tweens.add({ targets: sh, alpha: 0, scale: 1.2, duration: 400, onComplete: () => sh.destroy() });
      this.cameras.main.shake(120, 0.003);
    }
    if (made.length && a.en.filter(e => e.on && e.k == 'spn').length < 3) {
      const o = pick(made),
        e = {
          k: 'spn',
          x: (o.c + 0.5) * T,
          y: (o.r + 0.5) * T,
          home: o,
          on: 1,
          cd: 1.4,
          st: 'hide',
          fa: 0,
          t: 0,
          hit: 0,
          lv: Math.max(1, (m.lv || 1) - 2)
        };
      a.en.push(e);
      this.mkSpr(e);
    }
  }
  // 감시자 (정예): 빛줄기로 플레이어를 쫓고(선회 느림), 1.2초 비추면 0.85초 붉은 충전 → 광선 · 등 뒤에 붙어 있으면 꼬리치기
  wdAI(m, dt, p) {
    const s = m.spr,
      now = this.time.now;
    m.cd -= dt;
    m.tm = (m.tm || 0) - dt;
    const dx = p.x - m.x,
      dy = p.y - m.y,
      d = Math.hypot(dx, dy) || 1,
      ta = Math.atan2(dy, dx),
      tr = m.hp < m.mh * 0.5 ? 1.2 : 0.8,
      turn = (g, r) => {
        m.fa += Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(g - m.fa), -r * dt, r * dt);
      },
      back = Math.abs(Phaser.Math.Angle.Wrap(ta - m.fa)) > 1.9;
    if (m.st == 'idle') {
      m.fa += dt * 0.45 * (m.sd || 1);
      if (this.lit || d < 160) {
        m.st = 'track';
        m.ign = now + 6000;
        this.exc(m);
      } else this.wdPrey(m, dt);
    } else if (m.st == 'phunt' || m.st == 'pchg') {
      this.wdPrey(m, dt);
    } else if (m.st == 'track') {
      turn(ta, tr);
      if (d > 120) this.mv(m, Math.cos(m.fa) * 28 * dt, Math.sin(m.fa) * 28 * dt, 28);
      m.lk = m.wlit ? (m.lk || 0) + dt : Math.max(0, (m.lk || 0) - dt * 0.6);
      m.bk = back && d < 80 ? (m.bk || 0) + dt : 0;
      if (m.bk > 0.9 && m.cd <= 0) {
        m.st = 'tail';
        m.tm = 0.5;
        m.bk = 0;
        s.setTint(0xff8a8a);
        const ba = m.fa + Math.PI;
        m.ring = this.add.graphics().setDepth(1.6);
        m.ring
          .fillStyle(0xff5a5a, 0.45)
          .slice(m.x, m.y, 84, ba - 1.3, ba + 1.3, false)
          .fillPath();
        m.ring
          .lineStyle(2, 0xff8a8a, 0.9)
          .beginPath()
          .arc(m.x, m.y, 84, ba - 1.3, ba + 1.3, false)
          .strokePath();
        this.tweens.add({ targets: m.ring, alpha: { from: 0.35, to: 1 }, duration: 500 });
      } else if (m.lk >= 1.2 && m.cd <= 0) {
        m.st = 'charge';
        m.tm = 0.85;
        m.lk = 0;
      } else if (d > 460 && !this.lit) m.st = 'idle';
    } else if (m.st == 'charge') {
      turn(ta, 0.3);
      s.setTint(Math.floor(now / 80) % 2 ? 0xff8a8a : 0xffffff);
      if (m.tm <= 0) {
        s.clearTint();
        m.st = 'fire';
        m.tm = 0.3;
        this.laser(m);
      }
    } else if (m.st == 'fire') {
      if (m.tm <= 0) {
        m.st = 'cool';
        m.tm = 1.8;
      }
    } else if (m.st == 'cool') {
      if (m.tm <= 0) {
        m.st = m.hp2 ? 'idle' : 'track';
        m.hp2 = 0;
        m.cd = 0.6;
      }
    } else if (m.st == 'tail') {
      if (m.tm <= 0) {
        s.clearTint();
        if (m.ring) {
          m.ring.destroy();
          m.ring = null;
        }
        const ba = m.fa + Math.PI;
        for (let i = 0; i < 7; i++) {
          const an = ba - 1.2 + i * 0.4,
            b = this.add
              .rectangle(m.x + Math.cos(an) * 40, m.y + Math.sin(an) * 40, 8, 3, 0xffc0c0)
              .setRotation(an)
              .setDepth(12);
          this.tweens.add({
            targets: b,
            x: m.x + Math.cos(an) * 84,
            y: m.y + Math.sin(an) * 84,
            alpha: 0,
            duration: 220,
            onComplete: () => b.destroy()
          });
        }
        if (d < 88 && Math.abs(Phaser.Math.Angle.Wrap(ta - ba)) < 1.35) {
          this.hurt(Math.round(10 * (m.df || 1)), '감시자의 꼬리', m);
          this.pl.setVelocity((dx / d) * 420, (dy / d) * 420);
        }
        m.st = 'track';
        m.cd = 1.4;
      }
    }
    s.setPosition(m.x, m.y).setRotation(m.fa);
  }
  laser(m, q) {
    const a = m.fa,
      ox = m.x + Math.cos(a) * 32,
      oy = m.y + Math.sin(a) * 32;
    let L = 8;
    for (; L < 460; L += 8) {
      const x = ox + Math.cos(a) * L,
        y = oy + Math.sin(a) * L;
      if (this.blk(x, y, 14) || x < 30 || x > 770 || y < 30 || y > 330) break;
    }
    const ex = ox + Math.cos(a) * L,
      ey = oy + Math.sin(a) * L,
      g = this.add.graphics().setDepth(41);
    g.lineStyle(16, 0xff5a5a, 0.5)
      .lineBetween(ox, oy, ex, ey)
      .lineStyle(5, 0xfff0f0, 1)
      .lineBetween(ox, oy, ex, ey);
    this.tweens.add({ targets: g, alpha: 0, duration: 350, onComplete: () => g.destroy() });
    this.cameras.main.shake(140, q ? 0.002 : 0.006);
    if (q && q.on) {
      const qx = q.x - ox,
        qy = q.y - oy,
        qt = qx * Math.cos(a) + qy * Math.sin(a),
        qn = Math.abs(-qx * Math.sin(a) + qy * Math.cos(a));
      if (qt > -6 && qt < L + 10 && qn < 20) this.v153Zap(m, q);
    }
    const p = this.pl,
      px = p.x - ox,
      py = p.y - oy,
      t = px * Math.cos(a) + py * Math.sin(a),
      n = Math.abs(-px * Math.sin(a) + py * Math.cos(a));
    if (t > -6 && t < L + 10 && n < 18) {
      this.inv = 0;
      this.hurt(Math.round(C.WD.dmg * (m.df || 1)), '감시자의 광선', m);
    }
  }
  // 빛줄기: 등불 기둥(회전) + 감시자의 미끼 등불 · 기둥·바위가 그림자를 만든다
  beams() {
    const a = this.cur,
      B = [];
    for (const w of a.tw || []) B.push({ x: w.x, y: w.y, a: w.a, hw: w.hw, len: w.len, c: 0xcfe6ff, o: 28 });
    for (const m of a.en)
      if (m.on && m.k == 'wd' && m.spr && ((m.wlit = 0), m.st != 'cool' && m.st != 'fire'))
        B.push({
          x: m.x + Math.cos(m.fa) * 32,
          y: m.y + Math.sin(m.fa) * 32,
          a: m.fa,
          hw: m.st == 'charge' ? 0.09 : 0.24,
          len: 460,
          c: m.st == 'charge' ? 0xff4a4a : 0xcfe6ff,
          o: 4,
          m
        });
    return B;
  }
  beamU(dt) {
    const a = this.cur,
      p = this.pl,
      D = this.bmD,
      G = this.bmG,
      now = this.time.now;
    for (const w of a.tw || []) w.a += w.spd * dt;
    D.clear().fillStyle(0x05030c, 0.52).fillRect(0, 0, 800, 360);
    G.clear();
    let lit = 0;
    for (const b of this.beams()) {
      const n = 20,
        pts = [{ x: b.x, y: b.y }],
        rl = [];
      for (let i = 0; i <= n; i++) {
        const an = b.a - b.hw + (2 * b.hw * i) / n,
          cs = Math.cos(an),
          sn = Math.sin(an);
        let r = b.o;
        for (; r < b.len; r += 10) {
          const x = b.x + cs * r,
            y = b.y + sn * r;
          if (x < 40 || x > 760 || y < 40 || y > 320 || this.blk(x, y, 15)) break;
        }
        rl.push(r);
        pts.push({ x: b.x + cs * r, y: b.y + sn * r });
      }
      G.fillStyle(b.c, 0.15).fillPoints(pts, true);
      const p2 = [{ x: b.x, y: b.y }];
      for (let i = 0; i <= n; i++) {
        const an = b.a - b.hw + (2 * b.hw * i) / n,
          r = Math.min(rl[i], b.len * 0.5);
        p2.push({ x: b.x + Math.cos(an) * r, y: b.y + Math.sin(an) * r });
      }
      G.fillStyle(b.c, 0.1).fillPoints(p2, true);
      G.fillStyle(b.c, 0.35).fillCircle(b.x, b.y, 9).fillStyle(0xffffff, 0.5).fillCircle(b.x, b.y, 4);
      const pa = Phaser.Math.Angle.Wrap(Math.atan2(p.y - b.y, p.x - b.x) - b.a),
        pd = Math.hypot(p.x - b.x, p.y - b.y);
      let h = 0;
      if (Math.abs(pa) < b.hw && pd > b.o - 8 && this.zone(p.x, p.y + 4) != 2) {
        const i = Math.round(((pa + b.hw) / (2 * b.hw)) * n);
        h = pd < rl[i] + 8 ? 1 : 0;
      }
      if (h) lit = 1;
      if (b.m) b.m.wlit = h;
    }
    for (const m of a.en)
      if (m.on && m.k == 'lsp' && m.spr) G.fillStyle(0x8fdcff, 0.16).fillCircle(m.spr.x, m.spr.y, 16);
    if (lit && !this.lit) {
      for (const m of a.en)
        if (m.on && !m.k && (m.st == 'idle' || m.st == 'hunt' || m.st == 'eat')) {
          m.st = 'chase';
          m.prey = null;
          m.side = Math.random() < 0.5 ? 1 : -1;
          this.exc(m);
        }
    }
    this.lit = lit;
    if (!this.litTx)
      this.litTx = this.add
        .text(0, 0, '빛에 노출됨', ST({ fontSize: '10px', color: '#ffe066', fontStyle: 'bold' }))
        .setOrigin(0.5)
        .setDepth(61);
    this.litTx.setVisible(!!lit).setPosition(p.x, p.y - 26);
  }
  // ----- 각성한 감시자 -----
  wdbAI(m, dt, p) {
    if (m.st == 'intro') return;
    const s = m.spr,
      now = this.time.now,
      dx = p.x - m.x,
      dy = p.y - m.y,
      d = Math.hypot(dx, dy) || 1,
      ta = Math.atan2(dy, dx),
      D = v => Math.round(v * m.df),
      en = m.hp < m.mh * 0.35;
    if (!m.g) m.g = this.add.graphics().setDepth(39);
    const g = m.g;
    g.clear();
    m.cd -= dt;
    m.tm -= dt;
    const turn = (goal, r) => {
        m.fa += Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(goal - m.fa), -r * dt, r * dt);
      },
      back = Math.abs(Phaser.Math.Angle.Wrap(ta - m.fa)) > 1.9,
      lx = m.x + Math.cos(m.fa) * 50,
      ly = m.y + Math.sin(m.fa) * 50;
    const bm = a => {
      let L = 10;
      for (; L < 700; L += 8) {
        const x = lx + Math.cos(a) * L,
          y = ly + Math.sin(a) * L;
        if (this.blk(x, y, 18) || x < 24 || x > 776 || y < 24 || y > 336) break;
      }
      return L;
    };
    const onB = (a, L) => {
      const px = p.x - lx,
        py = p.y - ly,
        t = px * Math.cos(a) + py * Math.sin(a),
        n = Math.abs(-px * Math.sin(a) + py * Math.cos(a));
      return t > 0 && t < L && n < 12;
    };
    switch (m.st) {
      case 'track':
        turn(ta, back && d < 140 ? 1.0 : en ? 0.95 : 0.7);
        if (d > 230) this.mv(m, Math.cos(m.fa) * 32 * dt, Math.sin(m.fa) * 32 * dt, 40);
        m.bk = back && d < 130 ? (m.bk || 0) + dt : 0;
        m.hgT = d < 100 ? (m.hgT || 0) + dt : Math.max(0, (m.hgT || 0) - dt);
        if (m.hgT > 1 && m.cd <= 0) {
          m.hgT = 0;
          m.cd = 1.2;
          this.telAdd({
            k: 'c',
            x: m.x,
            y: m.y,
            r: 110,
            sy: 0.75,
            t: 0.65,
            dmg: D(16),
            src: '감시자의 갑주 가시',
            m,
            hit: () => {
              p.setVelocity((dx / d) * 380, (dy / d) * 380);
            }
          });
        } else if (m.bk > 0.4 && m.cd <= 0) {
          m.bk = 0;
          m.cd = 1.2;
          const ba = m.fa + Math.PI;
          this.telAdd({
            k: 's',
            x: m.x,
            y: m.y,
            r: 112,
            a: ba,
            h: 1.25,
            t: 0.6,
            dmg: D(20),
            src: '감시자의 꼬리',
            m,
            hit: () => {
              p.setVelocity((dx / d) * 440, (dy / d) * 440);
            }
          });
        } else if (m.cd <= 0) {
          const r = Math.random();
          if (r < 0.42) {
            m.st = 'sweepW';
            m.tm = 1;
            m.sd = Phaser.Math.Angle.Wrap(ta - m.fa) > 0 ? 1 : -1;
          } else if (r < 0.72) {
            m.st = 'focusW';
            m.tm = 0.85;
          } else if (!(m.flc > now)) {
            m.st = 'flare';
            m.tm = 2;
            m.flc = now + 12000;
            this.dtx(m.x, m.y - 50, '눈부신 섬광 — 기둥 그림자로!', '#ffe066');
          } else {
            m.st = 'sweepW';
            m.tm = 1;
            m.sd = 1;
          }
        }
        break;
      case 'sweepW':
        {
          const n = en ? 5 : 3;
          for (let i = 0; i < n; i++) {
            const a = m.fa + (i - (n - 1) / 2) * 0.42,
              L = bm(a);
            g.lineStyle(1.5, 0xff5a5a, 0.5 + 0.4 * Math.sin(now / 50)).lineBetween(
              lx,
              ly,
              lx + Math.cos(a) * L,
              ly + Math.sin(a) * L
            );
          }
          if (m.tm <= 0) {
            m.st = 'sweep';
            m.tm = 2.6;
            m.bt = 0;
          }
        }
        break;
      case 'sweep':
        {
          m.fa += m.sd * 0.55 * dt;
          const n = en ? 5 : 3;
          let hit = 0;
          m.bt -= dt;
          for (let i = 0; i < n; i++) {
            const a = m.fa + (i - (n - 1) / 2) * 0.42,
              L = bm(a),
              ex = lx + Math.cos(a) * L,
              ey = ly + Math.sin(a) * L;
            g.lineStyle(14, 0xff8a40, 0.35)
              .lineBetween(lx, ly, ex, ey)
              .lineStyle(5, 0xfff0d0, 0.95)
              .lineBetween(lx, ly, ex, ey);
            g.fillStyle(0xffd0a0, 0.6).fillCircle(ex, ey, 6);
            if (onB(a, L)) hit = 1;
          }
          if (hit && m.bt <= 0) {
            m.bt = 0.3;
            this.inv = 0;
            this.hurt(D(8), '각성한 감시자의 광선', m);
          }
          if (m.tm <= 0) {
            m.st = 'cool';
            m.tm = 2;
            m.cd = 0.6;
            this.dtx(m.x, m.y - 44, '과열 — 지금 물 것!', '#ffb070');
          }
        }
        break;
      case 'cool':
        turn(ta, 0.3);
        s.setTint(Math.floor(now / 150) % 2 ? 0xffb080 : 0xffffff);
        if (m.tm <= 0) {
          s.clearTint();
          m.st = 'track';
        }
        break;
      case 'focusW':
        {
          turn(ta, 0.35);
          const L = bm(m.fa);
          g.lineStyle(2, 0xff5a5a, Math.floor(now / 70) % 2 ? 0.9 : 0.3).lineBetween(
            lx,
            ly,
            lx + Math.cos(m.fa) * L,
            ly + Math.sin(m.fa) * L
          );
          s.setTint(Math.floor(now / 80) % 2 ? 0xff8a8a : 0xffffff);
          if (m.tm <= 0) {
            s.clearTint();
            const L2 = bm(m.fa),
              gg = this.add.graphics().setDepth(41);
            gg.lineStyle(22, 0xff5a5a, 0.5)
              .lineBetween(lx, ly, lx + Math.cos(m.fa) * L2, ly + Math.sin(m.fa) * L2)
              .lineStyle(7, 0xfff0f0, 1)
              .lineBetween(lx, ly, lx + Math.cos(m.fa) * L2, ly + Math.sin(m.fa) * L2);
            this.tweens.add({ targets: gg, alpha: 0, duration: 380, onComplete: () => gg.destroy() });
            this.cameras.main.shake(160, 0.007);
            if (onB(m.fa, L2)) {
              this.inv = 0;
              this.hurt(D(26), '각성한 감시자의 집중 광선', m);
            }
            m.st = 'track';
            m.cd = 1;
          }
        }
        break;
      case 'flare':
        {
          const k = 1 - m.tm / 2;
          g.fillStyle(0xfff4d0, 0.05 + 0.18 * k + (k > 0.7 ? 0.08 * Math.sin(now / 40) : 0)).fillRect(
            20,
            20,
            760,
            320
          );
          for (const [c, r] of this.cur.obs.map(o => [o[0], o[1]])) {
            const px = (c + 0.5) * C.T,
              py = (r + 0.5) * C.T,
              a = Math.atan2(py - m.y, px - m.x),
              nx = -Math.sin(a),
              ny = Math.cos(a),
              w = 22,
              L = 700;
            g.fillStyle(0x05030a, 0.55).fillPoints(
              [
                { x: px + nx * w, y: py + ny * w },
                { x: px + Math.cos(a) * L + nx * w * 4, y: py + Math.sin(a) * L + ny * w * 4 },
                { x: px + Math.cos(a) * L - nx * w * 4, y: py + Math.sin(a) * L - ny * w * 4 },
                { x: px - nx * w, y: py - ny * w }
              ],
              true
            );
          }
          if (m.tm <= 0) {
            const f = this.add.rectangle(400, 180, 800, 360, 0xffffff, 0.8).setDepth(140);
            this.tweens.add({ targets: f, alpha: 0, duration: 450, onComplete: () => f.destroy() });
            if (this.mbLos(m.x, m.y, p.x, p.y)) {
              this.inv = 0;
              this.hurt(D(26), '눈부신 섬광', m);
            }
            m.st = 'cool';
            m.tm = 1.4;
            m.cd = 0.6;
            this.dtx(m.x, m.y - 44, '눈이 부셨다 — 지금 물 것!', '#ffb070');
          }
        }
        break;
    }
    s.setPosition(m.x, m.y).setRotation(m.fa);
  }
  // ===================== v153 2구역 생태: 산호충·감시자·산호 여왕·빛 포자·개구리 =====================
  v153Flash(x, y, c) {
    const r = this.add.circle(x, y, 8, c || 0xc070ff, 0.7).setDepth(12);
    this.tweens.add({ targets: r, scale: 1.9, alpha: 0, duration: 150, onComplete: () => r.destroy() });
  }
  // 가시 산호충: 숨은 채 지나가는 진드기(56px)·빛 포자(90px)를 사냥. 플레이어가 280px 밖이거나 시야가 막혔을 때만.
  // 성공 60% → 4초 소화(쏘지 않음) + 배부름 18~25초 / 놓치면 그 산호를 10초 동안 먹이들이 알아챔(m.sv)
  spnHunt(m, dt, p, d, hid) {
    if (!hid || (m.fu || 0) > 0 || m.cd > 0) return 0;
    if (d <= 280 && this.spnLos(m, p, hid)) return 0;
    m.ht = (m.ht || 0) - dt;
    if (m.ht > 0) return 0;
    m.ht = 0.5;
    let q = null,
      bd = 1e9;
    for (const f of this.cur.food)
      if (f.on && f.spr && f.t == 's') {
        const r = Math.hypot(f.x - m.x, f.y - m.y);
        if (r < 56 && r < bd) {
          bd = r;
          q = f;
        }
      }
    for (const e of this.cur.en)
      if (e.on && e.k == 'lsp' && e.spr && !e.wu) {
        const r = Math.hypot(e.x - m.x, e.y - m.y);
        if (r < 90 && r < bd) {
          bd = r;
          q = e;
        }
      }
    if (!q) return 0;
    const g = this.add.graphics().setDepth(11.6);
    g.lineStyle(2, 0xd8a0ff, 0.95).lineBetween(m.x, m.y - 3, q.x, q.y);
    this.tweens.add({ targets: g, alpha: 0, duration: 150, onComplete: () => g.destroy() });
    this.v153Flash(m.x, m.y - 3);
    if (Math.random() >= 0.6) {
      m.sv = this.time.now + 10000;
      m.ht = 2;
      return 1;
    }
    m.dg = 4;
    m.fu = 18 + Math.random() * 7;
    if (q.k) {
      const s = q.spr;
      if (s && s.scene) this.tweens.add({ targets: s, x: m.x, y: m.y, duration: 300, ease: 'Quad.in' });
      this.time.delayedCall(300, () => {
        if (q.on) {
          this.ecoKill(q);
          this.ecoNote('spn', 'lsp', m.x, m.y);
        }
      });
    } else
      this.time.delayedCall(120, () => {
        if (q.on) this.ecoEatFood(m, q, 'spn');
      });
    return 1;
  }
  // 빛나는 곳(산호·감시자 앞·광물) 근처 한 점 — 빛 포자가 끌려감
  v153Glow(m) {
    const C2 = [],
      T = C.T;
    for (const c of this.cur.cor || []) if (c.on !== 0) C2.push([(c.c + 0.5) * T, (c.r + 0.5) * T]);
    for (const e of this.cur.en)
      if (e.on && e.k == 'wd') C2.push([e.x + Math.cos(e.fa || 0) * 90, e.y + Math.sin(e.fa || 0) * 90]);
    for (const pt of this.minPts || []) C2.push(pt);
    if (!C2.length) return null;
    const [x, y] = pick(C2),
      a = Math.random() * 6.283,
      r = 34 + Math.random() * 36;
    return [Phaser.Math.Clamp(x + Math.cos(a) * r, 60, 740), Phaser.Math.Clamp(y + Math.sin(a) * r, 60, 300)];
  }
  // 감시자 빛줄기 안인지(낫그늘이 은신처를 고를 때 피함)
  v153Lit(x, y) {
    if (!this.bmD || !this.beams) return 0;
    try {
      for (const b of this.beams()) {
        const d = Math.hypot(x - b.x, y - b.y);
        if (d > b.len || d < (b.o || 0)) continue;
        if (Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(y - b.y, x - b.x) - b.a)) > b.hw) continue;
        if (this.los(b.x, b.y, x, y)) return 1;
      }
    } catch (e) {}
    return 0;
  }
  // 감시자: 쉬는 동안(idle) 빛줄기 앞 300px·±18°에 든 낫그늘·개구리를 1.2초 붙잡았다가 광선. 플레이어를 쫓은 뒤 6초·사냥 뒤 9초는 먹이를 안 봄. 사냥 중 빛에 들키거나 160px 안이면 바로 플레이어로
  wdPrey(m, dt) {
    const now = this.time.now,
      p = this.pl,
      d = Math.hypot(p.x - m.x, p.y - m.y);
    if (m.st != 'idle' && (this.lit || d < 160)) {
      m.st = 'track';
      m.ign = now + 6000;
      m.pq = null;
      if (m.spr) m.spr.clearTint();
      this.exc(m);
      return;
    }
    if (m.st == 'idle') {
      if (now < (m.ign || 0) || now < (m.pfT || 0)) return;
      m.psT = (m.psT || 0) - dt;
      if (m.psT > 0) return;
      m.psT = 0.4;
      let b = null,
        bd = 300;
      const ok = (x, y) => {
        const dd = Math.hypot(x - m.x, y - m.y);
        if (dd >= bd || dd < 30) return 0;
        if (Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(y - m.y, x - m.x) - m.fa)) > 0.32) return 0;
        return this.los(m.x, m.y, x, y) ? dd : 0;
      };
      for (const e of this.cur.en)
        if (e.on && !e.k && e.spr && !e.mb && !e.hid) {
          const q = ok(e.x, e.y);
          if (q) {
            bd = q;
            b = e;
          }
        }
      for (const f of this.cur.food)
        if (f.on && f.spr && f.t == 'l') {
          const q = ok(f.x, f.y);
          if (q) {
            bd = q;
            b = f;
          }
        }
      if (b) {
        m.pq = b;
        m.st = 'phunt';
        m.lk = 0;
      }
      return;
    }
    const q = m.pq;
    if (!q || !q.on || !q.spr) {
      m.st = 'idle';
      m.pq = null;
      if (m.spr) m.spr.clearTint();
      return;
    }
    const ta = Math.atan2(q.y - m.y, q.x - m.x);
    m.fa += Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(ta - m.fa), -0.9 * dt, 0.9 * dt);
    if (m.st == 'phunt') {
      m.lk = (m.lk || 0) + dt;
      if (Math.hypot(q.x - m.x, q.y - m.y) > 340 || !this.los(m.x, m.y, q.x, q.y)) {
        m.st = 'idle';
        m.pq = null;
        return;
      }
      if (m.lk >= 1.2) {
        m.st = 'pchg';
        m.tm = 0.85;
      }
    } else if (m.st == 'pchg') {
      if (m.spr) m.spr.setTint(Math.floor(now / 80) % 2 ? 0xff8a8a : 0xffffff);
      if (m.tm <= 0) {
        if (m.spr) m.spr.clearTint();
        this.laser(m, q);
        m.st = 'cool';
        m.tm = 1.8;
        m.hp2 = 1;
        m.pfT = now + 9000;
        m.pq = null;
      }
    }
  }
  // 광선에 맞은 먹이: 개구리·낫그늘 → 사체(균사 순환으로)
  v153Zap(m, q) {
    if (!q.on) return;
    const x = q.x,
      y = q.y;
    if (q.t == 'l') {
      this.ecoRemain(this.cur, q, 1);
      q.on = 0;
      const s = q.spr;
      q.spr = null;
      if (s && s.scene) {
        s.setTintFill(0xffffff);
        this.tweens.add({ targets: s, alpha: 0, scale: 0.4, duration: 300, onComplete: () => s.destroy() });
      }
      this.ecoNote('wd', 'fl', x, y);
    } else {
      this.ecoRemain(this.cur, q, 1);
      for (const k of ['shS', 'eyeG'])
        if (q[k]) {
          if (q[k].scene) q[k].destroy();
          q[k] = null;
        }
      if (q.kAim) {
        if (q.kAim.scene) q.kAim.destroy();
        q.kAim = null;
      }
      this.ecoKill(q);
      this.ecoNote('wd', 'kha', x, y);
    }
  }
  // 산호 여왕(싸우지 않을 때): 산호 사이를 0.3배 속도로 거닐다 160px 안 진드기·결정에게 기어가 촉수로 끌어와 씹음.
  // 씹는 동안은 감지 180px, 들키면 0.6초 뒤 '!'. 한 번 먹으면 14~20초 쉼
  qnIdle(m, dt, d) {
    const now = this.time.now,
      eating = m.st == 'qeat';
    if (m.al > 0) {
      m.al -= dt;
      if (m.al <= 0) {
        m.st = 'fight';
        this.exc(m);
        m.cd = Math.min(m.cd, 2);
        m.pq = null;
      }
      return;
    }
    if (d < (eating ? 180 : 330)) {
      if (eating) m.al = 0.6;
      else {
        m.st = 'fight';
        this.exc(m);
        m.cd = Math.min(m.cd, 2);
        m.pq = null;
      }
      return;
    }
    if (eating) {
      m.tm2 = (m.tm2 || 0) - dt;
      const q = m.pq;
      if (q && q.t == 'c' && q.spr) q.spr.setScale(Math.max(0.3, m.tm2 / 2));
      if (m.tm2 <= 0) {
        if (q && q.on && q.t == 'c') {
          q.on = 0;
          if (q.spr) {
            q.spr.destroy();
            q.spr = null;
          }
          this.ecoNote('qn', 'fc', q.x, q.y);
        }
        m.pq = null;
        m.st = 'idle';
        m.qfu = now + 14000 + Math.random() * 6000;
      }
      return;
    }
    m.qsT = (m.qsT || 0) - dt;
    if (m.qsT <= 0) {
      m.qsT = 0.6;
      if (now > (m.qfu || 0) && !m.pq) {
        let b = null,
          bd = 160;
        for (const f of this.cur.food)
          if (f.on && f.spr && (f.t == 's' || f.t == 'c')) {
            const q = Math.hypot(f.x - m.x, f.y - m.y);
            if (q < bd) {
              bd = q;
              b = f;
            }
          }
        m.pq = b;
      }
      if (!m.pq && (m.wx == null || Math.hypot(m.wx - m.x, m.wy - m.y) < 10 || Math.random() < 0.06)) {
        const cs = (this.cur.cor || []).filter(c => c.on !== 0);
        if (cs.length && Math.random() < 0.7) {
          const c = pick(cs);
          m.wx = Phaser.Math.Clamp((c.c + 0.5) * C.T + (Math.random() - 0.5) * 60, 60, 740);
          m.wy = Phaser.Math.Clamp((c.r + 0.5) * C.T + 30 + Math.random() * 20, 60, 300);
        } else {
          m.wx = 100 + Math.random() * 600;
          m.wy = 80 + Math.random() * 200;
        }
      }
    }
    const q = m.pq;
    if (q && (!q.on || !q.spr)) {
      m.pq = null;
      return;
    }
    const tx = q ? q.x : m.wx,
      ty = q ? q.y : m.wy;
    if (tx == null) return;
    const dd = Math.hypot(tx - m.x, ty - m.y);
    if (q && dd < 32) {
      m.st = 'qeat';
      m.tm2 = q.t == 'c' ? 2 : 1.5;
      const g = this.add.graphics().setDepth(11.5);
      g.lineStyle(2, 0xff8ad8, 0.9).lineBetween(m.x, m.y, q.x, q.y);
      this.tweens.add({ targets: g, alpha: 0, duration: 400, onComplete: () => g.destroy() });
      if (q.t == 's')
        this.time.delayedCall(250, () => {
          if (q.on) this.ecoEatFood(m, q, 'qn');
        });
      return;
    }
    if (dd > 6) {
      const sp = q ? 20 : 13;
      this.mv(m, ((tx - m.x) / dd) * sp * dt, ((ty - m.y) / dd) * sp * dt, 26, 1);
    }
  }
  // 개구리 혀: 앉은 개구리 50px 안으로 떠 온 빛 포자를 낚아챔
  v153Tongue(f, q) {
    const g = this.add.graphics().setDepth(12);
    g.lineStyle(2, 0xff8ab0, 1).lineBetween(f.x, f.y - 4, q.x, q.y);
    this.time.delayedCall(60, () => g.destroy());
    if (f.spr) this.tweens.add({ targets: f.spr, scaleY: 0.8, duration: 90, yoyo: true });
    const s = q.spr;
    if (s && s.scene) this.tweens.add({ targets: s, x: f.x, y: f.y - 4, duration: 120 });
    this.time.delayedCall(120, () => {
      if (q.on) {
        this.ecoKill(q);
        this.ecoNote('fl', 'lsp', f.x, f.y);
      }
    });
  }
