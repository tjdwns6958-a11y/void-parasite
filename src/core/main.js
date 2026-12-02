// 부팅: Phaser.Game 만들기 · 화면 배율 감시
window.__vpBoot = () => {
  if (window.GAME) return;
  window.GAME = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    width: C.W * VZ,
    height: C.H * VZ,
    backgroundColor: '#120e1a',
    // limit은 목표보다 1 크게: Phaser는 '쌓인 시간 ≥ 1000/limit'일 때만 그리는데, limit=60이면 60Hz 화면에서 2틱 합이 딱 경계라
    // 실제로 38fps(30은 23fps)까지 떨어진다(2026-12-02 실측: 60→38.5 · 61→60 · 30→22.8 · 31→30). 120Hz에서도 60→46fps였다.
    fps: { target: window.__vpFps || 60, limit: (window.__vpFps || 60) + 1 },
    render: { antialias: false, powerPreference: 'default' },
    physics: { default: 'arcade', arcade: { debug: false } },
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene: G
  });
};
{
  const L = Object.values(window.__v116Im || {}).concat(
    Object.values(window.__v120Im || {}),
    Object.values(window.__v123Im || {}),
    Object.values(window.__v124Im || {}),
    Object.values(window.__v125Im || {}),
    Object.values(window.__v126Im || {}),
    Object.values(window.__v127Im || {}),
    Object.values(window.__v128Im || {}),
    Object.values(window.__v131Im || {}),
    Object.values(window.__v135Im || {}),
    Object.values(window.__v136Im || {}),
    Object.values(window.__v137Im || {}),
    Object.values(window.__v139Im || {}),
    Object.values(window.__artIm || {})
  );
  Promise.race([
    Promise.all(L.map(i => (i.decode ? i.decode().catch(() => 0) : 0))),
    new Promise(r => setTimeout(r, 1500))
  ]).then(() => __vpBoot());
}
// 실제로 그린 프레임 수(1초마다 window.__vpFrps). Phaser의 actualFps는 상한과 상관없이 화면 갱신 틱을 세서 쓰지 않는다
setInterval(() => {
  try {
    const g = window.GAME;
    if (!g) return;
    if (!g.__vpFrOn) {
      g.__vpFrOn = 1;
      g.__vpFrN = 0;
      g.events.on('postrender', () => g.__vpFrN++);
    }
    window.__vpFrps = g.__vpFrN - (g.__vpFrL || 0);
    g.__vpFrL = g.__vpFrN;
  } catch (e) {}
}, 1000);
setInterval(() => {
  try {
    const g = window.GAME;
    if (!g || document.hidden || window.__vpZ || VZ <= 1 || !g.loop.running) return;
    // 목표(60 또는 30)의 70%보다 적게 그리면 낮은 상태로 센다
    window.__vpLowN = window.__vpFrps != null && window.__vpFrps < 0.7 * (window.__vpFps || 60) ? (window.__vpLowN || 0) + 1 : 0;
    if (window.__vpLowN < 4) return;
    window.__vpLowN = 0;
    const z = Math.max(1, VZ - 0.5);
    window.VZ = z;
    g.scale.resize(C.W * z, C.H * z);
    for (const s of g.scene.scenes)
      if (s.cameras && s.cameras.main)
        s.cameras.main
          .setSize(C.W * z, C.H * z)
          .setZoom(z)
          .centerOn(C.W / 2, C.H / 2);
    console.log('[vp] 렌더링 배율 낮춤 →', z);
  } catch (e) {}
}, 1000);
