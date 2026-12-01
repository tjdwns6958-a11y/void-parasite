// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // ===== v82: 공허 중간 보스 2페이즈 — 「공허 앵무조개」 (관찰자의 눈은 처음부터 앵무조개의 것이었다) =====
  // 체력 50%: 눈이 틈으로 되돌아가고, 틈을 찢고 나선 껍데기가 빠져나온다 — 같은 눈이 껍데기 입구 위에 박혀 있다
  // 패턴: 나선 구체 · 촉수 잡기(이때 촉수를 물어 끊을 수 있음, 3개 다 끊으면 기절) · 껍데기 블랙홀(숨음, 끌어당김) · 눈빛 쓸기
  obsNTex() {
    this.vdOrbTex();
    this.obsEyeTex();
    for (const k of ['N', 'Nc']) {
      const key = 'obs' + k;
      if (this.textures.exists(key)) continue;
      const im = window.__obsIm && __obsIm[k];
      if (im && im.complete && im.naturalWidth) {
        const t = this.textures.addImage(key, im);
        t.setFilter(Phaser.Textures.FilterMode.NEAREST);
      }
    }
  }
  // 앵무조개 눈·팔 위치
  obsNOff(m) {
    const f = m.fl;
    return { ex: m.x + 41.8 * f, ey: m.y - 20.5, ax: m.x + 31 * f, ay: m.y + 4.7 };
  }
  // 공허 앵무조개(2페이즈) AI
  obsN2(m, dt, p) {
    const now = this.time.now,
      D = v => Math.round(v * m.df * OBS_DMGM),
      en = m.hp < m.mh * 0.3 ? 0.8 : 1,
      g = m.g,
      S = m.spr,
      N = m.N;
    if (m.st == 'rev') {
      this.obsRevU(m, dt, p);
      return;
    }
    this.obsLingerU(m, dt, this.obsNOff(m), g, D, p);
    if (m.st == 'revOld') {
      const t = 3 - m.tm;
      if (t < 0.9) {
        const k = t / 0.9;
        m.x = m.ex0 + (m.hx - m.ex0) * k;
        m.y = m.ey0 + (m.hy - m.ey0) * k;
        S.setPosition(m.x + Math.sin(now / 30) * 2, m.y).setScale(1 - 0.3 * k);
        m.pu.setPosition(m.x, m.y);
        m.rf.setScale(1 + 0.25 * k);
      } else {
        const k = Math.min(1, (t - 0.9) / 1.4),
          e = 1 - (1 - k) ** 3;
        m.x = m.hx + (m.nx - m.hx) * e;
        m.y = m.hy + (m.ny - m.hy) * e;
        N.setPosition(m.x, m.y)
          .setAlpha(Math.min(1, k * 1.6))
          .setScale(0.25 + 0.75 * e);
        const o = this.obsNOff(m);
        S.setPosition(m.hx + (o.ex - m.hx) * e, m.hy + (o.ey - m.hy) * e).setScale(0.7 - 0.08 * e);
        m.pu.setPosition(S.x, S.y).setScale(0.7 - 0.08 * e);
        m.rf.setScale(1.25 - 0.15 * k).setAlpha(1 - 0.5 * k);
        if (t > 2.25 && !m.rvT) {
          m.rvT = 1;
          this.dtx(400, 64, '눈은 처음부터 껍데기 속 「공허 앵무조개」의 것이었다', '#ffe066');
          m.nm = '공허 앵무조개';
          if (m.nmT) m.nmT.setText(m.nm);
        }
      }
      if (m.tm <= 0) {
        m.st = 'idle';
        m.cd = 1;
        m.gone = 0;
        m.br = 58;
      }
      return;
    }
    // 떠다니기: 플레이어 쪽으로 천천히, 입구가 플레이어를 보게
    const busy = m.st == 'hide' || m.st == 'hideW' || m.st == 'grab' || m.st == 'grabW' || m.st == 'stun';
    if (!busy) {
      const dd = Math.hypot(p.x - m.x, p.y - m.y) || 1;
      if (dd < 200) {
        m.x -= ((p.x - m.x) / dd) * 62 * dt;
        m.y -= ((p.y - m.y) / dd) * 40 * dt;
      } else m.x += Phaser.Math.Clamp(p.x - m.x, -1, 1) * Math.min(Math.abs(p.x - m.x), 24 * dt);
      m.y = Phaser.Math.Clamp(m.y + ((p.y < 200 ? 118 : 150) - m.y) * Math.min(1, dt * 0.4), 100, 230);
    }
    m.x = Phaser.Math.Clamp(m.x, 170, 630);
    if (!busy && Math.abs(p.x - m.x) > 40) m.fl = p.x >= m.x ? 1 : -1;
    const o = this.obsNOff(m),
      hid = m.st == 'hide';
    N.setTexture(hid ? 'obsNc' : 'obsN')
      .setFlipX(m.fl < 0)
      .setPosition(m.x, m.y + Math.sin(now / 600) * 2)
      .setScale(1)
      .setAlpha(1);
    S.setVisible(!hid).setPosition(o.ex, o.ey).setScale(0.62);
    const ta = Math.atan2(p.y - o.ey, p.x - o.ex);
    m.pu
      .setVisible(!hid)
      .setPosition(o.ex + Math.cos(ta) * 7, o.ey + Math.sin(ta) * 4)
      .setScale(0.62, 0.5);
    m.rf.setPosition(m.hx, m.hy).setAlpha(0.5);
    m.gone = hid || m.st == 'hideW' ? 1 : 0;
    // 촉수 그리기 / 잘린 촉수
    if (m.tn && m.st == 'grabW') this.obsWhipW(m, o, g, now);
    if (m.tn)
      for (const q of m.tn) {
        if (!q.on) continue;
        this.obsWhip(m, q, o, g, dt, now);
        continue;
        const k = (q.k = Math.min(1, (q.k || 0) + dt * 7));
        const tx = o.ax + (q.tx - o.ax) * k,
          ty = o.ay + (q.ty - o.ay) * k;
        q.x = tx;
        q.y = ty;
        const nx = -(ty - o.ay),
          ny = tx - o.ax,
          nl = Math.hypot(nx, ny) || 1;
        g.lineStyle(9, 0x0a0612, 1);
        g.beginPath();
        g.moveTo(o.ax, o.ay);
        for (let i = 1; i <= 10; i++) {
          const s = i / 10,
            w = Math.sin(s * Math.PI) * 8 * Math.sin(now / 180 + q.i);
          g.lineTo(o.ax + (tx - o.ax) * s + (nx / nl) * w, o.ay + (ty - o.ay) * s + (ny / nl) * w);
        }
        g.strokePath();
        g.lineStyle(5, q.hp < 2 ? 0x9a70d0 : 0x5a3a8a, 1);
        g.beginPath();
        g.moveTo(o.ax, o.ay);
        for (let i = 1; i <= 10; i++) {
          const s = i / 10,
            w = Math.sin(s * Math.PI) * 8 * Math.sin(now / 180 + q.i);
          g.lineTo(o.ax + (tx - o.ax) * s + (nx / nl) * w, o.ay + (ty - o.ay) * s + (ny / nl) * w);
        }
        g.strokePath();
        for (let i = 2; i < 10; i += 2) {
          const s = i / 10;
          g.fillStyle(0xd8b8ff, 0.9).fillCircle(o.ax + (tx - o.ax) * s, o.ay + (ty - o.ay) * s, 1.6);
        }
        g.fillStyle(0xe0457b, 1).fillCircle(tx, ty, 3.5);
      }
    if ((m.st == 'hide' || m.st == 'hideW') && this.pprj)
      for (const q of this.pprj)
        if (q.t > 0 && Math.hypot(q.x - m.x, q.y - m.y) < 70) {
          q.t = 0;
          const a = Math.atan2(p.y - q.y, p.x - q.x),
            b = this.mbShot(q.x, q.y, a, 230, D(14), '튕겨 나온 구체', m, 'vdOrb');
          if (!(m.rfT > now)) {
            m.rfT = now + 1200;
            this.dtx(q.x, q.y - 16, '껍데기가 구체를 튕겨냈다', '#c8a8ff');
          }
        }
    if (this.gkb && this.gkb.t > 0) {
      this.gkb.t -= dt;
      p.body.reset(
        Phaser.Math.Clamp(p.x + this.gkb.vx * dt, 60, 740),
        Phaser.Math.Clamp(p.y + this.gkb.vy * dt, 62, 300)
      );
    }
    if (m.st != 'hide' && m.st != 'hideW' && this.pprj)
      for (const q of this.pprj) {
        if (q.t <= 0) continue;
        if (Math.hypot(q.x - o.ex, q.y - o.ey) < 20) {
          q.t = 0;
          this.dmgM(m, (q.dmg != null ? q.dmg : this.sdmg()) * 1.5, 1);
          this.dtx(o.ex, o.ey - 22, '눈 명중!', '#ffe066');
          S.setTintFill(0xffffff);
          this.time.delayedCall(70, () => {
            if (m.spr) m.spr.clearTint();
          });
          continue;
        }
        if (m.st == 'grab' && m.tn)
          for (const t of m.tn) {
            if (!t.on) continue;
            let hitT = 0;
            for (let s2 = 0.3; s2 <= 1.001; s2 += 0.1) {
              const pp = t.pts
                ? t.pts[Math.round(s2 * 12)]
                : [o.ax + (t.x - o.ax) * s2, o.ay + (t.y - o.ay) * s2];
              if (Math.hypot(pp[0] - q.x, pp[1] - q.y) < 14) {
                hitT = 1;
                break;
              }
            }
            if (hitT) {
              q.t = 0;
              t.hp--;
              if (t.hp <= 0) {
                t.on = 0;
                this.dtx(q.x, q.y - 14, '촉수를 끊었다', '#ffe066');
              }
              break;
            }
          }
      }
    if (!busy && !(m.rpc > now) && Math.hypot(p.x - m.x, p.y - m.y) < 120) {
      m.rpc = now + 3200;
      this.telAdd({
        k: 'c',
        x: m.x,
        y: m.y,
        r: 122,
        sy: 0.8,
        t: 0.55,
        dmg: D(18),
        src: '먹물 파동',
        m,
        hit: () => {
          const a = Math.atan2(p.y - m.y, p.x - m.x);
          this.gdkKb(Math.cos(a) * 420, Math.sin(a) * 300, 0.25);
        }
      });
      this.dtx(m.x, m.y - 70, '다가오면 밀쳐낸다 — 멀리서 쏠 것', '#c8a8ff');
    }
    if (m.root > 0) {
      m.root -= dt;
      p.body.reset(m.rx, m.ry);
      g.lineStyle(2, 0xc8a8ff, 0.8).strokeCircle(p.x, p.y, 12);
    }
    switch (m.st) {
      case 'idle':
        if (m.cd <= 0) {
          const r = Math.random(),
            d = Math.hypot(p.x - o.ax, p.y - o.ay);
          if (!(m.hdc > now) && r < 0.22) {
            m.st = 'hideW';
            m.tm = 0.7;
            m.hdc = now + 9500;
            this.dtx(m.x, m.y - 70, '껍데기에 숨는다 — 입구에서 멀리!', '#c8a8ff');
          } else if (d < 300 && r < 0.55) {
            m.st = 'grabW';
            m.tm = 0.7 * en;
            m.tn = [];
            for (let i = 0; i < 3; i++) {
              const a = Math.atan2(p.y - o.ay, p.x - o.ax) + (i - 1) * 0.42,
                L = Math.min(330, d + 40 + i * 10);
              const tx = Phaser.Math.Clamp(o.ax + Math.cos(a) * L, 50, 750),
                ty = Phaser.Math.Clamp(o.ay + Math.sin(a) * L, 60, 310);
              m.tn.push({ i, tx, ty, hp: 2, on: 0, k: 0 });
              this.telAdd({ k: 'l', x: o.ax, y: o.ay, x2: tx, y2: ty, w: 26, t: m.tm, src: '', fx: 0, m });
            }
          } else if (r < 0.8) {
            m.st = 'spW';
            m.tm = 0.5;
            m.sa = Math.random() * 6.283;
            m.st2 = 0;
            m.sp2 = 0;
            m.sf = 0.4;
            m.vn = 0;
            m.sseed = Math.random() * 6.283;
          } else {
            m.st = 'sweepW';
            m.tm = 0.9;
            m.ga = Math.atan2(p.y - o.ey, p.x - o.ex) - 0.9 * (Math.random() < 0.5 ? 1 : -1);
            m.sd = Phaser.Math.Angle.Wrap(ta - m.ga) > 0 ? 1 : -1;
          }
        }
        break;
      case 'spW':
        {
          const pu = 0.5 + 0.5 * Math.sin(now / 45);
          for (const k of [0, 2.094, 4.189]) {
            const a = m.sa + k;
            g.lineStyle(7, 0xff3b4f, 0.18 + 0.2 * pu).lineBetween(
              o.ax,
              o.ay,
              o.ax + Math.cos(a) * 110,
              o.ay + Math.sin(a) * 110
            );
            g.lineStyle(2, 0xff5a7a, 0.9).lineBetween(
              o.ax,
              o.ay,
              o.ax + Math.cos(a) * 110,
              o.ay + Math.sin(a) * 110
            );
          }
          g.lineStyle(2, 0xff3b4f, 0.8).strokeCircle(o.ax, o.ay, 14 + 6 * pu);
          if (m.tm <= 0) {
            m.st = 'spiral';
            m.tm = 2.8;
          }
        }
        break;
      case 'spiral':
        this.obsSpiralU(m, o, dt, D, p);
        if (m.tm <= 0) {
          m.st = 'idle';
          m.cd = 0.8 * en;
        }
        break;
      case 'grabW':
        if (m.tm <= 0) {
          m.st = 'grab';
          m.tm = 2;
          m.tn.forEach(q => {
            q.on = 1;
            q.k = 0;
            q.wt = 0;
          });
          this.cameras.main.shake(120, 0.005);
          for (const q of m.tn) {
            const ux = q.tx - o.ax,
              uy = q.ty - o.ay,
              L = Math.hypot(ux, uy) || 1,
              t = ((p.x - o.ax) * ux + (p.y - o.ay) * uy) / (L * L),
              n = Math.abs((p.x - o.ax) * uy - (p.y - o.ay) * ux) / L;
            if (t > 0 && t < 1.05 && n < 19 && !(m.root > 0)) {
              this.hurt(D(26), '공허 촉수', m);
              if (!m.on) return;
              if (!(this.dshI > 0)) {
                m.root = 1;
                m.rx = p.x;
                m.ry = p.y;
                this.dtx(p.x, p.y - 24, '붙잡혔다!', '#c8a8ff');
              }
            }
          }
          this.dtx(m.x, m.y - 72, '촉수를 물어 끊을 것!', '#ffe066');
        }
        break;
      case 'grab':
        if (en < 1) {
          g.lineStyle(2, 0xff3b4f, 0.5 + 0.4 * Math.sin(now / 60)).strokeCircle(o.ax, o.ay, 16);
          m.st2 = (m.st2 || 0) - dt;
          if (m.st2 <= 0) {
            m.st2 = 0.35;
            m.sa = (m.sa || 0) + 0.5;
            this.mbShot(o.ax, o.ay, m.sa, 150, D(12), '나선 구체', m, 'vdOrb');
          }
        }
        if (m.tm <= 0 || !m.tn.some(q => q.on)) {
          if (!m.tn.some(q => q.on) && m.tm > 0) {
            m.st = 'stun';
            m.tm = 1.6;
            this.dtx(m.x, m.y - 70, '촉수가 모두 끊겼다 — 기절!', '#ffe066');
            this.cameras.main.shake(250, 0.01);
          } else {
            m.st = 'idle';
            m.cd = 0.9 * en;
            const Lq = m.tn.filter(q => q.on);
            if (Lq.length) this.obsLingerStart(m, Lq);
          }
          m.tn = null;
        }
        break;
      case 'stun':
        for (let i = 0; i < 4; i++) {
          const a = now / 260 + i * 1.571;
          g.fillStyle(0xffe066, 0.9).fillCircle(m.x + Math.cos(a) * 40, m.y - 66 + Math.sin(a) * 8, 2.6);
        }
        if (m.tm <= 0) {
          m.st = 'idle';
          m.cd = 0.6;
        }
        break;
      case 'hideW':
        {
          const k = 1 - m.tm / 0.7;
          g.fillStyle(0xff3b4f, 0.1 + 0.12 * k).fillCircle(o.ax, o.ay, 48);
          g.lineStyle(2, 0xff5a7a, 0.9).strokeCircle(o.ax, o.ay, 48);
          for (let i = 0; i < 12; i++) {
            const a = (i / 12) * 6.283;
            g.lineStyle(3, 0xff3b4f, 0.4 + 0.5 * k).lineBetween(
              o.ax + Math.cos(a) * 20,
              o.ay + Math.sin(a) * 20,
              o.ax + Math.cos(a) * (20 + 26 * k),
              o.ay + Math.sin(a) * (20 + 26 * k)
            );
          }
        }
        if (m.tm <= 0) {
          m.st = 'hide';
          m.tm = 3;
          this.emPull = { x: o.ax, y: o.ay, v: 30 };
          this.obsNRing(m, o, D, 0);
        }
        break;
      case 'hide':
        {
          const k = 1 - m.tm / 3;
          if (this.emPull) {
            this.emPull.x = o.ax;
            this.emPull.y = o.ay;
            this.emPull.v = 50 + 60 * k;
          }
          for (let i = 0; i < 3; i++) {
            const R = 18 + i * 14 + Math.sin(now / 120 + i) * 3;
            g.lineStyle(2, 0x9a60ff, 0.6 - 0.15 * i).strokeEllipse(o.ax, o.ay, R * 2, R * 1.4);
          }
          for (let i = 0; i < 2; i++) {
            const a = Math.random() * 6.283,
              r = 90 + Math.random() * 120,
              b = this.add
                .circle(o.ax + Math.cos(a) * r, o.ay + Math.sin(a) * r * 0.6, 1.6, 0xc8b8ff, 0.8)
                .setDepth(12);
            this.tweens.add({
              targets: b,
              x: o.ax,
              y: o.ay,
              alpha: 0,
              duration: 500,
              onComplete: () => b.destroy()
            });
          }
          g.lineStyle(2, 0xff5a7a, 0.7).strokeCircle(o.ax, o.ay, 48);
          if (m.tm < 0.45) {
            const k = 1 - m.tm / 0.45;
            for (let i = 0; i < 12; i++) {
              const a = 0.15 + (i / 12) * 6.283;
              g.lineStyle(3, 0xff3b4f, 0.4 + 0.5 * k).lineBetween(
                o.ax + Math.cos(a) * 20,
                o.ay + Math.sin(a) * 20,
                o.ax + Math.cos(a) * (20 + 26 * k),
                o.ay + Math.sin(a) * (20 + 26 * k)
              );
            }
          }
          if (Math.hypot(p.x - o.ax, p.y - o.ay) < 48 && !(m.bhT > now)) {
            m.bhT = now + 700;
            this.hurt(D(20), '껍데기 속 공허', m);
            if (!m.on) return;
          }
          if (m.tm <= 0) {
            this.emPull = null;
            m.st = 'idle';
            m.cd = 0.9 * en;
            this.obsNRing(m, o, D, 0.15);
          }
        }
        break;
      case 'sweepW':
        {
          const L = this.obsNBeam(m, o, m.ga);
          g.lineStyle(1.5, 0xff5a5a, 0.5 + 0.4 * Math.sin(now / 50)).lineBetween(
            o.ex,
            o.ey,
            o.ex + Math.cos(m.ga) * L,
            o.ey + Math.sin(m.ga) * L
          );
          if (m.tm <= 0) {
            m.st = 'sweep';
            m.tm = 2.2;
            m.bt = 0;
          }
        }
        break;
      case 'sweep':
        {
          m.ga += m.sd * 0.75 * dt;
          const L = this.obsNBeam(m, o, m.ga),
            bx = o.ex + Math.cos(m.ga) * L,
            by = o.ey + Math.sin(m.ga) * L;
          g.lineStyle(16, 0xff8a40, 0.35)
            .lineBetween(o.ex, o.ey, bx, by)
            .lineStyle(5, 0xfff0d0, 0.95)
            .lineBetween(o.ex, o.ey, bx, by);
          g.fillStyle(0xffd0a0, 0.6).fillCircle(bx, by, 7);
          m.bt -= dt;
          const px = p.x - o.ex,
            py = p.y - o.ey,
            t = px * Math.cos(m.ga) + py * Math.sin(m.ga),
            n = Math.abs(-px * Math.sin(m.ga) + py * Math.cos(m.ga));
          if (t > 0 && t < L && n < 13 && m.bt <= 0) {
            m.bt = 0.3;
            this.inv = 0;
            this.hurt(D(14), '앵무조개의 눈빛', m);
            if (!m.on) return;
          }
          if (m.tm <= 0) {
            m.st = 'idle';
            m.cd = 1.1 * en;
          }
        }
        break;
    }
  }
  // 앵무조개 눈빛 판정
  obsNBeam(m, o, a) {
    let L = 20;
    for (; L < 720; L += 8) {
      const x = o.ex + Math.cos(a) * L,
        y = o.ey + Math.sin(a) * L;
      if (x < 24 || x > 776 || y < 24 || y > 336) break;
      if (m.pt.some(q => Math.hypot(q.x - x, q.y - y) < 20)) break;
    }
    return L;
  }
  // ===== v87: 공허 구체 — 검은 핵 · 보랏빛 테 · 별 점 · 소용돌이 =====
  vdOrbTex() {
    if (this.textures.exists('vdOrb')) return;
    tex(this, 'vdOrb', 12, 12, 2, x => {
      const g = x.createRadialGradient(6, 6, 0, 6, 6, 6);
      g.addColorStop(0, '#000000');
      g.addColorStop(0.55, '#08030f');
      g.addColorStop(0.78, '#5a2aa0');
      g.addColorStop(0.9, '#c8a0ff');
      g.addColorStop(1, 'rgba(120,60,220,0)');
      x.fillStyle = g;
      x.beginPath();
      x.arc(6, 6, 6, 0, 6.283);
      x.fill();
      x.strokeStyle = 'rgba(200,160,255,.75)';
      x.lineWidth = 0.8;
      x.beginPath();
      x.arc(6, 6, 3.2, 0.4, 2.4);
      x.stroke();
      x.beginPath();
      x.arc(6, 6, 3.2, 3.5, 5.4);
      x.stroke();
      x.fillStyle = '#ffffff';
      x.fillRect(4, 5, 1, 1);
      x.fillRect(7, 7, 1, 1);
      x.fillStyle = '#b8a0ff';
      x.fillRect(6, 3, 1, 1);
    });
  }
  // 관찰자 눈 3단계 그림
  obsEyeSet(m) {
    if (m.ph == 2 || !m.spr) return;
    const st = m.hp > m.mh * 0.867 ? 0 : m.hp > m.mh * 0.733 ? 1 : 2,
      key = ['obsE', 'obsE1', 'obsE2'][st];
    if (m.spr.texture.key !== key && this.textures.exists(key)) {
      m.spr.setTexture(key);
      if (st > 0) {
        this.cameras.main.shake(140, 0.004);
        const f = this.add.ellipse(m.x, m.y, 120, 86, 0xffa050, 0.28).setDepth(3.2);
        this.tweens.add({ targets: f, alpha: 0, scale: 1.2, duration: 300, onComplete: () => f.destroy() });
      }
    }
  }
  // ===== v88: 2페이즈 등장 — 눈이 틈 앞으로 돌아가며 세 번 깜빡이고, 감긴 채 사라지면 틈이 크게 열리며 나선 껍데기가 빠져나온다 (대사 없음) =====
  obsRev(m) {
    this.obsNTex();
    this.vdOrbTex();
    this.obsEyeTex();
    m.ph = 2;
    m.st = 'rev';
    m.tm = 3.2;
    m.gone = 1;
    m.gz = 0;
    this.tel = this.tel.filter(q => q.m !== m);
    (this.mbb || []).forEach(q => q.o.destroy());
    this.mbb = [];
    this.emPull = null;
    for (const q of m.ey) {
      q.open = 0;
      q.oe.setVisible(false);
    }
    m.ex0 = m.x;
    m.ey0 = m.y;
    m.nx = 400;
    m.ny = 138;
    m.fl = 1;
    m.rvB = 0;
    m.rvC = 0;
    m.rvT = 0;
    m.N = this.add.image(m.hx, m.hy, 'obsN').setDepth(3.05).setAlpha(0).setScale(0.2);
    m.rg.forEach(r => {
      const a = r.a;
      this.tweens.add({
        targets: r.o,
        x: r.o.x + Math.cos(a) * 140,
        y: r.o.y + Math.sin(a) * 90,
        alpha: 0,
        duration: 700,
        delay: 1100
      });
    });
  }
  // 관찰자 → 앵무조개 변신 연출
  obsRevU(m, dt, p) {
    const now = this.time.now,
      t = 3.2 - m.tm,
      S = m.spr,
      N = m.N,
      g = m.g;
    if (t < 1.1) {
      const k = t / 1.1,
        e = k * k * (3 - 2 * k);
      m.x = m.ex0 + (m.hx - m.ex0) * e;
      m.y = m.ey0 + (m.hy - m.ey0) * e;
      // 세 번 깜빡임 (0.25·0.55·0.85초 언저리)
      let op = 1;
      for (const c of [0.25, 0.55, 0.85]) {
        const d = Math.abs(t - c);
        if (d < 0.09) op = Math.min(op, d / 0.09);
      }
      S.setVisible(true).setPosition(m.x, m.y).setScale(1, Math.max(0.06, op));
      m.pu
        .setVisible(op > 0.4)
        .setPosition(m.x, m.y)
        .setScale(1, Math.max(0.1, op));
    } else if (t < 1.4) {
      const k = (t - 1.1) / 0.3;
      S.setPosition(m.hx, m.hy)
        .setScale(1 - 0.4 * k, 0.06)
        .setAlpha(1 - k);
      m.pu.setVisible(false);
      m.rf.setScale(1 + 0.5 * k).setAlpha(1);
      g.lineStyle(3, 0x9a60ff, 0.5 + 0.4 * k).strokeEllipse(m.hx, m.hy, 90 + 90 * k, 110 + 60 * k);
    } else {
      S.setVisible(false).setAlpha(1);
      m.pu.setVisible(false);
      if (!m.rvB) {
        m.rvB = 1;
        this.cameras.main.shake(600, 0.009);
        const w = this.add.ellipse(m.hx, m.hy, 60, 40).setStrokeStyle(4, 0x9a60ff, 0.9).setDepth(12);
        this.tweens.add({
          targets: w,
          scaleX: 6,
          scaleY: 6,
          alpha: 0,
          duration: 650,
          onComplete: () => w.destroy()
        });
        this.tweens.add({ targets: m.rf, scale: 1.15, alpha: 0.6, duration: 1100 });
      }
      const k = Math.min(1, (t - 1.4) / 1.2),
        e = 1 - (1 - k) ** 3;
      m.x = m.hx + (m.nx - m.hx) * e;
      m.y = m.hy + (m.ny - m.hy) * e;
      N.setPosition(m.x, m.y)
        .setAlpha(Math.min(1, k * 2))
        .setScale(0.2 + 0.8 * e)
        .setRotation(-2.4 * (1 - e));
      if (t < 2.5) {
        N.setTintFill(0x07030e);
        g.lineStyle(2, 0x9a60ff, 0.5 + 0.4 * Math.sin(now / 60)).strokeEllipse(
          m.x,
          m.y,
          170 * (0.2 + 0.8 * e),
          130 * (0.2 + 0.8 * e)
        );
      } else if (!m.rvC) {
        m.rvC = 1;
        N.setTintFill(0xffffff);
        this.time.delayedCall(80, () => {
          if (m.N) m.N.clearTint();
        });
      }
      if (t >= 2.7) {
        const o = this.obsNOff(m),
          q = Math.min(1, (t - 2.7) / 0.35);
        S.setVisible(true)
          .clearTint()
          .setPosition(o.ex, o.ey)
          .setScale(0.62, 0.04 + 0.58 * q);
        m.pu
          .setVisible(q > 0.5)
          .setPosition(o.ex, o.ey)
          .setScale(0.62, 0.5 * q);
        if (!m.rvT) {
          m.rvT = 1;
          m.nm = '공허 앵무조개';
          if (m.nmT) m.nmT.setText(m.nm);
        }
      }
    }
    if (m.tm <= 0) {
      m.st = 'idle';
      m.cd = 1;
      m.gone = 0;
      m.br = 58;
      S.setVisible(true).setAlpha(1).clearTint();
      N.setRotation(0).clearTint();
    }
  }
  // ===== v89: 공허 눈 3단계 색을 누그러뜨림 — 붉은빛 대신 최대 주황빛 (obsE1 연한 살구빛 · obsE2 주황빛) =====
  obsEyeTex() {
    if (this.textures.exists('obsE2') || !this.textures.exists('obsE')) return;
    const src = this.textures.get('obsE').getSourceImage();
    for (const [key, lv] of [
      ['obsE1', 1],
      ['obsE2', 2]
    ]) {
      const c = document.createElement('canvas');
      c.width = src.width;
      c.height = src.height;
      const x = c.getContext('2d'),
        W = c.width,
        H = c.height;
      x.imageSmoothingEnabled = false;
      x.drawImage(src, 0, 0);
      x.globalCompositeOperation = 'source-atop';
      const gr = x.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, W * 0.55);
      gr.addColorStop(0, 'rgba(255,150,60,0)');
      gr.addColorStop(1, lv == 1 ? 'rgba(255,170,90,.28)' : 'rgba(255,130,40,.5)');
      x.fillStyle = gr;
      x.fillRect(0, 0, W, H);
      let sd = lv * 977 + 13;
      const R = () => {
        sd = (sd * 16807) % 2147483647;
        return sd / 2147483647;
      };
      for (let k = 0; k < (lv == 1 ? 8 : 16); k++) {
        let X = R() * W,
          Y = R() * H;
        x.fillStyle = lv == 1 ? '#d88050' : '#e0662c';
        for (let j = 0; j < 12; j++) {
          X += (W / 2 - X) * 0.1 + (R() - 0.5) * 7;
          Y += (H / 2 - Y) * 0.1 + (R() - 0.5) * 7;
          if (Math.hypot((X - W / 2) / (W * 0.24), (Y - H / 2) / (H * 0.34)) < 1) break;
          x.fillRect(Math.round(X / 2) * 2, Math.round(Y / 2) * 2, 2, 2);
        }
      }
      x.globalCompositeOperation = 'source-over';
      x.save();
      x.beginPath();
      x.arc(W / 2, H / 2, H * 0.31, 0, 6.283);
      x.clip();
      x.drawImage(src, 0, 0);
      x.restore();
      const t = this.textures.addCanvas(key, c);
      t.setFilter(Phaser.Textures.FilterMode.NEAREST);
    }
  }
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
