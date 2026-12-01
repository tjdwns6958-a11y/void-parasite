// 게임패드 VPPAD: 표준 배치를 키 입력으로 바꿔 넣음 · 진동
// ===================== v147 게임패드 · 진동 =====================
// 표준 배치: 왼쪽 스틱/십자 = 이동 · A 공격 · B 대시 · X 섭취(누르고 있기) · Y 특수 스킬 · LB 살금살금 · RB 탈피 · START 일시정지 · BACK 진화 나무
// 메뉴(제목·설명·탈피 창·설정·게임 오버)는 장면을 직접 조작
const VPPAD = (() => {
  const KC = {
    ArrowLeft: 37,
    ArrowUp: 38,
    ArrowRight: 39,
    ArrowDown: 40,
    q: 81,
    w: 87,
    e: 69,
    r: 82,
    f: 70,
    t: 84,
    Shift: 16,
    Escape: 27,
    Enter: 13
  };
  const CODE = {
    ArrowLeft: 'ArrowLeft',
    ArrowUp: 'ArrowUp',
    ArrowRight: 'ArrowRight',
    ArrowDown: 'ArrowDown',
    q: 'KeyQ',
    w: 'KeyW',
    e: 'KeyE',
    r: 'KeyR',
    f: 'KeyF',
    t: 'KeyT',
    Shift: 'ShiftLeft',
    Escape: 'Escape',
    Enter: 'Enter'
  };
  const held = {};
  function key(k, down) {
    if (!!held[k] === down) return;
    held[k] = down;
    const e = new KeyboardEvent(down ? 'keydown' : 'keyup', {
      key: k,
      code: CODE[k],
      bubbles: true,
      cancelable: true
    });
    Object.defineProperty(e, 'keyCode', { get: () => KC[k] });
    Object.defineProperty(e, 'which', { get: () => KC[k] });
    window.dispatchEvent(e);
  }
  function tap(k) {
    key(k, true);
    setTimeout(() => key(k, false), 70);
  }
  let prev = [],
    seen = false,
    last = 0;
  const S = () => {
    const g = window.GAME;
    return g && g.scene && g.scene.scenes[0];
  };
  function press(o, fn) {
    try {
      if (o && o.scene && o.input && o.input.enabled) {
        o.emit('pointerdown', { x: o.x, y: o.y });
        o.emit('pointerup', { x: o.x, y: o.y });
      } else if (fn) fn();
    } catch (e) {}
  }
  function findBtn(s, re) {
    return s.children.list
      .filter(o => o.type === 'Text' && o.input && o.input.enabled && o.visible && re.test(o.text || ''))
      .sort((a, b) => b.depth - a.depth)[0];
  }
  function loop() {
    requestAnimationFrame(loop);
    const ps = navigator.getGamepads ? navigator.getGamepads() : [];
    let p = null;
    for (const q of ps)
      if (q && q.connected) {
        p = q;
        break;
      }
    if (!p) {
      if (seen) {
        seen = false;
        for (const k in held) key(k, false);
      }
      return;
    }
    const s = S();
    if (!s || !s.sys) return;
    if (!seen) {
      seen = true;
      VPS.unlock();
      if (s.dtx && !s.ttO)
        s.dtx(
          400,
          64,
          '게임패드 연결 — A 공격 · B 대시 · X 섭취 · Y 특수 · RB 탈피 · START 일시정지',
          '#c8b8ff'
        );
    }
    const b = i => !!(p.buttons[i] && p.buttons[i].pressed),
      jd = i => b(i) && !prev[i];
    const ax = p.axes[0] || 0,
      ay = p.axes[1] || 0,
      L = b(14) || ax < -0.4,
      R = b(15) || ax > 0.4,
      U = b(12) || ay < -0.4,
      D = b(13) || ay > 0.4;
    if (L || R || U || D || p.buttons.some(x => x && x.pressed)) window.__vpIn = 'pad';
    const menu =
      s.dfO || s.ttO || s.dxO || s.bsO || s.setO || s.rlO || s.molt || s.rsO || s.over || s.pzo || s.treeO;
    if (menu) {
      for (const k of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'w', 'Shift', 'q']) key(k, false);
      if (s.dfO) {
        if (L && !prev.L) s.dfSel = 1;
        if (R && !prev.R) s.dfSel = 0;
        if (jd(0)) s.dfPick(s.dfSel ?? 1);
      } else if (s.dxO) {
        if (jd(0) || jd(1)) s.dexClose();
      } else if (s.setO || s.rlO) {
        if (jd(1) || jd(0)) {
          if (s.setO) s.setClose();
          else {
            s.rlO.forEach(o => o.scene && o.destroy());
            s.rlO = null;
          }
        }
      } else if (s.bsO) {
        if (jd(0) || (R && !prev.R)) s.bsGo(1);
        else if (L && !prev.L) s.bsGo(-1);
        else if (jd(1)) s.bsClose();
      } else if (s.ttO) {
        if (jd(0) || jd(9)) {
          VPS.unlock();
          s.ttMain();
        } else if (jd(2)) s.setOpen();
      } else if (s.molt) {
        const M = s.molt,
          ord = ['p', 'c', 'v'],
          i = ord.indexOf(M.sel);
        if ((R && !prev.R) || (L && !prev.L)) {
          const n = R ? (i < 0 ? 0 : (i + 1) % 3) : i < 0 ? 2 : (i + 2) % 3;
          s.moltTap(24 + n * 254 + 100, 200);
        } else if (jd(0)) s.moltDone();
        else if (jd(1)) M.cf ? s.moltAskX() : s.moltClose();
      } else if (s.rsO) {
        if (jd(0)) tap('Enter');
        else if (jd(1)) {
          const t = findBtn(s, /새로 시작/);
          press(t);
        }
      } else if (s.over) {
        if (jd(0) || jd(9)) {
          const t = findBtn(s, /다시 시작|처음부터/);
          press(t);
        }
      } else if (s.treeO) {
        if (jd(0) || jd(1) || jd(8)) tap('Enter');
      } else if (s.pzo) {
        if (jd(9) || jd(1)) tap('Escape');
        else if (jd(0)) {
          const t = findBtn(s, /계속하기/);
          press(t, () => tap('Escape'));
        }
      }
    } else {
      key('ArrowLeft', L);
      key('ArrowRight', R);
      key('ArrowUp', U);
      key('ArrowDown', D);
      key('w', b(2));
      key('Shift', b(4));
      key('q', b(0));
      if (jd(1)) tap('r');
      if (jd(3)) tap('e');
      if (jd(5)) tap('f');
      if (jd(9)) tap('Escape');
      if (jd(8)) tap('t');
      if (jd(0) && s.cine) tap('Enter');
    }
    prev = p.buttons.map(x => x.pressed);
    prev.L = L;
    prev.R = R;
    last = p;
  }
  window.addEventListener('gamepadconnected', () => {});
  requestAnimationFrame(loop);
  // 진동: 폰(지원하는 기기)과 게임패드
  function buzz(ms, strong) {
    if (!VPS.ST.vib && VPS.ST.vib !== undefined) return;
    try {
      if (navigator.vibrate && 'ontouchstart' in window) navigator.vibrate(ms);
    } catch (e) {}
    try {
      if (last && last.vibrationActuator)
        last.vibrationActuator.playEffect('dual-rumble', {
          duration: Array.isArray(ms) ? ms.reduce((a, b) => a + b, 0) : ms,
          strongMagnitude: strong || 0.5,
          weakMagnitude: 0.6
        });
    } catch (e) {}
  }
  return { buzz, key, held };
})();
