// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 본체·기본기·1페이즈 고리·유충 비
  // ===== 최종 보스: 한 몸의 무리 (v36) =====
  // 무리 = 유충 점(m.P) 수백 개가 목표 위치(q.tx,q.ty)로 흘러간다. 판정은 점이 아니라 예고 모양으로 한다.
  swTex() {
    if (this.textures.exists('swQ')) {
      v120Tex(this);
      return;
    }
    this.swTex0();
    v120Tex(this);
  }
  // 최종 보스 텍스처(여왕·유충) 만들기
  swTex0() {
    tex(this, 'swQ', 20, 14, 2, x => {
      const R = [4.4, 4, 3.5, 3, 2.4];
      for (let i = 4; i >= 0; i--) disc(x, 14 - i * 2.6, 7, R[i] + 0.9, '#4a2006');
      for (let i = 4; i >= 0; i--)
        disc(x, 14 - i * 2.6, 7, R[i], i == 0 ? '#ffe0a0' : i % 2 ? '#ffae3a' : '#ffc85a');
      x.fillStyle = '#2a0c00';
      x.fillRect(15, 6, 1, 1);
      x.fillRect(15, 8, 1, 1);
      x.fillStyle = '#fff6d0';
      x.fillRect(16, 2, 1, 2);
      x.fillRect(14, 1, 1, 2);
      x.fillRect(12, 2, 1, 2);
    });
    tex(this, 'swF', 400, 180, 2, x => {
      const im = x.createImageData(400, 180),
        D = im.data;
      let sd = 4242;
      const R = () => {
        sd = (sd * 16807) % 2147483647;
        return sd / 2147483647;
      };
      for (let y = 0; y < 180; y++)
        for (let i = 0; i < 400; i++) {
          const n =
              Math.sin(i * 0.031 + Math.sin(y * 0.05) * 1.7) +
              Math.sin(y * 0.043 + i * 0.012) * 1.1 +
              Math.sin((i + y) * 0.018),
            e = ((i - 200) / 200) ** 2 + ((y - 90) / 90) ** 2,
            k = (i * 7 + y * 13) % 4;
          let r = 14,
            g = 10,
            b = 26;
          if (n > 1.1) {
            r = 30;
            g = 18;
            b = 52;
          } else if (n > 0.4) {
            r = 21;
            g = 14;
            b = 38;
          }
          if (n > 1.9 && k == 0) {
            r = 46;
            g = 26;
            b = 74;
          }
          if (e > 0.82) {
            const w = Math.min(1, (e - 0.82) / 0.18);
            r = r * (1 - w) + 38 * w;
            g = g * (1 - w) + 16 * w;
            b = b * (1 - w) + 46 * w;
            if (e > 0.9 && Math.sin(i * 0.3 + y * 0.2) > 0.6) r += 14;
          }
          const o = (y * 400 + i) * 4;
          D[o] = r;
          D[o + 1] = g;
          D[o + 2] = b;
          D[o + 3] = 255;
        }
      for (let s = 0; s < 260; s++) {
        const i = (R() * 400) | 0,
          y = (R() * 180) | 0,
          o = (y * 400 + i) * 4,
          v = R() < 0.15 ? 230 : 120;
        D[o] = v;
        D[o + 1] = v * 0.9;
        D[o + 2] = 255;
      }
      x.putImageData(im, 0, 0);
    });
  }
  // 손바닥 손가락 끝 모양
  swCaps(cl) {
    const C = [],
      F = [
        [-0.27, 0.6, -0.62],
        [-0.09, 0.74, -0.21],
        [0.09, 0.76, 0.21],
        [0.27, 0.62, 0.62]
      ];
    for (const [bx, L, a] of F) {
      const aa = a * (1 - 0.85 * cl),
        LL = L * (1 - 0.55 * cl);
      C.push([bx, -0.18, bx + Math.sin(aa) * LL, -0.18 - Math.cos(aa) * LL, 0.085]);
    }
    C.push([-0.34, 0.18, -0.34 - 0.4 * (1 - 0.7 * cl), 0.18 - 0.3 * (1 - 0.4 * cl), 0.09]);
    C.push([0, 0.5, 0, 0.82, 0.19]);
    return C;
  }
  // 손바닥 안인지(손 좌표계)
  swInPalm(u, v, cl) {
    if (u * u + (v - 0.12) ** 2 < 0.1764) return true;
    for (const c of this.swCaps(cl)) {
      const ux = c[2] - c[0],
        uy = c[3] - c[1],
        L = ux * ux + uy * uy || 1;
      let t = ((u - c[0]) * ux + (v - c[1]) * uy) / L;
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      if ((u - c[0] - ux * t) ** 2 + (v - c[1] - uy * t) ** 2 < c[4] * c[4]) return true;
    }
    return false;
  }
  // 손바닥 안 무작위 점
  swPalmPts(cl, n) {
    const o = [];
    let g = 0;
    while (o.length < n && g++ < n * 60) {
      const u = Math.random() * 2 - 1,
        v = Math.random() * 2.1 - 1.1;
      if (this.swInPalm(u, v, cl)) o.push([u, v]);
    }
    return o;
  }
  // 좌표가 손바닥에 닿는지
  swHitPalm(x, y, H) {
    const dx = x - H.x,
      dy = y - H.y,
      ca = Math.cos(H.a),
      sa = Math.sin(H.a);
    return this.swInPalm((dx * ca + dy * sa) / H.s, (-dx * sa + dy * ca) / H.s, H.cl || 0);
  }
  // 손 좌표 → 화면 좌표
  swPalmW(H, u, v) {
    const ca = Math.cos(H.a),
      sa = Math.sin(H.a);
    return [H.x + (u * ca - v * sa) * H.s, H.y + (u * sa + v * ca) * H.s];
  }
  // 손바닥 그리기
  swPalmDraw(g, H, col, al) {
    const W = (u, v) => this.swPalmW(H, u, v),
      c0 = W(0, 0.12);
    g.fillStyle(col, al).fillCircle(c0[0], c0[1], 0.42 * H.s);
    for (const c of this.swCaps(H.cl || 0)) {
      const a = W(c[0], c[1]),
        b = W(c[2], c[3]);
      g.lineStyle(c[4] * 2 * H.s, col, al).lineBetween(a[0], a[1], b[0], b[1]);
      g.fillStyle(col, al).fillCircle(b[0], b[1], c[4] * H.s);
    }
  }
  // 손바닥 모양으로 점 목표 배치 (i0부터 n개)
  swToPalm(m, H, i0, n, oy) {
    const S = H.cl > 0.5 ? this.swPC : this.swPO;
    for (let k = 0; k < n; k++) {
      const q = m.P[(i0 + k) % m.P.length];
      if (!q.on) continue;
      const pt = S[(i0 + k) % S.length],
        w = this.swPalmW(H, pt[0], pt[1]);
      q.tx = w[0];
      q.ty = w[1] + (oy || 0);
    }
  }
  // 최종 보스 「한 몸의 무리」 시작: 방 정리·입장 연출
  swStart() {
    this.lv.rooms.forEach(r => {
      r.food.forEach(f => {
        if (f.spr) {
          f.spr.destroy();
          f.spr = null;
        }
      });
      r.en.forEach(e => {
        for (const k of ['spr', 'lvT', 'ring', 'mk', 'lsh'])
          if (e[k]) {
            e[k].destroy();
            e[k] = null;
          }
        if (e.aim) {
          e.aim.forEach(o => o.destroy());
          e.aim = null;
        }
      });
    });
    (this.prj || []).forEach(q => q.o.destroy());
    this.prj = [];
    if (this.rec) this.rec.sw0 = this.time.now;
    this.swTex();
    if (!this.swPO) {
      this.swPO = this.swPalmPts(0, 420);
      this.swPC = this.swPalmPts(1, 420);
    }
    this.zi = 3;
    this.boss = true;
    this.exR = 0;
    this.exT = 0;
    this.zt0 = this.time.now;
    if (this.exTx) this.exTx.setVisible(false);
    if (this.hvT) this.hvT.setVisible(false);
    const room = {
      r: 0,
      c: 0,
      d: { N: 0, S: 0, W: 0, E: 0 },
      ct: {},
      hp: {},
      obs: [],
      zn: [],
      food: [],
      en: [],
      seen: 1,
      tr: 'void',
      dd: 5
    };
    for (const [c, r] of [
      [3, 2],
      [16, 2],
      [3, 6],
      [16, 6]
    ])
      room.food.push({ t: 's', c, r, p: 0, on: 1 });
    const lv = Math.min(18, this.plv + 2),
      MH = Math.round((760 + 84 * this.plv) * SW_HPM);
    room.en.push({
      k: 'sw',
      x: 400,
      y: 170,
      on: 1,
      mh: MH,
      hp: MH,
      lv,
      df: 1 + 0.025 * (lv - 1),
      ph: 1,
      st: 'intro',
      cd: 1,
      gone: 1,
      ex: 0
    });
    this.lv = { rooms: [room], start: room, exit: null, at: (r, c) => (r == 0 && c == 0 ? room : null) };
    const p = this.pl;
    p.setPosition(400, 292);
    p.setVelocity(0, 0);
    this.vx = this.vy = this.jx = this.jy = 0;
    this.ang = -Math.PI / 2;
    this.sp.forEach((q, i) => {
      q.x = 400;
      q.y = 296 + 7 * (i + 1);
    });
    this.en = Math.min(this.emax, this.en + 40);
    this.inv = 2;
    this.emb = [];
    this.emPull = null;
    this.enter(room);
    if (this.rlb) {
      this.rlb.destroy();
      this.rlb = null;
    }
    if (this.mcard) {
      this.mcard.destroy();
      this.mcard = null;
    }
    this.seenM.sw = 1;
    const fl = this.add.image(400, 180, 'swF').setDepth(0.5).setAlpha(0);
    this.dec.push(fl);
    const m = room.en[0],
      S = m.spr;
    this.swOn = m;
    S.setAlpha(0);
    m.pg = this.add.graphics().setDepth(8.6);
    m.tg = this.add.graphics().setDepth(1.5);
    m.fg = this.add.graphics().setDepth(39);
    this.dec.push(m.pg, m.tg, m.fg);
    this.artSwRoom();
    m.N = 340;
    m.P = [];
    for (let i = 0; i < m.N; i++) {
      const a = Math.random() * 6.283,
        r = Math.abs(Math.random() + Math.random() + Math.random() - 1.5) * 30,
        cr = [
          [60, 60],
          [740, 60],
          [60, 300],
          [740, 300]
        ][i % 4];
      m.P.push({
        x: cr[0] + (Math.random() - 0.5) * 40,
        y: cr[1] + (Math.random() - 0.5) * 30,
        tx: 400,
        ty: 170,
        bx: Math.cos(a) * r,
        by: Math.sin(a) * r * 0.75,
        ph: Math.random() * 6.283,
        c: i % 2,
        on: 1,
        k: 2 + Math.random() * 2
      });
    }
    m.hist = [];
    m.seq = 0;
    m.sp = [];
    m.tm = 0;
    const ov = this.add.rectangle(400, 180, 800, 360, 0x000000, 1).setDepth(150),
      t1 = this.add
        .text(400, 112, '한 몸의 무리', ST({ fontSize: '26px', fontStyle: 'bold', color: '#ffe0a0' }))
        .setOrigin(0.5)
        .setDepth(151)
        .setAlpha(0),
      t2 = this.add
        .text(400, 146, '금빛 여왕을 찾아 무시오', ST({ fontSize: '13px', color: '#c8b8e8' }))
        .setOrigin(0.5)
        .setDepth(151)
        .setAlpha(0);
    this.cineStart(
      5.2,
      (t, dt) => {
        ov.setAlpha(Math.max(0, 1 - t / 1.0));
        fl.setAlpha(Math.min(1, t / 1.2));
        for (const q of m.P) {
          if (t > 0.6) {
            q.tx = 400 + q.bx + Math.sin(t * 3 + q.ph) * 3;
            q.ty = 170 + q.by;
          }
          const f = Math.min(1, (dt || 0.016) * (t > 0.6 ? q.k * 0.8 : 0));
          q.x += (q.tx - q.x) * f;
          q.y += (q.ty - q.y) * f;
          q.ph += 0.1;
        }
        if (t > 2.4) {
          S.setAlpha(Math.min(1, (t - 2.4) / 0.6)).setScale(1.2);
        }
        if (Math.abs(t - 2.5) < 0.02) this.cameras.main.shake(400, 0.006);
        this.swDraw(m);
        const ta = t < 3.0 ? 0 : t < 3.4 ? (t - 3) / 0.4 : t < 4.7 ? 1 : Math.max(0, 1 - (t - 4.7) / 0.5);
        t1.setAlpha(ta);
        t2.setAlpha(ta);
      },
      () => {
        ov.destroy();
        t1.destroy();
        t2.destroy();
        fl.setAlpha(1);
        S.setAlpha(1).setScale(1.2);
        m.x = 400;
        m.y = 170;
        m.st = 'idle';
        m.cd = 1.4;
        m.gone = 0;
        const c = (this.mcard = this.add
          .text(
            400,
            318,
            '한 몸의 무리',
            ST({
              fontSize: '13px',
              fontStyle: 'bold',
              align: 'center',
              color: '#ece6f7',
              backgroundColor: '#2a1f40',
              padding: { x: 12, y: 6 }
            })
          )
          .setOrigin(0.5)
          .setDepth(62));
        this.tweens.add({
          targets: c,
          alpha: 0,
          delay: 5500,
          duration: 500,
          onComplete: () => {
            c.destroy();
            if (this.mcard === c) this.mcard = null;
          }
        });
      }
    );
  }
  // 최종 보스 체력바
  swBar(g, m) {
    const r = Math.max(0, m.hp / m.mh);
    g.fillStyle(0x0d0818, 0.8).fillRoundedRect(296, 6, 208, 30, 6);
    g.fillStyle(0x3a2f57).fillRect(302, 22, 196, 6);
    g.fillStyle(m.ph == 2 ? 0xffae3a : 0xffd070).fillRect(302, 22, 196 * r, 6);
    g.fillStyle(0xffffff, 0.6).fillRect(302 + 98, 20, 1, 10);
    if (!this.swNm || !this.swNm.scene)
      this.swNm = this.add
        .text(400, 14, '', ST({ fontSize: '12px', fontStyle: 'bold', color: '#ffe0a0' }))
        .setOrigin(0.5)
        .setDepth(61);
    this.swNm.setText((m.ph == 2 ? '무리를 입은 여왕' : '한 몸의 무리') + (m.ex ? '  ·  지금 물 것!' : ''));
  }
  // 무리(유충 점들) 그리기
  swDraw(m) {
    const g = m.pg;
    g.clear();
    const AP = m.MC ? m.P.concat(...m.MC.map(c => c.P)) : m.P;
    const now = this.time.now / 1000,
      HL = [0xa060ff, 0x8a5af0, 0xe0a040],
      B0 = [0x0c0618, 0x120a24, 0x2a1a08],
      T0 = [0xb48cff, 0xffffff, 0xffc860];
    for (let c = 0; c < 3; c++) {
      g.fillStyle(HL[c], 0.72);
      for (const q of AP)
        if (q.on && (q.cc ?? q.c) == c) {
          const w = Math.sin(now * 8 + q.ph) * 0.5;
          g.fillRect(q.x - 2.5 + w, q.y - 2.5, 5, 5);
        }
    }
    for (let c = 0; c < 3; c++) {
      g.fillStyle(B0[c], 1);
      for (const q of AP)
        if (q.on && (q.cc ?? q.c) == c) {
          const w = Math.sin(now * 8 + q.ph) * 0.5;
          g.fillRect(q.x - 1.5 + w, q.y - 1.5, 3, 3);
        }
    }
    for (let c = 0; c < 3; c++) {
      g.fillStyle(T0[c], 1);
      for (const q of AP)
        if (q.on && (q.cc ?? q.c) == c && (c == 2 || Math.sin(now * 3 + q.ph * 7) > 0.1)) {
          const w = Math.sin(now * 8 + q.ph) * 0.5;
          g.fillRect(q.x + w, q.y - 1, 1, 1);
        }
    }
  }
  // 유충들을 목표 자리로
  swMove(m, dt, k) {
    const sn = m.st == 'sk' && m.sk && m.sk.snap;
    for (const q of m.P) {
      if (!q.on) continue;
      const f = sn ? 1 : Math.min(1, dt * (k || q.k * 1.4));
      q.x += (q.tx - q.x) * f;
      q.y += (q.ty - q.y) * f;
    }
  }
  // 살아 있는 유충 수
  swAlive(m) {
    let n = 0;
    for (const q of m.P) if (q.on) n++;
    return n;
  }
  // 공격 판정 도우미: 플레이어가 맞으면 피해
  swHurt(m, v, src, cd) {
    const now = this.time.now;
    if (cd && (m.hc || 0) > now) return;
    if (cd) m.hc = now + cd * 1000;
    this.hurt(Math.round(v * m.df), src, m);
  }
  // 흩어질 때 유충이 먹이로 떨어짐
  swFood(m, x, y, n) {
    for (let i = 0; i < n; i++) {
      let q = null;
      for (const o of m.P)
        if (o.on && Math.random() < 0.2) {
          q = o;
          break;
        }
      if (q) q.on = 0;
      if (this.cur.food.filter(f => f.on).length >= 6) break;
      const fx = Phaser.Math.Clamp((q ? q.x : x) + (Math.random() - 0.5) * 50, 60, 740),
        fy = Phaser.Math.Clamp((q ? q.y : y) + (Math.random() - 0.5) * 36, 60, 300),
        cr = this.lin.c >= 2 && (m.fdN = (m.fdN || 0) + 1) % 2 == 0,
        f = { t: cr ? 'c' : 's', x: fx, y: fy, c: -1, r: -1, p: 0, on: 1 };
      f.spr = this.add.image(fx, fy, this.fTex(f)).setDepth(5);
      this.cur.food.push(f);
    }
  }
  // 무리가 흩어져 여왕이 드러남
  swExpose(m, t, food) {
    if (m.MC && --m.mcLeft <= 0) this.swMcMerge(m);
    for (const q of m.P) q.cc = undefined;
    m.st = 'expose';
    m.tm = t * SW_EXM;
    m.ex = 1;
    m.gone = 0;
    m.sk = null;
    m.hzF = null;
    this.emPull = null;
    if (food) {
      this.swFood(m, m.x, m.y, food);
      if (this.lin.v >= 1) this.ess(this.lin.v >= 3 ? 3 : 1, m.x, m.y);
    }
    m.exN = (m.exN || 0) + 1;
    if (m.exN <= 3) this.dtx(400, 64, '지금 여왕을 무시오', '#ffe066');
  }
  // 다음 패턴 고르기
  swPick(m) {
    const P2 = m.ph == 2;
    m.seq++;
    if (m.seq % 2 == 1) return pick(['fist', 'wave', P2 ? 'ringc' : 'ringr']);
    if (!m.bag || !m.bag.length) {
      m.bag = P2 ? ['hole', 'mitosis', 'hand'] : ['gstar', 'rain', 'hand'];
      Phaser.Utils.Array.Shuffle(m.bag);
      if (m.last && m.bag[0] == m.last) m.bag.push(m.bag.shift());
    }
    return (m.last = m.bag.shift());
  }
  // 최종 보스 AI: 패턴 진행(sw_이름0 준비 → sw_이름 진행)
  swAI(m, dt, p) {
    const s = m.spr,
      now = this.time.now;
    if (m.st == 'intro' || m.st == 'dead') return;
    const tg = m.tg,
      fg = m.fg;
    tg.clear();
    fg.clear();
    if (m.st == 'trans') {
      this.swTransU(m, dt);
      return;
    }
    if (m.MC) this.swMcU(m, dt, p);
    if (m.ms && m.ms.length) this.swMsU(m, dt, p);
    // 다시 자라는 무리
    m.rg = (m.rg || 0) - dt;
    if (m.rg <= 0) {
      m.rg = 0.35;
      if (this.swAlive(m) + (m.MC ? m.MC.reduce((a, c) => a + c.P.length, 0) : 0) < m.N) {
        const q = m.P.find(o => !o.on);
        if (q) {
          q.on = 1;
          q.x = m.x;
          q.y = m.y;
        }
      }
    }
    if (m.ph == 1 && m.hp <= m.mh * 0.5) {
      this.swTrans(m);
      return;
    }
    m.hzF = null;
    if (m.st == 'idle') {
      m.ex = 0;
      this.swIdle(m, dt, p);
      m.cd -= dt;
      if (m.cd <= 0) {
        const k = this.swPick(m);
        m.st = 'sk';
        m.sk = { k, t: 0 };
        this['sw_' + k + '0'](m, p, m.sk);
      }
    } else if (m.st == 'expose') {
      m.tm -= dt;
      this.swScatter(m, dt);
      if (m.tm <= 0) {
        m.ex = 0;
        m.st = 'idle';
        m.cd = (m.ph == 2 ? 0.6 : 0.9) * SW_CDM;
      }
    } else if (m.st == 'sk') {
      const K = m.sk;
      K.t += dt;
      if (this['sw_' + K.k](m, dt, p, K)) {
        K.done = 1;
      }
      if (K.done && m.st == 'sk') this.swExpose(m, K.ex ?? 1, K.food || 0);
    }
    this.swMove(m, dt, m.st == 'sk' ? m.sk && m.sk.kf : 0);
    // 여왕
    if (s) {
      s.setVisible(!m.gone);
      const a = m.ph == 2 ? Math.atan2(m.vy || 0, m.vx || 1) : 0;
      s.setPosition(m.x, m.y)
        .setRotation(m.ph == 2 ? a : Math.sin(now / 300) * 0.15)
        .setScale(m.ph == 2 ? 1.9 : 1.2);
      if (m.ex) {
        const pu = 0.5 + 0.5 * Math.sin(now / 90);
        s.setTint(pu > 0.5 ? 0xffffff : 0xffe080);
        fg.lineStyle(2, 0xffe066, 0.5 + 0.4 * pu).strokeCircle(m.x, m.y, 24 + 4 * pu);
      } else if (!m.fl) s.clearTint();
    }
    this.swDraw(m);
  }
  // 평소: 여왕이 무리에 싸여 떠다닌다 (2페이즈는 거대 유충 몸)
  swIdle(m, dt, p) {
    const now = this.time.now / 1000,
      dx = p.x - m.x,
      dy = p.y - m.y,
      d = Math.hypot(dx, dy) || 1;
    if (m.ph == 1) {
      const want = 170,
        tx = p.x - (dx / d) * want + Math.cos(now * 0.7) * 60,
        ty = p.y - (dy / d) * want + Math.sin(now * 0.9) * 40;
      const ex = tx - m.x,
        ey = ty - m.y,
        el = Math.hypot(ex, ey) || 1,
        v = Math.min(70, el * 2);
      m.x = Phaser.Math.Clamp(m.x + (ex / el) * v * dt, 90, 710);
      m.y = Phaser.Math.Clamp(m.y + (ey / el) * v * dt, 80, 280);
      for (const q of m.P)
        if (q.on) {
          q.tx = m.x + q.bx * 1.15 + Math.sin(now * 2 + q.ph) * 4;
          q.ty = m.y + q.by * 1.15 + Math.cos(now * 2.3 + q.ph) * 3;
        }
      if (d < 30) this.swHurt(m, 4, '무리에 부딪힘', 1.0);
      m.hzF = (x, y) => Math.hypot(x - m.x, y - m.y) < 44;
    } else this.swBody(m, dt, p, 1);
  }
  // 무리 몸 모양(쫓기/모이기)
  swBody(m, dt, p, chase) {
    const now = this.time.now / 1000;
    if (chase) {
      const dx = p.x - m.x,
        dy = p.y - m.y,
        d = Math.hypot(dx, dy) || 1,
        wa = Math.atan2(dy, dx) + Math.sin(now * 1.3) * 0.9;
      m.hd = m.hd ?? wa;
      m.hd += Phaser.Math.Angle.Wrap(wa - m.hd) * Math.min(1, dt * 2.2);
      const v = d > 140 ? 95 : 60;
      m.vx = Math.cos(m.hd) * v;
      m.vy = Math.sin(m.hd) * v;
      m.x = Phaser.Math.Clamp(m.x + m.vx * dt, 70, 730);
      m.y = Phaser.Math.Clamp(m.y + m.vy * dt, 70, 290);
    }
    const H = m.hist;
    if (!H.length || Math.hypot(H[0][0] - m.x, H[0][1] - m.y) > 7) H.unshift([m.x, m.y]);
    if (H.length > 28) H.length = 28;
    const n = m.P.length,
      NS = Math.max(2, H.length);
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      const j = Math.min(H.length - 1, Math.floor((i / n) * NS)),
        h = H[j] || [m.x, m.y],
        r = (1 - j / NS) * 15 + 4;
      q.tx = h[0] + (q.bx / 30) * r + Math.sin(now * 3 + q.ph) * 2;
      q.ty = h[1] + (q.by / 30) * r;
    }
    if (chase) {
      let hit = Math.hypot(p.x - m.x, p.y - m.y) < 26;
      for (let j = 3; j < H.length && !hit; j += 2)
        if (Math.hypot(p.x - H[j][0], p.y - H[j][1]) < 15 * (1 - j / NS) + 6) hit = 1;
      if (hit) this.swHurt(m, 6, '거대 유충의 몸', 1.0);
      m.hzF = (x, y) => {
        if (Math.hypot(x - m.x, y - m.y) < 40) return true;
        for (let j = 3; j < H.length; j += 2) if (Math.hypot(x - H[j][0], y - H[j][1]) < 24) return true;
        return false;
      };
    }
  }
  // 흩어진 상태
  swScatter(m, dt) {
    const now = this.time.now / 1000;
    if (m.ph == 2) {
      this.swBody(m, dt, this.pl, 0);
      for (const q of m.P)
        if (q.on) {
          q.tx += q.bx * 2.2;
          q.ty += q.by * 2.2;
        }
      return;
    }
    for (const q of m.P)
      if (q.on) {
        q.tx = m.x + q.bx * 3.4 + Math.sin(now * 1.5 + q.ph) * 10;
        q.ty = m.y + q.by * 3.4 + Math.cos(now * 1.7 + q.ph) * 8;
      }
  }
  // ---------- 기본기 ----------
  sw_fist0(m, p, K) {
    const dx = p.x - m.x,
      dy = p.y - m.y,
      d = Math.hypot(dx, dy) || 1;
    K.ux = dx / d;
    K.uy = dy / d;
    let L = 40;
    for (; L < 560; L += 10) {
      const x = m.x + K.ux * L,
        y = m.y + K.uy * L;
      if (x < 60 || x > 740 || y < 60 || y > 300) break;
    }
    K.L = L;
    K.x0 = m.x;
    K.y0 = m.y;
    K.wu = m.ph == 2 ? 0.6 : 0.75;
    this.telAdd({
      k: 'l',
      x: m.x,
      y: m.y,
      x2: m.x + K.ux * L,
      y2: m.y + K.uy * L,
      w: 40,
      t: K.wu,
      src: '',
      fx: 0,
      m
    });
    K.ex = m.ph == 2 ? 0.9 : 1.1;
  }
  // 패턴: 주먹
  sw_fist(m, dt, p, K) {
    const n = m.P.length;
    if (K.t < K.wu) {
      for (let i = 0; i < n; i++) {
        const q = m.P[i];
        if (!q.on) continue;
        const s = i / n;
        q.tx = m.x - K.ux * (s * 36) + q.bx * 0.45;
        q.ty = m.y - K.uy * (s * 36) + q.by * 0.45;
      }
      if (m.ph == 2) this.swBody(m, dt, p, 0);
      K.kf = 8;
      m.hzF = (x, y) =>
        this.telIn({ k: 'l', x: K.x0, y: K.y0, x2: K.x0 + K.ux * K.L, y2: K.y0 + K.uy * K.L, w: 44 }, x, y);
      return;
    }
    const v = m.ph == 2 ? 620 : 560,
      tr = (K.t - K.wu) * v;
    if (tr >= K.L) {
      return 1;
    }
    m.x = K.x0 + K.ux * tr;
    m.y = K.y0 + K.uy * tr;
    m.vx = K.ux;
    m.vy = K.uy;
    if (m.ph == 2) this.swBody(m, dt, p, 0);
    else
      for (let i = 0; i < n; i++) {
        const q = m.P[i];
        if (!q.on) continue;
        const s = i / n;
        q.tx = m.x - K.ux * (s * 60) + q.bx * 0.5;
        q.ty = m.y - K.uy * (s * 60) + q.by * 0.5;
      }
    K.kf = 14;
    if (Math.hypot(p.x - m.x, p.y - m.y) < 28) this.swHurt(m, 16, '무리의 주먹', 0.6);
    m.hzF = (x, y) =>
      this.telIn({ k: 'l', x: m.x, y: m.y, x2: K.x0 + K.ux * K.L, y2: K.y0 + K.uy * K.L, w: 48 }, x, y);
  }
  // 패턴 준비: 파도
  sw_wave0(m, p, K) {
    K.hor = Math.random() < 0.65;
    K.dir = K.hor ? (p.x < 400 ? -1 : 1) : p.y < 180 ? -1 : 1;
    K.gap = K.hor
      ? Phaser.Math.Clamp(p.y + (Math.random() - 0.5) * 120, 90, 270)
      : Phaser.Math.Clamp(p.x + (Math.random() - 0.5) * 240, 110, 690);
    K.gw = K.hor ? 46 : 58;
    K.wu = 1.0;
    K.v = m.ph == 2 ? 300 : 250;
    K.ex = 1;
  }
  // 패턴: 파도(틈으로 피하기)
  sw_wave(m, dt, p, K) {
    const g = m.tg,
      H = K.hor,
      from = K.dir > 0 ? (H ? 20 : 20) : H ? 780 : 340,
      to = K.dir > 0 ? (H ? 780 : 340) : H ? 20 : 20,
      span = Math.abs(to - from),
      pos = K.t < K.wu ? from : from + Math.sign(to - from) * (K.t - K.wu) * K.v;
    if (K.t > K.wu && Math.abs(pos - from) >= span) return 1;
    const pu = 0.5 + 0.5 * Math.sin(this.time.now / 80);
    // 금빛 안전 통로 + 붉은 띠
    if (H) {
      g.fillStyle(0xffe066, 0.1 + 0.08 * pu).fillRect(20, K.gap - K.gw, 760, K.gw * 2);
      g.lineStyle(1, 0xffe066, 0.5)
        .lineBetween(20, K.gap - K.gw, 780, K.gap - K.gw)
        .lineBetween(20, K.gap + K.gw, 780, K.gap + K.gw);
      g.fillStyle(0xff3b4f, K.t < K.wu ? 0.18 : 0.28)
        .fillRect(pos - 14, 20, 28, K.gap - K.gw - 20)
        .fillRect(pos - 14, K.gap + K.gw, 28, 340 - K.gap - K.gw);
    } else {
      g.fillStyle(0xffe066, 0.1 + 0.08 * pu).fillRect(K.gap - K.gw, 20, K.gw * 2, 320);
      g.lineStyle(1, 0xffe066, 0.5)
        .lineBetween(K.gap - K.gw, 20, K.gap - K.gw, 340)
        .lineBetween(K.gap + K.gw, 20, K.gap + K.gw, 340);
      g.fillStyle(0xff3b4f, K.t < K.wu ? 0.18 : 0.28)
        .fillRect(20, pos - 14, K.gap - K.gw - 20, 28)
        .fillRect(K.gap + K.gw, pos - 14, 780 - K.gap - K.gw, 28);
    }
    const n = m.P.length;
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      let a = 20 + (((j * 37) % n) / n) * (H ? 320 : 760);
      const inG = Math.abs(a - K.gap) < K.gw;
      if (inG) a = a < K.gap ? K.gap - K.gw - 4 - (i % 5) * 3 : K.gap + K.gw + 4 + (i % 5) * 3;
      const w = Math.sin(this.time.now / 120 + q.ph) * 6;
      if (H) {
        q.tx = pos + w;
        q.ty = a;
      } else {
        q.tx = a;
        q.ty = pos + w;
      }
    }
    K.kf = K.t < K.wu ? 3 : 16;
    if (H) {
      m.x = pos;
      m.y = K.gap < 180 ? 300 : 60;
    } else {
      m.y = pos;
      m.x = K.gap < 400 ? 740 : 60;
    }
    m.gone = 1;
    const hit = (x, y) =>
      H
        ? Math.abs(x - pos) < 18 && Math.abs(y - K.gap) > K.gw
        : Math.abs(y - pos) < 18 && Math.abs(x - K.gap) > K.gw;
    if (K.t > K.wu && hit(p.x, p.y)) this.swHurt(m, 12, '무리의 파도', 0.6);
    m.hzF = (x, y) =>
      H
        ? Math.abs(y - K.gap) > K.gw - 6 && (K.dir > 0 ? x > pos - 30 : x < pos + 30)
        : Math.abs(x - K.gap) > K.gw - 6 && (K.dir > 0 ? y > pos - 30 : y < pos + 30);
  }
  // 패턴 준비: 고리
  sw_ring0(m, p, K) {
    K.cx = p.x;
    K.cy = p.y;
    K.ga = Math.random() * 6.283;
    K.gw = 0.6;
    K.R0 = 140;
    K.wu = 0.7;
    K.dur = 1.6;
    K.ex = 1;
    K.dmgv = 12;
    K.src = '무리의 고리';
  }
  // 패턴: 좁혀 오는 고리
  sw_ring(m, dt, p, K) {
    const g = m.tg,
      k = Math.max(0, (K.t - K.wu) / K.dur),
      R = K.R0 * (1 - k) + 14 * k,
      pu = 0.5 + 0.5 * Math.sin(this.time.now / 70);
    if (K.t > K.wu + K.dur) return 1;
    this.swRingDraw(g, K.cx, K.cy, R, [[K.ga, K.gw]], K.t < K.wu ? 0.35 : 0.7, pu);
    const n = m.P.length;
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      let a = K.ga + K.gw + (j / n) * (6.283 - 2 * K.gw) + Math.sin(this.time.now / 200 + q.ph) * 0.01;
      q.tx = K.cx + Math.cos(a) * (R + Math.sin(q.ph) * 3);
      q.ty = K.cy + Math.sin(a) * (R + Math.sin(q.ph) * 3) * 0.8;
    }
    const oa = K.ga + Math.PI;
    m.x = K.cx + Math.cos(oa) * R;
    m.y = K.cy + Math.sin(oa) * R * 0.8;
    m.gone = 1;
    K.kf = K.t < K.wu ? 4 : 12;
    if (K.t > K.wu && this.swOnRing(p.x, p.y, K.cx, K.cy, R, [[K.ga, K.gw]], 0.8, 10))
      this.swHurt(m, K.dmgv, K.src, 0.6);
    m.hzF = (x, y) => {
      const d = Math.hypot(x - K.cx, (y - K.cy) / 0.8);
      return (
        d < R + 20 &&
        d > Math.max(0, R - 80) &&
        !this.swInGap(Math.atan2((y - K.cy) / 0.8, x - K.cx), [[K.ga, K.gw * 0.8]])
      );
    };
  }
  // 각도가 고리 틈 안인지
  swInGap(a, G) {
    for (const [c, w] of G) if (Math.abs(Phaser.Math.Angle.Wrap(a - c)) < w) return true;
    return false;
  }
  // 좌표가 고리 위인지
  swOnRing(x, y, cx, cy, R, G, sy, th) {
    const dx = x - cx,
      dy = (y - cy) / sy,
      d = Math.hypot(dx, dy);
    return Math.abs(d - R) < th && !this.swInGap(Math.atan2(dy, dx), G);
  }
  // 고리 그리기
  swRingDraw(g, cx, cy, R, G, al, pu, sy) {
    sy = sy || 0.8;
    const N = 72;
    for (let i = 0; i < N; i++) {
      const a0 = (i / N) * 6.283,
        a1 = ((i + 1) / N) * 6.283,
        am = (a0 + a1) / 2;
      if (this.swInGap(am, G)) continue;
      g.lineStyle(3, 0xff3b4f, al).lineBetween(
        cx + Math.cos(a0) * R,
        cy + Math.sin(a0) * R * sy,
        cx + Math.cos(a1) * R,
        cy + Math.sin(a1) * R * sy
      );
    }
    for (const [c, w] of G) {
      g.lineStyle(3, 0xffe066, 0.5 + 0.4 * (pu || 0));
      g.beginPath();
      for (let k = 0; k <= 8; k++) {
        const a = c - w + (2 * w * k) / 8,
          x = cx + Math.cos(a) * R,
          y = cy + Math.sin(a) * R * sy;
        if (k) g.lineTo(x, y);
        else g.moveTo(x, y);
      }
      g.strokePath();
    }
  }
  // ---------- 1페이즈: 은하 소용돌이 → 고리 ----------
  sw_galaxy0(m, p, K) {
    K.cx = 400;
    K.cy = 180;
    K.rot = Math.random() * 6.283;
    K.mv = 0.7;
    K.wu = 1.1;
    K.dur = 4.2;
    K.ex = 2.6;
    K.food = 4;
    this.dtx(400, 64, '은하 팔을 피하시오', '#ffe066');
  }
  // 패턴: 은하(별똥)
  sw_galaxy(m, dt, p, K) {
    const g = m.tg,
      now = this.time.now / 1000;
    if (K.t < K.mv) {
      m.x += (K.cx - m.x) * Math.min(1, dt * 4);
      m.y += (K.cy - m.y) * Math.min(1, dt * 4);
      for (const q of m.P)
        if (q.on) {
          q.tx = m.x + q.bx;
          q.ty = m.y + q.by;
        }
      return;
    }
    const t = K.t - K.mv,
      sp = 0.32 + 0.12 * Math.min(1, t / K.dur);
    K.rot += sp * dt;
    const n = m.P.length,
      RM = 330,
      AK = 0.016;
    if (t < K.dur) {
      const al = t < K.wu ? 0.3 : 1;
      for (let i = 0; i < n; i++) {
        const q = m.P[i];
        if (!q.on) continue;
        const arm = i % 3,
          r = 28 + (((i / 3) | 0) / (n / 3)) * (RM - 28),
          a = K.rot + r * AK + arm * 2.094 + Math.sin(now * 2 + q.ph) * 0.03;
        q.tx = K.cx + Math.cos(a) * r;
        q.ty = K.cy + Math.sin(a) * r * 0.62;
      }
      K.kf = t < K.wu ? 2.5 : 9;
      if (t < K.wu) {
        for (let arm = 0; arm < 3; arm++) {
          g.lineStyle(2, 0xff3b4f, 0.25);
          g.beginPath();
          for (let r = 28; r <= RM; r += 12) {
            const a = K.rot + r * AK + arm * 2.094,
              x = K.cx + Math.cos(a) * r,
              y = K.cy + Math.sin(a) * r * 0.62;
            if (r > 28) g.lineTo(x, y);
            else g.moveTo(x, y);
          }
          g.strokePath();
        }
      }
      const arm = (x, y, th) => {
        const dx = x - K.cx,
          dy = (y - K.cy) / 0.62,
          r = Math.hypot(dx, dy);
        if (r < 20 || r > RM + 8) return false;
        const a = Math.atan2(dy, dx);
        for (let k = 0; k < 3; k++) {
          if (Math.abs(Phaser.Math.Angle.Wrap(a - (K.rot + r * AK + k * 2.094))) * r < th) return true;
        }
        return false;
      };
      if (t >= K.wu && arm(p.x, p.y, 8)) this.swHurt(m, 6, '은하 소용돌이', 0.8);
      m.hzF = (x, y) => arm(x, y, 30) || Math.hypot(x - K.cx, y - K.cy) < 34;
      m.x = K.cx;
      m.y = K.cy;
      m.gone = 1;
      return;
    }
    // 팔이 고리로 굳어 좁혀 온다 (틈 셋 = 팔 사이)
    const k = Math.min(1, (t - K.dur) / 1.6),
      R = RM * (1 - k) + 20 * k,
      G = [0, 1, 2].map(j => [K.rot + RM * AK * 0.5 + j * 2.094 + 1.047, 0.42]);
    if (t - K.dur > 1.7) return 1;
    this.swRingDraw(g, K.cx, K.cy, R, G, 0.6, 0.5 + 0.5 * Math.sin(now * 12), 0.62);
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      let a = (j / n) * 6.283;
      for (const [c, w] of G)
        if (Math.abs(Phaser.Math.Angle.Wrap(a - c)) < w)
          a = c + w * (Phaser.Math.Angle.Wrap(a - c) > 0 ? 1.05 : -1.05);
      q.tx = K.cx + Math.cos(a) * R;
      q.ty = K.cy + Math.sin(a) * R * 0.62;
    }
    K.kf = 8;
    if (this.swOnRing(p.x, p.y, K.cx, K.cy, R, G, 0.62, 10)) this.swHurt(m, 10, '은하의 고리', 0.6);
    m.hzF = (x, y) => {
      const d = Math.hypot(x - K.cx, (y - K.cy) / 0.62);
      return (
        d < R + 24 &&
        d > R - 70 &&
        !this.swInGap(
          Math.atan2((y - K.cy) / 0.62, x - K.cx),
          G.map(([c, w]) => [c, w * 0.8])
        )
      );
    };
  }
  // ---------- 1페이즈: 유충 비 + 혜성 ----------
  sw_rain0(m, p, K) {
    K.cells = [];
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 5; i++) K.cells.push({ x: 104 + i * 148, y: 84 + j * 96, s: (i + j) % 2 });
    K.st = 0;
    K.ex = 2.6;
    K.food = 4;
    m.gone = 1;
    this.dtx(400, 64, '유충 비를 피하시오', '#ffe066');
  }
  // 패턴: 유충 비
  sw_rain(m, dt, p, K) {
    const g = m.tg,
      n = m.P.length,
      t = K.t,
      W = [1.85, 3.05];
    if (t < 0.7) {
      for (const q of m.P)
        if (q.on) {
          q.tx = q.x + (Math.random() - 0.5) * 4;
          q.ty = -40;
        }
      K.kf = 3;
      m.y -= 200 * dt;
      return;
    }
    for (let w = 0; w < 2; w++) {
      const t0 = W[w],
        set = w;
      if (t > t0 - 1.0 && t < t0 + 0.25) {
        const k = Math.min(1, (t - (t0 - 1.0)) / 1.0);
        for (const c of K.cells)
          if (c.s == set) {
            if (t < t0) {
              g.fillStyle(0xff3b4f, 0.08 + 0.16 * k).fillEllipse(c.x, c.y, 92, 64);
              g.lineStyle(2, 0xff5a7a, 0.9).strokeEllipse(c.x, c.y, 92, 64);
              g.lineStyle(1, 0xffffff, 0.5).strokeEllipse(c.x, c.y, 92 * k, 64 * k);
            } else {
              g.fillStyle(0xffffff, 0.25).fillEllipse(c.x, c.y, 92, 64);
            }
          }
        if (!K['h' + w] && t >= t0) {
          K['h' + w] = 1;
          this.cameras.main.shake(140, 0.005);
          for (const c of K.cells)
            if (c.s == set && ((p.x - c.x) / 46) ** 2 + ((p.y - c.y) / 32) ** 2 < 1) {
              this.swHurt(m, 14, '유충 비');
              break;
            }
        }
      }
    }
    // 점: 다음에 떨어질 칸 위에서 대기하다 떨어진다
    const cur = t < W[0] + 0.25 ? 0 : t < W[1] + 0.25 ? 1 : 2;
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      if (cur < 2) {
        const cs = K.cells.filter(c => c.s == cur),
          c = cs[j % cs.length],
          t0 = W[cur],
          k = Phaser.Math.Clamp((t - (t0 - 0.35)) / 0.35, 0, 1);
        q.tx = c.x + q.bx * 1.1;
        q.ty = c.y + q.by * 0.8 - (1 - k) * 120;
        q.cc = q.c;
      }
    }
    K.kf = 10;
    const setNow = t < W[0] + 0.25 ? 0 : 1,
      tnext = W[t < W[0] + 0.25 ? 0 : 1];
    m.hzF = (x, y) => {
      if (t > W[1] + 0.25) return false;
      for (const c of K.cells)
        if (c.s == setNow && t > tnext - 1.0 && ((x - c.x) / 58) ** 2 + ((y - c.y) / 42) ** 2 < 1)
          return true;
      return false;
    };
    if (t < W[1] + 0.6) return;
    // 혜성
    if (!K.cm) {
      const sx = p.x < 400 ? 760 : 40,
        sy = 40,
        dx = p.x - sx,
        dy = p.y - sy,
        d = Math.hypot(dx, dy) || 1;
      let L = d;
      for (; L < 900; L += 10) {
        const x = sx + (dx / d) * L,
          y = sy + (dy / d) * L;
        if (x < 30 || x > 770 || y < 30 || y > 330) break;
      }
      K.cm = { x0: sx, y0: sy, ux: dx / d, uy: dy / d, L, t: 0, tr: [] };
      this.telAdd({
        k: 'l',
        x: sx,
        y: sy,
        x2: sx + (dx / d) * L,
        y2: sy + (dy / d) * L,
        w: 34,
        t: 0.75,
        src: '',
        fx: 0,
        m
      });
    }
    const C = K.cm;
    C.t += dt;
    const tr = Math.max(0, C.t - 0.75) * 660,
      hx = C.x0 + C.ux * Math.min(tr, C.L),
      hy = C.y0 + C.uy * Math.min(tr, C.L);
    if (C.t > 0.75 && tr < C.L + 10) {
      if (!C.tr.length || Math.hypot(C.tr[C.tr.length - 1][0] - hx, C.tr[C.tr.length - 1][1] - hy) > 12)
        C.tr.push([hx, hy, this.time.now]);
      if (Math.hypot(p.x - hx, p.y - hy) < 20) this.swHurt(m, 16, '혜성', 0.6);
    }
    C.tr = C.tr.filter(q => this.time.now - q[2] < 1300);
    for (const q of C.tr) {
      const a = 1 - (this.time.now - q[2]) / 1300;
      g.fillStyle(0xc070ff, 0.35 * a).fillCircle(q[0], q[1], 11);
      if (C.t > 0.75 && Math.hypot(p.x - q[0], p.y - q[1]) < 11) this.swHurt(m, 6, '혜성의 꼬리', 0.7);
    }
    j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      if (C.t < 0.75) {
        q.tx = C.x0 + q.bx * 0.5;
        q.ty = C.y0 + q.by * 0.5;
      } else {
        const b = ((j % 60) / 60) * Math.min(tr, C.L) * 0.55;
        q.tx = hx - C.ux * b + q.bx * 0.25;
        q.ty = hy - C.uy * b + q.by * 0.25;
      }
    }
    K.kf = C.t < 0.75 ? 5 : 16;
    m.hzF = (x, y) =>
      this.telIn({ k: 'l', x: C.x0, y: C.y0, x2: C.x0 + C.ux * C.L, y2: C.y0 + C.uy * C.L, w: 46 }, x, y) ||
      C.tr.some(q => Math.hypot(x - q[0], y - q[1]) < 16);
    if ((tr >= C.L && !C.tr.length) || C.t > 3.2) {
      m.x = Phaser.Math.Clamp(hx, 80, 720);
      m.y = Phaser.Math.Clamp(hy, 80, 280);
      for (const q of m.P)
        if (q.on) {
          q.x = m.x + q.bx;
          q.y = m.y + q.by;
        }
      return 1;
    }
  }
