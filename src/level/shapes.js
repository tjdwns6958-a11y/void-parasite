// 웅덩이·바위 모양 도우미(inL · pbox · poolTex · rockTex)
function rockTex(s, key, cells, v) {
  const W = Math.max(...cells.map(c => c[0])) + 1,
    H = Math.max(...cells.map(c => c[1])) + 1,
    has = (i, j) => cells.some(c => c[0] == i && c[1] == j);
  const B =
    s.zi == 1
      ? v
        ? { ol: '#16121f', base: '#5a5270', hi: '#8a80a6', face: '#3c3450', fd: '#2a2438', spk: '#4a4262' }
        : { ol: '#141224', base: '#545474', hi: '#8280aa', face: '#363654', fd: '#26263e', spk: '#46446a' }
      : v
        ? { ol: '#0a0812', base: '#2c2440', hi: '#4c4068', face: '#1c1630', fd: '#130f22', spk: '#3c3058' }
        : { ol: '#080814', base: '#262442', hi: '#423e6c', face: '#181632', fd: '#100e24', spk: '#34305c' };
  // 셀마다 큰 바위 하나 + 이웃 사이 이음 바위, 뒤에서 앞으로 겹쳐 그려 자연스러운 돌무더기로
  const bs = [];
  cells.forEach(([i, j]) => {
    const r = 7.5 + Math.random() * 2;
    bs.push({
      x: i * 20 + 10 + (Math.random() - 0.5) * 3,
      y: j * 20 + 8 + (Math.random() - 0.5) * 2,
      rx: r,
      ry: r * 0.78,
      h: 4 + rnd(2),
      p: Math.random() * 6,
      q: Math.random() * 6
    });
  });
  cells.forEach(([i, j]) => {
    if (has(i + 1, j) && Math.random() < 0.7) {
      const r = 5 + Math.random() * 2;
      bs.push({
        x: i * 20 + 20,
        y: j * 20 + 9 + (Math.random() - 0.5) * 3,
        rx: r,
        ry: r * 0.8,
        h: 3,
        p: Math.random() * 6,
        q: Math.random() * 6
      });
    }
    if (has(i, j + 1) && Math.random() < 0.7) {
      const r = 5.5 + Math.random() * 2;
      bs.push({
        x: i * 20 + 10 + (Math.random() - 0.5) * 4,
        y: j * 20 + 19,
        rx: r,
        ry: r * 0.8,
        h: 4,
        p: Math.random() * 6,
        q: Math.random() * 6
      });
    }
  });
  if (cells.length == 1 && Math.random() < 0.6) {
    const [i, j] = cells[0];
    bs.push({ x: i * 20 + 14, y: j * 20 + 14, rx: 3.2, ry: 2.6, h: 2, p: 1, q: 2 });
  }
  bs.sort((a, b) => a.y - b.y);
  const inE = (o, px, py) => {
    const dx = (px - o.x) / o.rx,
      dy = (py - o.y) / o.ry,
      t = Math.atan2(dy, dx),
      k = 1 + 0.13 * Math.sin(3 * t + o.p) + 0.07 * Math.sin(5 * t + o.q);
    return dx * dx + dy * dy <= k * k;
  };
  const inB = (o, px, py) => {
    for (let t = 0; t <= o.h; t++) if (inE(o, px, py - t)) return true;
    return false;
  };
  tex(s, key, W * 20, H * 20, 2, x => {
    const w = W * 20,
      h = H * 20;
    for (let py = 0; py < h; py++)
      for (let px = 0; px < w; px++)
        if (!bs.some(o => inB(o, px, py)) && bs.some(o => inB(o, px - 1, py - 2))) {
          x.fillStyle = 'rgba(0,0,0,.35)';
          x.fillRect(px, py, 1, 1);
        }
    for (const o of bs) {
      const x0 = Math.max(0, (o.x - o.rx * 1.3) | 0),
        x1 = Math.min(w - 1, (o.x + o.rx * 1.3 + 1) | 0),
        y0 = Math.max(0, (o.y - o.ry * 1.3) | 0),
        y1 = Math.min(h - 1, (o.y + o.ry * 1.3 + o.h + 1) | 0);
      for (let py = y0; py <= y1; py++)
        for (let px = x0; px <= x1; px++) {
          if (!inB(o, px, py)) continue;
          const top = inE(o, px, py),
            ed = !inB(o, px - 1, py) || !inB(o, px + 1, py) || !inB(o, px, py + 1) || !inB(o, px, py - 1),
            rim = top && !inE(o, px, py + 1);
          let c;
          if (ed) c = B.ol;
          else if (!top) c = py - o.y > o.ry + o.h * 0.4 ? B.fd : B.face;
          else if (rim) c = B.ol;
          else {
            const lx = (px - o.x) / o.rx,
              ly = (py - o.y) / o.ry;
            c = lx + ly < -0.55 ? B.hi : B.base;
            if (Math.random() < 0.06) c = B.spk;
          }
          x.fillStyle = c;
          x.fillRect(px, py, 1, 1);
        }
      if (o.rx > 6) {
        x.fillStyle = B.ol;
        let cx = (o.x - 2 + rnd(4)) | 0,
          cy = (o.y - o.ry * 0.5) | 0;
        for (let q = 0; q < 5; q++) {
          if (inE(o, cx, cy)) x.fillRect(cx, cy, 1, 1);
          cx += rnd(3) - 1;
          cy += 1;
        }
        x.fillStyle = '#6a5e96';
        x.fillRect((o.x - o.rx * 0.45) | 0, (o.y - o.ry * 0.55) | 0, 2, 1);
      }
    }
    if (cells.length > 1 && Math.random() < 0.8) {
      const o = bs[rnd(bs.length)],
        bx = o.x | 0,
        by = (o.y - 1) | 0;
      for (let k = 0; k < 3; k++) {
        const hx = bx + k * 3 - 3,
          hh = 4 + rnd(4);
        x.fillStyle = k % 2 ? '#3c2478' : '#22446e';
        x.fillRect(hx, by - hh, 2, hh);
        x.fillStyle = k % 2 ? '#8466c8' : '#5a8cb8';
        x.fillRect(hx, by - hh, 1, hh - 1);
      }
    }
  });
}

