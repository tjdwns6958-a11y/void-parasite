// 부팅: Phaser.Game 만들기 · 화면 배율 감시
window.__vpBoot = () => {
  if (window.GAME) return;
  window.GAME = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    width: C.W * VZ,
    height: C.H * VZ,
    backgroundColor: '#120e1a',
    fps: { target: window.__vpFps || 60, limit: window.__vpFps || 60 },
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
setInterval(() => {
  try {
    const g = window.GAME;
    if (!g || document.hidden || window.__vpZ || VZ <= 1 || !g.loop.running) return;
    window.__vpLowN = g.loop.actualFps < (window.__vpFps == 30 ? 24 : 42) ? (window.__vpLowN || 0) + 1 : 0;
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
