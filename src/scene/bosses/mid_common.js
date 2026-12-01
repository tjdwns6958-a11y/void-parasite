// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // 최종 보스 시작(swStart로)
  bossStart() {
    return this.swStart();
  }
  // ===== v29: 분화 3단계 특수 퀘스트 · 중간 보스 · 특수 스킬 =====
  mbTex() {
    this.emTex();
    if (this.textures.exists('kzb')) return;
    const BAY = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5]
    ];
    const P = (x, X, Y, c, a) => {
      x.globalAlpha = a ?? 1;
      x.fillStyle = c;
      x.fillRect(Math.round(X), Math.round(Y), 1, 1);
      x.globalAlpha = 1;
    };
    const sell = (x, cx, cy, rx, ry, pal, ol, a) => {
      const pts = [];
      for (let y = Math.floor(cy - ry) - 1; y <= cy + ry + 1; y++)
        for (let i = Math.floor(cx - rx) - 1; i <= cx + rx + 1; i++) {
          const nx = (i + 0.5 - cx) / rx,
            ny = (y + 0.5 - cy) / ry,
            d = nx * nx + ny * ny;
          if (d <= 1) {
            const v = (nx * 0.55 + ny * 0.83) * 0.55 + Math.sqrt(1 - d) * 0.55,
              t = v + (BAY[((y % 4) + 4) % 4][((i % 4) + 4) % 4] / 16 - 0.5) * 0.18;
            pts.push([i, y, pal[t < 0.12 ? 0 : t < 0.45 ? 1 : t < 0.78 ? 2 : 3]]);
          }
        }
      if (ol) {
        const S = new Set(pts.map(q => q[0] + ',' + q[1]));
        for (const [i, y] of pts)
          for (const [u, v] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1]
          ])
            if (!S.has(i + u + ',' + (y + v))) P(x, i + u, y + v, ol, a);
      }
      for (const [i, y, c] of pts) P(x, i, y, c, a);
    };
    const poly = (x, pts, c, a) => {
      x.globalAlpha = a ?? 1;
      x.fillStyle = c;
      x.beginPath();
      x.moveTo(pts[0][0], pts[0][1]);
      for (const q of pts.slice(1)) x.lineTo(q[0], q[1]);
      x.closePath();
      x.fill();
      x.globalAlpha = 1;
    };
    const line = (x, x0, y0, x1, y1, c, a) => {
      const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) + 1;
      for (let i = 0; i <= n; i++) P(x, x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, c, a);
    };
    const bez = (p, t) => {
      while (p.length > 1) {
        const q = [];
        for (let i = 0; i < p.length - 1; i++)
          q.push([p[i][0] + (p[i + 1][0] - p[i][0]) * t, p[i][1] + (p[i + 1][1] - p[i][1]) * t]);
        p = q;
      }
      return p[0];
    };
    const glow = (x, cx, cy, r, c, a) => {
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, c);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.globalAlpha = a;
      x.globalCompositeOperation = 'lighter';
      x.fillStyle = g;
      x.fillRect(cx - r, cy - r, r * 2, r * 2);
      x.globalCompositeOperation = 'source-over';
      x.globalAlpha = 1;
    };
    const KZ = ['#5a1438', '#a8306a', '#e0508e', '#ffa0c8'],
      RK = ['#2a1448', '#4a2a7a', '#7a50b8', '#b090e8'],
      QN = ['#2a1048', '#4a2280', '#7a44c0', '#b088f0'],
      WD = ['#160f26', '#30254a', '#584a80', '#9a8ac8'],
      CY = ['#1a4a6a', '#3a8ac0', '#8ad8ff', '#e8faff'];
    // 각성한 낫그늘 (머리가 위쪽)
    tex(this, 'kzb', 56, 58, 2, x => {
      const cx = 28,
        cy = 36,
        S = 0.66;
      for (const s of [-1, 1]) {
        const w = [
          [cx + s * 4 * S, cy - 2 * S],
          [cx + s * 30 * S, cy - 16 * S],
          [cx + s * 40 * S, cy + 4 * S],
          [cx + s * 22 * S, cy + 14 * S],
          [cx + s * 6 * S, cy + 8 * S]
        ];
        poly(x, w, '#4a1a5a', 0.6);
        for (let i = 0; i < 5; i++) {
          const a = w[i],
            b = w[(i + 1) % 5];
          line(x, a[0], a[1], b[0], b[1], '#ffb0e0', 0.8);
        }
        for (let k = 0; k < 4; k++)
          line(
            x,
            cx + s * 5 * S,
            cy + 2 * S,
            cx + s * (16 + k * 7) * S,
            cy + (-12 + k * 7) * S,
            '#ff9ad0',
            0.5
          );
      }
      for (const s of [-1, 1])
        poly(
          x,
          [
            [cx + s * 7 * S, cy + 12 * S],
            [cx + s * 16 * S, cy + 22 * S],
            [cx + s * 12 * S, cy + 24 * S],
            [cx + s * 5 * S, cy + 16 * S]
          ],
          KZ[1]
        );
      sell(x, cx, cy + 4 * S, 9 * S, 14 * S, KZ, '#1a0610');
      sell(x, cx, cy - 12 * S, 7 * S, 6 * S, KZ, '#1a0610');
      for (let k = 0; k < 4; k++)
        line(x, cx - 6 * S, cy + (k * 5 - 2) * S, cx + 6 * S, cy + (k * 5 - 2) * S, KZ[0], 0.6);
      for (const s of [-1, 1]) {
        const sx = cx + s * 6 * S,
          sy = cy - 9 * S,
          ex = cx + s * 17 * S,
          ey = cy - 24 * S;
        poly(
          x,
          [
            [sx - 2 * S, sy + 2 * S],
            [sx + 2 * S, sy - 2 * S],
            [ex + s * 2 * S, ey - 1 * S],
            [ex - s * 2 * S, ey + 2 * S]
          ],
          KZ[2]
        );
        const o = [];
        for (let t = 0; t <= 16; t++)
          o.push(
            bez(
              [
                [ex, ey],
                [ex + s * 14 * S, ey - 3 * S],
                [ex + s * 14 * S, ey - 17 * S],
                [ex + s * 1 * S, ey - 23 * S]
              ],
              t / 16
            )
          );
        const inn = [];
        for (let i = 0; i <= 16; i++) {
          const t = i / 16,
            w = 4.2 * S * Math.sin(Math.PI * Math.min(1, t * 1.15)) + 0.6,
            nx = o[Math.min(16, i + 1)][0] - o[Math.max(0, i - 1)][0],
            ny = o[Math.min(16, i + 1)][1] - o[Math.max(0, i - 1)][1],
            L = Math.hypot(nx, ny) || 1;
          inn.push([o[i][0] + ((s * ny) / L) * w, o[i][1] - ((s * nx) / L) * w]);
        }
        poly(x, o.concat(inn.slice().reverse()), '#ffd0e4');
        for (let i = 0; i < 16; i++) line(x, o[i][0], o[i][1], o[i + 1][0], o[i + 1][1], '#ffffff', 0.9);
        for (let i = 3; i < 15; i += 2)
          line(x, inn[i][0], inn[i][1], inn[i][0] + (cx - inn[i][0]) * 0.1, inn[i][1] + 2, '#5a1438');
      }
      for (const s of [-1, 1]) {
        const X = cx + s * 3 * S,
          Y = cy - 13 * S;
        P(x, X, Y, '#ffe066');
        P(x, X + s, Y, '#000000');
        glow(x, X, Y, 4, '#ffd040', 0.8);
        line(x, cx + s * 2 * S, cy - 17 * S, cx + s * 8 * S, cy - 28 * S, KZ[3]);
      }
      for (const [a, b, c, d] of [
        [-3, -2, 2, 8],
        [2, 8, -2, 15],
        [4, 0, 7, 6]
      ])
        line(x, cx + a * S, cy + b * S, cx + c * S, cy + d * S, '#ffe0ff');
      glow(x, cx, cy + 4 * S, 10, '#ff3fd0', 0.5);
    });
    // 각성한 땅울음 (솟은 모습 / 땅속 둔덕)
    tex(this, 'rkb', 62, 54, 2, x => {
      const cx = 31,
        cy = 34,
        S = 1.15,
        rx = 22 * S,
        ry = 14 * S;
      sell(x, cx, cy, rx, ry, RK, '#12061e');
      for (let k = -3; k <= 3; k++) {
        const y = cy + (k * ry) / 4,
          w = rx * Math.sqrt(Math.max(0, 1 - (k / 4) ** 2));
        line(x, cx - w + 2, y, cx + w - 2, y, k % 2 ? RK[0] : RK[3], 0.7);
      }
      for (let k = -5; k <= 5; k++) {
        const X = cx + (k * rx) / 6,
          Y = cy - ry * Math.sqrt(Math.max(0, 1 - (k / 6) ** 2));
        line(x, X, Y, X + k * 0.7 * S, Y - 6 * S, '#e8d8ff');
        P(x, X + k * 0.7 * S, Y - 6 * S, '#ffffff');
      }
      const my = cy + ry * 0.55;
      poly(
        x,
        [
          [cx - rx * 0.42, my],
          [cx, my - ry * 0.28],
          [cx + rx * 0.42, my],
          [cx, my + ry * 0.28]
        ],
        '#0a0210'
      );
      for (let k = -4; k <= 4; k++) {
        line(x, cx + k * rx * 0.09, my - ry * 0.2, cx + k * rx * 0.08, my - ry * 0.04, '#f4e8ff');
        line(x, cx + k * rx * 0.09, my + ry * 0.2, cx + k * rx * 0.08, my + ry * 0.04, '#f4e8ff');
      }
      glow(x, cx, my, 8, '#ff3f8a', 0.6);
      for (const s of [-1, 1]) {
        line(x, cx + s * 5 * S, cy - ry, cx + s * 8 * S, cy - ry - 11 * S, '#f0e080');
        line(x, cx + s * 6 * S, cy - ry, cx + s * 9 * S, cy - ry - 11 * S, '#d0b040');
      }
      sell(x, cx, cy - ry + 1, 2 * S, 2.5 * S, ['#801040', '#ff4f8a', '#ff8ab0', '#ffd0e0']);
    });
    tex(this, 'rkbm', 52, 26, 2, x => {
      sell(x, 26, 16, 22, 9, ['#140a20', '#24163a', '#3a2856', '#54407a'], '#08040e');
      for (let k = -4; k <= 4; k++) {
        const X = 26 + k * 4.5;
        line(
          x,
          X,
          16 - 8 * Math.sqrt(Math.max(0, 1 - (k / 5) ** 2)),
          X + k * 0.5,
          10 - 8 * Math.sqrt(Math.max(0, 1 - (k / 5) ** 2)),
          '#c8b8f0'
        );
      }
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * 6.283;
        line(x, 26, 16, 26 + Math.cos(a) * 24, 16 + Math.sin(a) * 10, '#000000', 0.5);
      }
    });
    // 결정 여왕 (해파리 모양 치마 + 결정 왕관)
    tex(this, 'qnb', 58, 72, 2, x => {
      const cx = 29,
        cy = 32,
        QP = ['#2a0c40', '#5a1c7a', '#9a3cc0', '#e08aff'];
      for (let k = -5; k <= 5; k++) {
        const x0 = cx + k * 3.2,
          y0 = cy + 10,
          L = 18 + ((k * 7 + 11) % 9);
        let X = x0,
          Y = y0;
        for (let t = 0; t < L; t++) {
          X = x0 + Math.sin(t * 0.35 + k) * 1.5 + k * t * 0.05;
          Y = y0 + t;
          P(x, X, Y, t < L * 0.7 ? QP[2] : QP[3]);
          P(x, X + 1, Y, QP[1], 0.8);
        }
        P(x, X, Y + 1, '#ffe0ff');
        glow(x, X, Y, 3, '#ff6af0', 0.6);
      }
      for (let y = cy - 2; y < cy + 12; y++) {
        const k = Math.max(0, (y - (cy - 2)) / 14),
          w = 10 + 11 * Math.pow(k, 0.8);
        for (let i = Math.round(cx - w); i <= Math.round(cx + w); i++) {
          const t = Math.abs(i - cx) / w;
          P(x, i, y, t > 0.9 ? QP[3] : (i + y) % 7 == 0 ? QP[2] : t > 0.55 ? QP[1] : QP[2]);
        }
      }
      for (let k = -4; k <= 4; k++) line(x, cx + k * 2.4, cy, cx + k * 4.6, cy + 11, QP[0], 0.6);
      sell(x, cx, cy - 8, 9, 9, QN, '#12041e');
      for (const s of [-1, 1]) {
        P(x, cx + s * 4, cy - 9, '#ffe066');
        P(x, cx + s * 4 - s, cy - 9, '#000000');
        glow(x, cx + s * 4, cy - 9, 4, '#ffd040', 0.8);
      }
      line(x, cx, cy - 6, cx, cy - 2, '#12041e');
      for (let k = 0; k < 7; k++) {
        const dx = -12 + k * 4,
          h = 10 + (k % 2) * 5,
          a = (k - 3) * 0.12;
        for (let t = 0; t < h; t++) {
          const X = cx + dx + Math.sin(a) * t,
            Y = cy - 15 + Math.abs(dx) * 0.3 - t;
          P(x, X, Y, t > h - 3 ? '#ffd0ff' : '#c060f0');
          if (t < h * 0.5) P(x, X + 1, Y, '#8a30c0');
        }
        glow(x, cx + dx + Math.sin(a) * h, cy - 15 + Math.abs(dx) * 0.3 - h, 4, '#e080ff', 0.7);
      }
    });
    tex(this, 'qcr', 10, 14, 2, x => {
      poly(
        x,
        [
          [5, 0],
          [10, 6],
          [5, 14],
          [0, 6]
        ],
        CY[1]
      );
      poly(
        x,
        [
          [5, 0],
          [10, 6],
          [5, 7]
        ],
        CY[2]
      );
      poly(
        x,
        [
          [5, 1],
          [7, 5],
          [5, 6]
        ],
        CY[3]
      );
      line(x, 5, 0, 5, 14, CY[0], 0.5);
    });
    tex(this, 'qsp', 14, 6, 2, x => {
      poly(
        x,
        [
          [0, 1],
          [14, 3],
          [0, 5]
        ],
        '#e080ff'
      );
      line(x, 1, 3, 13, 3, '#fff0ff');
      P(x, 0, 3, '#7a2a9a');
    });
    // 각성한 감시자 (머리가 오른쪽)
    tex(this, 'wdb', 90, 54, 2, x => {
      const cx = 40,
        cy = 27,
        S = 1,
        n = 7;
      for (let i = n - 1; i >= 0; i--) {
        const u = (i - n / 2) * 7 * S,
          r = (13 - Math.abs(i - 3) * 1.2) * S,
          X = cx - u;
        for (const t of [-1, 1]) {
          line(x, X, cy + t * (r + 1), X - 2, cy + t * (r + 6), '#9a8ac8');
          P(x, X - 2, cy + t * (r + 6), '#e0d8ff');
        }
        sell(x, X, cy, 4.8 * S, r, WD, '#0a0614');
        line(x, X + 3, cy - r + 2, X + 3, cy + r - 2, '#0a0614', 0.7);
      }
      const hx = cx + (n / 2) * 7 * S;
      sell(x, hx, cy, 6, 10, ['#0a0614', '#2a1c40', '#4a3a70', '#8a78b8'], '#05030a');
      for (const t of [-1, 1]) line(x, hx + 6, cy + t * 6, hx + 12, cy + t * 2, '#e0d8ff');
      for (let k = 0; k < 3; k++) {
        const ly = cy + (k - 1) * 6;
        sell(x, hx + 3, ly, 2.6, 2.6, ['#3a1408', '#c05a10', '#ffa040', '#fff0c0']);
        glow(x, hx + 3, ly, 6, '#ff8a20', 0.8);
      }
      for (const t of [-1, 1]) {
        const X = cx - (n / 2) * 7 * S - 4,
          Y = cy + t * 4;
        sell(x, X, Y, 1.6, 1.6, ['#806010', '#ffd040', '#fff4a0', '#ffffff']);
        glow(x, X, Y, 5, '#ffe060', 0.8);
      }
    });
  }
  // 풀숲 가까이인지
  mbBushNear(x, y, R) {
    return (this.cur.zn || []).some(
      z => z[2] == 2 && Math.hypot((z[0] + 0.5) * C.T - x, (z[1] + 0.5) * C.T - y) < R
    );
  }
  // 보스용 시야 확인(촘촘하게)
  mbLos(x1, y1, x2, y2) {
    const n = Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 8);
    for (let i = 1; i < n; i++)
      if (this.blk(x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n, 24)) return false;
    return true;
  }
  // ----- 퀘스트 -----
  mqStart(k) {
    if (this.mq || this.boss || this.over) return;
    this.mq = { k, st: 'open', room: this.cur, x: null, y: null };
    this.mqRift(this.cur);
    const Q = MBQ[k];
    if (this.mqC) this.mqC.destroy();
    const c = (this.mqC = this.add
      .text(
        400,
        150,
        '★ 특수 퀘스트 — ' +
          Q.q +
          '\n' +
          LN[k] +
          ' 3단계에 이르자 둥지에 균열이 열렸다\n' +
          Q.d +
          '\n균열 위에 1초 머물면 들어간다 · 이기면 특수 스킬 「' +
          Q.s +
          '」',
        ST({
          fontSize: '12px',
          align: 'center',
          color: '#ffe9a8',
          backgroundColor: '#241c38',
          padding: { x: 12, y: 8 },
          lineSpacing: 3
        })
      )
      .setOrigin(0.5)
      .setDepth(64));
    this.tweens.add({
      targets: c,
      alpha: 0,
      delay: 6500,
      duration: 600,
      onComplete: () => {
        c.destroy();
        if (this.mqC === c) this.mqC = null;
      }
    });
    this.cameras.main.flash(300, 200, 140, 255);
  }
  // 특수 퀘스트 균열 표시
  mqRift(a) {
    const Q = this.mq;
    if (!Q || Q.st != 'open' || a !== Q.room) return;
    if (Q.x == null) {
      let best = null,
        bd = 1e9;
      for (let y = 80; y <= 280; y += 20)
        for (let x = 100; x <= 700; x += 20) {
          if (
            this.blk(x, y, 34) ||
            (a.zn || []).some(
              z => Math.abs((z[0] + 0.5) * C.T - x) < 40 && Math.abs((z[1] + 0.5) * C.T - y) < 40
            )
          )
            continue;
          const d = Math.hypot(x - 400, y - 150) + (Math.hypot(x - 636, y - 296) < 90 ? 500 : 0);
          if (d < bd) {
            bd = d;
            best = [x, y];
          }
        }
      Q.x = best ? best[0] : 400;
      Q.y = best ? best[1] : 150;
    }
    const g = this.add.image(Q.x, Q.y, 'wglow').setDepth(0.8).setTint(LCN[Q.k]).setAlpha(0.7).setScale(0.9),
      im = this.add.image(Q.x, Q.y, 'rift').setDepth(5.5).setScale(1.25).setTint(LCN[Q.k]),
      t = this.add
        .text(
          Q.x,
          Q.y + 40,
          '★ 특수 퀘스트 · 1초 머물기',
          ST({ fontSize: '12px', fontStyle: 'bold', color: '#ffe9a8' })
        )
        .setOrigin(0.5)
        .setDepth(45);
    this.dec.push(g, im, t);
    this.tweens.add({
      targets: im,
      scaleX: { from: 1.1, to: 1.4 },
      duration: 700,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut'
    });
    this.tweens.add({ targets: t, alpha: { from: 0.5, to: 1 }, duration: 700, yoyo: true, repeat: -1 });
  }
  // ----- 중간 보스 방 -----
  mbEnter() {
    const k = this.mq.k,
      p = this.pl,
      Q = MBQ[k];
    this.mbTex();
    this.mb30Tex();
    this.gdkTex();
    this.obsNTex();
    v120Tex(this);
    for (const kk of ['kzb', 'rkb', 'qnb', 'wdb', 'hcr', 'atl', 'obs', 'gdk']) this.seenM[kk] = 1;
    if (this.mqC) {
      this.mqC.destroy();
      this.mqC = null;
    }
    if (this.rec) this.rec.mb = { nm: Q.b, t0: this.time.now, dt: null };
    this.mbRet = {
      lv: this.lv,
      room: this.cur,
      x: this.mq.x,
      y: Math.min(300, this.mq.y + 50),
      t0: this.time.now
    };
    this.lv.rooms.forEach(m => {
      m.food.forEach(f => {
        if (f.spr) {
          f.spr.destroy();
          f.spr = null;
        }
      });
      m.en.forEach(e => {
        for (const kk of ['spr', 'lvT', 'ring', 'mk', 'lsh'])
          if (e[kk]) {
            e[kk].destroy();
            e[kk] = null;
          }
        if (e.aim) {
          e.aim.forEach(r => r.destroy());
          e.aim = null;
        }
      });
    });
    (this.prj || []).forEach(q => q.o.destroy());
    this.prj = [];
    this.tel = [];
    (this.mbb || []).forEach(q => q.o.destroy());
    this.mbb = [];
    const room = {
      r: 0,
      c: 0,
      d: { N: 0, S: 0, W: 0, E: 0 },
      ct: {},
      hp: {},
      obs: [],
      zn: [],
      food: [],
      en: [],
      seen: 1,
      tr: 'mb' + k,
      dd: 5
    };
    for (const [c, r] of [
      [2, 2],
      [17, 2],
      [2, 6],
      [17, 6]
    ])
      room.food.push({ t: 's', c, r, p: 0, on: 1 });
    const plv = this.plv,
      lv = Math.min(18, plv + 2),
      df = 1 + 0.06 * (lv - 1),
      E = (kk, x, y, mh, o) =>
        Object.assign(
          { k: kk, x, y, on: 1, mh, hp: mh, lv, df, mb: 1, st: 'intro', cd: 1, tm: 0, gone: 0 },
          o || {}
        );
    if (k == 'p')
      room.en.push(
        E('hcr', 400, 160, Math.round((380 + 42 * plv) * HCR_HPM), {
          br: 44,
          nm: '허기의 왕관',
          bi: 0,
          gone: 1
        })
      );
    if (k == 'c')
      room.en.push(
        E('gdk', 400, 150, Math.round((490 + 56 * plv) * GDK_HPM), {
          br: 46,
          nm: '정동 집게왕',
          bi: 0,
          gone: 0
        })
      );
    if (k == 'v')
      room.en.push(
        E('obs', 400, 116, Math.round((460 + 50 * plv) * OBS_HPM), {
          br: 44,
          nm: '틈 너머의 관찰자',
          bi: 0,
          gone: 1
        })
      );
    this.lv = { rooms: [room], start: room, exit: null, at: () => null };
    this.mbOn = k;
    this.mbRO = 0;
    this.mbT = 0;
    p.setPosition(400, 300);
    p.setVelocity(0, 0);
    this.vx = this.vy = this.jx = this.jy = 0;
    this.ang = -Math.PI / 2;
    this.sp.forEach((q, i) => {
      q.x = 400;
      q.y = 304 + 7 * (i + 1);
    });
    this.inv = 2;
    this.en = Math.min(this.emax, Math.max(this.en + 30, this.emax * 0.75));
    this.enter(room);
    if (this.rlb) {
      this.rlb.destroy();
      this.rlb = null;
    }
    if (!this.telG) {
      this.telG = this.add.graphics().setDepth(1.55);
    }
    if (k == 'c')
      for (const [x, y, f] of [
        [60, 300, 0],
        [740, 300, 1],
        [52, 120, 1],
        [748, 130, 0],
        [150, 336, 0],
        [650, 338, 1],
        [300, 60, 1],
        [500, 58, 0]
      ])
        this.dec.push(
          this.add
            .image(x, y, this.textures.exists('gvE1') ? 'gvE' + (1 + f) : 'gdkP')
            .setOrigin(0.5, 1)
            .setDepth(2)
            .setFlipX(!!f)
            .setScale(0.55 + 0.1 * f)
            .setAlpha(0.75)
            .setTint(0xb8a8ff)
        );
    const m = room.en[0],
      S = m.spr;
    this[m.k + 'AI'](m, 0, p);
    S.setAlpha(0).setScale(0.3);
    const ov = this.add.rectangle(400, 180, 800, 360, 0x000000, 1).setDepth(150),
      t1 = this.add
        .text(
          400,
          128,
          '★ 특수 퀘스트 — ' + Q.q,
          ST({ fontSize: '13px', fontStyle: 'bold', color: '#ffe9a8' })
        )
        .setOrigin(0.5)
        .setDepth(151)
        .setAlpha(0),
      t2 = this.add
        .text(400, 156, Q.b, ST({ fontSize: '26px', fontStyle: 'bold', color: LCS[k] }))
        .setOrigin(0.5)
        .setDepth(151)
        .setAlpha(0),
      t3 = this.add
        .text(
          400,
          188,
          Q.d,
          ST({ fontSize: '12px', color: '#d8cceb', align: 'center', wordWrap: { width: 560 } })
        )
        .setOrigin(0.5, 0)
        .setDepth(151)
        .setAlpha(0);
    let boom = 0;
    this.cineStart(
      4.7,
      t => {
        ov.setAlpha(Math.max(0, 1 - t / 0.8));
        if (t > 0.9 && !boom) {
          boom = 1;
          this.tweens.add({ targets: S, alpha: 1, scale: 1, duration: 700, ease: 'Back.out' });
          this.cameras.main.shake(600, 0.01);
          for (let i = 0; i < 18; i++) {
            const a = (i / 18) * 6.283,
              b = this.add.circle(m.x, m.y, 3, LCN[k], 0.9).setDepth(12);
            this.tweens.add({
              targets: b,
              x: m.x + Math.cos(a) * 120,
              y: m.y + Math.sin(a) * 60,
              alpha: 0,
              duration: 700,
              onComplete: () => b.destroy()
            });
          }
        }
        const ta = t < 1.4 ? 0 : t < 1.8 ? (t - 1.4) / 0.4 : t < 4.2 ? 1 : Math.max(0, 1 - (t - 4.2) / 0.5);
        t1.setAlpha(ta);
        t2.setAlpha(ta);
        t3.setAlpha(ta);
      },
      () => {
        ov.destroy();
        t1.destroy();
        t2.destroy();
        t3.destroy();
        S.setAlpha(1).setScale(1);
        m.st = k == 'p' ? 'crown' : k == 'c' ? 'idle' : 'watch';
        m.cd = 1;
        m.flc = this.time.now + 6000;
      }
    );
  }
  // 중간 보스 방에서 원래 방으로 돌아가기
  mbReturn() {
    const R = this.mbRet,
      p = this.pl;
    if (!R) return;
    this.mbRet = null;
    this.mbOn = null;
    this.mbRO = 0;
    this.lv.rooms.forEach(m => {
      m.food.forEach(f => {
        if (f.spr) {
          f.spr.destroy();
          f.spr = null;
        }
      });
      m.en.forEach(e => {
        for (const kk of ['spr', 'lvT', 'ring', 'mk', 'lsh', 'g', 'nmT'])
          if (e[kk]) {
            e[kk].destroy();
            e[kk] = null;
          }
      });
    });
    this.tel = [];
    (this.mbb || []).forEach(q => q.o.destroy());
    this.mbb = [];
    if (this.telG) this.telG.clear();
    this.lv = R.lv;
    this.zt0 += this.time.now - R.t0;
    p.setPosition(R.x, R.y);
    p.setVelocity(0, 0);
    this.vx = this.vy = this.jx = this.jy = 0;
    this.sp.forEach((q, i) => {
      q.x = R.x;
      q.y = R.y + 4 + 7 * (i + 1);
    });
    this.inv = 1.5;
    this.enter(R.room);
    const ov = this.add.rectangle(400, 180, 800, 360, 0xffffff, 0.8).setDepth(150);
    this.tweens.add({ targets: ov, alpha: 0, duration: 700, onComplete: () => ov.destroy() });
  }
  // 중간 보스 체력바
  mbBar(g, m) {
    const i = m.bi || 0,
      y = 6 + i * 24,
      r = Math.max(0, m.hp / m.mh);
    g.fillStyle(0x0d0818, 0.75).fillRoundedRect(296, y, 208, 22, 5);
    g.fillStyle(0x3a2f57).fillRect(302, y + 14, 196, 5);
    g.fillStyle(
      m.k == 'atl' || m.k == 'gdk'
        ? 0x9fd8ff
        : m.k == 'obs'
          ? 0xc8a8ff
          : m.k == 'rkb'
            ? 0xc070ff
            : m.k == 'qnb'
              ? 0x9fd8ff
              : m.k == 'wdb'
                ? 0xff9a4a
                : 0xff7a9a
    ).fillRect(302, y + 14, 196 * r, 5);
    if (m.k == 'qnb' && m.pl) {
      const n = m.pl.filter(q => q.on).length;
      for (let j = 0; j < 6; j++) g.fillStyle(j < n ? 0x8ad8ff : 0x2a3a4a).fillRect(470 + j * 5, y + 3, 4, 7);
    }
    if (!m.nmT)
      m.nmT = this.add
        .text(400, y + 7, m.nm, ST({ fontSize: '12px', fontStyle: 'bold', color: '#ffe9f4' }))
        .setOrigin(0.5)
        .setDepth(61);
    m.nmT.setVisible(!this.cine).setPosition(400, y + 7);
  }
  // 중간 보스 피해 배율(갑주·공중 등)
  mbMul(m, bt) {
    if (m.k == 'gdk' && m.air) {
      const nw = this.time.now;
      if (!(m.wkT > nw)) {
        m.wkT = nw + 1400;
        this.dtx(m.x, 90, '천장에 매달려 있다 — 그림자를 피할 것', '#c8b0ff');
      }
      return 0;
    }
    if (MBCAR[m.k]) {
      if (m.st == 'stun') return CAR_STUN;
      const now = this.time.now;
      if (!(m.wkT > now)) {
        m.wkT = now + 1400;
        this.dtx(m.x, m.y - 62, '갑주가 막는다 — 수정으로 막아 기절시킬 것', '#9fd8ff');
      }
      return CAR_BASE;
    }
    if (m.gone) {
      if (m.k == 'obs' && m.ph == 2 && m.st != 'rev' && !(m.wkT > this.time.now)) {
        m.wkT = this.time.now + 1400;
        this.dtx(m.x, m.y - 70, '단단한 껍데기 — 숨은 동안은 물 수 없다', '#c8a8ff');
      }
      return 0;
    }
    if (m.k == 'hcr') return 1.25;
    if (m.k == 'atl') return 1;
    if (m.k == 'obs') {
      const nw = this.time.now;
      if (m.ph != 2) {
        if (bt) return 1.6;
        if (!(m.wkT > nw)) {
          m.wkT = nw + 1600;
          this.dtx(m.x, m.y - 56, '날아오는 건 다 본다 — 가까이서 물 것', '#ffb070');
        }
        return 0.25;
      }
      if (!bt) return m.st == 'stun' ? 2.3 : 1.7;
      if (m.st == 'stun') return 1.4;
      if (m.st == 'grab') return 1.1;
      if (!(m.wkT > this.time.now)) {
        m.wkT = this.time.now + 1600;
        this.dtx(m.x, m.y - 70, '껍데기가 단단하다 — 멀리서 구체로 눈을 노릴 것', '#c8a8ff');
      }
      return 0.3;
    }
    const now = this.time.now,
      p = this.pl;
    if (m.k == 'kzb') return m.st == 'rest' ? 1.35 : 1;
    if (m.k == 'qnb') {
      if (m.pl && m.pl.some(q => q.on)) {
        if (!(m.wkT > now)) {
          m.wkT = now + 900;
          this.dtx(m.x, m.y - 50, '결정 갑옷이 막는다 — 가시를 되받아칠 것', '#9fd8ff');
        }
        return 0.12;
      }
      return m.ex > 0 ? 1.35 : 1;
    }
    if (m.k == 'wdb') {
      const df = Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(p.y - m.y, p.x - m.x) - m.fa));
      if (m.st == 'cool') return df > 1.9 ? 1.8 : 1.3;
      if (df > 1.9) {
        if (!(m.wkT > now)) {
          m.wkT = now + 600;
          this.dtx(m.x, m.y - 44, '약점!', '#ffb070');
        }
        return 1.5;
      }
      if (df < 0.9) {
        if (!(m.wkT > now)) {
          m.wkT = now + 900;
          this.dtx(m.x, m.y - 44, '단단한 앞껍질', '#a0a0b8');
        }
        return 0.3;
      }
      return 1;
    }
    return 1;
  }
  // 중간 보스 쓰러짐: 보상·귀환문
  mbDie(m) {
    if (!m.on) return;
    m.on = 0;
    m.gone = 1;
    this.kc = (this.kc || 0) + 1;
    const x = m.x,
      y = m.y,
      s = m.spr;
    m.spr = null;
    if (m.g) {
      m.g.destroy();
      m.g = null;
    }
    if (m.gb) {
      m.gb.destroy();
      m.gb = null;
    }
    if (m.ball) {
      m.ball.o.destroy();
      m.ball = null;
    }
    this.gkb = null;
    m.latch = 0;
    if (m.nmT) {
      m.nmT.destroy();
      m.nmT = null;
    }
    if (m.lvT) {
      m.lvT.destroy();
      m.lvT = null;
    }
    if (m.pl)
      m.pl.forEach(q => {
        if (q.o) {
          q.o.destroy();
          q.o = null;
        }
        q.on = 0;
      });
    this.tel = this.tel.filter(q => q.m !== m);
    for (const kk of ['jw', 'po', 'cs', 'rg', 'pt', 'ey', 'eggs', 'kids', 'lt', 'bub'])
      if (m[kk])
        m[kk].forEach(q => {
          if (q.o) q.o.destroy();
          if (q.oe) q.oe.destroy();
        });
    for (const kk of ['rf', 'pu', 'lag', 'N'])
      if (m[kk]) {
        m[kk].destroy();
        m[kk] = null;
      }
    this.emPull = null;
    if (s) {
      s.setTintFill(0xffffff);
      this.tweens.add({ targets: s, alpha: 0, scale: 1.4, duration: 900, onComplete: () => s.destroy() });
    }
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * 6.283,
        b = this.add
          .circle(x, y, 2 + Math.random() * 2, i % 2 ? 0xffffff : LCN[this.mbOn || 'v'], 0.9)
          .setDepth(12);
      this.tweens.add({
        targets: b,
        x: x + Math.cos(a) * (60 + Math.random() * 80),
        y: y + Math.sin(a) * (40 + Math.random() * 50),
        alpha: 0,
        duration: 900,
        onComplete: () => b.destroy()
      });
    }
    this.cameras.main.shake(400, 0.008);
    this.gainXp(m.k == 'rkb' ? 50 : 120);
    this.en = Math.min(this.emax, this.en + 25);
    this.dtx(x, y - 40, m.nm + ' 처치', '#ffe066');
    if (m.k == 'kzb' && !m.rk) {
      m.rk = 1;
      this.mbRek();
    }
    if (!this.cur.en.some(e => e.on && e.mb))
      this.time.delayedCall(900, () => {
        if (!this.over) this.mbWin();
      });
  }
  // 중간 보스 승리 처리(기록·스킬)
  mbWin() {
    const k = this.mbOn;
    if (!k || this.mbRO) return;
    this.mbRO = 1;
    if (this.rec && this.rec.mb) this.rec.mb.dt = Math.round((this.time.now - this.rec.mb.t0) / 1000);
    this.mq.st = 'done';
    this.skl = k;
    this.skCd = 0;
    this.ess(2);
    this.en = this.emax;
    (this.mbb || []).forEach(q => q.o.destroy());
    this.mbb = [];
    this.tel = [];
    const Q = MBQ[k],
      c = this.add
        .text(
          400,
          120,
          '특수 퀘스트 완료!\n특수 스킬 「' +
            Q.s +
            '」을 얻었다\n' +
            Q.sd +
            '\n' +
            { touch: '오른쪽 위 작은 스킬 버튼', pad: 'Y 버튼', kb: 'E 키 · 오른쪽 스킬 버튼' }[this.inMode()] +
            '으로 쓴다',
          ST({
            fontSize: '13px',
            align: 'center',
            color: '#ffe9a8',
            backgroundColor: '#241c38',
            padding: { x: 14, y: 9 },
            lineSpacing: 4
          })
        )
        .setOrigin(0.5)
        .setDepth(64);
    this.tweens.add({ targets: c, alpha: 0, delay: 6500, duration: 600, onComplete: () => c.destroy() });
    this.cameras.main.flash(400, 255, 240, 200);
    const pt = this.add.image(400, 200, 'portal').setDepth(3).setTint(LCN[k]),
      lt = this.add
        .text(400, 240, '1초 머물면 돌아간다', ST({ fontSize: '12px', color: '#ffe9a8', fontStyle: 'bold' }))
        .setOrigin(0.5)
        .setDepth(45);
    this.dec.push(pt, lt);
    this.tweens.add({ targets: pt, scale: { from: 0.9, to: 1.15 }, duration: 700, yoyo: true, repeat: -1 });
  }
  // ----- 예고 (원 · 선 · 부채꼴) -----
  telAdd(o) {
    o.t0 = o.t;
    this.tel.push(o);
    return o;
  }
  // 예고 영역 안인지(원·선)
  telIn(q, x, y) {
    if (q.k == 'c') return ((x - q.x) / q.r) ** 2 + ((y - q.y) / (q.r * (q.sy || 1))) ** 2 < 1;
    if (q.k == 'l') {
      const ux = q.x2 - q.x,
        uy = q.y2 - q.y,
        L = Math.hypot(ux, uy) || 1,
        t = ((x - q.x) * ux + (y - q.y) * uy) / (L * L),
        n = Math.abs((x - q.x) * uy - (y - q.y) * ux) / L;
      return t > -0.04 && t < 1.04 && n < q.w / 2 + 6;
    }
    if (q.k == 's') {
      const d = Math.hypot(x - q.x, y - q.y);
      return d < q.r + 6 && Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(y - q.y, x - q.x) - q.a)) < q.h;
    }
    if (q.k == 'b') {
      const r = Math.hypot((x - q.x) / q.rx, (y - q.y) / q.ry);
      return r > 0.96 && r < q.k2;
    }
    return false;
  }
  // 고리 예고 점 목록
  ringPts(q, f) {
    const A = [],
      B = [];
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * 6.283;
      A.push({ x: q.x + Math.cos(a) * q.rx * f, y: q.y + Math.sin(a) * q.ry * f });
      B.push({ x: q.x + Math.cos(-a) * q.rx, y: q.y + Math.sin(-a) * q.ry });
    }
    return A.concat(B);
  }
  // 공격 예고 그리기·발동
  telU(dt) {
    const g = this.telG;
    if (!g) return;
    g.clear();
    if (!this.tel || !this.tel.length) return;
    const p = this.pl,
      now = this.time.now;
    for (const q of this.tel) {
      q.t -= dt;
      const k = Math.max(0, Math.min(1, 1 - q.t / q.t0)),
        col = q.col || 0xff3b4f,
        pu = 0.5 + 0.5 * Math.sin(now / 55);
      if (q.k == 'c') {
        const ry = q.r * (q.sy || 1);
        g.fillStyle(col, 0.1 + 0.14 * k).fillEllipse(q.x, q.y, q.r * 2, ry * 2);
        g.lineStyle(2, 0xff5a7a, 0.9).strokeEllipse(q.x, q.y, q.r * 2, ry * 2);
        g.lineStyle(1.5, 0xffffff, 0.55).strokeEllipse(q.x, q.y, q.r * 2 * k, ry * 2 * k);
      } else if (q.k == 'l') {
        g.lineStyle(q.w, col, 0.1 + 0.16 * k + (k > 0.7 ? 0.1 * pu : 0)).lineBetween(q.x, q.y, q.x2, q.y2);
        g.lineStyle(2, 0xff5a7a, 0.9).lineBetween(q.x, q.y, q.x2, q.y2);
      } else if (q.k == 'b') {
        g.fillStyle(col, 0.1 + 0.14 * k).fillPoints(this.ringPts(q, q.k2), true);
        g.lineStyle(2, 0xff5a7a, 0.9).strokeEllipse(q.x, q.y, q.rx * 2 * q.k2, q.ry * 2 * q.k2);
        g.lineStyle(1.5, 0xffffff, 0.5).strokeEllipse(
          q.x,
          q.y,
          q.rx * 2 * (1 + (q.k2 - 1) * k),
          q.ry * 2 * (1 + (q.k2 - 1) * k)
        );
      } else if (q.k == 's') {
        g.fillStyle(col, 0.1 + 0.16 * k)
          .slice(q.x, q.y, q.r, q.a - q.h, q.a + q.h, false)
          .fillPath();
        g.lineStyle(2, 0xff5a7a, 0.9)
          .beginPath()
          .arc(q.x, q.y, q.r, q.a - q.h, q.a + q.h, false)
          .strokePath();
        g.lineStyle(1.5, 0xffffff, 0.5)
          .beginPath()
          .arc(q.x, q.y, q.r * k, q.a - q.h, q.a + q.h, false)
          .strokePath();
      }
      if (q.t <= 0 && !q.done) {
        q.done = 1;
        if (q.dmg && this.telIn(q, p.x, p.y)) {
          this.hurt(q.dmg, q.src, q.m);
          if (q.hit && !(q.m && !q.m.on)) q.hit(q);
        }
        if (q.on && !(q.m && !q.m.on))
          try {
            q.on(q);
          } catch (e) {
            vpErr(e, 'tel.on');
          }
        if (q.fx !== 0) {
          const f = this.add.graphics().setDepth(12);
          if (q.k == 'c') f.fillStyle(0xffffff, 0.45).fillEllipse(q.x, q.y, q.r * 2, q.r * 2 * (q.sy || 1));
          else if (q.k == 'l') f.lineStyle(q.w * 0.7, 0xffffff, 0.6).lineBetween(q.x, q.y, q.x2, q.y2);
          else if (q.k == 'b') f.fillStyle(0xffffff, 0.35).fillPoints(this.ringPts(q, q.k2), true);
          else
            f.fillStyle(0xffffff, 0.4)
              .slice(q.x, q.y, q.r, q.a - q.h, q.a + q.h, false)
              .fillPath();
          this.tweens.add({ targets: f, alpha: 0, duration: 260, onComplete: () => f.destroy() });
        }
      }
    }
    this.tel = this.tel.filter(q => !q.done);
  }
  // 중간 보스 탄 이동·명중
  mbbU(dt, p) {
    if (!this.mbb || !this.mbb.length) return;
    const qn = this.cur.en.find(e => e.on && e.k == 'qnb');
    for (const q of this.mbb) {
      q.t -= dt;
      if (q.ref && qn) {
        const tg = (qn.pl || [])
            .filter(o => o.on)
            .sort((a, b) => Math.hypot(a.x - q.x, a.y - q.y) - Math.hypot(b.x - q.x, b.y - q.y))[0] || {
            x: qn.x,
            y: qn.y,
            body: 1
          },
          a = Math.atan2(tg.y - q.y, tg.x - q.x),
          v = 330;
        q.vx = Math.cos(a) * v;
        q.vy = Math.sin(a) * v;
        if (Math.hypot(tg.x - q.x, tg.y - q.y) < 16) {
          q.t = 0;
          if (tg.body) {
            this.dmgM(qn, 24 * (qn.ex > 0 ? 1.5 : 1), 1);
            this.dtx(qn.x, qn.y - 40, '되받아친 가시!', '#9fd8ff');
          } else this.qnBreak(qn, tg);
        }
      }
      if (q.av) {
        const qa = Math.atan2(q.vy, q.vx) + q.av * dt,
          qv = Math.hypot(q.vx, q.vy);
        q.vx = Math.cos(qa) * qv;
        q.vy = Math.sin(qa) * qv;
      }
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      q.o.setPosition(q.x, q.y).setRotation(Math.atan2(q.vy, q.vx));
      if (!q.ref && Math.hypot(p.x - q.x, p.y - q.y) < 12) {
        this.hurt(q.dmg, q.src, q.m);
        q.t = 0;
      }
      if (q.x < 30 || q.x > 770 || q.y < 30 || q.y > 330 || (!q.ref && this.blk(q.x, q.y, 16))) q.t = 0;
      if (q.t <= 0) q.o.destroy();
    }
    this.mbb = this.mbb.filter(q => q.t > 0);
  }
  // 중간 보스 탄 쏘기
  mbShot(x, y, a, v, dmg, src, m, tx) {
    const o = this.add
      .image(x, y, tx || 'qsp')
      .setDepth(11)
      .setRotation(a);
    if (tx == 'emo') o.setTint(0xff7ab8);
    const q = { o, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 3, dmg, src, m, k: tx || 'spk' };
    this.mbb.push(q);
    return q;
  }
  // (옛 v29) 카직스가 쓰러지면 렉사이 등장 — kzb가 없어 실행 안 됨
  mbRek() {
    const p = this.pl,
      x = p.x < 400 ? 680 : 120,
      y = 250,
      kz = this.cur.en.find(e => e.k == 'kzb'),
      mh = Math.round((kz ? kz.mh : 500) * 0.4),
      lv = kz ? kz.lv : this.plv + 2;
    const e = {
      k: 'rkb',
      x,
      y,
      on: 1,
      mh,
      hp: mh,
      lv,
      df: 1 + 0.06 * (lv - 1),
      mb: 1,
      st: 'under',
      cd: 1.5,
      tm: 2,
      gone: 1,
      br: 34,
      nm: '각성한 땅울음',
      bi: 1
    };
    this.cur.en.push(e);
    this.mkSpr(e);
    this.cameras.main.shake(700, 0.012);
    const t = this.add
      .text(
        400,
        96,
        '땅이 울린다 — 각성한 땅울음이 굴을 파고 다가온다',
        ST({
          fontSize: '14px',
          fontStyle: 'bold',
          color: '#c8a8ff',
          backgroundColor: '#241c38',
          padding: { x: 10, y: 5 }
        })
      )
      .setOrigin(0.5)
      .setDepth(64);
    this.tweens.add({ targets: t, alpha: 0, delay: 2600, duration: 500, onComplete: () => t.destroy() });
  }
  // 중간 보스 방 매 프레임(예고·탄·스킬)
  mbU(dt, p) {
    this.telU(dt);
    this.mbbU(dt, p);
    this.skU(dt);
    if (Phaser.Input.Keyboard.JustDown(this.k.E)) this.skUse();
    const Q = this.mq;
    if (Q && Q.st == 'open' && this.cur === Q.room && Q.x != null && !this.mbOn) {
      if (Math.hypot(p.x - Q.x, p.y - Q.y) < 28) {
        this.mqW = (this.mqW || 0) + dt;
        if (this.mqW >= 1) {
          this.mqW = 0;
          this.mbEnter();
          return;
        }
      } else this.mqW = 0;
    }
    if (this.mbOn) {
      this.mbT += dt;
      const f = this.cur.food;
      this.mbF = (this.mbF ?? 10) - dt;
      if (this.mbF <= 0) {
        this.mbF = 12;
        if (f.filter(q => q.on).length < 4)
          for (let i = 0; i < 2; i++) {
            const [cx, cy] = pick([
                [90, 80],
                [710, 80],
                [90, 290],
                [710, 290]
              ]),
              q = {
                t: 's',
                x: cx + (Math.random() - 0.5) * 20,
                y: cy + (Math.random() - 0.5) * 14,
                c: -1,
                r: -1,
                p: 0,
                on: 1
              };
            q.spr = this.add.image(q.x, q.y, this.fTex(q)).setDepth(5);
            f.push(q);
          }
      }
      if (this.mbRO) {
        if (Math.hypot(p.x - 400, p.y - 200) < 30) {
          this.mbRT = (this.mbRT || 0) + dt;
          if (this.mbRT >= 1) {
            this.mbRT = 0;
            this.mbReturn();
          }
        } else this.mbRT = 0;
      }
    }
  }
  // ===== v30: 중간 보스 교체 (허기의 왕관 · 숨 쉬는 산호 환초 · 틈 너머의 관찰자) =====
  mb30Tex() {
    this.emTex();
    if (this.textures.exists('hcrH')) return;
    const BAY = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5]
    ];
    let sd = 4242;
    const R = () => {
      sd = (sd * 16807) % 2147483647;
      return sd / 2147483647;
    };
    const P = (x, X, Y, c, a) => {
      x.globalAlpha = a ?? 1;
      x.fillStyle = c;
      x.fillRect(Math.round(X), Math.round(Y), 1, 1);
      x.globalAlpha = 1;
    };
    const sell = (x, cx, cy, rx, ry, pal, ol) => {
      const pts = [];
      for (let y = Math.floor(cy - ry) - 1; y <= cy + ry + 1; y++)
        for (let i = Math.floor(cx - rx) - 1; i <= cx + rx + 1; i++) {
          const nx = (i + 0.5 - cx) / rx,
            ny = (y + 0.5 - cy) / ry,
            d = nx * nx + ny * ny;
          if (d <= 1) {
            const v = (nx * 0.55 + ny * 0.83) * 0.55 + Math.sqrt(1 - d) * 0.55,
              t = v + (BAY[((y % 4) + 4) % 4][((i % 4) + 4) % 4] / 16 - 0.5) * 0.18;
            pts.push([i, y, pal[t < 0.12 ? 0 : t < 0.45 ? 1 : t < 0.78 ? 2 : 3]]);
          }
        }
      if (ol) {
        const S = new Set(pts.map(q => q[0] + ',' + q[1]));
        for (const [i, y] of pts)
          for (const [u, v] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1]
          ])
            if (!S.has(i + u + ',' + (y + v))) P(x, i + u, y + v, ol);
      }
      for (const [i, y, c] of pts) P(x, i, y, c);
    };
    const poly = (x, pts, c, a) => {
      x.globalAlpha = a ?? 1;
      x.fillStyle = c;
      x.beginPath();
      x.moveTo(pts[0][0], pts[0][1]);
      for (const q of pts.slice(1)) x.lineTo(q[0], q[1]);
      x.closePath();
      x.fill();
      x.globalAlpha = 1;
    };
    const line = (x, x0, y0, x1, y1, c, a) => {
      const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) + 1;
      for (let i = 0; i <= n; i++) P(x, x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, c, a);
    };
    const bez = (p, t) => {
      while (p.length > 1) {
        const q = [];
        for (let i = 0; i < p.length - 1; i++)
          q.push([p[i][0] + (p[i + 1][0] - p[i][0]) * t, p[i][1] + (p[i + 1][1] - p[i][1]) * t]);
        p = q;
      }
      return p[0];
    };
    const glow = (x, cx, cy, r, c, a) => {
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, c);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.globalAlpha = a;
      x.globalCompositeOperation = 'lighter';
      x.fillStyle = g;
      x.fillRect(cx - r, cy - r, r * 2, r * 2);
      x.globalCompositeOperation = 'source-over';
      x.globalAlpha = 1;
    };
    const stars = (x, cx, cy, rx, ry, base, dens) => {
      for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
        for (let i = Math.floor(cx - rx); i <= cx + rx; i++) {
          if (((i - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 > 1) continue;
          const r = R();
          P(
            x,
            i,
            y,
            r < dens * 0.15
              ? '#ffffff'
              : r < dens * 0.5
                ? R() < 0.5
                  ? '#c0a8ff'
                  : '#8a7ab8'
                : r < dens
                  ? '#2a2040'
                  : base
          );
        }
    };
    const MASK = ['#6a6080', '#a89ec0', '#d8d0e8', '#f4f0fa'],
      CHI = ['#3a3048', '#6e6484', '#b0a6c8', '#ece6f8'],
      WD = ['#160f26', '#30254a', '#584a80', '#9a8ac8'];
    // 허기의 왕관: 가운데 텅 빈 구멍
    tex(this, 'hcrH', 72, 50, 2, x => {
      stars(x, 36, 25, 30, 20, '#000000', 0.07);
      for (let a = 0; a < 6.283; a += 0.02) {
        const X = 36 + Math.cos(a) * 30,
          Y = 25 + Math.sin(a) * 20;
        P(x, X, Y, '#ff6af0');
        P(x, 36 + Math.cos(a) * 28.5, 25 + Math.sin(a) * 19, '#ffd0f8', 0.5);
      }
      glow(x, 36, 25, 30, '#ff3fd0', 0.35);
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * 6.283;
        line(
          x,
          36 + Math.cos(a) * 22,
          25 + Math.sin(a) * 14,
          36 + Math.cos(a) * 27,
          25 + Math.sin(a) * 17.5,
          '#f4e8ff',
          0.8
        );
      }
    });
    // 송곳니 턱 한 쌍 (오른쪽을 봄)
    tex(this, 'hcrJ', 34, 34, 2, x => {
      const cx = 8,
        cy = 17;
      for (const s of [-1, 1]) {
        const P0 = [cx, cy + s * 3],
          P1 = [cx + 10, cy + s * 13],
          P2 = [cx + 24, cy + s * 4];
        const o = [];
        for (let t = 0; t <= 14; t++) o.push(bez([P0, P1, P2], t / 14));
        const inn = o.map((q, i) => {
          const w = 4.2 * (1 - i / 15) + 0.5;
          return [q[0] + (i < 14 ? -(o[i + 1][1] - q[1]) : 0) * 0 + 0, q[1] - s * w];
        });
        poly(x, o.concat(inn.slice().reverse()), CHI[2]);
        for (let i = 0; i < 14; i++) {
          line(x, o[i][0], o[i][1], o[i + 1][0], o[i + 1][1], CHI[3]);
          P(x, inn[i][0], inn[i][1], CHI[1]);
        }
        for (let i = 3; i < 13; i += 3)
          line(x, inn[i][0], inn[i][1], inn[i][0] + 1, inn[i][1] - s * 2, '#ffffff');
      }
      sell(x, cx, cy, 4.5, 4.5, ['#1a0a2e', '#40206e', '#7a50b8', '#c8a8ff'], '#0a0610');
      P(x, cx, cy, '#ff9af4');
      glow(x, cx, cy, 6, '#ff3fd0', 0.6);
    });
    // 환초의 가면 (감은 눈 / 뜬 눈)
    const mask = (x, open) => {
      const cx = 19,
        cy = 24;
      sell(x, cx, cy, 15, 20, MASK, '#12051a');
      for (const s of [-1, 1]) {
        const ex = cx + s * 6,
          ey = cy - 5;
        if (open) {
          line(x, ex - 3, ey, ex + 3, ey, '#000000');
          line(x, ex - 2, ey + 1, ex + 2, ey + 1, '#000000');
          P(x, ex, ey, '#ff6af0');
          glow(x, ex, ey, 5, '#ff3fd0', 0.9);
        } else {
          line(x, ex - 3, ey, ex + 3, ey + 1, '#1a0a2e');
        }
      }
      line(x, cx, cy + 4, cx, cy + 15, '#000000');
      line(x, cx + 1, cy + 5, cx + 1, cy + 14, '#2a0a30');
    };
    tex(this, 'atlM', 38, 46, 2, x => mask(x, 0));
    tex(this, 'atlMo', 38, 46, 2, x => mask(x, 1));
    tex(this, 'atlP', 18, 18, 2, x => {
      sell(x, 9, 9, 5.5, 5.5, ['#3a1048', '#7a2a8a', '#c060d0', '#ffb0f0'], '#100818');
      for (let t = 0; t < 8; t++) {
        const a = (t / 8) * 6.283;
        line(
          x,
          9 + Math.cos(a) * 5.5,
          9 + Math.sin(a) * 5.5,
          9 + Math.cos(a) * 8.5,
          9 + Math.sin(a) * 8.5,
          '#e080ff'
        );
      }
      P(x, 9, 9, '#000000');
      glow(x, 9, 9, 7, '#ff3fd0', 0.5);
    });
    // 틈 너머의 관찰자: 큰 틈 · 눈 · 동공 · 갑주 조각 · 가장자리 작은 틈
    tex(this, 'obsR', 70, 84, 2, x => {
      const pts = [];
      for (let k = 0; k < 32; k++) {
        const t = (k / 32) * 6.283,
          r = 1 + (R() - 0.5) * 0.35;
        pts.push([
          35 + Math.cos(t) * 30 * r * (0.62 + 0.38 * Math.abs(Math.cos(t))),
          42 + Math.sin(t) * 38 * r
        ]);
      }
      poly(x, pts, '#000000');
      for (let i = 0; i < 260; i++) {
        const X = 5 + R() * 60,
          Y = 4 + R() * 76;
        const c = x.getImageData(X | 0, Y | 0, 1, 1).data;
        if (c[3] > 200) P(x, X, Y, R() < 0.2 ? '#ffffff' : '#8a7ab8');
      }
      for (let k = 0; k < 32; k++) {
        const a = pts[k],
          b = pts[(k + 1) % 32];
        line(x, a[0], a[1], b[0], b[1], '#e0a0ff');
        line(
          x,
          (a[0] * 2 + 35) / 3,
          (a[1] * 2 + 42) / 3,
          (b[0] * 2 + 35) / 3,
          (b[1] * 2 + 42) / 3,
          '#ffffff',
          0.15
        );
      }
      glow(x, 35, 42, 40, '#8a3aff', 0.35);
    });
    tex(this, 'obsE', 56, 40, 2, x => {
      for (let y = 0; y < 40; y++)
        for (let i = 0; i < 56; i++) {
          const d = ((i - 28) / 27) ** 2 + ((y - 20) / 19) ** 2;
          if (d > 1) continue;
          const t = Math.min(1, Math.pow(d, 1.5) * 1.1),
            c0 = [200, 190, 214],
            c1 = [42, 26, 58];
          P(x, i, y, 'rgb(' + c0.map((v, k) => Math.round(v + (c1[k] - v) * t)).join(',') + ')');
        }
      for (let k = 0; k < 9; k++) {
        let X = 4 + R() * 48,
          Y = 6 + R() * 28;
        for (let j = 0; j < 6; j++) {
          const nX = X + (28 - X) * 0.12 + (R() - 0.5) * 3,
            nY = Y + (20 - Y) * 0.12 + (R() - 0.5) * 3;
          if (((nX - 28) / 27) ** 2 + ((nY - 20) / 19) ** 2 < 0.95) line(x, X, Y, nX, nY, '#c03050', 0.6);
          X = nX;
          Y = nY;
        }
      }
      sell(x, 28, 20, 12, 12, ['#7a3a0a', '#d07a1a', '#ffa040', '#ffd890']);
      glow(x, 28, 20, 14, '#ff8a20', 0.5);
    });
    tex(this, 'obsP', 8, 18, 2, x => {
      sell(x, 4, 9, 2.6, 8, ['#000000', '#000000', '#1a0a10', '#3a1a20']);
      P(x, 3, 4, '#ffffff');
    });
    tex(this, 'obsS', 14, 20, 2, x => {
      sell(x, 7, 10, 5.5, 8.5, WD, '#05030a');
      line(x, 7, 3, 7, 17, '#9a8ac8', 0.8);
      P(x, 5, 5, '#e0d8ff');
    });
    tex(this, 'obsr', 22, 24, 2, x => {
      const pts = [];
      for (let k = 0; k < 20; k++) {
        const t = (k / 20) * 6.283,
          r = 1 + (R() - 0.5) * 0.3;
        pts.push([11 + Math.cos(t) * 8 * r, 12 + Math.sin(t) * 10 * r]);
      }
      poly(x, pts, '#000000');
      for (let k = 0; k < 20; k++) {
        const a = pts[k],
          b = pts[(k + 1) % 20];
        line(x, a[0], a[1], b[0], b[1], '#9a60ff');
      }
      glow(x, 11, 12, 12, '#8a3aff', 0.4);
    });
    tex(this, 'obse', 14, 10, 2, x => {
      sell(x, 7, 5, 6, 4, ['#2a1a3a', '#8a7a9a', '#d8d0e0', '#f4f0fa']);
      sell(x, 7, 5, 2.2, 2.2, ['#7a3a0a', '#d07a1a', '#ffa040', '#ffd890']);
      P(x, 7, 5, '#000000');
      P(x, 7, 4, '#000000');
    });
  }
  // 중간 보스 방에서 물기 판정
  mbBite(fx, fy) {
    const p = this.pl,
      R = C.BITE.range + 12;
    let hit = 0;
    for (const m of this.cur.en) {
      if (!m.on) continue;
      if (m.k == 'hcr' && m.gone) {
        const dx = m.x - p.x,
          dy = m.y - p.y,
          d = Math.hypot(dx, dy);
        if (d < C.BITE.range + 50 && (dx * fx + dy * fy) / (d || 1) > 0.3 && !(this.hcT > this.time.now)) {
          this.hcT = this.time.now + 1500;
          this.dtx(p.x, p.y - 26, '턱이 막고 있다 — 흩어질 때 물 것', '#ffb0d0');
        }
      }
      if (m.k == 'atl' && m.po)
        for (const q of m.po)
          if (q.on) {
            const dx = q.x - p.x,
              dy = q.y - p.y,
              d = Math.hypot(dx, dy);
            if (d < R && (dx * fx + dy * fy) / (d || 1) > 0.2) {
              q.hp--;
              hit = 1;
              q.o.setTintFill(0xffffff);
              this.time.delayedCall(80, () => q.o.clearTint());
              if (q.hp <= 0) this.atCut(m, q);
            }
          }
      if (m.k == 'gdk' && m.eggs && this.gdkBite(m, fx, fy)) hit = 1;
      if (m.k == 'gdk' && this.gdkBubBite(m, fx, fy)) hit = 1;
      if (m.k == 'obs' && m.ph == 2 && this.obsNBite(m, fx, fy)) hit = 1;
      if (m.k == 'obs' && m.ey)
        for (const q of m.ey)
          if (q.open) {
            const dx = q.x - p.x,
              dy = q.y - p.y,
              d = Math.hypot(dx, dy);
            if (d < R + 10 && (dx * fx + dy * fy) / (d || 1) > 0.1) {
              hit = 1;
              this.obsClose(m, q);
            }
          }
    }
    return hit;
  }
