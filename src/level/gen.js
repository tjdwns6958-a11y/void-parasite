// 구역 생성(4x4 방 격자)
// ===== 구역 생성 (4x4 방 격자) =====
function gen(z = 1) {
  const N = C.N,
    rooms = [];
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++)
      rooms.push({ r, c, d: { N: 0, S: 0, W: 0, E: 0 }, obs: [], zn: [], food: [], en: [], seen: 0 });
  const at = (r, c) => (r >= 0 && r < N && c >= 0 && c < N ? rooms[r * N + c] : null),
    D = [
      ['N', -1, 0, 'S'],
      ['S', 1, 0, 'N'],
      ['W', 0, -1, 'E'],
      ['E', 0, 1, 'W']
    ];
  const vis = new Set(),
    stk = [pick(rooms)];
  vis.add(stk[0]);
  while (stk.length) {
    const a = stk[stk.length - 1],
      nb = D.filter(([k, dr, dc]) => {
        const b = at(a.r + dr, a.c + dc);
        return b && !vis.has(b);
      });
    if (!nb.length) {
      stk.pop();
      continue;
    }
    const [k, dr, dc, o] = pick(nb),
      b = at(a.r + dr, a.c + dc);
    a.d[k] = 1;
    b.d[o] = 1;
    vis.add(b);
    stk.push(b);
  }
  for (const a of rooms)
    for (const [k, dr, dc, o] of D) {
      const b = at(a.r + dr, a.c + dc);
      if (b && !a.d[k] && Math.random() < 0.2) {
        a.d[k] = 1;
        b.d[o] = 1;
      }
    }
  const HP = {
    N: () => [7 + rnd(6), 1],
    S: () => [7 + rnd(6), 7],
    W: () => [1 + rnd(2), 2 + rnd(5)],
    E: () => [17 + rnd(2), 2 + rnd(5)]
  };
  for (const a of rooms) {
    a.ct = a.ct || {};
    a.hp = a.hp || {};
    for (const [k, dr, dc, o] of D)
      if (a.d[k] && !a.ct[k]) {
        const b = at(a.r + dr, a.c + dc);
        b.ct = b.ct || {};
        b.hp = b.hp || {};
        a.ct[k] = b.ct[o] = 'cave';
        a.hp[k] = HP[k]();
        b.hp[o] = HP[o]();
      }
  }
  const start = pick(rooms),
    dist = new Map([[start, 0]]),
    q = [start];
  for (let i = 0; i < q.length; i++) {
    const a = q[i];
    for (const [k, dr, dc] of D)
      if (a.d[k]) {
        const b = at(a.r + dr, a.c + dc);
        if (!dist.has(b)) {
          dist.set(b, dist.get(a) + 1);
          q.push(b);
        }
      }
  }
  const far = Math.max(...dist.values()),
    exit = pick(rooms.filter(a => dist.get(a) === far));
  const fr_ = rooms.filter(a => a !== start && a !== exit).sort(() => Math.random() - 0.5);
  // 위험한 방(번식지·광산·소용돌이·소굴)은 시작방에서 2칸 이상 떨어진 곳부터 배정
  const dgT =
      z == 2
        ? ['coral', 'coral', 'watch', 'watch', 'mine', 'flow', 'brood']
        : ['brood', 'brood', 'mine', 'mine', 'flow', 'flow', 'lair'],
    sfT = ['haven', 'dark', 'swamp', 'swamp'],
    farR = fr_.filter(a => dist.get(a) >= 2),
    nearR = fr_.filter(a => dist.get(a) < 2),
    ord = [...farR, ...nearR];
  dgT.forEach((t, i) => {
    ord[i].tr = t;
  });
  ord
    .filter(a => !a.tr)
    .slice(0, sfT.length)
    .forEach((a, i) => {
      a.tr = sfT[i];
    });
  // 2구역 정예: 가장 먼 산호 숲 = 산호 여왕, 가장 먼 감시탑 = 감시자
  if (z == 2)
    for (const t of ['coral', 'watch']) {
      const c = rooms.filter(a => a.tr == t).sort((u, v) => dist.get(v) - dist.get(u));
      if (c.length) c[0].el = t == 'coral' ? 'qn' : 'wd';
    }
  // 통로 종류: 기본은 동굴. 공허 균열·땅울음 굴은 한 방에 각각 1개까지만
  const has = (a, t) => Object.keys(a.ct).some(k => a.d[k] && a.ct[k] == t),
    links = a => D.filter(([k]) => a.d[k]).map(([k, dr, dc, o]) => [k, at(a.r + dr, a.c + dc), o]);
  // v101: 공허 균열(차원 이동) 없앰 → 소용돌이 방은 이웃 방 쪽 가장자리에 소용돌이 (이웃 방에는 작은 출구)
  for (const a of rooms)
    if (a.tr == 'flow') {
      const c = links(a).filter(([k, b, o]) => a.ct[k] == 'cave' && b.ct[o] == 'cave');
      if (c.length) {
        const [k, b, o] = pick(c);
        a.ct[k] = b.ct[o] = 'vort';
        a.vk = k;
        a.hp[k] = { N: [8 + rnd(4), 2], S: [8 + rnd(4), 6], W: [2, 3 + rnd(3)], E: [17, 3 + rnd(3)] }[k];
        a.vx = (a.hp[k][0] + 0.5) * C.T;
        a.vy = (a.hp[k][1] + 0.5) * C.T;
      }
    }
  const res = (c, r) =>
    (r <= 2 && c >= 7 && c <= 12) ||
    (r >= 6 && c >= 7 && c <= 12) ||
    (c <= 2 && r >= 2 && r <= 6) ||
    (c >= 17 && r >= 2 && r <= 6) ||
    (c >= 8 && c <= 11 && r >= 3 && r <= 5);
  const near = (a, t, [cx, cy], rg = 2) => {
    for (let j = 0; j < 20; j++) {
      const c = cx + rnd(2 * rg + 1) - rg,
        r = cy + rnd(2 * rg + 1) - rg;
      if (
        c < 1 ||
        c > 18 ||
        r < 1 ||
        r > 7 ||
        a.obs.some(o => o[0] == c && o[1] == r) ||
        (a.cor || []).some(o => o.c == c && o.r == r) ||
        a.food.some(f => f.c == c && f.r == r) ||
        Object.values(a.hp || {}).some(h => Math.abs(h[0] - c) <= 1 && Math.abs(h[1] - r) <= 1) ||
        ((a === start || a === exit) && c >= 8 && c <= 11 && r >= 3 && r <= 5)
      )
        continue;
      a.food.push({ t, c, r, p: 0, on: 1 });
      return;
    }
  };
  const ZS = [
    [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1]
    ],
    [
      [0, 0],
      [1, 0],
      [2, 0],
      [0, 1],
      [1, 1],
      [2, 1]
    ]
  ];
  const SH = SHP;
  for (const a of rooms) {
    if (
      a.tr == 'mine' ||
      a.tr == 'swamp' ||
      a.tr == 'coral' ||
      a.tr == 'watch' ||
      (a.tr != 'haven' && Math.random() > 0.3)
    )
      continue;
    for (let i = 0; i < 60; i++) {
      const c = 2 + rnd(15),
        r = 2 + rnd(5),
        s = [
          [c, r],
          [c + 1, r],
          [c, r + 1],
          [c + 1, r + 1]
        ];
      if (s.some(([x, y]) => x > 18 || y > 7 || res(x, y))) continue;
      const g = ++gid;
      s.forEach(([x, y]) => a.obs.push([x, y, 2, g, -1, c, r]));
      for (let q = 0; q < 5; q++) near(a, q < 4 ? 's' : 'l', [c, r], 3);
      a.wt = 1;
      a.wtc = [c, r];
      break;
    }
  }
  for (const a of rooms) {
    const t = a.tr;
    const free = (x, y) =>
        x >= 1 &&
        x <= 18 &&
        y >= 1 &&
        y <= 7 &&
        !res(x, y) &&
        !a.food.some(f => f.c == x && f.r == y) &&
        !(a.wtc && x >= a.wtc[0] - 2 && x <= a.wtc[0] + 3 && y >= a.wtc[1] - 2 && y <= a.wtc[1] + 3),
      gap = (x, y, cs) =>
        !a.obs.some(
          o => Math.abs(o[0] - x) < 2 && Math.abs(o[1] - y) < 2 && !cs.some(q => q[0] == o[0] && q[1] == o[1])
        ) &&
        !(a.cor || []).some(
          o => Math.abs(o.c - x) < 2 && Math.abs(o.r - y) < 2 && !cs.some(q => q[0] == o.c && q[1] == o.r)
        );
    const grow = sz => {
      for (let tt = 0; tt < 80; tt++) {
        let c, r;
        if (Math.random() < 0.6) {
          const sd = rnd(4);
          c = sd == 0 ? 1 + rnd(2) : sd == 1 ? 17 + rnd(2) : 1 + rnd(18);
          r = sd == 2 ? 1 + rnd(2) : sd == 3 ? 6 + rnd(2) : 1 + rnd(7);
        } else {
          c = 3 + rnd(14);
          r = 2 + rnd(5);
        }
        if (!free(c, r) || !gap(c, r, [])) continue;
        const cs = [[c, r]];
        for (let k = 0; k < sz * 8 && cs.length < sz; k++) {
          const [bx, by] = pick(cs),
            [ex, ey] = pick([
              [1, 0],
              [-1, 0],
              [0, 1],
              [0, -1]
            ]),
            nx = bx + ex,
            ny = by + ey;
          if (cs.some(q => q[0] == nx && q[1] == ny) || !free(nx, ny) || !gap(nx, ny, cs)) continue;
          const xs = cs.map(q => q[0]).concat(nx),
            ys = cs.map(q => q[1]).concat(ny),
            sx = Math.max(...xs) - Math.min(...xs),
            sy = Math.max(...ys) - Math.min(...ys);
          if (sx > 2 || sy > 2 || (sx == 2 && sy == 0) || (sy == 2 && sx == 0)) continue;
          if (
            cs.length >= 3 &&
            cs.filter(q => Math.abs(q[0] - nx) + Math.abs(q[1] - ny) == 1).length < 2 &&
            Math.random() < 0.85
          )
            continue;
          cs.push([nx, ny]);
        }
        return cs;
      }
      return null;
    };
    const add = (cs, w) => {
      const g = ++gid,
        ac = Math.min(...cs.map(q => q[0])),
        ar = Math.min(...cs.map(q => q[1]));
      cs.forEach(([x, y]) => a.obs.push([x, y, w, g, -2, ac, ar]));
    };
    const R =
        t == 'mine'
          ? [4 + rnd(2), 3, 5]
          : t == 'haven'
            ? [rnd(2), 2, 3]
            : t == 'swamp'
              ? [1 + rnd(2), 2, 3]
              : t == 'coral'
                ? [1 + rnd(2), 2, 3]
                : t == 'watch'
                  ? [4 + rnd(2), 1, 2]
                  : [2 + rnd(2), 2, 4],
      S = t == 'mine' ? 2 + rnd(2) : t == 'haven' ? 0 : t == 'coral' ? 1 : 1 + rnd(2),
      TG = a.wt
        ? 0
        : t == 'mine' || t == 'coral' || t == 'watch'
          ? 0
          : t == 'haven'
            ? 3 + rnd(2)
            : t == 'swamp'
              ? 1
              : 1 + rnd(2);
    for (let i = 0; i < R[0]; i++) {
      const cs = grow(R[1] + rnd(R[2] - R[1] + 1));
      if (!cs) continue;
      add(cs, 0);
      cs.forEach(z => {
        if (Math.random() < (t == 'mine' ? 0.7 : 0.35)) near(a, 'c', z);
      });
      for (let k = 1 + rnd(3); k > 0; k--) {
        const [zx, zy] = pick(cs),
          an = Math.random() * 6.283,
          dd = 30 + Math.random() * 16;
        (a.pb = a.pb || []).push([
          (zx + 0.5) * C.T + Math.cos(an) * dd,
          (zy + 0.5) * C.T + Math.sin(an) * dd,
          rnd(2)
        ]);
      }
    }
    for (let i = 0; i < S; i++) {
      const cs = grow(1);
      if (cs) {
        add(cs, 0);
        if (Math.random() < 0.4) near(a, 'c', cs[0]);
      }
    }
    if (a.wt) {
      let n = new Set(a.obs.filter(o => o[2] == 0).map(o => o[3])).size;
      for (let i = 0; i < 40 && n < 2; i++) {
        const cs = grow(1 + rnd(3));
        if (cs) {
          add(cs, 0);
          n++;
          if (Math.random() < 0.35) near(a, 'c', pick(cs));
        }
      }
    }
    for (let i = 0; i < TG; i++) {
      const cs = grow(1 + rnd(3));
      if (!cs) continue;
      add(cs, 1);
      for (let q = 0; q < (t == 'haven' ? 3 : 2); q++) near(a, 's', pick(cs));
    }
    // 공허 산호 숲: 세로 산호벽 1줄 + 산호 덤불 여러 개 (물어서 부술 수 있음)
    if (t == 'coral') {
      a.cor = [];
      const cadd = cs => cs.forEach(([x, y]) => a.cor.push({ c: x, r: y, hp: 3, on: 1, ess: 1 }));
      for (let tt = 0; tt < 40; tt++) {
        const c = pick([4, 5, 6, 13, 14, 15]),
          n = 4 + rnd(2),
          r0 = 1 + rnd(8 - n),
          cs = [];
        for (let r = r0; r < r0 + n; r++) cs.push([c, r]);
        if (cs.some(([x, y]) => !free(x, y) || !gap(x, y, cs))) continue;
        cadd(cs);
        break;
      }
      for (let i = 4 + rnd(3); i > 0; i--) {
        const cs = grow(1 + rnd(3));
        if (cs) cadd(cs);
      }
    }
    // 심연의 감시탑: 회전하는 등불 기둥 (감시자 방은 1개)
    if (t == 'watch') {
      a.tw = [];
      for (let tt = 0; tt < 80 && a.tw.length < (a.el ? 1 : 2); tt++) {
        const c = 2 + rnd(16),
          r = 1 + rnd(7);
        if (!free(c, r) || !gap(c, r, []) || a.tw.some(w => Math.abs(w.c - c) < 6)) continue;
        add([[c, r]], 3);
        a.tw.push({
          c,
          r,
          x: (c + 0.5) * C.T,
          y: (r + 0.5) * C.T - 6,
          a: Math.random() * 6.283,
          spd: (Math.random() < 0.5 ? 1 : -1) * (0.4 + Math.random() * 0.25),
          hw: 0.3,
          len: 460
        });
      }
    }
    for (
      let j = a.wt ? 0 : a.tr == 'swamp' ? 4 : a.tr == 'mine' || a.tr == 'haven' ? rnd(2) : rnd(3);
      j > 0;
      j--
    )
      for (let i = 0; i < 40; i++) {
        const c = 1 + rnd(16),
          r = 1 + rnd(6),
          k = a.tr == 'haven' ? 2 : a.tr == 'swamp' ? 3 : 2 + rnd(2),
          s = pick(ZS).map(([x, y]) => [c + x, r + y]);
        if (
          s.some(
            ([x, y]) =>
              x > 18 ||
              y > 7 ||
              res(x, y) ||
              a.obs.some(o => Math.abs(o[0] - x) < 1 && Math.abs(o[1] - y) < 1) ||
              (a.cor || []).some(o => o.c == x && o.r == y) ||
              a.zn.some(o => o[0] == x && o[1] == y)
          )
        )
          continue;
        s.forEach(([x, y]) => a.zn.push([x, y, k]));
        if (k == 3) {
          const xs = s.map(q => q[0]),
            ys = s.map(q => q[1]),
            T = C.T,
            x0 = Math.min(...xs),
            x1 = Math.max(...xs) + 1,
            y0 = Math.min(...ys),
            y1 = Math.max(...ys) + 1,
            cx = ((x0 + x1) / 2) * T,
            cy = ((y0 + y1) / 2) * T,
            w = ((x1 - x0) * T) / 2,
            h = ((y1 - y0) * T) / 2;
          const lb = [{ x: cx, y: cy, rx: w * 0.8, ry: h * 0.7, p: Math.random() * 6, q: Math.random() * 6 }];
          for (let n = 2 + rnd(2); n > 0; n--) {
            const an = Math.random() * 6.283;
            lb.push({
              x: cx + Math.cos(an) * w * 0.45,
              y: cy + Math.sin(an) * h * 0.35,
              rx: w * (0.35 + Math.random() * 0.2),
              ry: h * (0.35 + Math.random() * 0.2),
              p: Math.random() * 6,
              q: Math.random() * 6
            });
          }
          (a.pl = a.pl || []).push({ id: ++gid, lb });
        }
        near(a, 'l', pick(s), 0);
        if (k == 3) near(a, 'l', pick(s), 0);
        break;
      }
  }
  // ── 생태계 배치: 서식지(먹이원) → 1차 소비자 → 포식자 순으로 쌓는다 ──
  const nr = (a, k, n, c = [10, 4], g = 8) => {
    for (let q = 0; q < n; q++) near(a, k, c, g);
  };
  // 1) 일반 방은 떠도는 먹이 조금, 시작 방은 포식자 없는 먹이터
  for (const a of rooms) {
    if (a.tr) continue;
    if (a === start) {
      nr(a, 's', 3);
      nr(a, 'l', 1);
      nr(a, 'c', 1);
    } else {
      nr(a, 's', 1 + rnd(2), [2 + rnd(16), 1 + rnd(7)], 2);
      if (Math.random() < 0.3) nr(a, 'l', 1);
      if (Math.random() < 0.4) nr(a, 'c', 1);
    }
  }
  // 2) 특색 방 고유 먹이원
  for (const a of rooms) {
    const t = a.tr;
    if (t == 'brood') {
      nr(a, 's', 6);
      nr(a, 'l', 2);
    }
    if (t == 'dark') {
      nr(a, 'c', 4);
      nr(a, 'l', 2);
      a.gm = [];
      const rk = a.obs.filter(o => o[2] == 0);
      for (let i = 0; i < 60 && a.gm.length < 8; i++) {
        let c, r;
        if (rk.length && Math.random() < 0.6) {
          const o = pick(rk);
          c = o[0] + rnd(3) - 1;
          r = o[1] + rnd(3) - 1;
        } else {
          const sd = rnd(4);
          c = sd == 0 ? 1 : sd == 1 ? 18 : 1 + rnd(18);
          r = sd == 2 ? 1 : sd == 3 ? 7 : 1 + rnd(7);
        }
        if (
          c < 1 ||
          c > 18 ||
          r < 1 ||
          r > 7 ||
          a.obs.some(o => o[0] == c && o[1] == r) ||
          Object.values(a.hp || {}).some(h => Math.abs(h[0] - c) <= 1 && Math.abs(h[1] - r) <= 1) ||
          a.gm.some(g => Math.hypot(g[0] - (c + 0.5) * C.T, g[1] - (r + 0.5) * C.T) < 80)
        )
          continue;
        a.gm.push([
          (c + 0.5) * C.T + (Math.random() - 0.5) * 14,
          (r + 0.5) * C.T + (Math.random() - 0.5) * 14,
          Math.random() < 0.35 ? 1 : 0
        ]);
      }
    }
    if (t == 'flow') {
      a.vt = 1;
      a.vd = Math.random() < 0.5 ? 1 : -1;
      nr(a, 'c', 3);
      nr(a, 's', 2);
    }
    if (t == 'lair') {
      nr(a, 'c', 4, [10, 4], 3);
      nr(a, 'l', 4, [10, 4], 3);
    }
    if (t == 'coral') {
      nr(a, 's', 4);
      nr(a, 'c', 2);
    }
    if (t == 'watch') {
      nr(a, 'c', 3);
      nr(a, 's', 3);
      nr(a, 'l', 2);
    }
  }
  // 3) 소비자 → 포식자 (먹잇감이 충분한 곳에만, 시작 방에서 멀수록 많이)
  const P = (a, o) => a.en.push(Object.assign({ st: 'idle', t: 0, cd: 0, hit: 0, on: 1, avz: 1 }, o));
  const spot = (a, cells, avoid) => {
    for (let j = 0; j < 40; j++) {
      let c, r;
      if (cells && cells.length && j < 25) {
        const q = pick(cells);
        c = q[0] + rnd(3) - 1;
        r = q[1] + rnd(3) - 1;
      } else {
        c = 1 + rnd(18);
        r = 1 + rnd(7);
      }
      if (
        c < 1 ||
        c > 18 ||
        r < 1 ||
        r > 7 ||
        a.obs.some(o => o[0] == c && o[1] == r) ||
        (a.cor || []).some(o => o.c == c && o.r == r) ||
        (avoid && res(c, r))
      )
        continue;
      return { x: (c + 0.5) * C.T, y: (r + 0.5) * C.T };
    }
    return null;
  };
  const mk = (a, n, ag, cx = 10, cy = 4, rg = 8) => {
    for (let i = 0; i < n; i++)
      for (let j = 0; j < 30; j++) {
        const c = Math.max(1, Math.min(18, cx + rnd(2 * rg + 1) - rg)),
          r = Math.max(1, Math.min(7, cy + rnd(2 * rg + 1) - rg));
        if (a.obs.some(o => o[0] == c && o[1] == r) || (a.cor || []).some(o => o.c == c && o.r == r))
          continue;
        P(a, { x: (c + 0.5) * C.T, y: (r + 0.5) * C.T, hp: C.E.hp, ag });
        break;
      }
  };
  for (const a of rooms) {
    const t = a.tr,
      dd = dist.get(a) || 0,
      _dd = (a.dd = dd),
      rocks = a.obs.filter(o => o[2] == 0),
      rg = new Set(rocks.map(o => o[3])).size,
      cover = a.obs.filter(o => o[2] >= 1).concat(a.zn.filter(z => z[2] == 2));
    const ns = a.food.filter(f => f.t == 's').length,
      nl = a.food.filter(f => f.t == 'l').length,
      nc = a.food.filter(f => f.t == 'c').length;
    // 제르사이 유생: 결정이 있는 바위 지대 (결정 3개당 1마리)
    const ng =
      t == 'mine' ? 3 + rnd(2) : rg >= 2 && a !== start && t != 'haven' ? Math.min(3, Math.floor(nc / 3)) : 0;
    for (let i = 0; i < ng; i++) {
      const p = spot(a, rocks);
      if (p) P(a, { k: 'gna', ...p, hp: C.G.hp, sz: 1 });
    }
    if (a === start || t == 'haven') continue;
    if (z == 2 && t != 'coral' && t != 'watch' && Math.random() < 0.5)
      for (let i = 1 + rnd(2); i > 0; i--) {
        const p = spot(a, null, 1);
        if (p) P(a, { k: 'lsp', ...p, hp: C.LS.hp });
      }
    // 땅울음: 유생이 2마리 이상 사는 바위 지대에만
    const nrk =
      t == 'mine'
        ? 1 + (Math.random() < 0.5 ? 1 : 0)
        : t != 'flow' && t != 'coral' && t != 'watch' && ng >= 2 && rg >= 3 && dd >= 2 && Math.random() < 0.35
          ? 1
          : 0;
    for (let i = 0; i < nrk; i++) {
      const p = spot(a, rocks, 1);
      if (p) P(a, { k: 'rek', ...p, hp: C.R.hp, st: 'under' });
    }
    // 산호 숲: 산호 속에 숨은 가시 산호충 (+정예 산호 여왕)
    if (t == 'coral') {
      const hs = [];
      for (const o of a.cor.slice().sort(() => Math.random() - 0.5)) {
        if (hs.length >= (a.el ? 1 + rnd(2) : 2 + rnd(2))) break;
        if (hs.some(h => Math.abs(h.c - o.c) + Math.abs(h.r - o.r) < 3)) continue;
        hs.push(o);
        P(a, {
          k: 'spn',
          x: (o.c + 0.5) * C.T,
          y: (o.r + 0.5) * C.T,
          hp: C.SP.hp,
          home: o,
          st: 'hide',
          fa: 0
        });
      }
      if (a.el) {
        const p = spot(a, null, 1);
        if (p) P(a, { k: 'qn', ...p, hp: C.QN.hp, cd: 2 });
      }
      for (let i = 1 + rnd(2); i > 0; i--) {
        const p = spot(a, null, 1);
        if (p) P(a, { k: 'lsp', ...p, hp: C.LS.hp });
      }
      continue;
    }
    // 감시탑: 빛 포자 (+정예 감시자, 아니면 그림자 속 낫그늘)
    if (t == 'watch') {
      for (let i = a.el ? 1 + rnd(2) : 2 + rnd(2); i > 0; i--) {
        const p = spot(a, null, 1);
        if (p) P(a, { k: 'lsp', ...p, hp: C.LS.hp });
      }
      if (a.el) {
        const p = spot(a, null, 1);
        if (p)
          P(a, { k: 'wd', ...p, hp: C.WD.hp, fa: Math.random() * 6.283, sd: Math.random() < 0.5 ? 1 : -1 });
        const q = spot(a, rocks, 1);
        if (q) P(a, { ...q, hp: C.E.hp });
      } else if (dd >= 2) {
        const p = spot(a, rocks, 1);
        if (p) P(a, { ...p, hp: C.E.hp });
      }
      continue;
    }
    if (t == 'dark') {
      mk(a, 2, 150);
      continue;
    }
    if (t == 'lair') {
      mk(a, 3, 130, 10, 4, 3);
      continue;
    }
    if (t == 'mine' || t == 'flow') continue;
    // 낫그늘: 유충 수에 비례, 나무·덤불 근처에 매복
    const prey = ns + nl * 2,
      cap = dd <= 1 ? 0 : dd <= 3 ? 1 : 2;
    let nk = Math.min(cap, (prey >= 5 ? 1 : 0) + (prey >= 12 ? 1 : 0));
    if (t == 'brood') nk = Math.max(1, nk) + (dd >= 2 ? 1 : 0);
    for (let i = 0; i < nk; i++) {
      const p = spot(a, cover, 1);
      if (p) P(a, { ...p, hp: C.E.hp });
    }
  }
  // 4) 공허의 소용돌이: 보이드링 무리
  for (const a of rooms)
    if (a.vt) {
      const vx = a.vx ?? 400,
        vy = a.vy ?? 180;
      for (let i = 3 + rnd(2); i > 0; i--)
        for (let j = 0; j < 40; j++) {
          const x = 90 + Math.random() * 620,
            y = 80 + Math.random() * 200,
            c = Math.floor(x / C.T),
            r = Math.floor(y / C.T);
          if (
            Math.hypot(x - vx, y - vy) < 160 ||
            a.obs.some(o => Math.abs(o[0] - c) <= 1 && Math.abs(o[1] - r) <= 1)
          )
            continue;
          P(a, { k: 'lmp', x, y, hp: C.LM.hp, st: 'swim' });
          break;
        }
    }
  // v130 생태: 칠성장어가 사는 방에는 먹이(진드기)도, 칠성장어를 노리는 낫그늘도
  for (const a of rooms)
    if (a.en.some(e => e.k == 'lmp')) {
      for (let i = 0; i < 3; i++) near(a, 's', [3 + rnd(14), 2 + rnd(5)], 2);
      if (Math.random() < 0.6 && a !== start)
        for (let j = 0; j < 30; j++) {
          const x = 90 + Math.random() * 620,
            y = 80 + Math.random() * 200,
            c = Math.floor(x / C.T),
            r = Math.floor(y / C.T);
          if (
            Math.hypot(x - (a.vx ?? 400), y - (a.vy ?? 180)) < 170 ||
            a.obs.some(o => Math.abs(o[0] - c) <= 1 && Math.abs(o[1] - r) <= 1)
          )
            continue;
          P(a, { x, y, hp: C.E.hp });
          break;
        }
    }
  // 땅울음 굴: 땅울음이 사는 방에 이어진 통로에만, 한 방에 1개까지
  for (const a of rooms) {
    if (!a.en.some(e => e.k == 'rek') || has(a, 'hole')) continue;
    const c = links(a).filter(([k, b]) => a.ct[k] == 'cave' && !has(b, 'hole')),
      c2 = c.filter(([k, b]) => b.en.some(e => e.k == 'rek')),
      pl = c2.length ? c2 : c;
    if (pl.length) {
      const [k, b, o] = pick(pl);
      a.ct[k] = b.ct[o] = 'hole';
    }
  }
  // 입구 매복 방지: 낫그늘·땅울음은 출입구(동굴·땅굴·균열)에서 150px 이상 떨어진 곳으로 (엄폐물 근처 우선)
  for (const a of rooms) {
    const EP = [];
    if (a.d.N && a.ct.N == 'cave') EP.push([400, 60]);
    if (a.d.S && a.ct.S == 'cave') EP.push([400, 300]);
    if (a.d.W && a.ct.W == 'cave') EP.push([60, 180]);
    if (a.d.E && a.ct.E == 'cave') EP.push([740, 180]);
    for (const k in a.hp || {})
      if (a.d[k] && (a.ct[k] == 'hole' || a.ct[k] == 'rift' || a.ct[k] == 'vort'))
        EP.push([(a.hp[k][0] + 0.5) * C.T, (a.hp[k][1] + 0.5) * C.T]);
    const far = (x, y) => EP.every(([px, py]) => Math.hypot(px - x, py - y) >= 150),
      cov = a.obs.filter(o => o[2] >= 1).concat(a.zn.filter(z => z[2] == 2));
    for (const e of a.en) {
      if (!(e.k == null || e.k == 'rek') || far(e.x, e.y)) continue;
      for (let j = 0; j < 80; j++) {
        let c, r;
        if (j < 40 && cov.length && e.k == null) {
          const q = pick(cov);
          c = q[0] + rnd(3) - 1;
          r = q[1] + rnd(3) - 1;
        } else {
          c = 1 + rnd(18);
          r = 1 + rnd(7);
        }
        const x = (c + 0.5) * C.T,
          y = (r + 0.5) * C.T;
        if (
          c < 1 ||
          c > 18 ||
          r < 1 ||
          r > 7 ||
          a.obs.some(o => o[0] == c && o[1] == r) ||
          !far(x, y) ||
          a.en.some(o => o !== e && Math.hypot(o.x - x, o.y - y) < 50)
        )
          continue;
        e.x = x;
        e.y = y;
        break;
      }
    }
  }
  return { rooms, start, exit, at };
}
