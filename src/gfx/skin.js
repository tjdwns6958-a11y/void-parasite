// 진화 계통별 몸 모양 텍스처
// 진화 계통별 몸 모양 (머리 24px · 마디 20px, 2배 확대)
function skBlade(px, x, c, r, sg, K) {
  K = K || 1;
  const B = [
    [r - 1.5, 4],
    [r + 0.8, 4.6],
    [r + 3, 4.1],
    [r + 5.4, 1.4],
    [r + 4.5, 2.3],
    [r + 3.9, 1.7],
    [r + 3.4, 2.6],
    [r + 2.8, 2],
    [r + 2.2, 2.9],
    [r + 1.6, 2.3],
    [r + 1, 3.1],
    [r + 0.4, 2.5],
    [r - 0.3, 3.2],
    [r - 1.3, 3.1]
  ].map(([X, Y]) => [c + (r - 1) + (X - (r - 1)) * K * 0.86, c + sg * (3 + (Y - 3) * K)]);
  const ins = (X, Y) => {
    let k = false;
    for (let i = 0, j = B.length - 1; i < B.length; j = i++) {
      const [a1, b1] = B[i],
        [a2, b2] = B[j];
      if (b1 > Y != b2 > Y && X < ((a2 - a1) * (Y - b1)) / (b2 - b1) + a1) k = !k;
    }
    return k;
  };
  const xs = B.map(p => p[0]),
    ys = B.map(p => p[1]),
    x0 = Math.floor(Math.min(...xs)) - 1,
    x1 = Math.ceil(Math.max(...xs)) + 1,
    y0 = Math.floor(Math.min(...ys)) - 1,
    y1 = Math.ceil(Math.max(...ys)) + 1;
  for (let X = x0; X <= x1; X++)
    for (let Y = y0; Y <= y1; Y++) {
      const I = ins(X + 0.5, Y + 0.5);
      if (I) px(x, X, Y, (sg > 0 ? Y - c < 2.6 : c - Y < 2.6) && X > c + r ? '#ffffff' : '#f0c8d8');
      else if (
        ins(X + 1.5, Y + 0.5) ||
        ins(X - 0.5, Y + 0.5) ||
        ins(X + 0.5, Y + 1.5) ||
        ins(X + 0.5, Y - 0.5)
      )
        px(x, X, Y, '#3d1b6b');
    }
}
function skCry(px, x, bx, by, ang, len, w) {
  const ca = Math.cos(ang),
    sa = Math.sin(ang),
    C = ['#24304a', '#e8f6ff', '#8fc4ee', '#ffffff'];
  for (const pass of [0, 1])
    for (let t = 0; t <= len; t += 0.4) {
      const ww = w * (t < len * 0.35 ? t / (len * 0.35) : (len - t) / (len * 0.65)) + (pass ? 0 : 0.7);
      for (let q = -ww; q <= ww; q += 0.4)
        px(x, bx + ca * t - sa * q, by + sa * t + ca * q, pass ? (q < 0 ? C[1] : C[2]) : C[0]);
    }
  px(x, bx + ca * len, by + sa * len, C[3]);
}
function skinTex(s, key, L) {
  if (s.textures.exists('wh_' + key)) return;
  skinTex0(s, key, L);
  v117Worm(
    s,
    ['wh_', 'whj_', 'ws1_', 'ws2_', 'ws3_', 'ws4_'].map(p => p + key)
  );
}
function skinTex0(s, key, L) {
  const dom = L.p > 0 && L.p >= L.c && L.p >= L.v ? 'p' : L.c > 0 && L.c >= L.v ? 'c' : L.v > 0 ? 'v' : 'n',
    t = dom == 'n' ? 0 : L[dom];
  const PAL = {
    n: ['#c98bff', '#b06cf0', '#a65cff', '#8f4ad8', '#7a3cc0'],
    p: [
      ['#c77be8', '#b05cd8', '#9c4fe0', '#8540c4', '#6e34ac'],
      ['#c062c8', '#a84aa8', '#933fa8', '#7c3492', '#662a7c'],
      ['#c8509c', '#a83a86', '#922f78', '#7c2868', '#64205a']
    ],
    c: [
      ['#b998f0', '#9f7ce8', '#9070e0', '#7c5cc8', '#6a4cb0'],
      ['#aeb0ec', '#8e88d8', '#7f78cc', '#6c66b8', '#5a54a0'],
      ['#a7b6e8', '#7f8ac8', '#707bb8', '#5f69a4', '#4f588c']
    ],
    v: [
      ['#c98bff', '#a65cff', '#9a50f4', '#8240d8', '#6c30bc'],
      ['#b878ff', '#8e3ee8', '#7c30d8', '#6624bc', '#521aa0'],
      ['#a060ff', '#6e28c8', '#5e1eb4', '#4c1698', '#3c107c']
    ]
  };
  const pal = dom == 'n' ? PAL.n : PAL[dom][t - 1],
    px = (x, X, Y, c) => {
      x.fillStyle = c;
      x.fillRect(Math.round(X), Math.round(Y), 1, 1);
    },
    ln = (x, a, b, c, d, col) => {
      const n = Math.max(Math.abs(c - a), Math.abs(d - b)) || 1;
      for (let i = 0; i <= n; i++) px(x, a + ((c - a) * i) / n, b + ((d - b) * i) / n, col);
    };
  const HF = nj => x => {
    const c = 12,
      r = 4.9 * (1 + (L.p >= 3 ? 0.16 : L.p >= 2 ? 0.06 : 0) + (L.c >= 3 ? 0.08 : 0));
    if (L.v >= 1) disc(x, c, c, r + 2.2, 'rgba(200,140,255,.28)');
    disc(x, c, c, r + 0.9, '#3d1b6b');
    disc(x, c, c, r, pal[0]);
    if (L.v >= 3)
      for (let a = Math.PI * 0.55; a < Math.PI * 1.45; a += 0.12)
        px(x, c + Math.cos(a) * (r - 0.6), c + Math.sin(a) * (r - 0.6), '#dfe6ff');
    if (L.c >= 1) {
      const t = L.c;
      skCry(px, x, c - 2, c - r + 1, -1.97, t >= 3 ? 3.8 : 3, t >= 3 ? 1.3 : 1.2);
      if (t >= 2) {
        skCry(px, x, c - 2, c + r - 1, 1.97, t >= 3 ? 3.4 : 3, t >= 3 ? 1.05 : 1.2);
        skCry(px, x, c + 1.5, c - r + 1.5, -1.45, 2, 0.9);
      }
      if (t >= 3) {
        skCry(px, x, c - 4, c - r + 2, -2.4, 2.6, 0.9);
        skCry(px, x, c + 0.5, c + r - 1, 1.6, 1.9, 0.8);
        for (const [a, b] of [
          [-1, 1],
          [1, -1],
          [-3, 0]
        ])
          px(x, c + a, c + b, '#bfeaff');
      }
    }
    if (L.p >= 1 && !nj) {
      {
        const K = L.p >= 3 ? 1 : L.p >= 2 ? 0.82 : 0.66;
        skBlade(px, x, c, r, -1, K);
        skBlade(px, x, c, r, 1, K);
      }
    }
    if (L.p >= 3) {
      for (let a = -0.63; a <= 0.6301; a += 0.31) {
        const cx = Math.cos(a),
          sy = Math.sin(a);
        px(x, c + cx * (r - 0.6), c + sy * (r - 0.6), '#ff9ac0');
        for (let k = 0.6; k <= 1.8; k += 0.8)
          px(x, c + cx * (r + k), c + sy * (r + k), k + 0.8 > 1.8 ? '#ffe8f0' : '#ffffff');
      }
    }
    const ec = L.p >= 2 ? '#ff5a7a' : '#ffffff';
    if (L.p >= 3) {
      px(x, c + 1, c - 2, '#ff7a96');
      px(x, c + 2, c - 2, '#ff7a96');
      px(x, c + 1, c + 1, '#ff7a96');
      px(x, c + 2, c + 1, '#ff7a96');
      px(x, c - 1, c - 3, '#d0607e');
      px(x, c, c - 3, '#d0607e');
      px(x, c - 1, c + 2, '#d0607e');
      px(x, c, c + 2, '#d0607e');
    } else if (L.p == 2) {
      px(x, c + 2, c - 2, '#ffe0a0');
      px(x, c + 2, c + 1, '#ffe0a0');
      px(x, c + 1, c - 3, '#ff5a7a');
      px(x, c + 1, c + 2, '#ff5a7a');
    } else {
      px(x, c + 2, c - 2, ec);
      px(x, c + 2, c + 1, ec);
    }
    if (L.v >= 1) {
      disc(x, c - 1, c, 1.9, '#ffe0ff');
      disc(x, c - 1, c, 1.1, '#c070ff');
      px(x, c - 1, c, '#fff');
    }
    if (L.v >= 2) {
      disc(x, c - 1, c - r - 2.2, 1.3, '#c070ff');
      px(x, c - 1, c - r - 2, '#f0c8ff');
      disc(x, c - 1, c + r + 2.2, 1.3, '#c070ff');
      px(x, c - 1, c + r + 2, '#f0c8ff');
    }
  };
  tex(s, 'wh_' + key, 24, 24, 2, HF(0));
  tex(s, 'whj_' + key, 24, 24, 2, HF(1));
  [3.6, 3.2, 2.6, 2].forEach((r0, i) =>
    tex(s, 'ws' + (i + 1) + '_' + key, 20, 20, 2, x => {
      const c = 10,
        r = r0 * (1 + (L.p >= 2 ? 0.12 : 0) + (L.c >= 3 ? 0.06 : 0));
      if (L.v >= 3) disc(x, c, c, r + 2.4, 'rgba(200,140,255,.3)');
      disc(x, c, c, r + 0.9, '#3d1b6b');
      disc(x, c, c, r, pal[i + 1]);
      if (L.v >= 3)
        for (let a = Math.PI * 1.1; a < Math.PI * 1.9; a += 0.15)
          px(x, c + Math.cos(a) * (r - 0.4), c + Math.sin(a) * (r - 0.4), '#c8d0ec');
      if (L.c >= 1) {
        const t = L.c;
        if (t == 1 && i == 1) skCry(px, x, c - 0.5, c - r + 0.6, -1.75, 2, 0.9);
        if (t == 2 && i % 2 == 0) skCry(px, x, c - 0.5, c - r + 0.6, -1.75, 2.6, 1);
        if (t >= 3) {
          skCry(px, x, c - 0.5, c - r + 0.6, -1.75, 2.3 - i * 0.3, 0.9);
          if (i < 2) skCry(px, x, c, c + r - 0.6, 1.75, 1.5 - i * 0.3, 0.7);
        }
      }
      if (L.p >= 2) {
        const n = L.p >= 3 ? [-1.6, 0, 1.6] : [-0.8, 0.8];
        for (const dx of n) {
          px(x, c + dx, c - r - 0.2, '#e8b0c4');
          px(x, c + dx, c - r + 0.6, '#c8889c');
        }
      }
      if (L.v >= 2) disc(x, c, c, 1.1, '#f0c8ff');
      if (L.v >= 3) {
        px(x, c - 2, c, '#fff');
        px(x, c + 2, c, '#fff');
        px(x, c, c - 2, '#fff');
        px(x, c, c + 2, '#fff');
      }
    })
  );
}
