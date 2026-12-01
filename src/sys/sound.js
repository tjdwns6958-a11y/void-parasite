// 소리 VPS: 외부 파일 없이 WebAudio로 합성(효과음·배경음·잔향·음량)
// ===================== v142 소리: 외부 파일 없이 WebAudio로 합성 =====================
// 효과음(VPS.sfx) · 배경음(VPS.mode) · 동굴 울림(합성 잔향) · 음량 설정(localStorage 'vp_snd')
const VPS = (() => {
  let A = null,
    MST = null,
    MB = null,
    SB = null,
    RV = null,
    NZ = null,
    mode = '',
    want = 'z1',
    tick = null,
    nextT = 0,
    step = 0,
    duck = 1,
    bar = 0;
  const ST = Object.assign(
    { m: 0.6, s: 0.8, mute: 0 },
    (() => {
      try {
        return JSON.parse(localStorage.getItem('vp_snd') || '{}');
      } catch (e) {
        return {};
      }
    })()
  );
  const save = () => {
    try {
      localStorage.setItem('vp_snd', JSON.stringify(ST));
    } catch (e) {}
  };
  const last = {};
  // ---------- 공통 재료 ----------
  function noiseBuf(a) {
    const n = (a.sampleRate * 1.5) | 0,
      b = a.createBuffer(1, n, a.sampleRate),
      d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  function irBuf(a, sec, dec) {
    const n = (a.sampleRate * sec) | 0,
      b = a.createBuffer(2, n, a.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c);
      for (let i = 0; i < n; i++) {
        const t = i / n;
        d[i] =
          (Math.random() * 2 - 1) *
          Math.pow(1 - t, dec) *
          (i < a.sampleRate * 0.012 ? i / (a.sampleRate * 0.012) : 1);
      }
    }
    return b;
  }
  // 소리 하나를 만드는 데 필요한 것 묶음 (실제 재생과 시험용 오프라인 렌더 모두 같은 함수 사용)
  function kit(a, out, rv, nz) {
    const env = (g, t, v, at, dur) => {
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v, t + at);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    };
    const tone = (type, f0, f1, t, dur, v, o = {}) => {
      const s = a.createOscillator(),
        g = a.createGain();
      s.type = type;
      s.frequency.setValueAtTime(f0, t);
      if (f1 && f1 != f0) s.frequency.exponentialRampToValueAtTime(f1, t + (o.sw || dur));
      if (o.det) s.detune.value = o.det;
      env(g, t, v, o.at || 0.004, dur);
      let n = s;
      if (o.lp) {
        const f = a.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.setValueAtTime(o.lp, t);
        if (o.lp2) f.frequency.exponentialRampToValueAtTime(o.lp2, t + dur);
        f.Q.value = o.q || 0.7;
        s.connect(f);
        n = f;
      }
      n.connect(g);
      g.connect(out);
      if (o.rv && rv) {
        const r = a.createGain();
        r.gain.value = o.rv;
        g.connect(r);
        r.connect(rv);
      }
      s.start(t);
      s.stop(t + dur + 0.05);
      return g;
    };
    const hiss = (t, dur, v, ft, f0, f1, o = {}) => {
      const s = a.createBufferSource(),
        f = a.createBiquadFilter(),
        g = a.createGain();
      s.buffer = nz;
      s.loop = true;
      f.type = ft;
      f.frequency.setValueAtTime(f0, t);
      if (f1 && f1 != f0) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
      f.Q.value = o.q || 1;
      env(g, t, v, o.at || 0.003, dur);
      s.connect(f);
      f.connect(g);
      g.connect(out);
      if (o.rv && rv) {
        const r = a.createGain();
        r.gain.value = o.rv;
        g.connect(r);
        r.connect(rv);
      }
      s.start(t, Math.random() * 0.8);
      s.stop(t + dur + 0.05);
      return g;
    };
    return { tone, hiss };
  }
  const R = (a, b) => a + Math.random() * (b - a);
  // ---------- 효과음 목록 ----------
  const FX = {
    bite: (k, t) => {
      k.hiss(t, 0.07, 0.5, 'bandpass', 2400, 800, { q: 1.4 });
      k.tone('triangle', 260 * R(0.94, 1.06), 110, t, 0.06, 0.36);
    },
    slam: (k, t) => {
      k.hiss(t, 0.16, 0.34, 'lowpass', 1400, 300, { q: 0.9 });
      k.tone('sine', 150, 48, t, 0.2, 0.5, { rv: 0.25 });
    },
    orb: (k, t) => {
      k.tone('sine', 520, 980, t, 0.16, 0.26, { rv: 0.4 });
      k.tone('triangle', 780, 1470, t + 0.02, 0.14, 0.11, { rv: 0.4 });
    },
    hit: (k, t) => {
      const p = R(0.9, 1.12);
      k.tone('sine', 170 * p, 62 * p, t, 0.1, 0.5);
      k.hiss(t, 0.05, 0.3, 'lowpass', 2200, 700, { q: 0.8 });
      k.tone('square', 95 * p, 70 * p, t, 0.04, 0.06, { lp: 900 });
    },
    kill: (k, t) => {
      const p = R(0.92, 1.08);
      k.hiss(t, 0.22, 0.32, 'bandpass', 1100 * p, 260, { q: 1.2, rv: 0.25 });
      k.tone('sine', 300 * p, 70, t, 0.22, 0.42);
      k.tone('triangle', 1250 * p, 1900 * p, t + 0.05, 0.16, 0.07, { rv: 0.6 });
      k.tone('triangle', 1680 * p, 2500 * p, t + 0.1, 0.14, 0.05, { rv: 0.6 });
    },
    hurt: (k, t) => {
      k.tone('sine', 130, 48, t, 0.22, 0.6);
      k.hiss(t, 0.14, 0.3, 'lowpass', 900, 220, { q: 0.8 });
      k.tone('square', 196, 180, t, 0.12, 0.07, { lp: 1400 });
      k.tone('square', 208, 190, t, 0.12, 0.07, { lp: 1400 });
    },
    miss: (k, t) => {
      k.hiss(t, 0.12, 0.16, 'highpass', 3200, 1300, { q: 0.7 });
    },
    dash: (k, t) => {
      k.hiss(t, 0.2, 0.6, 'bandpass', 420, 2600, { q: 1.1, at: 0.03 });
    },
    eat: (k, t) => {
      k.tone('sine', 330, 170, t, 0.09, 0.32);
      k.tone('sine', 280, 140, t + 0.1, 0.1, 0.3);
      k.hiss(t, 0.04, 0.12, 'lowpass', 1600, 600);
    },
    feast: (k, t) => {
      k.tone('sine', 300, 150, t, 0.1, 0.34);
      k.tone('sine', 250, 120, t + 0.11, 0.12, 0.32);
      k.tone('triangle', 660, 990, t + 0.2, 0.16, 0.1, { rv: 0.5 });
    },
    lvup: (k, t) => {
      [0, 4, 7, 12].forEach((n, i) =>
        k.tone('triangle', 440 * Math.pow(2, n / 12), 0, t + i * 0.07, 0.28, 0.16, { rv: 0.5 })
      );
      k.hiss(t + 0.2, 0.3, 0.05, 'highpass', 6000, 9000, { rv: 0.5 });
    },
    molt: (k, t) => {
      const s = k.tone('sawtooth', 110, 220, t, 1.3, 0.14, { lp: 260, lp2: 3200, at: 0.4, sw: 1.2, rv: 0.5 });
      [0, 7, 12, 16].forEach((n, i) => {
        k.tone('sawtooth', 220 * Math.pow(2, n / 12), 0, t + 0.5, 1.6, 0.05, {
          lp: 1800,
          at: 0.3,
          det: i * 6 - 9,
          rv: 0.7
        });
      });
      [0, 1, 2, 3, 4].forEach(i =>
        k.tone('triangle', 1320 * Math.pow(2, [0, 3, 7, 10, 12][i] / 12), 0, t + 1.1 + i * 0.06, 0.4, 0.06, {
          rv: 0.8
        })
      );
    },
    shoot: (k, t) => {
      k.tone('triangle', 900 * R(0.9, 1.1), 380, t, 0.09, 0.09, { rv: 0.2 });
    },
    rumble: (k, t) => {
      k.hiss(t, 0.5, 0.32, 'lowpass', 260, 90, { q: 0.7, at: 0.06 });
      k.tone('sine', 62, 40, t, 0.5, 0.3, { at: 0.05 });
    },
    room: (k, t) => {
      k.hiss(t, 0.4, 0.06, 'lowpass', 500, 1400, { at: 0.12, rv: 0.4 });
    },
    boss: (k, t) => {
      k.tone('sine', 55, 38, t, 1.6, 0.6, { at: 0.02, rv: 0.6 });
      k.hiss(t, 0.9, 0.26, 'lowpass', 400, 80, { rv: 0.6 });
      k.tone('sawtooth', 110, 165, t + 0.3, 1.2, 0.07, { lp: 300, lp2: 1600, at: 0.5, rv: 0.6 });
    },
    over: (k, t) => {
      [
        [0, 0],
        [3, 0.38],
        [7, 0.76],
        [-12, 1.2]
      ].forEach(([n, d]) =>
        k.tone('triangle', 294 * Math.pow(2, n / 12), 0, t + d, 1.2, 0.16, { rv: 0.8, at: 0.02 })
      );
    },
    ui: (k, t) => {
      k.tone('triangle', 1400, 1100, t, 0.04, 0.17);
    },
    drip: (k, t) => {
      const f = R(1100, 1700);
      k.tone('sine', f, f * 1.9, t, 0.09, 0.07, { rv: 0.9, sw: 0.05 });
    },
    // v154 생태 행동 소리(가까울수록 크게, 350px 밖은 무음 — 훅 esfx)
    snap: (k, t) => {
      k.tone('triangle', 1800, 900, t, 0.05, 0.18);
      k.hiss(t, 0.04, 0.15, 'highpass', 4000, 6000);
    },
    zap: (k, t) => {
      k.tone('sawtooth', 900, 200, t, 0.25, 0.12, { lp: 3000, lp2: 600 });
      k.hiss(t, 0.2, 0.12, 'bandpass', 2500, 800, { q: 2 });
    },
    tongue: (k, t) => {
      k.tone('sine', 600, 1400, t, 0.06, 0.2, { sw: 0.04 });
      k.tone('sine', 300, 180, t + 0.07, 0.06, 0.18);
    },
    plop: (k, t) => {
      k.tone('sine', 220, 110, t, 0.08, 0.22);
      k.hiss(t, 0.03, 0.06, 'lowpass', 800, 400);
    },
    gnaw: (k, t) => {
      for (let i = 0; i < 3; i++) k.hiss(t + i * 0.06, 0.025, 0.1, 'highpass', 3500, 5000, { q: 2 });
    },
    spore: (k, t) => {
      k.tone('sine', 1400, 2100, t, 0.5, 0.05, { rv: 1, at: 0.05 });
      k.tone('sine', 1750, 2600, t + 0.08, 0.45, 0.04, { rv: 1, at: 0.05 });
    },
    clack: (k, t) => {
      k.tone('square', 1200, 800, t, 0.03, 0.08, { lp: 3000 });
      k.tone('square', 1000, 700, t + 0.05, 0.03, 0.07, { lp: 3000 });
    },
    chomp: (k, t) => {
      k.tone('sine', 240, 120, t, 0.08, 0.25);
      k.hiss(t, 0.05, 0.12, 'bandpass', 1200, 500, { q: 1.2 });
    },
    revive: (k, t) => {
      k.tone('sawtooth', 90, 360, t, 0.9, 0.12, { lp: 300, lp2: 2500, at: 0.2, rv: 0.6 });
      [0, 4, 7, 11, 14].forEach((n, i) =>
        k.tone('triangle', 523 * Math.pow(2, n / 12), 0, t + 0.4 + i * 0.08, 0.6, 0.07, { rv: 0.8 })
      );
    }
  };
  const GAP = {
    hit: 0.045,
    kill: 0.06,
    shoot: 0.07,
    eat: 0.08,
    ui: 0.05,
    drip: 0.3,
    miss: 0.1,
    bite: 0.05,
    room: 0.3,
    rumble: 0.25,
    snap: 0.2,
    zap: 0.3,
    tongue: 0.3,
    plop: 1.5,
    gnaw: 1.4,
    spore: 0.8,
    clack: 0.3,
    chomp: 0.25
  };
  // ---------- 오디오 그래프 ----------
  function init() {
    if (A) return A;
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    A = new C();
    const cp = A.createDynamicsCompressor();
    cp.threshold.value = -14;
    cp.ratio.value = 4;
    cp.attack.value = 0.004;
    cp.release.value = 0.2;
    MST = A.createGain();
    MST.connect(cp);
    cp.connect(A.destination);
    MB = A.createGain();
    SB = A.createGain();
    MB.connect(MST);
    SB.connect(MST);
    RV = A.createConvolver();
    RV.buffer = irBuf(A, 2.6, 3.2);
    const rg = A.createGain();
    rg.gain.value = 0.55;
    RV.connect(rg);
    rg.connect(MST);
    NZ = noiseBuf(A);
    apply();
    document.addEventListener('visibilitychange', () => {
      if (!A) return;
      if (document.hidden) A.suspend();
      else if (ST.unlocked) A.resume();
    });
    tick = setInterval(sched, 90);
    return A;
  }
  function apply() {
    if (!A) return;
    const t = A.currentTime;
    MST.gain.setTargetAtTime(ST.mute ? 0 : 1, t, 0.05);
    SB.gain.setTargetAtTime(ST.s * 0.9, t, 0.05);
    MB.gain.setTargetAtTime(ST.m * 0.66 * duck, t, 0.3);
  }
  function unlock() {
    init();
    if (!A) return;
    ST.unlocked = 1;
    if (A.state != 'running') A.resume();
  }
  ['pointerdown', 'touchstart', 'keydown'].forEach(e =>
    window.addEventListener(e, unlock, { passive: true })
  );
  function sfx(n, o = {}) {
    if (!A || A.state != 'running' || ST.mute || !FX[n]) return;
    const t = A.currentTime,
      g = GAP[n] || 0.02;
    if (last[n] && t - last[n] < g) return;
    last[n] = t;
    let out = SB;
    if (o.v != null && o.v != 1) {
      out = A.createGain();
      out.gain.value = o.v;
      out.connect(SB);
    }
    try {
      FX[n](kit(A, out, RV, NZ), t + (o.d || 0));
    } catch (e) {}
  }
  // 음계(반음): 1구역 D 단조 5음 · 2구역 E 도리안 · 중간 보스 C 단조 · 최종 보스 B 프리지안 · 엔딩 C 장조
  // ---------- 배경음 (v150: 화음 진행 + 아르페지오로 작곡된 반복 곡) ----------
  // prog: 근음(root, MIDI) 기준 반음 화음들 · bars: 화음 하나가 몇 마디 · arp: 마디별 8분음표 8칸(화음 음 번호, null=쉼) · beat: 1 중간 보스, 2 최종 보스
  const MOD = {
    z1: {
      bpm: 66,
      root: 50,
      bars: 2,
      lp: 560,
      prog: [
        [0, 3, 7, 14],
        [-4, 0, 3, 7],
        [-2, 2, 5, 12],
        [-5, -2, 2, 5]
      ],
      arp: [
        [0, 2, 1, 3, 2, 1, 3, 2],
        [0, 2, 1, 3, 4, 3, 2, 1]
      ],
      rest: 0.14,
      v: 0.12,
      dec: 1.6,
      bell: 1,
      drip: 1
    },
    z2: {
      bpm: 58,
      root: 52,
      bars: 2,
      lp: 900,
      prog: [
        [0, 3, 7, 14],
        [5, 9, 12, 19],
        [3, 7, 10, 15],
        [-2, 2, 5, 9]
      ],
      arp: [
        [0, null, 2, null, 1, 3, null, 2],
        [0, null, 3, null, 2, 4, null, 1]
      ],
      rest: 0.1,
      v: 0.11,
      dec: 2.1,
      bell: 1,
      drip: 1
    },
    mb: {
      bpm: 112,
      root: 48,
      bars: 1,
      lp: 700,
      prog: [
        [0, 3, 7],
        [-4, 0, 3],
        [-2, 2, 5],
        [-5, -1, 2]
      ],
      arp: [[0, 1, 2, 1, 0, 1, 2, 3]],
      rest: 0.05,
      v: 0.05,
      dec: 0.45,
      beat: 1
    },
    boss: {
      bpm: 124,
      root: 47,
      bars: 1,
      lp: 600,
      prog: [
        [0, 3, 7],
        [1, 5, 8],
        [0, 3, 7],
        [-2, 2, 5]
      ],
      arp: [[0, 2, 1, 2, 0, 2, 3, 2]],
      rest: 0.04,
      v: 0.05,
      dec: 0.4,
      beat: 2
    },
    end: {
      bpm: 72,
      root: 48,
      bars: 2,
      lp: 1500,
      prog: [
        [0, 4, 7, 14],
        [-3, 0, 4, 7],
        [5, 9, 12, 16],
        [7, 11, 14, 19]
      ],
      arp: [
        [0, 1, 2, 3, 2, 1, 2, 3],
        [0, 2, 1, 3, 4, 3, 2, 1]
      ],
      rest: 0.06,
      v: 0.12,
      dec: 1.7,
      bell: 1
    },
    over: null
  };
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const ctone = (ch, i) => ch[i % ch.length] + 12 * Math.floor(i / ch.length);
  let padN = [];
  function padStop(t) {
    padN.forEach(v => {
      try {
        v.g.gain.setTargetAtTime(0, t, 0.6);
        v.o.stop(t + 3);
        v.l.stop(t + 3);
      } catch (e) {}
    });
    padN = [];
  }
  function padStart(M, t) {
    const ch = M.prog[0];
    [0, 1, 2].forEach(i => {
      for (const det of [-7, 7]) {
        const o = A.createOscillator(),
          f = A.createBiquadFilter(),
          g = A.createGain(),
          l = A.createOscillator(),
          lg = A.createGain();
        o.type = i ? 'triangle' : 'sawtooth';
        o.frequency.value = hz(M.root - 12 + ctone(ch, i));
        o.detune.value = det;
        f.type = 'lowpass';
        f.frequency.value = M.lp;
        f.Q.value = 0.8;
        l.frequency.value = 0.05 + i * 0.03;
        lg.gain.value = M.lp * 0.4;
        l.connect(lg);
        lg.connect(f.frequency);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime((i ? 0.038 : 0.045) * (M.beat ? 0.7 : 1), t + 3);
        o.connect(f);
        f.connect(g);
        g.connect(MB);
        const r = A.createGain();
        r.gain.value = 0.3;
        g.connect(r);
        r.connect(RV);
        o.start(t);
        l.start(t);
        padN.push({ o, g, l, i });
      }
    });
  }
  function padTo(M, ch, t) {
    padN.forEach(v => {
      try {
        v.o.frequency.setTargetAtTime(hz(M.root - 12 + ctone(ch, v.i)), t, 0.35);
      } catch (e) {}
    });
  }
  function sched() {
    if (!A || A.state != 'running') return;
    if (want !== mode) {
      const t = A.currentTime;
      padStop(t);
      mode = want;
      const M = MOD[mode];
      if (M) {
        padStart(M, t + 0.2);
        nextT = t + 0.3;
        step = 0;
      }
    }
    const M = MOD[mode];
    if (!M) return;
    const sp = 60 / M.bpm / 2,
      spb = 8 * M.bars;
    while (nextT < A.currentTime + 0.25) {
      const t = nextT,
        k = kit(A, MB, RV, NZ),
        s8 = step % 8,
        bi = Math.floor(step / 8) % M.bars,
        ci = Math.floor(step / spb) % M.prog.length,
        ch = M.prog[ci];
      if (step % spb == 0) {
        padTo(M, ch, t);
        if (M.bell)
          k.tone('sine', hz(M.root + 24 + ctone(ch, ch.length - 1)), 0, t, 2.4, 0.05, { rv: 1, at: 0.004 });
      }
      if (M.beat) {
        // 북 · 스네어 · 하이햇 · 베이스(화음 근음을 따라감)
        if (s8 % 2 == 0) k.tone('sine', 110, 42, t, 0.18, 0.55);
        if (M.beat == 2 && s8 == 7) k.tone('sine', 110, 42, t, 0.14, 0.35);
        if (s8 == 2 || s8 == 6) k.hiss(t, 0.12, M.beat == 2 ? 0.22 : 0.16, 'bandpass', 1800, 900, { q: 0.9 });
        if (s8 % 2 == 1) k.hiss(t, 0.04, 0.08, 'highpass', 7000, 7000);
        k.tone('sawtooth', hz(M.root - 24 + ch[0] + (s8 == 3 || s8 == 7 ? 12 : 0)), 0, t, sp * 0.9, 0.09, {
          lp: 420,
          lp2: 180
        });
      }
      const pat = M.arp[bi % M.arp.length],
        ti = pat[s8];
      if (ti != null && Math.random() > M.rest) {
        const v = M.v * (s8 == 0 ? 1.15 : s8 % 2 ? 0.75 : 0.95);
        k.tone('triangle', hz(M.root + 12 + ctone(ch, ti)), 0, t, M.dec, v, { rv: 0.9, at: 0.006 });
      }
      if (M.drip && Math.random() < 0.03)
        k.tone('sine', R(1300, 1900), R(2400, 3200), t, 0.08, 0.035, { rv: 1, sw: 0.04 });
      nextT += sp;
      step++;
      if (step % 8 == 0) bar++;
    }
  }
  function setMode(m) {
    if (MOD[m] !== undefined) want = m;
  }
  function setDuck(d) {
    if (d !== duck) {
      duck = d;
      apply();
    }
  }
  return {
    sfx,
    setMode,
    setDuck,
    unlock,
    apply,
    ST,
    save,
    FX,
    kit,
    noiseBuf,
    irBuf,
    _mst: () => MST,
    get ctx() {
      return A;
    },
    get mode() {
      return mode;
    }
  };
})();
window.VPS = VPS;
