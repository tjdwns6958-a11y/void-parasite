// 아트 장면 촬영 도구 — 게임 본체는 안 고치고 index.html을 열어 정해진 장면을 찍는다. (시안을 시험본에만 주입할 수도 있음)
// 사용: node tools/art/shoot.js <scene> <outPng> [mockJs|-] [texJson|-] [seed]
//   scene: exit | coral | gdk | sw(최종 보스 방) | swamp(독 늪) | mine(광맥)       환경변수 OPT=시안 글자 · PHASER_JS=로컬 phaser.min.js 경로(cdnjs가 막힌 곳) · DBG=1 산호 상태 · BB=1 기둥 상자
//   결과: <outPng>, 그리고 mockJs가 window.__mock2를 정의하면 <outPng>_b.png(두 번째 상태, 예: 출구 60% 머무름)
const { chromium } = require('playwright');
const fs = require('fs');
const [, , SCENE, OUT, MOCK, TEX, SEED] = process.argv;
const GAME = require('path').resolve(__dirname, '../../index.html');
const PHASER = process.env.PHASER_JS ? fs.readFileSync(process.env.PHASER_JS, 'utf8') : null;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl'] });
  const errs = [];
  const p = await b.newPage({ viewport: { width: 800, height: 360 } });
  p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  if (PHASER) await p.route('**/phaser.min.js', r => r.fulfill({ contentType: 'application/javascript', body: PHASER }));
  const seed = Number(SEED || 4242);
  await p.addInitScript(s => {
    window.__vpNoTree = 1; window.__vpNoSave = 1; window.__vpZ = 1; window.__vpNoTitle = 1;
    let a = s;
    window.__rs = v => { a = v; };
    Math.random = function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }, seed);
  await p.addInitScript(o => { window.__OPT = o; }, process.env.OPT || '');
  p.on('console', m => { if (/^DUMP/.test(m.text())) console.log(m.text()); });
  await p.goto('file://' + GAME);
  await p.waitForFunction(() => window.GAME && GAME.scene.getScene('G') && GAME.scene.getScene('G').pl, null, { timeout: 40000 });
  if (MOCK && MOCK !== '-') await p.addScriptTag({ content: fs.readFileSync(MOCK, 'utf8') });
  const tex = TEX && TEX !== '-' ? JSON.parse(fs.readFileSync(TEX, 'utf8')) : {};
  await p.evaluate(() => { GAME.loop.sleep(); window.__T = performance.now(); window.STEP = n => { for (let i = 0; i < n; i++) { __T += 16.667; GAME.step(__T, 16.667); } }; __rs(777); const s = GAME.scene.getScene('G'); if (s.hint) s.hint.destroy(); });
  // 질감 주입(시안 전용 텍스처)
  await p.evaluate(async t => {
    const s = GAME.scene.getScene('G');
    for (const [k, u] of Object.entries(t)) {
      await new Promise(res => { const im = new Image(); im.onload = () => { if (s.textures.exists(k)) s.textures.remove(k); s.textures.addImage(k, im); s.textures.get(k).setFilter(Phaser.Textures.FilterMode.NEAREST); res(); }; im.src = u; });
    }
  }, tex);
  const W = n => p.evaluate(n => STEP(n), n);
  if (SCENE === 'exit') {
    await p.evaluate(() => { const s = GAME.scene.getScene('G'); s.inv = 1e9; s.enter(s.lv.exit); s.pl.body.reset(400, 300); });
    await W(90);
    if (MOCK && MOCK !== '-') await p.evaluate(() => { window.__mock && window.__mock(GAME.scene.getScene('G')); STEP(2); });
  } else if (SCENE === 'coral') {
    await p.evaluate(() => { const s = GAME.scene.getScene('G'); s.inv = 1e9; __rs(4242); s.nextZone(); });
    await W(90);
    await p.evaluate(() => { const s = GAME.scene.getScene('G'); const r = s.lv.rooms.find(r => r.tr == 'coral'); if (r) { s.enter(r); s.pl.body.reset(400, 330); } });
    await W(520);
    if (MOCK && MOCK !== '-') await p.evaluate(() => { window.__mock && window.__mock(GAME.scene.getScene('G')); STEP(30); });
  } else if (SCENE === 'gdk') {
    await p.evaluate(() => { const s = GAME.scene.getScene('G'); s.inv = 1e9; s.plv = 9; s.lin = { p: 1, c: 3, v: 1 }; s.recalc(); s.mqStart('c'); s.mbEnter(); });
    await W(420);
    if (MOCK && MOCK !== '-') await p.evaluate(() => { window.__mock && window.__mock(GAME.scene.getScene('G')); STEP(10); });
  }
  else if (SCENE === 'sw') {
    await p.evaluate(() => { const s = GAME.scene.getScene('G'); s.inv = 1e9; s.plv = 9; s.lin = { p: 1, c: 3, v: 1 }; s.recalc(); s.swStart(); });
    await W(Number(process.env.SWN || 300));
    if (MOCK && MOCK !== '-') await p.evaluate(() => { window.__mock && window.__mock(GAME.scene.getScene('G')); STEP(30); });
  } else if (SCENE === 'swamp' || SCENE === 'mine') {
    await p.evaluate(() => { const s = GAME.scene.getScene('G'); s.inv = 1e9; __rs(4242); s.nextZone(); });
    await W(90);
    await p.evaluate(t => { const s = GAME.scene.getScene('G'); const r = s.lv.rooms.find(r => r.tr == t); if (r) { s.enter(r); s.pl.body.reset(400, 330); } else console.log('no room ' + t); }, SCENE);
    await W(300);
    if (MOCK && MOCK !== '-') await p.evaluate(() => { window.__mock && window.__mock(GAME.scene.getScene('G')); STEP(30); });
  }
  await p.evaluate(() => { const s = GAME.scene.getScene('G'); s.children.list.filter(o => o.type == 'Text' && o.depth >= 150).forEach(o => o.destroy()); STEP(2); });
  if (process.env.BB) console.log('BB'+JSON.stringify(await p.evaluate(() => GAME.scene.getScene('G').children.list.filter(o => o.texture && /^gdk[EP]/.test(o.texture.key) && o.type == 'Image').map(o => { const b = o.getBounds(); return [Math.round(b.x), Math.round(b.y), Math.round(b.right), Math.round(b.bottom)]; }))));
  if (process.env.DBG) console.log(JSON.stringify(await p.evaluate(() => GAME.scene.getScene('G').children.list.filter(o => o.texture && /^cor/.test(o.texture.key) && o.type == 'Image').map(o => [o.texture.key, Math.round(o.x), Math.round(o.y), o.visible, +o.scaleX.toFixed(2), +o.alpha.toFixed(2)])))); 
  await p.screenshot({ path: OUT });
  const has2 = await p.evaluate(() => !!window.__mock2);
  if (has2) { await p.evaluate(() => { window.__mock2(GAME.scene.getScene('G')); STEP(3); }); await p.screenshot({ path: OUT.replace('.png', '_b.png') }); }
  console.log(SCENE, OUT, 'errs', JSON.stringify(errs));
  await b.close();
})();
