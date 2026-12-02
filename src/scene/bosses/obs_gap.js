// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 틈 너머의 관찰자·2페이즈
  // ===== 틈 너머의 관찰자 =====
  obsAI(m, dt, p) {
    this.vShk();
    const now = this.time.now,
      D = v => Math.round(v * m.df * OBS_DMGM),
      en = m.hp < m.mh * 0.35 ? 0.8 : 1;
    if (!m.g) m.g = this.add.graphics().setDepth(39);
    const g = m.g;
    g.clear();
    if (!m.rf) {
      m.hx = m.x;
      m.hy = m.y;
      m.rf = this.add.image(m.x, m.y, 'obsR').setDepth(2.9);
      m.pu = this.add.image(m.x, m.y, 'obsP').setDepth(3.2);
      m.ga = Math.PI / 2;
      m.gz = 0;
      m.rg = [];
      for (let k = 0; k < 12; k++)
        m.rg.push({ a: (k / 12) * 6.283, o: this.add.image(m.x, m.y, 'obsS').setDepth(3.1) });
      m.pt = [];
      for (const [x, y] of [
        [200, 150],
        [600, 150],
        [250, 265],
        [550, 265]
      ])
        m.pt.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 30,
          vy: (Math.random() - 0.5) * 20,
          o: this.add.image(x, y, 'obsS').setDepth(8.5).setScale(1.6)
        });
      m.ey = [];
      for (const [x, y] of [
        [76, 74],
        [724, 74],
        [64, 188],
        [736, 188],
        [150, 298],
        [650, 298]
      ])
        m.ey.push({
          x,
          y,
          open: 0,
          ft: 0,
          o: this.add.image(x, y, 'obsr').setDepth(2.9),
          oe: this.add.image(x, y, 'obse').setDepth(3).setScale(1, 0.1).setVisible(false)
        });
    }
    m.rot = (m.rot || 0) + dt * 0.35;
    const ex = m.x,
      ey = m.y;
    if (m.ph != 2)
      for (const r of m.rg) {
        const a = r.a + m.rot;
        r.o
          .setPosition(m.hx + Math.cos(a) * 78, m.hy + Math.sin(a) * 42)
          .setDepth(Math.sin(a) > 0 ? 3.3 : 2.8);
      }
    for (const q of m.pt) {
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      if (q.x < 120 || q.x > 680) q.vx *= -1;
      if (q.y < 140 || q.y > 285) q.vy *= -1;
      q.o.setPosition(q.x, q.y);
    }
    m.rf.setPosition(m.hx, m.hy).setScale(1 + 0.03 * Math.sin(now / 400));
    if (m.st == 'intro') {
      m.pu.setPosition(m.x, m.y);
      return;
    }
    m.cd -= dt;
    m.tm -= dt;
    this.obsEyeSet(m);
    if (m.ph != 2 && m.hp <= m.mh * 0.6) this.obsRev(m);
    if (m.ph == 2) return this.obsN2(m, dt, p);
    const blocked = (x0, y0, x1, y1) => {
      for (const q of m.pt) {
        const ux = x1 - x0,
          uy = y1 - y0,
          L2 = ux * ux + uy * uy || 1,
          t = Math.max(0, Math.min(1, ((q.x - x0) * ux + (q.y - y0) * uy) / L2));
        if (Math.hypot(q.x - x0 - ux * t, q.y - y0 - uy * t) < 20 && t > 0.05 && t < 0.97) return true;
      }
      return false;
    };
    const ta = Math.atan2(p.y - ey, p.x - ex);
    // 가장자리의 눈
    let anyOpen = false;
    for (const q of m.ey) {
      if (q.open) {
        anyOpen = true;
        q.ot += dt;
        q.ft -= dt;
        if (q.ft <= 0) {
          q.ft = 1.9;
          const a = Math.atan2(p.y - q.y, p.x - q.x);
          this.mbShot(q.x, q.y, a, 185, D(10), '가장자리 눈의 빛살', m, 'emo').o.setTint(0xffb060);
        }
        if (q.ot > 14) {
          q.open = 0;
          this.tweens.add({
            targets: q.oe,
            scaleY: 0.1,
            duration: 200,
            onComplete: () => q.oe.setVisible(false)
          });
        }
      }
    }
    if (m.st == 'pulled') {
      m.gone = 0;
      const k = Math.min(1, (m.pt0 - m.tm) / 0.6);
      m.x = m.hx + (400 - m.hx) * k;
      m.y = m.hy + (205 - m.hy) * k;
      m.spr.setPosition(m.x + Math.sin(now / 60) * 2, m.y).setScale(1.15);
      m.pu.setPosition(m.x, m.y).setScale(1, 0.6);
      g.lineStyle(2, 0xffe066, 0.5 + 0.3 * Math.sin(now / 80)).strokeEllipse(m.x, m.y, 130, 94);
      if (m.tm <= 0) {
        m.st = 'back';
        m.tm = 0.6;
      }
      return;
    }
    if (m.st == 'back') {
      const k = Math.min(1, 1 - m.tm / 0.6);
      m.x = 400 + (m.hx - 400) * k;
      m.y = 205 + (m.hy - 205) * k;
      m.spr.setPosition(m.x, m.y).setScale(1);
      m.pu.setScale(1);
      if (m.tm <= 0) {
        m.x = m.hx;
        m.y = m.hy;
        m.st = 'watch';
        m.cd = 1.2;
      }
      m.gone = 1;
      return;
    }
    m.gone = 1;
    m.spr.setPosition(m.x, m.y);
    // 응시: 시선을 천천히 나에게로
    if (m.st != 'sweep' && m.st != 'sweepW')
      m.ga += Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(ta - m.ga), -0.9 * dt, 0.9 * dt);
    const ca = Math.cos(m.ga),
      sa = Math.sin(m.ga);
    m.pu.setPosition(ex + ca * 12, ey + sa * 8);
    if (m.st == 'watch') {
      const h = 0.32,
        L = 440;
      g.fillStyle(0xffb060, 0.07).fillTriangle(
        ex,
        ey,
        ex + Math.cos(m.ga - h) * L,
        ey + Math.sin(m.ga - h) * L,
        ex + Math.cos(m.ga + h) * L,
        ey + Math.sin(m.ga + h) * L
      );
      g.lineStyle(1, 0xffb060, 0.35)
        .lineBetween(ex, ey, ex + Math.cos(m.ga - h) * L, ey + Math.sin(m.ga - h) * L)
        .lineBetween(ex, ey, ex + Math.cos(m.ga + h) * L, ey + Math.sin(m.ga + h) * L);
      const inC =
        Math.abs(Phaser.Math.Angle.Wrap(ta - m.ga)) < h &&
        Math.hypot(p.x - ex, p.y - ey) < L &&
        !blocked(ex, ey, p.x, p.y);
      const bs = Math.hypot(p.x - ex, p.y - ey) < 110;
      if (bs) {
        g.lineStyle(1, 0x9ff0ff, 0.35).strokeCircle(ex, ey, 110);
      }
      m.gz = Phaser.Math.Clamp(m.gz + (inC && !bs ? dt * 0.95 : -dt * (bs ? 1.2 : 0.7)), 0, 5);
      if (m.gz >= 5) {
        m.gz = 0;
        this.inv = 0;
        this.hurt(D(30), '관찰자의 응시', m);
        if (!m.on) return;
        const f = this.add.rectangle(400, 180, 800, 360, 0xffd0a0, 0.5).setDepth(140);
        this.tweens.add({ targets: f, alpha: 0, duration: 350, onComplete: () => f.destroy() });
        this.cameras.main.shake(250, 0.01);
      }
    }
    for (let i = 0; i < 5; i++)
      g.fillStyle(i < Math.floor(m.gz) ? 0xff6af0 : 0x3a2a44, i < m.gz ? 0.95 : 0.7).fillCircle(
        p.x - 16 + i * 8,
        p.y - 26,
        2.6
      );
    switch (m.st) {
      case 'watch':
        if (m.cd <= 0) {
          if (!anyOpen && !(m.eyc > now)) {
            m.eyc = now + 4000;
            const cl = m.ey.filter(q => !q.open);
            Phaser.Utils.Array.Shuffle(cl);
            cl.slice(0, 3).forEach(q => {
              q.open = 1;
              q.ot = 0;
              q.ft = 1 + Math.random();
              q.oe.setVisible(true);
              this.tweens.add({ targets: q.oe, scaleY: 1, duration: 250 });
            });
            m.need = 3;
            this.dtx(400, 64, '가장자리의 눈이 떴다 — 물어서 감길 것', '#ffb060');
            m.cd = 1.4;
          } else {
            m.st = 'sweepW';
            m.tm = 0.9;
            m.sd = Phaser.Math.Angle.Wrap(ta - m.ga) > 0 ? 1 : -1;
          }
        }
        break;
      case 'sweepW':
        {
          const L = this.obsBeam(m, m.ga);
          g.lineStyle(1.5, 0xff5a5a, 0.5 + 0.4 * Math.sin(now / 50)).lineBetween(
            ex,
            ey,
            ex + Math.cos(m.ga) * L,
            ey + Math.sin(m.ga) * L
          );
          if (m.tm <= 0) {
            m.st = 'sweep';
            m.tm = 2.4;
            m.bt = 0;
          }
        }
        break;
      case 'sweep':
        {
          m.ga += m.sd * 0.6 * dt;
          const L = this.obsBeam(m, m.ga),
            bx = ex + Math.cos(m.ga) * L,
            by = ey + Math.sin(m.ga) * L;
          g.lineStyle(16, 0xff8a40, 0.35)
            .lineBetween(ex, ey, bx, by)
            .lineStyle(5, 0xfff0d0, 0.95)
            .lineBetween(ex, ey, bx, by);
          g.fillStyle(0xffd0a0, 0.6).fillCircle(bx, by, 7);
          m.bt -= dt;
          const px = p.x - ex,
            py = p.y - ey,
            t = px * Math.cos(m.ga) + py * Math.sin(m.ga),
            n = Math.abs(-px * Math.sin(m.ga) + py * Math.cos(m.ga));
          if (t > 0 && t < L && n < 13 && m.bt <= 0) {
            m.bt = 0.3;
            this.inv = 0;
            this.hurt(D(8), '관찰자의 광선', m);
            if (!m.on) return;
          }
          if (m.tm <= 0) {
            m.st = 'watch';
            m.cd = 1.3 * en;
          }
        }
        break;
    }
  }
  // 관찰자 광선 판정
  obsBeam(m, a) {
    let L = 20;
    for (; L < 720; L += 8) {
      const x = m.x + Math.cos(a) * L,
        y = m.y + Math.sin(a) * L;
      if (x < 24 || x > 776 || y < 24 || y > 336) break;
      if (m.pt.some(q => Math.hypot(q.x - x, q.y - y) < 20)) break;
    }
    return L;
  }
  // 관찰자 가장자리 눈 감기
  obsClose(m, q) {
    q.open = 0;
    this.tweens.add({ targets: q.oe, scaleY: 0.1, duration: 150, onComplete: () => q.oe.setVisible(false) });
    this.dtx(q.x, q.y - 20, '눈을 감겼다', '#ffe066');
    if (!m.ey.some(e => e.open) && m.st != 'pulled') {
      m.st = 'pulled';
      m.tm = 6;
      m.pt0 = 6;
      m.gz = 0;
      this.dtx(400, 150, '큰 눈이 틈 밖으로 끌려 나왔다 — 지금!', '#ffe066');
      this.cameras.main.shake(300, 0.01);
    }
  }
  // 공허 앵무조개 촉수: 고무줄 튕김 대신 문어 다리 — 밑동이 굵고 끝이 가늘며, 끝이 말려 있다가 펴지며 뻗고, 물결이 밑동에서 끝으로 흐름 · 안쪽에 빨판
  obsTent(g, pts, hp, now, sd) {
    const n = pts.length - 1;
    for (const out of [1, 0])
      for (let i = 0; i < n; i++) {
        const s = i / n,
          w = (out ? 12 : 8) * (1 - s * 0.78) + (out ? 1.5 : 0);
        g.lineStyle(w, out ? 0x0a0612 : hp < 2 ? 0x9a70d0 : 0x5a3a8a, 1);
        g.lineBetween(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
      }
    for (let i = 1; i < n - 1; i += 2) {
      const s = i / n,
        a = Math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]) + (sd * Math.PI) / 2,
        r = 2.6 * (1 - s * 0.75),
        o = 4 * (1 - s * 0.7);
      g.fillStyle(0xe8c8ff, 0.9).fillCircle(pts[i][0] + Math.cos(a) * o, pts[i][1] + Math.sin(a) * o, r);
      g.fillStyle(0x5a3a8a, 1).fillCircle(pts[i][0] + Math.cos(a) * o, pts[i][1] + Math.sin(a) * o, r * 0.4);
    }
  }
  // 앵무조개 채찍 촉수
  obsWhip(m, q, o, g, dt, now) {
    q.wt = (q.wt || 0) + dt;
    const L = Math.hypot(q.tx - o.ax, q.ty - o.ay),
      k = (q.k = Math.min(1, (q.k || 0) + dt * 3.2)),
      ke = 1 - Math.pow(1 - k, 3),
      a0 = Math.atan2(q.ty - o.ay, q.tx - o.ax),
      sd = q.i % 2 ? 1 : -1,
      N = 16;
    const pts = [[o.ax, o.ay]];
    let x = o.ax,
      y = o.ay;
    for (let i = 1; i <= N; i++) {
      const s = i / N,
        curl = sd * (1 - ke) * 2.6 * s * s,
        wave = 0.22 * s * Math.sin(now / 260 - s * 5 + q.i * 1.7),
        tip = s > 0.8 ? sd * (s - 0.8) * 3.2 * (0.35 + 0.65 * (1 - ke)) : 0,
        an = a0 + curl + wave + tip;
      x += (Math.cos(an) * L * (0.25 + 0.75 * ke)) / N;
      y += (Math.sin(an) * L * (0.25 + 0.75 * ke)) / N;
      pts.push([x, y]);
    }
    q.x = x;
    q.y = y;
    q.pts = [];
    for (let j = 0; j <= 12; j++) q.pts.push(pts[Math.round((j * N) / 12)]);
    this.obsTent(g, pts, q.hp, now, sd);
    if (!q.crk && k >= 1) {
      q.crk = 1;
      const c = this.add.circle(x, y, 6, 0x000000, 0).setStrokeStyle(2, 0xe8c8ff, 0.8).setDepth(12);
      this.tweens.add({ targets: c, scale: 2, alpha: 0, duration: 260, onComplete: () => c.destroy() });
    }
  }
  // 쳐들기(예고): 촉수 셋이 입구 위로 올라와 끝을 말아 쥐며 꿈틀
  obsWhipW(m, o, g, now) {
    const k = 1 - Math.max(0, m.tm) / 0.7;
    for (const q of m.tn) {
      const a0 = Math.atan2(q.ty - o.ay, q.tx - o.ax),
        sd = q.i % 2 ? 1 : -1,
        N = 12,
        pts = [[o.ax, o.ay]];
      let x = o.ax,
        y = o.ay;
      for (let i = 1; i <= N; i++) {
        const s = i / N,
          an =
            a0 +
            Math.PI * 0.5 * sd * (0.3 + 0.7 * k) * s +
            sd * 2.8 * s * s * (0.5 + 0.5 * k) +
            0.25 * Math.sin(now / 200 - s * 4 + q.i);
        x += Math.cos(an) * (4 + 3 * k);
        y += Math.sin(an) * (4 + 3 * k) - 1.2 * k;
        pts.push([x, y]);
      }
      this.obsTent(g, pts, q.hp || 2, now, sd);
    }
  }
  // ===== v115 틈 너머의 관찰자(공허 앵무조개) 2페이즈 =====
  // 나선 구체: 도는 빠르기가 출렁이고(사인) 중간에 한 번 방향이 뒤집힘 · 곧은 빠른 구체(200)와 휘어 가는 느린 구체(150, 반대로 휨)가 번갈아 → 두 겹이 엇갈리는 길 · 0.85초마다 나를 겨눈 느린 구체 셋(부채꼴)
  obsSpiralU(m, o, dt, D, p) {
    m.st2 -= dt;
    m.sp2 = (m.sp2 || 0) + dt;
    m.sf = (m.sf || 0) - dt;
    const N = m.hp < m.mh * 0.5 ? 4 : 3;
    if (m.st2 <= 0) {
      m.st2 = 0.13;
      m.vn = (m.vn || 0) + 1;
      const dir = m.sp2 < 1.4 ? 1 : -1,
        step = (0.34 + 0.2 * Math.sin(m.sp2 * 2.4 + (m.sseed || 0))) * dir;
      m.sa += step * (m.fl || 1);
      const odd = m.vn % 2;
      for (let k = 0; k < N; k++) {
        const q = this.mbShot(
          o.ax,
          o.ay,
          m.sa + (k * 6.283) / N,
          odd ? 150 : 200,
          D(16),
          '나선 구체',
          m,
          'vdOrb'
        );
        if (odd) {
          q.av = -0.65 * dir;
          q.o.setTint(0xe0c0ff);
        }
      }
    }
    if (m.sf <= 0) {
      m.sf = 0.85;
      const a = Math.atan2(p.y - o.ay, p.x - o.ax);
      for (const da of [-0.2, 0, 0.2]) {
        const q = this.mbShot(o.ax, o.ay, a + da, 125, D(14), '나선 구체', m, 'vdOrb');
        q.o.setTint(0xffb0d0).setScale(1.15);
      }
    }
  }
  // 고리: 14발 · 빠름/느림이 번갈아 · 서로 반대로 휨 → 꼬인 두 겹 고리
  obsNRing(m, o, D, a0) {
    for (let i = 0; i < 14; i++) {
      const f = i % 2,
        q = this.mbShot(o.ax, o.ay, a0 + (i / 14) * 6.283, f ? 210 : 150, D(16), '나선 구체', m, 'vdOrb');
      q.av = f ? 0.45 : -0.45;
      if (!f) q.o.setTint(0xe0c0ff);
    }
  }
  // 끊지 못한 촉수: 다음 패턴이 끝날 때까지 남아 위에서 내려찍음
  obsLingerStart(m, L) {
    m.lg = {
      ph: 0,
      list: L.map((q, i) => ({
        i: q.i,
        sd: q.i % 2 ? 1 : -1,
        st: 'hover',
        t: 0.7 + i * 0.55,
        tx: q.tx,
        ty: q.ty,
        x: q.tx,
        y: q.ty
      }))
    };
    this.dtx(m.x, m.y - 70, '남은 촉수가 위에서 내려찍는다!', '#ff9ac0');
  }
  // 남은 촉수 정리
  obsLingerEnd(m) {
    if (!m.lg) return;
    const o = this.obsNOff(m);
    for (const t of m.lg.list)
      if (!t.dead)
        for (let i = 0; i < 5; i++) {
          const b = this.add.circle(t.x, t.y, 2, 0x9a70d0).setDepth(12);
          this.tweens.add({
            targets: b,
            x: o.ax,
            y: o.ay,
            alpha: 0,
            duration: 350,
            onComplete: () => b.destroy()
          });
        }
    m.lg = null;
  }
  // 남은 촉수 갱신
  obsLingerU(m, dt, o, g, D, p) {
    const L = m.lg;
    if (!L) return;
    if (!m.on || m.st == 'grabW' || m.st == 'grab' || m.st == 'rev') {
      this.obsLingerEnd(m);
      return;
    }
    if (L.ph == 0 && m.st != 'idle') L.ph = 1;
    else if (L.ph == 1 && m.st == 'idle') {
      this.obsLingerEnd(m);
      return;
    }
    const now = this.time.now;
    for (const t of L.list) {
      if (t.dead) continue;
      t.t -= dt;
      if (t.st == 'hover') {
        const a = -Math.PI / 2 + t.sd * (0.5 + 0.15 * Math.sin(now / 300 + t.i));
        t.x = o.ax + Math.cos(a) * 70;
        t.y = o.ay + Math.sin(a) * 70;
        if (t.t <= 0) {
          t.st = 'aim';
          t.t = 0.75;
          t.tx = Phaser.Math.Clamp(p.x, 60, 740);
          t.ty = Phaser.Math.Clamp(p.y, 70, 300);
          this.telAdd({
            k: 'c',
            x: t.tx,
            y: t.ty,
            r: 34,
            sy: 0.8,
            t: 0.75,
            dmg: D(16),
            src: '촉수 내려찍기',
            m,
            fx: 0,
            on: () => {
              if (t.dead) return;
              this.gdkDust ? this.gdkDust(t.tx, t.ty, 8) : 0;
              this.cameras.main.shake(90, 0.003);
            }
          });
        }
      } else if (t.st == 'aim') {
        const k = 1 - t.t / 0.75;
        t.x = t.tx;
        t.y = t.ty - 150 - 20 * k;
        if (t.t <= 0.12) {
          t.st = 'slam';
          t.t = 0.12;
        }
      } else if (t.st == 'slam') {
        const k = 1 - Math.max(0, t.t) / 0.12;
        t.x = t.tx;
        t.y = t.ty - 170 + 170 * k;
        if (t.t <= 0) {
          t.st = 'lie';
          t.t = 0.55;
          t.x = t.tx;
          t.y = t.ty;
        }
      } else if (t.st == 'lie') {
        t.x = t.tx;
        t.y = t.ty;
        if (this.pprj)
          for (const q of this.pprj) {
            if (q.t <= 0) continue;
            if (Math.hypot(q.x - t.x, q.y - t.y) < 20) {
              q.t = 0;
              this.obsLingerCut(m, t);
              break;
            }
          }
        if (!t.dead && t.t <= 0) {
          t.st = 'hover';
          t.t = 1.3;
        }
      }
      if (t.dead) continue;
      // 그리기: 입구에서 위로 높이 휘었다가 끝으로
      const cx = (o.ax + t.x) / 2,
        cy = Math.min(o.ay, t.y) - (t.st == 'hover' ? 40 : 110),
        pts = [];
      for (let j = 0; j <= 16; j++) {
        const s = j / 16,
          u = 1 - s;
        pts.push([u * u * o.ax + 2 * u * s * cx + s * s * t.x, u * u * o.ay + 2 * u * s * cy + s * s * t.y]);
      }
      this.obsTent(g, pts, t.st == 'lie' ? 1 : 2, now, t.sd);
      if (t.st == 'lie') {
        g.lineStyle(2, 0xffe066, 0.5 + 0.4 * Math.sin(now / 70)).strokeCircle(t.x, t.y, 12);
      }
    }
    if (L.list.every(t => t.dead)) m.lg = null;
  }
  // 촉수 끊기
  obsLingerCut(m, t) {
    t.dead = 1;
    this.dtx(t.x, t.y - 14, '촉수를 끊었다', '#ffe066');
    for (let i = 0; i < 8; i++) {
      const a = Math.random() * 6.283,
        b = this.add.circle(t.x, t.y, 2, 0x9a70d0).setDepth(12);
      this.tweens.add({
        targets: b,
        x: t.x + Math.cos(a) * 24,
        y: t.y + Math.sin(a) * 16,
        alpha: 0,
        duration: 400,
        onComplete: () => b.destroy()
      });
    }
  }
  // 물기: 잡기 중 촉수 + 내려찍고 누워 있는 촉수
  obsNBite(m, fx, fy) {
    const p = this.pl,
      R = C.BITE.range + 10;
    let hit = 0;
    if (m.lg)
      for (const t of m.lg.list) {
        if (t.dead || t.st != 'lie') continue;
        const dx = t.x - p.x,
          dy = t.y - p.y,
          d = Math.hypot(dx, dy);
        if (d < R && (dx * fx + dy * fy) / (d || 1) > 0.1) {
          this.obsLingerCut(m, t);
          hit = 1;
        }
      }
    if (!m.tn || m.st != 'grab') return hit;
    const o = this.obsNOff(m);
    for (const q of m.tn) {
      if (!q.on) continue;
      for (let s = 0.3; s <= 1.001; s += 0.1) {
        const pp = q.pts ? q.pts[Math.round(s * 12)] : null,
          x = pp ? pp[0] : o.ax + (q.x - o.ax) * s,
          y = pp ? pp[1] : o.ay + (q.y - o.ay) * s,
          dx = x - p.x,
          dy = y - p.y,
          d = Math.hypot(dx, dy);
        if (d < R && (dx * fx + dy * fy) / (d || 1) > 0.1) {
          q.hp--;
          hit = 1;
          if (q.hp <= 0) {
            q.on = 0;
            this.dtx(x, y - 14, '촉수를 끊었다', '#ffe066');
            for (let i = 0; i < 8; i++) {
              const a = Math.random() * 6.283,
                b = this.add.circle(x, y, 2, 0x9a70d0).setDepth(12);
              this.tweens.add({
                targets: b,
                x: x + Math.cos(a) * 24,
                y: y + Math.sin(a) * 16,
                alpha: 0,
                duration: 400,
                onComplete: () => b.destroy()
              });
            }
          }
          break;
        }
      }
    }
    return hit;
  }

