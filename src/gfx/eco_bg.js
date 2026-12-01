// 방 이름에 맞는 바닥 장식(400x180 캔버스를 2배로)
// ===== v130 방 이름에 맞는 바닥 장식 (400x180 캔버스를 2배로) =====
const ECOBG = (() => {
  const bl = (x, cx, cy, rx, ry, c) => {
      x.fillStyle = c;
      x.beginPath();
      x.ellipse(cx, cy, rx, ry, 0, 0, 6.283);
      x.fill();
    },
    px = (x, a, b, c) => {
      x.fillStyle = c;
      x.fillRect(a | 0, b | 0, 1, 1);
    },
    walk = (x, R, sx, sy, n, st, c, w) => {
      x.strokeStyle = c;
      x.lineWidth = w;
      x.beginPath();
      x.moveTo(sx, sy);
      let a = R() * 6.283;
      for (let i = 0; i < n; i++) {
        a += (R() - 0.5) * 1.2;
        sx += Math.cos(a) * st;
        sy += Math.sin(a) * st;
        x.lineTo(sx, sy);
      }
      x.stroke();
    };
  return {
    haven: (x, R, W, H) => {
      for (let i = 0; i < 9; i++) {
        const cx = 20 + R() * 360,
          cy = 20 + R() * 140,
          rx = 10 + R() * 18;
        bl(x, cx, cy, rx, rx * 0.55, 'rgba(70,150,130,.14)');
        for (let j = 0; j < 16; j++)
          px(
            x,
            cx + (R() - 0.5) * rx * 1.6,
            cy + (R() - 0.5) * rx * 0.8,
            R() < 0.3 ? 'rgba(170,255,220,.55)' : 'rgba(110,200,170,.4)'
          );
      }
      x.strokeStyle = 'rgba(210,190,240,.10)';
      x.lineWidth = 1;
      for (let i = 0; i < 5; i++) {
        x.beginPath();
        x.ellipse(200, 92, 40 + i * 7, 18 + i * 3, 0, R() * 6, R() * 6 + 4);
        x.stroke();
      }
    },
    brood: (x, R, W, H) => {
      for (let i = 0; i < 10; i++) walk(x, R, R() * W, R() * H, 14, 9, 'rgba(200,110,190,.16)', 1);
      for (let i = 0; i < 9; i++) {
        const cx = 20 + R() * 360,
          cy = 24 + R() * 132,
          n = 3 + ((R() * 5) | 0);
        for (let j = 0; j < n; j++) {
          const ex = cx + (R() - 0.5) * 16,
            ey = cy + (R() - 0.5) * 9;
          bl(x, ex, ey, 3.4, 2.6, 'rgba(40,20,50,.45)');
          bl(x, ex, ey - 0.4, 2.8, 2.1, 'rgba(225,205,245,.38)');
          px(x, ex, ey, 'rgba(150,80,170,.7)');
        }
      }
    },
    mine: (x, R, W, H) => {
      for (let i = 0; i < 7; i++) {
        const sx = R() * W,
          sy = R() * H;
        walk(x, R, sx, sy, 10, 7, 'rgba(80,200,255,.08)', 3);
        walk(x, R, sx, sy, 10, 7, 'rgba(110,225,255,.35)', 1);
      }
      for (let i = 0; i < 26; i++) {
        const cx = R() * W,
          cy = R() * H;
        px(x, cx, cy - 1, 'rgba(200,245,255,.7)');
        px(x, cx - 1, cy, 'rgba(120,220,255,.6)');
        px(x, cx + 1, cy, 'rgba(120,220,255,.6)');
        px(x, cx, cy + 1, 'rgba(80,170,230,.6)');
      }
    },
    swamp: (x, R, W, H) => {
      for (let i = 0; i < 12; i++) {
        const cx = R() * W,
          cy = R() * H,
          rx = 14 + R() * 26;
        bl(x, cx, cy, rx, rx * 0.5, 'rgba(16,58,58,.30)');
      }
      x.lineWidth = 1;
      for (let i = 0; i < 10; i++) {
        const cx = 20 + R() * 360,
          cy = 20 + R() * 140;
        for (let k = 1; k <= 3; k++) {
          x.strokeStyle = 'rgba(120,220,210,' + (0.22 - k * 0.05) + ')';
          x.beginPath();
          x.ellipse(cx, cy, k * 3.5, k * 1.8, 0, 0, 6.283);
          x.stroke();
        }
      }
      for (let i = 0; i < 30; i++)
        px(x, R() * W, R() * H, R() < 0.5 ? 'rgba(150,240,220,.45)' : 'rgba(90,190,170,.35)');
    },
    flow: (x, R, W, H) => {
      x.lineWidth = 1;
      for (let i = 0; i < 14; i++) {
        x.strokeStyle = 'rgba(150,120,255,' + (0.06 + R() * 0.08) + ')';
        x.beginPath();
        const cx = R() * W,
          cy = R() * H,
          r = 20 + R() * 60,
          a = R() * 6;
        x.ellipse(cx, cy, r, r * 0.45, 0, a, a + 1.2 + R());
        x.stroke();
      }
    },
    lair: (x, R, W, H) => {
      for (let i = 0; i < 7; i++) {
        const cx = R() * W,
          cy = R() * H,
          rx = 8 + R() * 16;
        bl(x, cx, cy, rx, rx * 0.55, 'rgba(80,16,44,.26)');
      }
      for (let i = 0; i < 9; i++) {
        const cx = 20 + R() * 360,
          cy = 20 + R() * 140,
          a = R() * 6.283,
          l = 5 + R() * 6,
          ex = cx + Math.cos(a) * l,
          ey = cy + Math.sin(a) * l * 0.6;
        x.strokeStyle = 'rgba(205,200,220,.55)';
        x.lineWidth = 1.4;
        x.beginPath();
        x.moveTo(cx, cy);
        x.lineTo(ex, ey);
        x.stroke();
        bl(x, cx, cy, 1.4, 1.2, 'rgba(220,215,235,.6)');
        bl(x, ex, ey, 1.4, 1.2, 'rgba(220,215,235,.6)');
      }
      x.strokeStyle = 'rgba(14,6,20,.55)';
      x.lineWidth = 1;
      for (let i = 0; i < 7; i++) {
        const cx = 20 + R() * 360,
          cy = 20 + R() * 140,
          a = R() * 6.283;
        for (let k = -1; k <= 1; k++) {
          const ox = Math.cos(a + 1.57) * k * 2.5,
            oy = Math.sin(a + 1.57) * k * 2.5;
          x.beginPath();
          x.moveTo(cx + ox, cy + oy);
          x.lineTo(cx + ox + Math.cos(a) * 9, cy + oy + Math.sin(a) * 9);
          x.stroke();
        }
      }
    },
    dark: (x, R, W, H) => {
      for (let i = 0; i < 10; i++) {
        const cx = R() * W,
          cy = R() * H;
        bl(x, cx, cy, 7, 4, 'rgba(80,240,210,.05)');
        for (let j = 0; j < 6; j++)
          px(x, cx + (R() - 0.5) * 10, cy + (R() - 0.5) * 6, 'rgba(130,255,225,.55)');
      }
    },
    coral: (x, R, W, H) => {
      for (let i = 0; i < 10; i++) {
        const cx = R() * W,
          cy = R() * H,
          rx = 16 + R() * 24;
        bl(x, cx, cy, rx, rx * 0.45, 'rgba(150,120,175,.10)');
      }
      x.lineWidth = 1;
      for (let i = 0; i < 8; i++) {
        x.strokeStyle = 'rgba(190,170,220,.10)';
        x.beginPath();
        const y0 = R() * H;
        x.moveTo(0, y0);
        for (let k = 0; k <= 8; k++) x.lineTo(k * 50, y0 + Math.sin(k * 1.3 + i) * 4);
        x.stroke();
      }
      for (let i = 0; i < 12; i++) {
        const cx = R() * W,
          cy = R() * H;
        x.strokeStyle = 'rgba(225,120,195,.45)';
        x.beginPath();
        x.moveTo(cx, cy);
        x.lineTo(cx - 3, cy - 4);
        x.moveTo(cx, cy);
        x.lineTo(cx + 3, cy - 5);
        x.moveTo(cx, cy);
        x.lineTo(cx, cy - 6);
        x.stroke();
      }
    },
    watch: (x, R, W, H) => {
      x.lineWidth = 1;
      for (let gy = 8; gy < H - 8; gy += 22)
        for (let gx = 8 + ((gy / 22) % 2) * 14; gx < W - 8; gx += 28) {
          if (R() < 0.3) continue;
          x.strokeStyle = 'rgba(160,175,205,' + (0.06 + R() * 0.07) + ')';
          x.strokeRect(gx, gy, 26, 20);
          if (R() < 0.2) {
            x.beginPath();
            x.moveTo(gx + R() * 26, gy);
            x.lineTo(gx + R() * 26, gy + 20);
            x.stroke();
          }
        }
      for (let i = 0; i < 4; i++) {
        const cx = R() * W,
          cy = R() * H,
          a = R() * 6.283;
        x.strokeStyle = 'rgba(8,8,18,.28)';
        x.lineWidth = 5;
        x.beginPath();
        x.moveTo(cx, cy);
        x.lineTo(cx + Math.cos(a) * 60, cy + Math.sin(a) * 30);
        x.stroke();
      }
      for (let i = 0; i < 18; i++) bl(x, R() * W, R() * H, 1.5, 1, 'rgba(150,150,175,.4)');
    }
  };
})();
