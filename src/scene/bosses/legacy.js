// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// 옛 보스(v27 공허를 걷는 자 rw · v28 라벤더 아래의 여제 em · v29 중간 보스 kzb/rkb/qnb/wdb · v30 산호 환초 atl)의 남은 조각.
// 이 보스들은 지금 만들어지지 않는다(AI·패턴은 정리 때 지움). 살아 있는 코드가 이름으로 부르는 것만 남았고, 그 자리는 k 검사로 막혀 실행되지 않는다.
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
  // ===== 숨 쉬는 산호 환초 =====
  atlGap(m, a) {
    for (const q of m.gp) if (Math.abs(Phaser.Math.Angle.Wrap(a - q.a)) < q.w / 2) return true;
    for (const q of m.cg) if (Math.abs(Phaser.Math.Angle.Wrap(a - q.a)) < q.w / 2) return true;
    return false;
  }
  // (옛 산호 환초) 줄기 끊기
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
  // (옛 공허를 걷는 자) 소리에 반응 — rw가 없어 바로 끝남
  rwNoise() {
    if (!this.boss || !this.cur) return;
    const m = this.cur.en.find(e => e.on && e.k == 'rw');
    if (!m || m.gone || m.st == 'echo' || m.st == 'intro') return;
    if (Math.hypot(this.pl.x - m.x, this.pl.y - m.y) < 230 && m.echo < 5) m.echo++;
  }
  // (옛 공허를 걷는 자) 체력바
  rwBar(g, m) {
    const r = Math.max(0, m.hp / m.mh);
    g.fillStyle(0x0d0818, 0.8).fillRoundedRect(296, 6, 208, 40, 6);
    g.fillStyle(0x3a2f57).fillRect(302, 22, 196, 6);
    g.fillStyle(m.st == 'tired' ? 0xffe066 : 0xb070ff).fillRect(302, 22, 196 * r, 6);
    if (!this.rwNm)
      this.rwNm = this.add
        .text(400, 14, '공허를 걷는 자', ST({ fontSize: '12px', fontStyle: 'bold', color: '#e0c8ff' }))
        .setOrigin(0.5)
        .setDepth(61);
    for (let i = 0; i < 5; i++)
      g.fillStyle(i < m.echo ? 0xff6af0 : 0x3a2f57, 0.95).fillCircle(372 + i * 14, 37, 3.2);
  }
  // (옛 공허를 걷는 자) 쓰러짐
  rwDie(m) {
    m.on = 0;
    m.gone = 1;
    this.kc = (this.kc || 0) + 1;
    const x = m.x,
      y = m.y;
    if (m.lvT) {
      m.lvT.destroy();
      m.lvT = null;
    }
    if (m.bld) {
      m.bld.destroy();
      m.bld = null;
    }
    for (const k of ['hL', 'hR', 'ln', 'rg', 'tg'])
      if (m[k]) {
        m[k].destroy();
        m[k] = null;
      }
    if (m.wt) {
      if (m.wt.rf) m.wt.rf.destroy();
      if (m.wt.rg) m.wt.rg.destroy();
      m.wt = null;
    }
    this.rwo.forEach(q => {
      if (q.on) {
        q.on = 0;
        q.o.destroy();
      }
    });
    this.rwo = [];
    if (this.rwNm) {
      this.rwNm.destroy();
      this.rwNm = null;
    }
    if (m.spr) {
      m.spr.destroy();
      m.spr = null;
    }
    const L = this.add.image(x, y, 'rwL').setDepth(9).setScale(1.2),
      Rr = this.add.image(x, y, 'rwR').setDepth(9).setScale(1.2);
    this.tweens.add({ targets: L, x: x - 44, alpha: 0, angle: -8, duration: 1700, ease: 'Quad.in' });
    this.tweens.add({
      targets: Rr,
      x: x + 44,
      y: y - 6,
      alpha: 0,
      angle: 8,
      duration: 1700,
      ease: 'Quad.in'
    });
    for (let i = 0; i < 60; i++) {
      const b = this.add
        .rectangle(
          x + (Math.random() - 0.5) * 50,
          y + (Math.random() - 0.5) * 110,
          2,
          2,
          [0xffffff, 0xb8a0ff, 0x8a5ad0][i % 3]
        )
        .setDepth(13);
      this.tweens.add({
        targets: b,
        x: b.x + (Math.random() - 0.5) * 170,
        y: b.y + (Math.random() - 0.5) * 90,
        alpha: 0,
        duration: 1400 + Math.random() * 900,
        onComplete: () => b.destroy()
      });
    }
    const rf = this.add
      .image(x, y + 10, 'rift')
      .setDepth(5.5)
      .setTint(0xffffff)
      .setScale(0.3);
    this.tweens.add({ targets: rf, scaleX: 2.2, scaleY: 3, duration: 1800, ease: 'Sine.out' });
    this.cameras.main.shake(400, 0.006);
    this.gainXp(200);
    this.dtx(x, y - 90, '공허를 걷는 자를 쓰러뜨렸다', '#ffe066');
    this.time.delayedCall(2400, () => {
      if (!this.over) this.ending();
    });
  }
  // ===== 보스: 라벤더 아래의 여제 (v28) =====
  emTex() {
    if (this.textures.exists('emS')) return;
    let sd = 777;
    const R = () => {
      sd = (sd * 16807) % 2147483647;
      return sd / 2147483647;
    };
    const D = (x, cx, cy, r, col) => disc(x, cx, cy, r, col),
      P = (x, X, Y, c) => {
        x.fillStyle = c;
        x.fillRect(Math.round(X), Math.round(Y), 1, 1);
      };
    const mask = (x, cx, cy, rx, ry, cr) => {
      const RX = Math.ceil(rx),
        RY = Math.ceil(ry);
      for (let j = -RY; j <= RY; j++)
        for (let i = -RX; i <= RX; i++) {
          const d = (i * i) / (rx * rx) + (j * j) / (ry * ry);
          if (d > 1) continue;
          P(
            x,
            cx + i,
            cy + j,
            d > 0.7 ? '#6a5a74' : j < 0 && i < 0 ? '#ffffff' : d > 0.4 ? '#c4b6cc' : '#ece2f0'
          );
        }
      const ex = Math.max(1, Math.round(rx * 0.45)),
        ey = Math.round(-ry * 0.15);
      P(x, cx - ex, cy + ey, '#0a0210');
      P(x, cx + ex, cy + ey, '#0a0210');
      if (rx > 2.5) {
        P(x, cx - ex - 1, cy + ey, '#0a0210');
        P(x, cx + ex + 1, cy + ey, '#0a0210');
      }
      P(x, cx, cy + Math.round(ry * 0.55), '#2a1a30');
      if (cr) {
        P(x, cx + 1, cy - RY + 1, '#3a2a40');
        P(x, cx, cy - RY + 2, '#3a2a40');
        P(x, cx + 1, cy - RY + 3, '#3a2a40');
      }
    };
    const coral = (x, bx, by, h, lean) => {
      for (let k = 0; k < h; k++) {
        const w = k < h * 0.5 ? 1 : 0;
        for (let i = -w; i <= w; i++)
          P(x, bx + i + (lean * k) / h, by - k, k > h - 3 ? '#ffd0ff' : i < 0 ? '#9a34d8' : '#e080ff');
      }
      D(x, bx + lean, by - h, 1.1, '#fff0ff');
    };
    // 라벤더 바다 (경기장 바닥)
    tex(this, 'lsea', 400, 180, 2, x => {
      for (let y = 0; y < 180; y++)
        for (let i = 0; i < 400; i++) {
          const v = Math.sin(i * 0.12 + Math.sin(y * 0.2) * 1.6 + y * 0.05) + Math.sin(y * 0.31 + i * 0.02);
          P(x, i, y, v < 1.1 ? '#2a1846' : v < 1.6 ? '#3c2464' : v < 1.85 ? '#5a3a8e' : '#7a5ab8');
        }
      for (let k = 0; k < 420; k++)
        P(x, R() * 400, R() * 180, R() < 0.5 ? '#e8d6ff' : R() < 0.5 ? '#ff9ae6' : '#7a5ab8');
    });
    // 1페이즈: 수면 아래를 지나는 거대한 가오리 그림자 (등에 빼앗은 가면들이 비친다)
    tex(this, 'emS', 110, 60, 2, x => {
      const cx = 55,
        cy = 26;
      for (let y = 0; y < 60; y++)
        for (let i = 0; i < 110; i++) {
          const ad = Math.abs(i - cx) / 54,
            dy = (y - cy) / 22;
          if (ad >= 1) continue;
          let f = -0.55 + 0.75 * Math.pow(ad, 1.5);
          if (ad > 0.07 && ad < 0.22) f = -0.85 + ((0.6 * Math.abs(ad - 0.145)) / 0.075) * 0.5;
          const b = 0.5 - 0.42 * Math.pow(ad, 0.7);
          if (dy > f && dy < b) {
            const e = dy - f < 0.1 || b - dy < 0.1;
            x.fillStyle = e ? 'rgba(200,160,255,.38)' : 'rgba(10,4,24,.82)';
            x.fillRect(i, y, 1, 1);
          }
        }
      for (let y = 36; y < 60; y++) {
        x.fillStyle = 'rgba(10,4,24,.78)';
        x.fillRect(cx - 1 + Math.round(Math.sin(y * 0.35) * 1.5), y, 2, 1);
      }
      for (let k = 0; k < 30; k++) {
        const i = 18 + R() * 74,
          y = 14 + R() * 14;
        x.fillStyle = 'rgba(232,208,255,.5)';
        x.fillRect(Math.round(i), Math.round(y), 1, 1);
      }
      for (let k = -2; k <= 2; k++) {
        x.globalAlpha = 0.35;
        mask(x, cx + k * 9, cy - 1 + Math.abs(k), 2, 2.5, 0);
        x.globalAlpha = 1;
      }
    });
    // 1페이즈: 수면 위로 솟은 여제 (긴 베일, 가면 얼굴, 산호 왕관, 빼앗은 가면 목걸이)
    tex(this, 'emH', 64, 74, 2, x => {
      const cx = 32;
      for (let a = -4; a <= 4; a++) {
        const an = a * 0.32,
          L = 9 + (4 - Math.abs(a)) * 2.2;
        const bx = cx + Math.sin(an) * 5,
          by = 17 - Math.cos(an) * 3;
        for (let t = 0; t < L; t++) {
          const X = bx + Math.sin(an) * t,
            Y = by - Math.cos(an) * t;
          P(x, X, Y, t > L - 3 ? '#ffd0ff' : Math.abs(a) % 2 ? '#c23cff' : '#e080ff');
          if (t < L * 0.5) P(x, X + 1, Y, '#9a34d8');
        }
        D(x, bx + Math.sin(an) * L, by - Math.cos(an) * L, 1.2, '#fff0ff');
      }
      for (let y = 16; y < 66; y++) {
        const k = (y - 16) / 50,
          w = 5 + 24 * Math.pow(k, 1.25) + Math.sin(y * 0.5) * 0.8;
        for (let i = Math.round(cx - w); i <= Math.round(cx + w); i++) {
          const e = Math.abs(i - cx) > w - 1.2,
            t = Math.abs(i - cx) / w;
          P(x, i, y, e ? '#c8a0ff' : t < 0.35 ? '#3a1450' : t < 0.7 ? '#2a0f3e' : '#1a0828');
        }
      }
      for (let s = -1; s <= 1; s += 2)
        for (let k = 0; k < 6; k++) {
          const X = cx + s * (8 + k * 3.6),
            y0 = 34 + k * 4;
          for (let y = y0; y < 66; y++) if ((y + k) % 3) P(x, X + Math.sin(y * 0.4 + k) * 0.6, y, '#5a2a7a');
        }
      mask(x, cx, 21, 6, 8, 1);
      for (let j = -1; j <= 1; j++) {
        P(x, cx - 2, 24 + j * 0 + 3, '#3a0a40');
        P(x, cx + 2, 27, '#3a0a40');
      }
      for (let y = 22; y < 33; y++) P(x, cx - 3 + Math.round(Math.sin(y) * 0.4), y + 2, 'rgba(20,4,30,.5)');
      for (let k = -2; k <= 2; k++) mask(x, cx + k * 6.5, 38 + Math.abs(k) * 1.6, 2.4, 3, (k + 2) % 2 == 0);
      for (let i = 0; i < 64; i++) {
        const y = 67 + Math.sin(i * 0.5) * 1.2;
        P(x, i, y, '#e8d6ff');
        P(x, i, y + 1, 'rgba(232,214,255,.4)');
        if (i % 5 == 0) P(x, i, y + 3, 'rgba(232,214,255,.35)');
      }
      for (let i = 4; i < 60; i++) {
        x.fillStyle = 'rgba(18,6,30,.45)';
        x.fillRect(i, 69 + ((i * 7) % 4), 1, 1);
      }
    });
    // 2페이즈: 가면이 벗겨진 여제 (세로로 갈라진 몸, 틈 가장자리에 이빨처럼 박힌 가면들)
    tex(this, 'emA', 128, 84, 2, x => {
      const cx = 64,
        cy = 36,
        inW = (i, y) => {
          const dx = (i - cx) / 60,
            dy = (y - cy) / 24;
          if (Math.abs(dx) >= 1) return 0;
          return (
            dy > -0.9 + 0.55 * Math.pow(Math.abs(dx), 1.4) && dy < 0.75 - 0.6 * Math.pow(Math.abs(dx), 0.9)
          );
        };
      const mix = (a, b, t) => {
        const A = [1, 3, 5].map(k => parseInt(a.substr(k, 2), 16)),
          B = [1, 3, 5].map(k => parseInt(b.substr(k, 2), 16));
        return 'rgb(' + A.map((v, k) => Math.round(v + (B[k] - v) * t)).join(',') + ')';
      };
      for (let y = 0; y < 84; y++)
        for (let i = 0; i < 128; i++)
          if (inW(i, y)) {
            const e = !inW(i - 1, y) || !inW(i + 1, y) || !inW(i, y - 1) || !inW(i, y + 1);
            P(x, i, y, e ? '#c8a0ff' : mix('#3a1450', '#12061e', Math.abs(i - cx) / 60));
          }
      for (let k = -6; k <= 6; k++) {
        if (!k) continue;
        for (let t = 0; t < 26; t++) {
          const i = cx + (k * 8.6 * t) / 26 + k * 1.2,
            y = cy - 17 + t * 0.86 + Math.abs(k) * 0.7;
          if (inW(Math.round(i), Math.round(y))) {
            x.globalAlpha = 0.65;
            P(x, i, y, '#7a40b0');
            x.globalAlpha = 1;
          }
        }
        const ex = cx + k * 8.6 + k * 1.2,
          ey = cy + 6 + Math.abs(k) * 0.9;
        if (inW(Math.round(ex), Math.round(ey))) {
          P(x, ex - 1, ey, '#0a0210');
          P(x, ex, ey, '#0a0210');
          P(x, ex + 1, ey, '#0a0210');
          P(x, ex, ey + 1, '#ff6af0');
        }
      }
      for (let k = 0; k < 10; k++) {
        const s = k < 5 ? -1 : 1,
          j = k % 5;
        coral(x, cx + s * (40 + j * 4), cy - 11 + j * 5, 5 + (j % 2) * 2, s * 1.5);
      }
      const gl = x.createRadialGradient(cx, cy, 0, cx, cy, 18);
      gl.addColorStop(0, 'rgba(255,63,208,.42)');
      gl.addColorStop(1, 'rgba(255,63,208,0)');
      x.fillStyle = gl;
      x.fillRect(cx - 18, cy - 18, 36, 36);
      const sw = y => 6.5 * Math.sin(((y - (cy - 22)) / 42) * Math.PI);
      for (let y = cy - 22; y < cy + 20; y++) {
        const w = sw(y);
        for (let i = Math.round(cx - w); i <= Math.round(cx + w); i++) {
          const r = R();
          P(x, i, y, r < 0.07 ? '#ffffff' : r < 0.15 ? '#c0a8ff' : r < 0.19 ? '#ff6af0' : '#000000');
        }
        if (w > 0.5) {
          P(x, cx - w - 1, y, '#ff9af4');
          P(x, cx + w + 1, y, '#ff9af4');
        }
      }
      let n = 0;
      for (let y = cy - 18; y <= cy + 16; y += 5) {
        const w = sw(y);
        mask(x, cx - w - 3.2, y, 2.6, 3.1, n % 3 == 0);
        mask(x, cx + w + 3.2, y, 2.6, 3.1, n % 3 == 1);
        n++;
      }
      P(x, cx, cy - 23, '#ff9af4');
      P(x, cx, cy - 24, '#ff9af4');
      P(x, cx, cy + 20, '#ff9af4');
      P(x, cx, cy + 21, '#ff9af4');
    });
    tex(this, 'emM', 12, 14, 2, x => mask(x, 6, 7, 4, 5, 1));
    tex(this, 'emc', 16, 24, 2, x => {
      for (const [b, h, lean] of [
        [8, 20, 0],
        [4, 12, -2],
        [12, 14, 2]
      ]) {
        for (let k = 0; k < h; k++) {
          const w = Math.max(0, Math.round(2.2 - (k / h) * 2.2));
          for (let i = -w; i <= w; i++)
            P(x, b + i + (lean * k) / h, 23 - k, k > h - 3 ? '#ffd0ff' : i < 0 ? '#9a34d8' : '#e080ff');
        }
        D(x, b + lean, 23 - h, 1.3, '#fff0ff');
      }
    });
    tex(this, 'emo', 8, 8, 2, x => {
      D(x, 4, 4, 3.5, '#ff9af4');
      D(x, 4, 4, 2.4, '#fff0ff');
    });
  }
  // (옛 여제) 체력바
  emBar(g, m) {
    const r = Math.max(0, m.hp / m.mh);
    g.fillStyle(0x0d0818, 0.8).fillRoundedRect(296, 6, 208, 30, 6);
    g.fillStyle(0x3a2f57).fillRect(302, 22, 196, 6);
    g.fillStyle(m.ph == 2 ? 0xff6ab0 : 0xc070ff).fillRect(302, 22, 196 * r, 6);
    g.fillStyle(0xffffff, 0.6).fillRect(302 + 98, 20, 1, 10);
    if (!this.rwNm)
      this.rwNm = this.add
        .text(400, 14, '', ST({ fontSize: '12px', fontStyle: 'bold', color: '#ffd0f8' }))
        .setOrigin(0.5)
        .setDepth(61);
    this.rwNm.setText(m.ph == 2 ? '가면이 벗겨진 여제' : '라벤더 아래의 여제');
  }
  // (옛 여제) 자리 바꾸기
  emSwitch(m) {
    m.st = 'switch';
    m.tm = 1.4;
    m.sx0 = m.x;
    m.sx1 = m.x < 400 ? 548 : 252;
    this.dtx(m.x, m.y + 100, '자리를 바꾼다', '#c8b8ff');
  }
  // (옛 여제) 2페이즈 변신
  emTrans(m) {
    m.st = 'trans';
    m.gone = 1;
    if (m.head) {
      m.head.destroy();
      m.head = null;
      m.spr = m.shd;
    }
    m.g.clear();
    this.emb.forEach(q => q.o.destroy());
    this.emb = [];
    this.emPull = null;
    const S = m.spr,
      fl = this.add.rectangle(400, 180, 800, 360, 0xffffff, 0).setDepth(149),
      t1 = this.add
        .text(400, 64, '가면이 벗겨진 여제', ST({ fontSize: '24px', fontStyle: 'bold', color: '#ffb0e8' }))
        .setOrigin(0.5)
        .setDepth(151)
        .setAlpha(0),
      t2 = this.add
        .text(
          400,
          94,
          '이제 여제는 거울 너머에 있다 — 거울 속의 나만 여제에게 닿는다',
          ST({ fontSize: '13px', color: '#e0d0ff' })
        )
        .setOrigin(0.5)
        .setDepth(151)
        .setAlpha(0);
    let A = null,
      ln = this.add.graphics().setDepth(1.25),
      boom = 0;
    this.cineStart(
      4.6,
      t => {
        if (t < 1.1) {
          S.setVisible(true)
            .setPosition(400, 170 + Math.sin(t * 40) * 3)
            .setScale(1 + t * 0.3)
            .setAlpha(0.85);
          if (Math.random() < 0.5) {
            const r = this.add
              .ellipse(400 + (Math.random() - 0.5) * 200, 170 + (Math.random() - 0.5) * 60, 20, 8)
              .setStrokeStyle(1.5, 0xe8d6ff, 0.8)
              .setDepth(1.6);
            this.tweens.add({
              targets: r,
              scaleX: 4,
              scaleY: 3,
              alpha: 0,
              duration: 700,
              onComplete: () => r.destroy()
            });
          }
          this.cameras.main.shake(60, 0.004);
        } else if (!boom) {
          boom = 1;
          S.setVisible(false);
          fl.setAlpha(0.85);
          this.tweens.add({ targets: fl, alpha: 0, duration: 700 });
          this.cameras.main.shake(700, 0.012);
          if (this.lsea) this.lsea.setTint(0x9a7ac8);
          A = this.add.image(400, 128, 'emA').setDepth(9).setScale(0.15);
          this.tweens.add({ targets: A, scale: 1, duration: 1200, ease: 'Back.out' });
          for (let i = 0; i < 16; i++) {
            const o = this.add.image(400, 140, 'emM').setDepth(13),
              a = Math.random() * 6.283;
            this.tweens.add({
              targets: o,
              x: 400 + Math.cos(a) * (120 + Math.random() * 120),
              y: 140 + Math.sin(a) * (60 + Math.random() * 60),
              angle: Math.random() * 360,
              alpha: 0,
              duration: 1400,
              ease: 'Quad.out',
              onComplete: () => o.destroy()
            });
          }
        }
        const ta = t < 2.2 ? 0 : t < 2.6 ? (t - 2.2) / 0.4 : t < 4.1 ? 1 : Math.max(0, 1 - (t - 4.1) / 0.5);
        t1.setAlpha(ta);
        t2.setAlpha(ta);
        ln.clear();
        if (t > 2.6) {
          const k = Math.min(1, (t - 2.6) / 0.8);
          for (let y = 40; y < 40 + 280 * k; y += 4) ln.fillStyle(0xe8d6ff, 0.5).fillRect(399, y, 2, 2);
        }
      },
      () => {
        fl.destroy();
        t1.destroy();
        t2.destroy();
        ln.destroy();
        S.destroy();
        m.spr = A;
        A.setScale(1);
        m.ph = 2;
        m.x = 400;
        m.y = 128;
        m.gone = 1;
        this.emMirOn();
        this.emSwitch(m);
        m.sw = 12;
        m.cd = 1;
        m.flc = this.time.now + 6000;
      }
    );
  }
  // (옛 여제) 거울 속 나 켜기
  emMirOn() {
    this.emMir = 1;
    const src = [this.hd, ...this.sg];
    this.rfl = src.map(o =>
      this.add
        .image(0, 0, o.texture.key)
        .setDepth(o.depth - 0.05)
        .setAlpha(0.5)
        .setTint(0xd8c8ff)
    );
    this.emLn = this.add.graphics().setDepth(1.25);
    this.dec.push(this.emLn);
  }
  // (옛 여제) 거울 물기 — em이 없어 0
  emMirBite(fx, fy) {
    const m = this.cur.en.find(e => e.on && e.k == 'em');
    if (!m || m.ph != 2 || m.st == 'trans') return 0;
    const p = this.pl,
      rx = 800 - p.x,
      ry = p.y,
      fxr = -fx,
      dx = m.x - rx,
      dy = m.y + 10 - ry,
      d = Math.hypot(dx, dy);
    const sw = this.add.circle(rx + fxr * 34, ry + fy * 34, 20, 0xd8c8ff, 0.5).setDepth(12);
    this.tweens.add({ targets: sw, alpha: 0, scale: 1.6, duration: 160, onComplete: () => sw.destroy() });
    if (d < C.BITE.range + 46 && (dx * fxr + dy * fy) / (d || 1) > 0.2) {
      let dg = this.bdmg * (this.lin.c >= 3 ? 1.05 : this.lin.v >= 3 ? 0.9 : 0.75);
      const L = this.lin;
      m.bc = (m.bc || 0) + 1;
      if (L.p >= 1 && m.bc % 2 == 0) dg += 9;
      m.hp -= dg;
      this.dtx(rx, ry - 20, '-' + Math.round(dg), '#ffd0f8');
      if (L.p >= 2) this.en = Math.min(this.emax, this.en + dg * 0.15);
      m.spr.setTintFill(0xffffff);
      this.time.delayedCall(80, () => {
        if (m.spr) m.spr.clearTint();
      });
      const o = this.add
        .image(m.x + (Math.random() - 0.5) * 20, m.y + (Math.random() - 0.5) * 40, 'emM')
        .setDepth(13);
      this.tweens.add({
        targets: o,
        y: o.y + 60,
        angle: 90,
        alpha: 0,
        duration: 700,
        onComplete: () => o.destroy()
      });
      if (m.hp <= 0) this.emDie(m);
      return 1;
    }
    if (Math.hypot(m.x - p.x, m.y - p.y) < 150 && !(this.emNt > this.time.now)) {
      this.emNt = this.time.now + 2500;
      this.dtx(p.x, p.y - 30, '거울 너머라 직접은 닿지 않는다 — 거울 속의 나로 물 것', '#c8b8ff');
    }
    return 0;
  }
  // (옛 여제) 거울 뱉기 — em이 없어 바로 끝남
  emMirSpit() {
    const m = this.cur.en.find(e => e.on && e.k == 'em');
    if (!m || m.ph != 2 || this.spitCd > 0) return;
    const p = this.pl,
      rx = 800 - p.x,
      ry = p.y;
    if (Math.hypot(m.x - rx, m.y - ry) > 280) return;
    this.spitCd = 1.5;
    const a = Math.atan2(m.y - ry, m.x - rx),
      o = this.add.circle(rx, ry, 4, 0xe8d6ff, 1).setStrokeStyle(1.5, 0xc070ff).setDepth(11);
    this.pprj.push({ o, x: rx, y: ry, a, v: 310, t: 1.1, tg: m, mir: 1 });
  }
  // (옛 여제) 쓰러짐
  emDie(m) {
    if (!m.on) return;
    if (m.ph == 1) {
      if (m.st != 'trans') {
        m.hp = m.mh * 0.5;
        this.emTrans(m);
      }
      return;
    }
    m.on = 0;
    m.gone = 1;
    this.kc = (this.kc || 0) + 1;
    const x = m.x,
      y = m.y;
    this.emPull = null;
    this.emMir = 0;
    if (m.lvT) {
      m.lvT.destroy();
      m.lvT = null;
    }
    if (m.head) {
      m.head.destroy();
      m.head = null;
    }
    (this.emb || []).forEach(q => q.o.destroy());
    this.emb = [];
    if (m.g) m.g.clear();
    if (this.rfl) {
      this.rfl.forEach(o =>
        this.tweens.add({ targets: o, alpha: 0, duration: 800, onComplete: () => o.destroy() })
      );
      this.rfl = null;
    }
    if (this.emLn) this.emLn.clear();
    if (this.rwNm) {
      this.rwNm.destroy();
      this.rwNm = null;
    }
    const s = m.spr;
    m.spr = null;
    if (s) {
      this.tweens.add({
        targets: s,
        y: y + 70,
        scaleY: 0.2,
        alpha: 0,
        duration: 1800,
        ease: 'Quad.in',
        onComplete: () => s.destroy()
      });
    }
    for (let i = 0; i < 24; i++) {
      const o = this.add
        .image(x + (Math.random() - 0.5) * 80, y + (Math.random() - 0.5) * 40, 'emM')
        .setDepth(13);
      this.tweens.add({
        targets: o,
        y: o.y + 80 + Math.random() * 60,
        angle: Math.random() * 200 - 100,
        alpha: 0,
        delay: Math.random() * 600,
        duration: 1200,
        onComplete: () => o.destroy()
      });
    }
    for (let i = 0; i < 8; i++) {
      const r = this.add
        .ellipse(x, y + 60, 40, 14)
        .setStrokeStyle(2, 0xe8d6ff, 0.8)
        .setDepth(1.6);
      this.tweens.add({
        targets: r,
        scaleX: 6,
        scaleY: 5,
        alpha: 0,
        delay: i * 160,
        duration: 1100,
        onComplete: () => r.destroy()
      });
    }
    const rf = this.add.image(400, 170, 'rift').setDepth(5.5).setTint(0xffffff).setScale(0.3).setAlpha(0);
    this.tweens.add({
      targets: rf,
      alpha: 1,
      scaleX: 2.2,
      scaleY: 3,
      delay: 900,
      duration: 1600,
      ease: 'Sine.out'
    });
    this.cameras.main.shake(500, 0.007);
    if (this.lsea) this.lsea.clearTint();
    this.gainXp(220);
    this.dtx(x, y - 90, '여제가 라벤더 아래로 가라앉는다', '#ffe066');
    this.time.delayedCall(2800, () => {
      if (!this.over) this.ending('라벤더 바다가 잠잠해진 자리에, 바깥으로 이어지는 틈이 열렸다.');
    });
  }
