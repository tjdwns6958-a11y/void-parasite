// [아트팀] ART-R15 시안 — 최종 보스 방(별빛 방)에 생명감: 끊긴 바위 조각 · 공허 틈 웅덩이 · 가장자리 작은 생물
// 시험본에만 주입(게임 파일은 그대로). 사용: OPT=A|B|C node tools/art/shoot.js sw out.png docs/art/r15/mock_boss.js
// 기준: 텔레그래프(depth 1.5)·보스·플레이어보다 아래(depth 0.6~0.9), 가운데 띠를 비워 둔다, 빛나는 비율 25~35%(AUDIT 5절).
(function () {
  const V = (window.__OPT || 'B').toUpperCase();
  const cfg = {
    A: { pools: [[118, 96, 40, 15], [612, 236, 46, 17]], rocks: 5, crit: 0 },
    B: { pools: [[118, 96, 40, 15], [612, 236, 46, 17], [128, 262, 30, 11]], rocks: 8, crit: 4 },
    C: { pools: [[118, 96, 40, 15], [612, 236, 46, 17], [128, 262, 30, 11], [650, 96, 34, 13]], rocks: 11, crit: 7 }
  }[V] || null;
  let sd = 9137;
  const R = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  window.__mock = function (s) {
    if (!cfg || s.__r15) return; s.__r15 = 1;
    const P = (x, c, X, Y, w = 1, h = 1) => { x.fillStyle = c; x.fillRect(X, Y, w, h); };
    // 공허 틈 웅덩이: 검은 속 + 가는 보라 심 + 25~35%만 빛나는 알갱이(2px 격자)
    cfg.pools.forEach(([cx, cy, rx, ry], i) => {
      const W = Math.ceil(rx / 2 + 6), H = Math.ceil(ry / 2 + 6), key = 'r15p' + V + i;
      tex(s, key, W * 2, H * 2, 2, x => {
        for (let v = 0; v < H * 2; v++) for (let u = 0; u < W * 2; u++) {
          const dx = (u - W) / (rx / 2 * (0.9 + 0.2 * Math.sin(v * 0.7 + i))), dy = (v - H) / (ry / 2);
          const d = dx * dx + dy * dy;
          if (d < 1) { P(x, d > 0.72 ? '#2a1450' : d > 0.4 ? '#150a2c' : '#0a0418', u, v); if (d > 0.72 && R() < 0.3) P(x, R() < 0.5 ? '#b890ff' : '#8a5ad8', u, v); }
          else if (d < 1.22 && R() < 0.5) P(x, '#3a2468', u, v);
        }
        for (let k = 0; k < 3; k++) { const a = R() * 6.28; P(x, '#d8c4ff', Math.round(W + Math.cos(a) * rx / 2.6), Math.round(H + Math.sin(a) * ry / 2.6)); }
      });
      const im = s.add.image(cx, cy, key).setDepth(0.62); s.dec.push(im);
      const gl = s.add.image(cx, cy, 'wglow').setTint(0x9a70ff).setAlpha(0.22).setScale(rx / 40).setDepth(0.6).setBlendMode(Phaser.BlendModes.ADD); s.dec.push(gl);
      s.tweens.add({ targets: gl, alpha: { from: 0.14, to: 0.3 }, duration: 1800 + i * 330, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    });
    // 끊긴 바위 조각: 가장자리 위주, 가운데(x 220~580, y 70~280) 비움
    const spots = [[70, 160], [120, 308], [250, 322], [330, 40], [470, 44], [560, 318], [720, 170], [735, 306], [60, 60], [300, 306], [700, 52]];
    for (let n = 0; n < cfg.rocks; n++) {
      const [bx, by] = spots[n % spots.length], w = 11 + Math.floor(R() * 9), h = 7 + Math.floor(R() * 5), key = 'r15r' + V + n;
      tex(s, key, w + 4, h + 6, 2, x => {
        const ox = 2, oy = 1;
        for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) {
          const e = ((u - w / 2 + 0.5) / (w / 2)) ** 2 + ((v - h / 2 + 0.5) / (h / 2)) ** 2;
          if (e > 1.05 - 0.25 * R()) continue;
          P(x, e > 0.7 ? '#0a0812' : v < h * 0.4 && u < w * 0.6 ? '#4c4068' : v > h * 0.65 ? '#1c1630' : '#2c2440', ox + u, oy + v);
        }
        P(x, '#0a0812', ox + 1, oy + h, w - 2, 1); // 아래 그림자 띠
      });
      const im = s.add.image(bx + (R() - 0.5) * 16, by + (R() - 0.5) * 8, key).setDepth(0.7).setFlipX(R() < 0.5); s.dec.push(im);
      if (R() < 0.5) { const sp = s.add.rectangle(im.x + 2, im.y - 7, 2, 2, 0xb08cff, 0.8).setDepth(0.71); s.dec.push(sp); s.tweens.add({ targets: sp, y: sp.y - 10, alpha: 0, duration: 2200 + R() * 1200, repeat: -1 }); }
    }
    // 가장자리로 도망치는 작은 생물(3마디 유충, 보라 톤). 플레이어·보스가 가까우면 멀어진다.
    for (let n = 0; n < cfg.crit; n++) {
      const key = 'r15c' + V + n % 2;
      if (!s.textures.exists(key)) tex(s, key, 12, 6, 2, x => { P(x, '#0a0812', 0, 1, 12, 4); P(x, '#5a3a98', 1, 2, 3, 2); P(x, '#7a5ac0', 4, 2, 3, 2); P(x, '#a88af0', 7, 2, 3, 2); P(x, '#fff0ff', 9, 2, 1, 1); P(x, '#8a6ad0', 2, 0, 1, 1); P(x, '#8a6ad0', 6, 0, 1, 1); P(x, '#8a6ad0', 5, 5, 1, 1); P(x, '#8a6ad0', 9, 5, 1, 1); });
      const side = n % 4, e = [[40, 120 + R() * 140], [760, 120 + R() * 140], [160 + R() * 480, 40], [160 + R() * 480, 322]][side];
      const c = s.add.image(e[0] + (side == 0 ? 8 : side == 1 ? -8 : 0), e[1] + (side == 2 ? 8 : side == 3 ? -8 : 0), key).setDepth(0.8).setAngle(side < 2 ? 90 : 0); s.dec.push(c);
      const along = side < 2 ? 'y' : 'x';
      s.tweens.add({ targets: c, [along]: c[along] + (R() < 0.5 ? -1 : 1) * (40 + R() * 40), duration: 3200 + R() * 2000, yoyo: true, repeat: -1, ease: 'Sine.inOut', onYoyo: () => c.setFlip(!c.flipX, false) });
    }
  };
})();
