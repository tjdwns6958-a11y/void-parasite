// [아트팀] ART-R17 시안 — 독 늪·광맥 웅덩이(poolTex) 채도를 낮춰 그린다. 시험본에만 주입(게임 파일은 그대로).
// 사용: SAT=0.8 node tools/art/shoot.js swamp out.png docs/art/r17/mock_sat.js
(function () {
  const K = Number((window.__OPT || '1')) || 1;
  const ds = h => {
    const r = parseInt(h.slice(1, 3), 16) / 255, g = parseInt(h.slice(3, 5), 16) / 255, b = parseInt(h.slice(5, 7), 16) / 255;
    const L = 0.299 * r + 0.587 * g + 0.114 * b, f = c => Math.round(Math.max(0, Math.min(1, L + (c - L) * K)) * 255).toString(16).padStart(2, '0');
    return '#' + f(r) + f(g) + f(b);
  };
  window.poolTex = function (s, key, lb, b) {
    const W = Math.ceil((b.X - b.x) / 2), H = Math.ceil((b.Y - b.y) / 2),
      In = (wx, wy) => lb.some(l => inL(l, wx, wy)),
      Dp = (wx, wy) => lb.some(l => inL({ ...l, rx: l.rx * 0.62, ry: l.ry * 0.62 }, wx, wy));
    tex(s, key, W, H, 2, x => {
      for (let v = 0; v < H; v++) for (let u = 0; u < W; u++) {
        const wx = b.x + u * 2 + 1, wy = b.y + v * 2 + 1;
        if (!In(wx, wy)) { if (In(wx, wy - 4)) { x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(u, v, 1, 1); } continue; }
        const ed = !In(wx - 2, wy) || !In(wx + 2, wy) || !In(wx, wy - 2) || !In(wx, wy + 2), lip = !In(wx, wy - 4);
        let c = ed ? '#06121a' : Dp(wx, wy) ? '#0f2a30' : lip ? '#2e6c68' : '#1a4a4c';
        if (!ed && Math.random() < 0.04) c = '#7ad8d0';
        x.fillStyle = ds(c); x.fillRect(u, v, 1, 1);
      }
      for (let n = 0; n < lb.length * 2; n++) {
        const l = pick(lb), a = Math.random() * 6.283, r = Math.random() * 0.6,
          bx = (l.x + Math.cos(a) * l.rx * r - b.x) / 2, by = (l.y + Math.sin(a) * l.ry * r - b.y) / 2;
        disc(x, bx, by, 1.4, ds('#3a8c86')); x.fillStyle = ds('#b8f4ee'); x.fillRect((bx - 1) | 0, (by - 1) | 0, 1, 1);
      }
    });
  };
})();
