// 임시 픽셀 이미지 생성: disc · tex · worm · makeAll(부팅 때 텍스처 전부)
// ===== 임시 픽셀 이미지 생성 =====
function disc(x, cx, cy, r, col) {
  x.fillStyle = col;
  const R = Math.ceil(r);
  for (let i = -R; i <= R; i++)
    for (let j = -R; j <= R; j++)
      if (i * i + j * j <= r * r) x.fillRect(Math.round(cx) + i, Math.round(cy) + j, 1, 1);
}
function tex(s, key, w, h, k, fn) {
  const a = document.createElement('canvas');
  a.width = w;
  a.height = h;
  fn(a.getContext('2d'));
  const b = document.createElement('canvas');
  b.width = w * k;
  b.height = h * k;
  const g = b.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(a, 0, 0, w * k, h * k);
  const t = s.textures.addCanvas(key, b);
  t.setFilter(Phaser.Textures.FilterMode.NEAREST);
  return t;
}
function worm(x, ox, oy, a, ph, amp) {
  const dx = Math.cos(a),
    dy = Math.sin(a),
    px = -dy,
    py = dx,
    T = [7, 3.5, 0, -3.5, -7],
    R = [4, 3.6, 3.2, 2.6, 2],
    col = ['#c98bff', '#b06cf0', '#a65cff', '#8f4ad8', '#7a3cc0'];
  let hx = 0,
    hy = 0;
  for (let i = 4; i >= 0; i--) {
    const w = Math.sin(ph - i * 0.9) * amp,
      cx = ox + 12 + dx * T[i] + px * w,
      cy = oy + 12 + dy * T[i] + py * w;
    disc(x, cx, cy, R[i] + 0.9, '#3d1b6b');
    disc(x, cx, cy, R[i], col[i]);
    if (i == 0) {
      hx = cx;
      hy = cy;
    }
  }
  if (dy > -0.35) {
    x.fillStyle = '#fff';
    for (const s of [-1, 1])
      x.fillRect(Math.round(hx + dx * 2.2 + px * 1.9 * s), Math.round(hy + dy * 2.2 + py * 1.9 * s), 1, 1);
  }
}
function makeAll(s) {
  const A = d => ((90 + 90 * d) * Math.PI) / 180;
  let t = tex(s, 'walk', 144, 96, 2, x => {
    for (let d = 0; d < 4; d++)
      for (let f = 0; f < 6; f++) worm(x, f * 24, d * 24, A(d), (f / 6) * 6.283, 1.3);
  });
  for (let d = 0; d < 4; d++) for (let f = 0; f < 6; f++) t.add(d + '_' + f, 0, f * 48, d * 48, 48, 48);
  t = tex(s, 'idle', 96, 96, 2, x => {
    for (let d = 0; d < 4; d++)
      for (let f = 0; f < 4; f++) worm(x, f * 24, d * 24, A(d), (f / 4) * 6.283, 0.5);
  });
  for (let d = 0; d < 4; d++) for (let f = 0; f < 4; f++) t.add(d + '_' + f, 0, f * 48, d * 48, 48, 48);
  tex(s, 'floor', 20, 20, 2, x => {
    x.fillStyle = '#1b1528';
    x.fillRect(0, 0, 20, 20);
    for (let i = 0; i < 60; i++) {
      x.fillStyle = Math.random() < 0.5 ? '#221a33' : '#171122';
      x.fillRect(rnd(20), rnd(20), 1, 1);
    }
    x.fillStyle = '#1f1830';
    x.fillRect(0, 0, 20, 1);
    x.fillRect(0, 0, 1, 20);
  });
  tex(s, 'wall', 20, 20, 2, x => {
    x.fillStyle = '#3a2f57';
    x.fillRect(0, 0, 20, 20);
    x.fillStyle = '#4d3f73';
    x.fillRect(0, 0, 20, 2);
    x.fillStyle = '#2a2140';
    x.fillRect(0, 18, 20, 2);
    for (let i = 0; i < 30; i++) {
      x.fillStyle = Math.random() < 0.5 ? '#43376a' : '#33284d';
      x.fillRect(rnd(20), 2 + rnd(16), 1, 1);
    }
  });
  tex(s, 'wall2', 20, 20, 2, x => {
    x.fillStyle = '#4a2a58';
    x.fillRect(0, 0, 20, 20);
    x.fillStyle = '#6a3d7d';
    x.fillRect(0, 0, 20, 2);
    x.fillStyle = '#2e1838';
    x.fillRect(0, 18, 20, 2);
    for (let i = 0; i < 30; i++) {
      x.fillStyle = Math.random() < 0.5 ? '#5a3369' : '#3b2048';
      x.fillRect(rnd(20), 2 + rnd(16), 1, 1);
    }
    disc(x, 10, 10, 4, '#3b2048');
    disc(x, 10, 10, 2.4, '#7a4a90');
  });
  tex(s, 'f_s', 10, 10, 2, x => {
    disc(x, 3, 5, 2.6, '#1d6b4a');
    disc(x, 6, 5, 2.6, '#1d6b4a');
    disc(x, 3, 5, 1.8, '#7be0a8');
    disc(x, 6, 5, 1.8, '#7be0a8');
    x.fillStyle = '#12091f';
    x.fillRect(7, 4, 1, 1);
  });
  tex(s, 'f_l', 14, 14, 2, x => {
    for (const [a, b, r] of [
      [3, 7, 2.4],
      [6.5, 7, 3],
      [10.5, 7, 3.6]
    ]) {
      disc(x, a, b, r + 0.9, '#1d6b4a');
      disc(x, a, b, r, '#4fc88a');
    }
    x.fillStyle = '#12091f';
    x.fillRect(11, 6, 1, 1);
    x.fillRect(11, 9, 1, 1);
  });
  tex(s, 'f_c', 12, 12, 2, x => {
    for (let j = 0; j < 12; j++) {
      const w = Math.round(5.5 - Math.abs(j - 5.5)) + 1;
      x.fillStyle = '#4b95d0';
      x.fillRect(6 - w, j, w * 2, 1);
      x.fillStyle = '#7cc4ff';
      x.fillRect(7 - w, j, Math.max(w - 1, 0), 1);
    }
    x.fillStyle = '#d4eeff';
    x.fillRect(4, 4, 1, 2);
  });
  tex(s, 'portal', 20, 20, 2, x => {
    for (let i = 0; i < 20; i++)
      for (let j = 0; j < 20; j++) {
        const d = Math.hypot(i - 9.5, j - 9.5);
        if (d <= 9 && d > 6.5) {
          x.fillStyle = '#e0457b';
        } else if (d <= 6.5) {
          x.fillStyle = d < 3 ? '#e0457b' : '#2a1030';
        } else continue;
        x.fillRect(i, j, 1, 1);
      }
  });
  tex(s, 'kha', 16, 16, 2, x => {
    disc(x, 8, 9, 4.6, '#5a1030');
    disc(x, 8, 9, 3.8, '#e0457b');
    x.fillStyle = '#ff8fb5';
    x.fillRect(1, 5, 2, 6);
    x.fillRect(13, 5, 2, 6);
    x.fillRect(0, 4, 2, 2);
    x.fillRect(14, 4, 2, 2);
    x.fillRect(7, 3, 2, 2);
    x.fillStyle = '#ffe066';
    x.fillRect(6, 7, 1, 1);
    x.fillRect(9, 7, 1, 1);
  });
  tex(s, 'rock', 20, 20, 2, x => {
    disc(x, 10, 11, 8.6, '#241d36');
    disc(x, 10, 10, 8, '#5b5278');
    disc(x, 8, 8, 4, '#6f658f');
    x.fillStyle = '#8a80ab';
    x.fillRect(5, 5, 4, 2);
    for (let i = 0; i < 25; i++) {
      x.fillStyle = Math.random() < 0.5 ? '#4a4265' : '#6a6086';
      x.fillRect(3 + rnd(14), 3 + rnd(14), 1, 1);
    }
  });
  tex(s, 'tree', 20, 20, 2, x => {
    x.fillStyle = '#4a2b3a';
    x.fillRect(8, 12, 4, 7);
    disc(x, 10, 8, 8, '#3d1b52');
    disc(x, 10, 8, 7.2, '#8a3f9e');
    disc(x, 7.5, 6, 3, '#b25fc8');
    for (let i = 0; i < 14; i++) {
      x.fillStyle = '#6d2f80';
      x.fillRect(4 + rnd(12), 2 + rnd(12), 1, 1);
    }
  });
  tex(s, 'bush', 20, 20, 2, x => {
    for (let i = 0; i < 7; i++) disc(x, 3 + rnd(14), 3 + rnd(14), 4.5, '#2d3f7a');
    for (let i = 0; i < 30; i++) {
      x.fillStyle = Math.random() < 0.5 ? '#4a63b8' : '#1f2c5c';
      x.fillRect(rnd(20), rnd(20), 1, 1);
    }
  });
  tex(s, 'bl0', 3, 11, 2, x => {
    for (let y = 0; y < 11; y++) {
      x.fillStyle = y < 2 ? '#c98bff' : y < 5 ? '#8f4ad8' : y < 8 ? '#6a2fa8' : '#46207a';
      x.fillRect(1, y, 1, 1);
      if (y > 5) {
        x.fillStyle = '#3a1a66';
        x.fillRect(y % 2 ? 0 : 2, y, 1, 1);
      }
    }
  });
  tex(s, 'bl1', 3, 9, 2, x => {
    for (let y = 0; y < 9; y++) {
      x.fillStyle = y < 2 ? '#b6a0ff' : y < 5 ? '#7a5ad0' : '#3e2a80';
      x.fillRect(1, y, 1, 1);
    }
    x.fillStyle = '#2a1a60';
    x.fillRect(0, 8, 1, 1);
    x.fillRect(2, 7, 1, 1);
  });
  tex(s, 'pool', 20, 20, 2, x => {
    x.fillStyle = '#2f6b1a';
    x.fillRect(0, 0, 20, 20);
    for (let i = 0; i < 50; i++) {
      x.fillStyle = Math.random() < 0.5 ? '#4aa02a' : '#235214';
      x.fillRect(rnd(20), rnd(20), 1, 1);
    }
    for (let i = 0; i < 4; i++) disc(x, 2 + rnd(16), 2 + rnd(16), 1.4, '#b6ff7a');
  });
  [4, 3.6, 3.2, 2.6, 2].forEach((r, i) => {
    if (i)
      tex(s, 'ws' + i, 16, 16, 2, x => {
        disc(x, 8, 8, r + 0.9, '#3d1b6b');
        disc(x, 8, 8, r, ['', '#b06cf0', '#a65cff', '#8f4ad8', '#7a3cc0'][i]);
      });
  });
  tex(s, 'wh', 20, 20, 2, x => {
    disc(x, 10, 10, 4.9, '#3d1b6b');
    disc(x, 10, 10, 4, '#c98bff');
    x.fillStyle = '#fff';
    x.fillRect(12, 8, 1, 1);
    x.fillRect(12, 11, 1, 1);
  });
  {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 220;
    const g = cv.getContext('2d'),
      gr = g.createRadialGradient(110, 110, 10, 110, 110, 110);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 220, 220);
    s.textures.addCanvas('lit', cv);
  }
  tex(s, 'blk', 20, 20, 2, x => {});
  tex(s, 'lc_cry', 6, 8, 2, x => {
    x.fillStyle = '#5fa8d8';
    x.fillRect(2, 1, 2, 6);
    x.fillRect(1, 3, 4, 3);
    x.fillStyle = '#9fd8ff';
    x.fillRect(2, 2, 1, 4);
    x.fillStyle = '#fff';
    x.fillRect(2, 1, 1, 1);
  });
  SHP.forEach((sh, si) => {
    for (let v = 0; v < 2; v++) rockTex(s, 'rk' + si + '_' + v, sh, v);
  });
  const frond = (x, cx, cy, n, R, w, col, a0) => {
    for (let k = 0; k < n; k++) {
      const a = a0 + (k / n) * 6.283;
      for (let t = 0; t <= 1.001; t += 0.07)
        disc(x, cx + Math.cos(a) * R * t, cy + Math.sin(a) * R * t, w * (1 - t) + 0.6, col);
    }
  };
  const ell = (x, cx, cy, rx, ry, col) => {
    x.fillStyle = col;
    for (let i = -rx; i <= rx; i++)
      for (let j = -ry; j <= ry; j++)
        if ((i / rx) ** 2 + (j / ry) ** 2 <= 1) x.fillRect(cx + i, cy + j, 1, 1);
  };
  const blob = (x, cl, ol, shade, base, hi) => {
    cl.forEach(([a, b, r]) => disc(x, a, b, r + 1, ol));
    cl.forEach(([a, b, r]) => disc(x, a, b + 1, r, shade));
    cl.forEach(([a, b, r]) => disc(x, a - 0.6, b - 0.8, r - 1, base));
    cl.forEach(([a, b, r]) => disc(x, a - r * 0.35, b - r * 0.4, Math.max(1, r * 0.38), hi));
  };
  tex(s, 'tree0', 26, 36, 2, x => {
    ell(x, 13, 32, 10, 3, 'rgba(0,0,0,.4)');
    x.fillStyle = '#2a1810';
    x.fillRect(10, 19, 6, 13);
    x.fillStyle = '#6b4430';
    x.fillRect(11, 19, 4, 12);
    x.fillStyle = '#8a5a3e';
    x.fillRect(11, 19, 1, 12);
    x.fillStyle = '#6b4430';
    x.fillRect(8, 30, 3, 2);
    x.fillRect(15, 30, 3, 2);
    blob(
      x,
      [
        [13, 12, 8],
        [7, 15, 5.5],
        [19, 15, 5.5],
        [9, 8, 5.5],
        [17, 8, 5.5],
        [13, 6, 5],
        [13, 17, 6]
      ],
      '#0f2a22',
      '#1e5a42',
      '#2f8a5e',
      '#62c98a'
    );
    x.fillStyle = '#9be8b5';
    for (let q = 0; q < 6; q++) x.fillRect(5 + rnd(16), 4 + rnd(12), 1, 1);
    x.fillStyle = '#d65aa0';
    for (const [a, b] of [
      [8, 13],
      [17, 11],
      [13, 16]
    ])
      x.fillRect(a, b, 2, 2);
  });
  tex(s, 'tree1', 24, 38, 2, x => {
    ell(x, 12, 34, 9, 3, 'rgba(0,0,0,.4)');
    x.fillStyle = '#2a1810';
    x.fillRect(10, 27, 4, 8);
    x.fillStyle = '#6b4430';
    x.fillRect(11, 27, 2, 7);
    const tier = (top, bot, hw) => {
      for (let y = top; y <= bot; y++) {
        const w = Math.round((hw * (y - top)) / (bot - top)) + 1;
        x.fillStyle = '#0f2a22';
        x.fillRect(12 - w - 1, y, w * 2 + 2, 1);
      }
      for (let y = top + 1; y <= bot - 1; y++) {
        const w = Math.round((hw * (y - top)) / (bot - top));
        x.fillStyle = '#1e5a48';
        x.fillRect(12 - w, y, w * 2, 1);
        x.fillStyle = '#2f8466';
        x.fillRect(12 - w, y, w, 1);
        x.fillStyle = '#5fbf8e';
        x.fillRect(12 - w, y, 1, 1);
      }
    };
    tier(14, 29, 10);
    tier(7, 21, 8);
    tier(1, 13, 5);
    x.fillStyle = '#9be8b5';
    for (let q = 0; q < 4; q++) x.fillRect(8 + rnd(8), 4 + rnd(22), 1, 1);
  });
  tex(s, 'wtree', 60, 76, 2, x => {
    ell(x, 30, 70, 26, 6, 'rgba(0,0,0,.45)');
    x.fillStyle = '#3a2216';
    for (const [a, dir] of [
      [22, -1],
      [38, 1],
      [26, -1],
      [34, 1]
    ]) {
      let px = a,
        py = 60;
      for (let q = 0; q < 10; q++) {
        x.fillRect(px | 0, py | 0, 3, 2);
        px += dir * 1.2;
        py += 0.9;
      }
    }
    x.fillStyle = '#2a1810';
    x.fillRect(22, 36, 16, 30);
    x.fillStyle = '#6b4430';
    x.fillRect(24, 36, 12, 29);
    x.fillStyle = '#8a5a3e';
    x.fillRect(25, 36, 3, 28);
    x.fillStyle = '#4a2c1e';
    for (let q = 0; q < 6; q++) x.fillRect(29 + rnd(5), 38 + rnd(24), 1, 3);
    x.fillStyle = '#6b4430';
    x.fillRect(16, 34, 8, 3);
    x.fillRect(36, 33, 8, 3);
    blob(
      x,
      [
        [30, 20, 15],
        [16, 26, 10],
        [44, 26, 10],
        [19, 13, 10],
        [41, 13, 10],
        [30, 8, 10],
        [30, 30, 10],
        [9, 20, 6],
        [51, 20, 6]
      ],
      '#0b2620',
      '#1a5640',
      '#2c875c',
      '#6fd496'
    );
    x.fillStyle = '#a8f0c0';
    for (let q = 0; q < 14; q++) x.fillRect(8 + rnd(44), 3 + rnd(30), 1, 1);
    for (let q = 0; q < 9; q++) {
      const a = 8 + rnd(44),
        b = 6 + rnd(28);
      disc(x, a, b, 1.6, '#ffd040');
      x.fillStyle = '#fff6c8';
      x.fillRect(a, b - 1, 1, 1);
    }
  });
  tex(s, 'peb0', 8, 6, 2, x => {
    disc(x, 4, 3, 2.6, '#1c1630');
    disc(x, 4, 2.6, 2, '#5b5278');
    x.fillStyle = '#8a80ab';
    x.fillRect(3, 1, 1, 1);
  });
  tex(s, 'peb1', 10, 6, 2, x => {
    disc(x, 3, 3, 1.8, '#1c1630');
    disc(x, 3, 2.7, 1.2, '#625a7e');
    disc(x, 7, 3.5, 2.2, '#1c1630');
    disc(x, 7, 3.1, 1.6, '#5b5278');
  });
  {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 160;
    const g = cv.getContext('2d'),
      gr = g.createRadialGradient(80, 80, 10, 80, 80, 80);
    gr.addColorStop(0, 'rgba(255,140,200,.55)');
    gr.addColorStop(1, 'rgba(255,140,200,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 160, 160);
    s.textures.addCanvas('wglow', cv);
  }
  tex(s, 'rek', 24, 24, 2, x => {
    disc(x, 12, 14, 8.5, '#1c0f2e');
    disc(x, 12, 14, 7.6, '#4a2a78');
    disc(x, 12, 12, 5.5, '#6a3fa0');
    for (let i = 0; i < 5; i++) {
      x.fillStyle = '#2a1648';
      x.fillRect(6, (9 + i * 2.5) | 0, 12, 1);
    }
    x.fillStyle = '#c070ff';
    for (const [a, b] of [
      [12, 6],
      [8, 8],
      [16, 8],
      [6, 13],
      [18, 13],
      [8, 19],
      [16, 19]
    ])
      x.fillRect(a - 1, b - 1, 2, 2);
    x.fillStyle = '#1c0f2e';
    x.fillRect(7, 1, 4, 7);
    x.fillRect(13, 1, 4, 7);
    x.fillStyle = '#ffe8a0';
    x.fillRect(8, 1, 2, 5);
    x.fillRect(14, 1, 2, 5);
    x.fillStyle = '#ff4a7a';
    x.fillRect(11, 4, 2, 3);
    x.fillStyle = '#8a5ad0';
    x.fillRect(2, 12, 3, 2);
    x.fillRect(19, 12, 3, 2);
    x.fillRect(3, 17, 3, 2);
    x.fillRect(18, 17, 3, 2);
  });
  tex(s, 'mound', 20, 12, 2, x => {
    disc(x, 10, 7, 6.5, '#1a1424');
    disc(x, 10, 6.5, 5.6, '#4a3d5c');
    disc(x, 8, 5, 2.6, '#635478');
    x.fillStyle = '#2a2238';
    for (let i = 0; i < 6; i++) x.fillRect(5 + rnd(10), 4 + rnd(5), 1, 1);
    disc(x, 3, 9, 1.6, '#4a3d5c');
    disc(x, 17, 9, 1.8, '#4a3d5c');
  });
  tex(s, 'gna', 18, 12, 2, x => {
    for (const [a, r] of [
      [4, 3.2],
      [8, 3.8],
      [12, 3.6]
    ]) {
      disc(x, a, 7, r + 0.9, '#1c2236');
      disc(x, a, 7, r, '#56688c');
    }
    disc(x, 15, 7, 2.6, '#1c2236');
    disc(x, 15, 7, 2, '#7a8cb0');
    x.fillStyle = '#ffe8a0';
    x.fillRect(17, 6, 1, 1);
    x.fillRect(17, 8, 1, 1);
    for (const a of [5, 9, 12]) {
      x.fillStyle = '#2f6aa0';
      x.fillRect(a, 1, 2, 4);
      x.fillStyle = '#9fd8ff';
      x.fillRect(a, 1, 1, 3);
    }
  });
  tex(s, 'gnac', 14, 14, 2, x => {
    disc(x, 7, 7, 6.4, '#1c2236');
    disc(x, 7, 7, 5.5, '#56688c');
    x.fillStyle = '#3a4866';
    x.fillRect(2, 5, 10, 1);
    x.fillRect(2, 8, 10, 1);
    for (const a of [4, 8]) {
      x.fillStyle = '#2f6aa0';
      x.fillRect(a, 1, 2, 4);
      x.fillStyle = '#9fd8ff';
      x.fillRect(a, 1, 1, 3);
    }
  });
  tex(s, 'veye', 44, 44, 2, x => {
    for (let v = 0; v < 44; v++)
      for (let u = 0; u < 44; u++) {
        const dx = u - 21.5,
          dy = v - 21.5,
          r = Math.hypot(dx, dy);
        if (r > 21) continue;
        const th = Math.atan2(dy, dx),
          arm = Math.cos(3 * (th - Math.log(r + 1) * 1.6));
        let c = null;
        if (r < 4) c = '#05020a';
        else if (r < 7) c = '#2a1048';
        else if (arm > 0.35) c = r < 12 ? '#c090ff' : '#7a4ac0';
        else if (arm > -0.2 && r < 15) c = '#3a1c60';
        if (c) {
          x.globalAlpha = Math.min(1, (21 - r) / 6);
          x.fillStyle = c;
          x.fillRect(u, v, 1, 1);
        }
      }
    x.globalAlpha = 1;
  });
  tex(s, 'vdl', 14, 12, 2, x => {
    x.fillStyle = '#3a1c60';
    x.fillRect(1, 4, 4, 3);
    x.fillRect(9, 4, 4, 3);
    x.fillStyle = '#7a4ac0';
    x.fillRect(2, 5, 3, 1);
    x.fillRect(9, 5, 3, 1);
    disc(x, 7, 6, 3.6, '#1a0c2e');
    disc(x, 7, 6, 2.8, '#6a3fa0');
    disc(x, 7, 4.6, 1.4, '#ffe066');
    x.fillStyle = '#1a0c2e';
    x.fillRect(7, 4, 1, 1);
    x.fillStyle = '#c070ff';
    x.fillRect(6, 9, 1, 2);
    x.fillRect(8, 9, 1, 2);
  });
  tex(s, 'spike', 10, 4, 2, x => {
    x.fillStyle = '#2a0f40';
    x.fillRect(0, 0, 9, 4);
    x.fillStyle = '#c070ff';
    x.fillRect(1, 1, 7, 2);
    x.fillStyle = '#ffe0ff';
    x.fillRect(7, 1, 2, 2);
    x.fillRect(9, 1, 1, 2);
  });
  tex(s, 'moss', 26, 16, 2, x => {
    for (let i = 0; i < 9; i++) disc(x, 4 + rnd(18), 4 + rnd(8), 2 + Math.random() * 2, '#0f3a34');
    for (let i = 0; i < 22; i++) {
      x.fillStyle = Math.random() < 0.5 ? '#5ff2c8' : '#2ec4a0';
      x.fillRect(2 + rnd(22), 2 + rnd(12), 1, 1);
    }
    for (let i = 0; i < 5; i++) {
      x.fillStyle = '#d8fff2';
      x.fillRect(3 + rnd(20), 3 + rnd(10), 1, 1);
    }
  });
  tex(s, 'mush', 18, 18, 2, x => {
    for (const [a, b, r] of [
      [6, 10, 3.4],
      [12, 8, 4],
      [10, 13, 2.6]
    ]) {
      x.fillStyle = '#d8d0c0';
      x.fillRect(a | 0, b | 0, 2, 5);
      disc(x, a, b, r + 0.8, '#1a3a60');
      disc(x, a, b, r, '#4ab8ff');
      disc(x, a - 1, b - 1, r * 0.45, '#bfe8ff');
    }
  });
  tex(s, 'hole', 32, 20, 2, x => {
    for (let i = 0; i < 14; i++) {
      const an = (i / 14) * 6.283;
      disc(
        x,
        16 + Math.cos(an) * 13,
        10 + Math.sin(an) * 7.5,
        2.4 + Math.random(),
        Math.random() < 0.5 ? '#4a3d5c' : '#3a2f4c'
      );
    }
    for (let v = 0; v < 20; v++)
      for (let u = 0; u < 32; u++) {
        const q = ((u - 16) / 12) ** 2 + ((v - 10.5) / 6.5) ** 2;
        if (q <= 1) {
          x.fillStyle = q < 0.35 ? '#000000' : q < 0.7 ? '#0a0612' : '#1a1226';
          x.fillRect(u, v, 1, 1);
        }
      }
    x.fillStyle = '#6a5a7a';
    for (let i = 0; i < 6; i++) x.fillRect(5 + rnd(22), 2 + rnd(3), 1, 1);
    x.fillStyle = '#3a2216';
    x.fillRect(9, 7, 3, 1);
    x.fillRect(20, 12, 4, 1);
  });
  tex(s, 'caveH', 80, 20, 2, x => {
    const L = [],
      R = [];
    for (let v = 0; v < 20; v++) {
      L.push(4 + rnd(3) + (v > 14 ? 3 : 0));
      R.push(75 - rnd(3) - (v > 14 ? 3 : 0));
    }
    for (let v = 0; v < 20; v++)
      for (let u = 0; u < 80; u++) {
        if (u < L[v] || u > R[v]) {
          x.fillStyle = (u + v) % 5 ? '#3a2f57' : '#2a2140';
          x.fillRect(u, v, 1, 1);
        } else {
          const k = v / 19;
          x.fillStyle = k < 0.4 ? '#000000' : k < 0.75 ? '#0d0818' : '#1a1328';
          x.fillRect(u, v, 1, 1);
        }
      }
    for (let i = 0; i < 7; i++) {
      const u = 10 + rnd(60),
        h = 2 + rnd(4);
      x.fillStyle = '#2a2140';
      x.fillRect(u, 0, 2, h);
      x.fillRect(u, 0, 1, h + 1);
    }
    for (let i = 0; i < 8; i++) disc(x, 8 + rnd(64), 18 + Math.random(), 1.2, '#4a3d5c');
  });
  tex(s, 'caveV', 20, 60, 2, x => {
    const T = [],
      B = [];
    for (let u = 0; u < 20; u++) {
      T.push(4 + rnd(3) + (u > 14 ? 3 : 0));
      B.push(55 - rnd(3) - (u > 14 ? 3 : 0));
    }
    for (let v = 0; v < 60; v++)
      for (let u = 0; u < 20; u++) {
        if (v < T[u] || v > B[u]) {
          x.fillStyle = (u + v) % 5 ? '#3a2f57' : '#2a2140';
          x.fillRect(u, v, 1, 1);
        } else {
          const k = u / 19;
          x.fillStyle = k < 0.4 ? '#000000' : k < 0.75 ? '#0d0818' : '#1a1328';
          x.fillRect(u, v, 1, 1);
        }
      }
    for (let i = 0; i < 6; i++) disc(x, 18 + Math.random(), 8 + rnd(44), 1.2, '#4a3d5c');
  });
  tex(s, 'rift', 18, 36, 2, x => {
    for (let v = 0; v < 36; v++) {
      const w = Math.sin((Math.PI * (v + 0.5)) / 36) * 6 + (rnd(3) - 1) * 0.8,
        cx = 9 + Math.sin(v * 0.7) * 1.5;
      for (let u = 0; u < 18; u++) {
        const dd = Math.abs(u - cx);
        if (dd > w + 1.6) continue;
        x.fillStyle =
          dd > w + 0.6
            ? '#c070ff'
            : dd > w - 0.6
              ? '#ffb0ff'
              : Math.random() < 0.06
                ? '#ffffff'
                : Math.random() < 0.05
                  ? '#a070ff'
                  : '#08020f';
        x.fillRect(u, v, 1, 1);
      }
    }
  });
  tex(s, 'fleshM', 40, 20, 2, x => {
    for (let v = 0; v < 20; v++)
      for (let u = 0; u < 40; u++) {
        const e = 40 - (v - 9.5) ** 2 / 9;
        if (u > e) continue;
        x.fillStyle =
          u > e - 1.5 || v < 1 || v > 18 ? '#5a1a30' : u % 6 < 1 ? '#7a2440' : v < 6 ? '#e07a98' : '#b8486a';
        x.fillRect(u, v, 1, 1);
      }
  });
  tex(s, 'lip', 12, 24, 2, x => {
    disc(x, 6, 12, 5.8, '#5a1a30');
    disc(x, 6, 12, 5, '#c85a7c');
    disc(x, 5, 9, 2.4, '#f0a0b8');
    x.fillStyle = '#7a2440';
    x.fillRect(5, 14, 3, 1);
    x.fillRect(4, 17, 4, 1);
  });
  tex(s, 'kslash', 8, 14, 2, x => {
    const P = i => {
      const t = i / 12;
      return [6.2 - 5 * t - Math.sin(t * Math.PI) * 1.2, 1 + 11 * t, t < 0.15 || t > 0.85 ? 1 : 2];
    };
    for (let i = 0; i <= 12; i++) {
      const [px, py, w] = P(i);
      x.fillStyle = '#3a1a08';
      x.fillRect((px | 0) - 1, py | 0, w + 2, 1);
    }
    for (let i = 0; i <= 12; i++) {
      const [px, py, w] = P(i);
      x.fillStyle = i < 6 ? '#ffe066' : '#ffb040';
      x.fillRect(px | 0, py | 0, w, 1);
    }
  });
  tex(s, 'shadow', 16, 6, 2, x => {
    x.fillStyle = 'rgba(0,0,0,.4)';
    for (let i = 0; i < 16; i++)
      for (let j = 0; j < 6; j++)
        if (((i - 7.5) / 8) ** 2 + ((j - 2.5) / 3) ** 2 <= 1) x.fillRect(i, j, 1, 1);
  });
  z2Tex(s);
}
