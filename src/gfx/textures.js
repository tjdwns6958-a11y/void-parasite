// 버전별 그림 묶음을 Phaser 텍스처로 올리는 함수(vNNNTex) · 진드기 등짐 · 광물 밑동
function v120Tex(s) {
  const L = window.__v120Im || {},
    ok = k => L[k] && L[k].complete && L[k].naturalWidth;
  const mk = (key, w, h, draw) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const x = c.getContext('2d');
    x.imageSmoothingEnabled = false;
    draw(x);
    s.textures.remove(key);
    const t = s.textures.addCanvas(key, c);
    t.setFilter(Phaser.Textures.FilterMode.NEAREST);
    t.__v120 = 1;
  };
  const fresh = k => s.textures.exists(k) && !s.textures.get(k).__v120;
  if (fresh('hcrH') && ok('hcrR')) {
    const H = s.textures.get('hcrH').getSourceImage(),
      r = L.hcrR;
    mk('hcrH', H.width, H.height, x => {
      x.drawImage(H, 0, 0);
      const w = H.width * 1.06,
        h = (w * r.height) / r.width;
      x.drawImage(r, (H.width - w) / 2, (H.height - h) / 2, w, h);
    });
  }
  if (fresh('hcrJ') && ok('hcrJ')) {
    const j = L.hcrJ;
    mk('hcrJ', 68, 68, x => {
      const w = 68,
        h = (w * j.height) / j.width;
      x.drawImage(j, 0, (68 - h) / 2, w, h);
    });
  }
  if (fresh('swQ') && ok('swQ')) {
    const q = L.swQ;
    mk('swQ', 40, 28, x => {
      const w = 40,
        h = (w * q.height) / q.width;
      x.drawImage(q, 0, (28 - h) / 2, w, h);
    });
  }
}
function v123Tex(s) {
  const L = window.__v123Im || {};
  for (const k in L) {
    const im = L[k];
    if (!im.complete || !im.naturalWidth || s.textures.exists(k)) continue;
    s.textures.addImage(k, im).setFilter(Phaser.Textures.FilterMode.NEAREST);
  }
}
function v124Tex(s) {
  const L = window.__v124Im || {};
  for (const k in L) {
    const im = L[k];
    if (!im.complete || !im.naturalWidth) continue;
    if (s.textures.exists(k)) {
      if (s.textures.get(k).__v124) continue;
      s.textures.remove(k);
    }
    const t = s.textures.addImage(k, im);
    t.setFilter(Phaser.Textures.FilterMode.NEAREST);
    t.__v124 = t.__v116 = 1;
  }
}
function v125Tex(s) {
  const L = window.__v125Im || {};
  for (const k in L) {
    const im = L[k];
    if (!im.complete || !im.naturalWidth) continue;
    if (s.textures.exists(k)) {
      if (s.textures.get(k).__v125) continue;
      s.textures.remove(k);
    }
    const t = s.textures.addImage(k, im);
    t.setFilter(Phaser.Textures.FilterMode.NEAREST);
    t.__v125 = t.__v124 = t.__v116 = 1;
  }
}
function v126Tex(s) {
  const L = window.__v126Im || {};
  for (const k in L) {
    const im = L[k];
    if (!im.complete || !im.naturalWidth || s.textures.exists(k)) continue;
    s.textures.addImage(k, im).setFilter(Phaser.Textures.FilterMode.NEAREST);
  }
}
function v127Tex(s) {
  const L = window.__v127Im || {};
  for (const k in L) {
    const im = L[k];
    if (!im.complete || !im.naturalWidth) continue;
    if (s.textures.exists(k)) {
      if (s.textures.get(k).__v127) continue;
      s.textures.remove(k);
    }
    const t = s.textures.addImage(k, im);
    t.setFilter(Phaser.Textures.FilterMode.NEAREST);
    t.__v127 = t.__v125 = t.__v124 = t.__v116 = 1;
  }
}
function v128Tex(s) {
  const L = window.__v128Im || {};
  for (const k in L) {
    const im = L[k];
    if (!im.complete || !im.naturalWidth) continue;
    if (s.textures.exists(k)) {
      if (s.textures.get(k).__v128) continue;
      s.textures.remove(k);
    }
    const t = s.textures.addImage(k, im);
    t.setFilter(Phaser.Textures.FilterMode.NEAREST);
    t.__v128 = t.__v127 = t.__v125 = t.__v124 = t.__v116 = 1;
  }
}
function v131Tex(s) {
  const L = window.__v131Im || {};
  for (const k in L) {
    const im = L[k];
    if (!im.complete || !im.naturalWidth) continue;
    if (s.textures.exists(k)) {
      if (s.textures.get(k).__v131) continue;
      s.textures.remove(k);
    }
    const t = s.textures.addImage(k, im);
    t.setFilter(Phaser.Textures.FilterMode.NEAREST);
    t.__v131 = t.__v128 = t.__v127 = t.__v125 = t.__v124 = t.__v116 = 1;
  }
}
function v135Tex(s) {
  const L = window.__v135Im || {};
  for (const k in L) {
    const im = L[k];
    if (!im.complete || !im.naturalWidth) continue;
    if (s.textures.exists(k)) {
      if (s.textures.get(k).__v135) continue;
      s.textures.remove(k);
    }
    const t = s.textures.addImage(k, im);
    t.setFilter(Phaser.Textures.FilterMode.NEAREST);
    t.__v135 = t.__v131 = t.__v128 = t.__v127 = t.__v125 = t.__v124 = t.__v116 = 1;
  }
}
// v136 진드기 등짐 그림 (캔버스, 12x12, 어두운 테두리로 몸과 구별)
function v136Carry(s) {
  const mk = (k, P) => {
    if (s.textures.exists(k)) return;
    const c = document.createElement('canvas');
    c.width = c.height = 12;
    const x = c.getContext('2d'),
      on = new Set(P.map(([a, b]) => a + ',' + b));
    for (const [a, b] of P)
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ])
        if (!on.has(a + dx + ',' + (b + dy))) {
          x.fillStyle = '#100a1a';
          x.fillRect(a + dx, b + dy, 1, 1);
        }
    for (const [a, b, c2] of P) {
      x.fillStyle = c2;
      x.fillRect(a, b, 1, 1);
    }
    s.textures.addCanvas(k, c).setFilter(Phaser.Textures.FilterMode.NEAREST);
  };
  const F = (rows, pal) => {
    const P = [];
    rows.forEach((r, y) =>
      [...r].forEach((ch, xx) => {
        if (ch != '.') P.push([xx + 1, y + 1, pal[ch]]);
      })
    );
    return P;
  };
  mk(
    'mc_cry',
    F(
      [
        '....a....',
        '...ab....',
        '...abb...',
        '..aabb...',
        '..abbbc..',
        '.aabbbc..',
        '.abbbcc..',
        '..bbccc..',
        '...bcc...'
      ],
      { a: '#e4fbff', b: '#5fd0f4', c: '#2a7ca8' }
    )
  );
  mk(
    'mc_res',
    F(['....a....', '...aba...', '..abcba..', '.abcccba.', '..abcba..', '...aba...', '....a....'], {
      a: '#6a50c8',
      b: '#a58cff',
      c: '#f2ecff'
    })
  );
  mk(
    'mc_moss',
    F(['..a..a...', '.abaaba..', 'abbbbbba.', 'bbcbbcbb.', '.bbbbbb..', '..cbbc...'], {
      a: '#9ff0d8',
      b: '#3c8c7a',
      c: '#245a50'
    })
  );
  mk(
    'mc_mush',
    F(['..aaaa...', '.abbbba..', 'abbbbbba.', 'cccccccc.', '...dd....', '...dd....', '..dddd...'], {
      a: '#bfe8ff',
      b: '#4ab8ff',
      c: '#1a3a60',
      d: '#d8d0c0'
    })
  );
  mk(
    'mc_peb',
    F(['..aab....', '.abbbb...', 'abbbbbc..', 'bbbbbcc..', '.bccc....'], {
      a: '#a8a0bc',
      b: '#6a6280',
      c: '#3e384c'
    })
  );
}
function v136Tex(s) {
  const L = window.__v136Im || {};
  for (const k in L) {
    const im = L[k];
    if (!im.complete || !im.naturalWidth) continue;
    if (s.textures.exists(k)) {
      if (s.textures.get(k).__v136) continue;
      s.textures.remove(k);
    }
    const t = s.textures.addImage(k, im);
    t.setFilter(Phaser.Textures.FilterMode.NEAREST);
    t.__v136 = t.__v135 = t.__v131 = t.__v128 = t.__v127 = t.__v125 = t.__v124 = t.__v116 = 1;
  }
  v136Carry(s);
}
// v137 진드기 등짐: 위에서 본 모양, 등딱지 대부분을 덮음(12x12, 어두운 테두리)
function v137Carry(s) {
  const mk = (k, rows, pal) => {
    if (s.textures.exists(k)) s.textures.remove(k);
    const c = document.createElement('canvas');
    c.width = c.height = 12;
    const x = c.getContext('2d'),
      P = [];
    rows.forEach((r, y) =>
      [...r].forEach((ch, xx) => {
        if (ch != '.') P.push([xx + 1, y + 1, pal[ch]]);
      })
    );
    const on = new Set(P.map(([a, b]) => a + ',' + b));
    for (const [a, b] of P)
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ])
        if (!on.has(a + dx + ',' + (b + dy))) {
          x.fillStyle = '#100a1a';
          x.fillRect(a + dx, b + dy, 1, 1);
        }
    for (const [a, b, c2] of P) {
      x.fillStyle = c2;
      x.fillRect(a, b, 1, 1);
    }
    s.textures.addCanvas(k, c).setFilter(Phaser.Textures.FilterMode.NEAREST);
  };
  // 결정 조각 무더기: 가운데 큰 결정 + 둘레 작은 결정 (위에서 본 육각 단면)
  mk(
    'mc_cry',
    [
      '...ab.ab..',
      '..abbcabb.',
      '.abbbcbbc.',
      'aabcbbcbc.',
      'abbccbbbc.',
      '.bccabcbcc',
      '.abcabccc.',
      '..bccbcc..',
      '...ccbc...'
    ],
    { a: '#e4fbff', b: '#6ad8f6', c: '#2a7ca8' }
  );
  // 공명 조각: 큰 마름모 + 안쪽 빛
  mk(
    'mc_res',
    [
      '....a.....',
      '...abb....',
      '..abccb...',
      '.abcddcb..',
      'abcddddcb.',
      '.bcddddcb.',
      '..bcddcb..',
      '...bccb...',
      '....bb....'
    ],
    { a: '#d8ccff', b: '#7a5ee0', c: '#a58cff', d: '#efe8ff' }
  );
  // 이끼 덩이: 둥근 털뭉치
  mk(
    'mc_moss',
    [
      '..abaab...',
      '.abbbbba..',
      'abbcbbbba.',
      'bbbbbcbbb.',
      'abcbbbbbc.',
      'bbbbbbcbb.',
      '.bbcbbbb..',
      '..bbbcb...',
      '...bbb....'
    ],
    { a: '#a8f4dc', b: '#3f9480', c: '#26605a' }
  );
  // 균사 버섯: 위에서 본 둥근 갓 + 밝은 점
  mk(
    'mc_mush',
    [
      '...aaaa...',
      '..abbbba..',
      '.abcbbbba.',
      'abbbbcbbb.',
      'abbbbbbcb.',
      'abcbbbbbb.',
      '.bbbbcbbd.',
      '..bbbbbd..',
      '...dddd...'
    ],
    { a: '#bfe8ff', b: '#4ab8ff', c: '#e6f6ff', d: '#1f4f7a' }
  );
  // 돌멩이: 납작한 회색 돌
  mk(
    'mc_peb',
    ['...aabb...', '..abbbbb..', '.abbbbbbc.', 'abbbbbbbc.', 'bbbbbbbcc.', '.bbbbbccc.', '..bcccc...'],
    { a: '#b4acc8', b: '#6e6684', c: '#423c52' }
  );
}
function v137Tex(s) {
  const L = window.__v137Im || {};
  for (const k in L) {
    const im = L[k];
    if (!im.complete || !im.naturalWidth) continue;
    if (s.textures.exists(k)) {
      if (s.textures.get(k).__v137) continue;
      s.textures.remove(k);
    }
    const t = s.textures.addImage(k, im);
    t.setFilter(Phaser.Textures.FilterMode.NEAREST);
    t.__v137 = t.__v136 = t.__v135 = t.__v131 = t.__v128 = t.__v127 = t.__v125 = t.__v124 = t.__v116 = 1;
  }
  v137Carry(s);
}
function v139Tex(s) {
  const L = window.__v139Im || {};
  for (const k in L) {
    const im = L[k];
    if (!im.complete || !im.naturalWidth) continue;
    if (s.textures.exists(k)) {
      if (s.textures.get(k).__v139) continue;
      s.textures.remove(k);
    }
    const t = s.textures.addImage(k, im);
    t.setFilter(Phaser.Textures.FilterMode.NEAREST);
    t.__v139 =
      t.__v137 =
      t.__v136 =
      t.__v135 =
      t.__v131 =
      t.__v128 =
      t.__v127 =
      t.__v125 =
      t.__v124 =
      t.__v116 =
        1;
  }
}
// v154 그림: 앞선 모든 불러오기 표시를 함께 달아 뒤에 다시 불러오는 v116Tex 등이 덮어쓰지 않게
function v154Tex(s) {
  const L = window.__v154Im || {};
  for (const k in L) {
    const im = L[k];
    if (!im.complete || !im.naturalWidth) continue;
    if (s.textures.exists(k)) {
      if (s.textures.get(k).__v154) continue;
      s.textures.remove(k);
    }
    const t = s.textures.addImage(k, im);
    t.setFilter(Phaser.Textures.FilterMode.NEAREST);
    t.__v154 =
      t.__v139 =
      t.__v137 =
      t.__v136 =
      t.__v135 =
      t.__v131 =
      t.__v128 =
      t.__v127 =
      t.__v125 =
      t.__v124 =
      t.__v116 =
        1;
  }
}
// 큰 광물(2×2) 밑동: 그림(wtree 67×83 / wtree2 72×51, ×1.2)에서 실제로 땅에 닿는 덩어리 자리. 뒤집힌 그림은 좌우 반대
function v141Foot(o) {
  const g = o[3],
    t2 = g % 2,
    fl = g % 3 == 1,
    bx = (o[5] + 1) * C.T,
    by = (o[6] + 2) * C.T,
    dx = t2 ? -17 : -10;
  return [bx + (fl ? -dx : dx), by - (t2 ? 19 : 26), t2 ? 22 : 27, 14];
}
function v116Tex(s) {
  const L = window.__v116Im || {};
  for (const k in L) {
    const im = L[k];
    if (!im.complete || !im.naturalWidth) continue;
    if (!s.textures.exists(k) || s.textures.get(k).__v116) continue;
    s.textures.remove(k);
    const t = s.textures.addImage(k, im);
    t.setFilter(Phaser.Textures.FilterMode.NEAREST);
    t.__v116 = 1;
  }
}
