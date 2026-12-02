// 멈춤 대책: 오류 보고 · 루프 보호 · 감시견 · 전체 화면 · 렌더링 배율 (Phaser보다 먼저 실행)
// ===== 멈춤 대책: 오류 보고 · 루프 보호 · 감시견 (v33) =====
window.VP_VER = 'v164';
// 전체 화면 (v41)
window.vpFS = {
  ok() {
    return !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  },
  on() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  },
  toggle() {
    try {
      if (this.on()) {
        const f = document.exitFullscreen || document.webkitExitFullscreen;
        f && f.call(document);
        return true;
      }
      if (!this.ok()) return false;
      const e = document.documentElement,
        f = e.requestFullscreen || e.webkitRequestFullscreen;
      const r = f.call(e, { navigationUI: 'hide' });
      const lock = () => {
        try {
          screen.orientation &&
            screen.orientation.lock &&
            screen.orientation.lock('landscape').catch(() => {});
        } catch (_) {}
      };
      if (r && r.then) r.then(lock).catch(() => {});
      else lock();
      return true;
    } catch (_) {
      return false;
    }
  }
};
// 렌더링 배율: 화면의 실제 픽셀 수에 맞춰 캔버스를 키운다 (0.5 단위). 화질 'hi' 선명하게 ≤3 · 'auto' 균형(기본) ≤2 · 'lo' 절약 ≤1.5 + 30프레임(IMP-01: 발열은 GPU가 그리는 픽셀 양이 주원인). 테스트에서 window.__vpZ로 고정 가능
window.__vpQ0 = (() => {
  try {
    return localStorage.getItem('vp_q') || 'auto';
  } catch (e) {
    return 'auto';
  }
})();
window.VZ =
  window.__vpZ ||
  Math.max(
    1,
    Math.min(
      window.__vpQ0 == 'lo' ? 1.5 : window.__vpQ0 == 'hi' ? 3 : 2,
      Math.ceil(
        ((Math.max(screen.width, screen.height, innerWidth, innerHeight) * (window.devicePixelRatio || 1)) /
          800) *
          2
      ) / 2
    )
  );
// 프레임 상한: 절약 화질은 30, 그 밖은 60
window.__vpFps = window.__vpQ0 == 'lo' ? 30 : 60;
window.vpErr = function (e, where) {
  try {
    const n = (window.__vpErrN = (window.__vpErrN || 0) + 1);
    if (n <= 5) console.error('[vpErr]', where || '', e);
    if (n > 1) return;
    const msg = String((e && e.message) || e).slice(0, 120),
      st = String((e && e.stack) || '')
        .split('\n')
        .slice(1, 4)
        .map(l => l.trim().replace(/\(?(file|https?):[^)]*\//, '('))
        .join(' | ')
        .slice(0, 220);
    try {
      localStorage.setItem(
        'vp_err',
        JSON.stringify({ v: VP_VER, where: where || '', msg, st, at: Date.now() })
      );
    } catch (_) {}
    let el = document.getElementById('vpErrBox');
    if (!el) {
      el = document.createElement('div');
      el.id = 'vpErrBox';
      el.style.cssText =
        'position:fixed;left:4px;top:4px;max-width:62vw;padding:3px 6px;background:rgba(40,8,20,.82);color:#ffb0c0;font:10px monospace;z-index:20;border-radius:4px;pointer-events:auto;white-space:pre-wrap';
      el.onclick = () => el.remove();
      document.body.appendChild(el);
    }
    el.textContent =
      '⚠ 오류 (' +
      VP_VER +
      ') ' +
      (where || '') +
      ': ' +
      msg +
      '\n' +
      st +
      '\n— 이 화면을 캡처해서 보내 주세요 (눌러서 닫기)';
  } catch (_) {}
};
window.addEventListener('error', ev => {
  if (!window.Phaser) return;
  vpErr(ev.error || ev.message, 'window');
});
window.addEventListener('unhandledrejection', ev => vpErr(ev.reason, 'promise'));
// 마지막으로 쓴 입력 방식(ART-R12): 'kb' 키보드·마우스 · 'touch' 손가락 · 'pad' 게임패드(VPPAD가 정함)
window.__vpIn = 'ontouchstart' in window && !matchMedia('(pointer:fine)').matches ? 'touch' : 'kb';
window.addEventListener('keydown', ev => ev.isTrusted && (window.__vpIn = 'kb'), true);
window.addEventListener('pointerdown', ev => (window.__vpIn = ev.pointerType == 'touch' ? 'touch' : 'kb'), true);
// 한 프레임의 어느 단계(입력·트윈·타이머·물리·그리기)에서 오류가 나도 다음 프레임이 계속 돈다
(function () {
  const st = Phaser.Game.prototype.step;
  Phaser.Game.prototype.step = function (t, d) {
    try {
      st.call(this, t, d);
    } catch (e) {
      vpErr(e, 'step');
      try {
        this.renderer && this.renderer.postRender && this.renderer.postRender();
      } catch (_) {}
    }
  };
})();
// 감시견: 화면이 보이는데 2초 넘게 프레임이 안 늘면 루프를 다시 켠다. 두 번 실패하면 저장 후 다시 불러오기 안내
(function () {
  let lf = -1,
    same = 0,
    tries = 0,
    shown = 0;
  setInterval(() => {
    try {
      const G = window.GAME;
      if (!G || !G.loop || document.hidden || G.__vpNoDog || !G.loop.running) return;
      const L = G.loop;
      if (L.frame !== lf) {
        lf = L.frame;
        same = 0;
        tries = 0;
        return;
      }
      same++;
      if (same < 2) return;
      same = 0;
      tries++;
      if (tries <= 2) {
        vpErr(new Error('루프가 멈춰 다시 켬 (frame ' + L.frame + ')'), 'watchdog');
        try {
          L.sleep();
          L.wake();
        } catch (e) {
          try {
            L.raf.stop();
            L.raf.start(L.step.bind(L), L.forceSetTimeOut, L._target);
          } catch (_) {}
        }
        return;
      }
      if (shown) return;
      shown = 1;
      try {
        const sc = G.scene.scenes[0];
        sc && sc.saveG && sc.saveG();
      } catch (_) {}
      const el = document.createElement('div');
      el.style.cssText =
        'position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(11,7,22,.94);color:#ece6f7;font:15px sans-serif;z-index:19;text-align:center;gap:14px';
      el.innerHTML =
        '게임이 멈췄어요<br><span style="font-size:12px;color:#a99fc2">다시 불러오면 저장된 곳부터 이어서 할 수 있어요</span>';
      const b = document.createElement('button');
      b.textContent = '다시 불러오기';
      b.style.cssText =
        'font:15px sans-serif;padding:8px 18px;border-radius:8px;border:1px solid #c9a7ff;background:#2a1d44;color:#fff';
      b.onclick = () => location.reload();
      el.appendChild(b);
      document.body.appendChild(el);
    } catch (_) {}
  }, 1000);
})();