function inL(o, px, py) {
  const dx = (px - o.x) / o.rx,
    dy = (py - o.y) / o.ry,
    t = Math.atan2(dy, dx),
    k = 1 + 0.13 * Math.sin(3 * t + o.p) + 0.07 * Math.sin(5 * t + o.q);
  return dx * dx + dy * dy <= k * k;
}
function pbox(lb) {
  const x = Math.min(...lb.map(l => l.x - l.rx * 1.25)),
    y = Math.min(...lb.map(l => l.y - l.ry * 1.25)),
    X = Math.max(...lb.map(l => l.x + l.rx * 1.25)),
    Y = Math.max(...lb.map(l => l.y + l.ry * 1.25));
  return { x: x | 0, y: y | 0, X, Y };
}
function poolTex(s, key, lb, b) {
  const W = Math.ceil((b.X - b.x) / 2),
    H = Math.ceil((b.Y - b.y) / 2),
    In = (wx, wy) => lb.some(l => inL(l, wx, wy)),
    Dp = (wx, wy) => lb.some(l => inL({ ...l, rx: l.rx * 0.62, ry: l.ry * 0.62 }, wx, wy));
  tex(s, key, W, H, 2, x => {
    for (let v = 0; v < H; v++)
      for (let u = 0; u < W; u++) {
        const wx = b.x + u * 2 + 1,
          wy = b.y + v * 2 + 1;
        if (!In(wx, wy)) {
          if (In(wx, wy - 4)) {
            x.fillStyle = 'rgba(0,0,0,.25)';
            x.fillRect(u, v, 1, 1);
          }
          continue;
        }
        const ed = !In(wx - 2, wy) || !In(wx + 2, wy) || !In(wx, wy - 2) || !In(wx, wy + 2),
          lip = !In(wx, wy - 4);
        let c = ed ? '#06121a' : Dp(wx, wy) ? '#0f2a30' : lip ? '#2e6c68' : '#1a4a4c';
        if (!ed && Math.random() < 0.04) c = '#7ad8d0';
        x.fillStyle = c;
        x.fillRect(u, v, 1, 1);
      }
    for (let n = 0; n < lb.length * 2; n++) {
      const l = pick(lb),
        a = Math.random() * 6.283,
        r = Math.random() * 0.6,
        bx = (l.x + Math.cos(a) * l.rx * r - b.x) / 2,
        by = (l.y + Math.sin(a) * l.ry * r - b.y) / 2;
      disc(x, bx, by, 1.4, '#3a8c86');
      x.fillStyle = '#b8f4ee';
      x.fillRect((bx - 1) | 0, (by - 1) | 0, 1, 1);
    }
  });
}
