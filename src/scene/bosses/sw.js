// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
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
    this.rwo = [];
    this.emb = [];
    this.emPull = null;
    this.emMir = 0;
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
  // ---------- 손바닥 ② 누르기 ----------
  sw_press0(m, p, K) {
    K.n = m.ph == 2 ? 2 : 1;
    K.i = 0;
    K.ex = m.ph == 2 ? 2.4 : 2.6;
    K.food = 3;
    this.swPressNew(m, p, K);
    if ((m.prN = (m.prN || 0) + 1) <= 2) this.dtx(400, 64, '손바닥을 피하시오', '#ffe066');
  }
  // 누르기 손 새로
  swPressNew(m, p, K) {
    K.H = {
      x: Phaser.Math.Clamp(p.x + (this.jx || 0) * 30, 110, 690),
      y: Phaser.Math.Clamp(p.y + (this.jy || 0) * 20, 90, 270),
      s: 78,
      a: Math.random() * 6.283,
      cl: 0
    };
    K.t0 = K.t;
    K.hit = 0;
  }
  // 패턴: 손바닥 누르기
  sw_press(m, dt, p, K) {
    const g = m.tg,
      t = K.t - K.t0,
      H = K.H,
      FALL = 1.25,
      n = m.P.length;
    const k = Math.min(1, t / FALL),
      sh = { x: H.x, y: H.y, a: H.a, s: H.s * (0.6 + 0.4 * k), cl: 0 };
    if (t < FALL) {
      this.swPalmDraw(g, sh, 0x000000, 0.28 + 0.3 * k);
      this.swPalmDraw(g, { ...sh, s: sh.s }, 0xff3b4f, 0.1 + 0.16 * k);
      this.swToPalm(m, { ...H, s: H.s * (0.5 + 0.5 * k) }, 0, n, -110 * (1 - k) * (1 - k));
      K.kf = 5 + 6 * k;
      m.gone = 1;
      m.x = H.x;
      m.y = H.y - 60 * (1 - k);
    } else {
      if (!K.hit) {
        K.hit = 1;
        this.cameras.main.shake(220, 0.009);
        if (this.swHitPalm(p.x, p.y, H)) this.swHurt(m, 22, '무리의 손바닥 — 누르기');
        for (let i = 0; i < 3; i++) {
          const r = this.add.ellipse(H.x, H.y, 60, 36).setStrokeStyle(2, 0xffffff, 0.6).setDepth(12);
          this.tweens.add({
            targets: r,
            scaleX: 3 + i,
            scaleY: 3 + i,
            alpha: 0,
            duration: 420 + i * 120,
            onComplete: () => r.destroy()
          });
        }
      }
      this.swToPalm(m, H, 0, n, 0);
      K.kf = 20;
      this.swPalmDraw(g, H, 0xffffff, Math.max(0, 0.25 - (t - FALL)));
      m.x = H.x;
      m.y = H.y;
      m.gone = 0;
      if (t > FALL + 0.45) {
        K.i++;
        if (K.i < K.n) {
          this.swPressNew(m, p, K);
          return;
        }
        return 1;
      }
    }
    m.hzF = t < FALL ? (x, y) => this.swHitPalm(x, y, { ...H, s: H.s * 1.08 }) : null;
  }
  // ---------- 손바닥 ③ 밑에서 잡아채기 ----------
  sw_grab0(m, p, K) {
    K.n = m.ph == 2 ? 3 : 1;
    K.i = 0;
    K.ex = 2.2;
    K.food = 3;
    this.swGrabNew(m, p, K);
    if ((m.grN = (m.grN || 0) + 1) <= 2) this.dtx(400, 64, '발밑 물결을 피하시오', '#ffe066');
  }
  // 잡기 손 새로
  swGrabNew(m, p, K) {
    K.c = { x: p.x, y: p.y };
    K.t0 = K.t;
    K.hit = 0;
    K.wu = K.i ? 0.8 : 1.0;
  }
  // 패턴: 잡기
  sw_grab(m, dt, p, K) {
    const g = m.tg,
      t = K.t - K.t0,
      c = K.c,
      n = m.P.length,
      now = this.time.now / 1000,
      RX = 46,
      RY = 32,
      W = K.wu,
      UP = W + 0.35;
    if (t < UP) {
      const k = Math.min(1, t / W);
      g.fillStyle(0xff3b4f, 0.06 + 0.16 * k).fillEllipse(c.x, c.y, RX * 2, RY * 2);
      g.lineStyle(2, 0xff5a7a, 0.9).strokeEllipse(c.x, c.y, RX * 2, RY * 2);
      for (let r = 0; r < 3; r++) {
        const rr = (now * 1.6 + r / 3) % 1;
        g.lineStyle(1.5, 0xe8d6ff, 0.7 * (1 - rr)).strokeEllipse(c.x, c.y, RX * 2 * rr, RY * 2 * rr);
      }
      // 손가락 끝 다섯이 솟는다
      const tips = [-2.75, -2.2, -1.6, -1.0, 0.35],
        up = Phaser.Math.Clamp((t - W * 0.75) / (UP - W * 0.75), 0, 1);
      let j = 0;
      for (let i = 0; i < n; i++) {
        const q = m.P[i];
        if (!q.on) continue;
        j++;
        if (j % 3 == 0 && up > 0) {
          const a = tips[j % 5],
            h = ((j % 11) / 11) * 14 * up;
          q.tx = c.x + Math.cos(a) * RX * 0.85;
          q.ty = c.y + Math.sin(a) * RY * 0.85 - h;
        } else {
          q.tx = c.x + q.bx * 1.6 + Math.cos(now + q.ph) * 40;
          q.ty = c.y + 60 + q.by;
        }
      }
      K.kf = 6;
      m.gone = 1;
      m.x = c.x + 60;
      m.y = c.y - 20;
      m.hzF = (x, y) => ((x - c.x) / (RX + 14)) ** 2 + ((y - c.y) / (RY + 12)) ** 2 < 1;
    } else {
      if (!K.hit) {
        K.hit = 1;
        this.cameras.main.shake(160, 0.007);
        if (((p.x - c.x) / RX) ** 2 + ((p.y - c.y) / RY) ** 2 < 1) {
          this.swHurt(m, 18, '밑에서 잡아채는 손');
          this.slow = Math.max(this.slow || 0, 0.9);
        }
      }
      const H = { x: c.x, y: c.y - 18, a: 0, s: 50, cl: 1 };
      this.swToPalm(m, H, 0, n, 0);
      K.kf = 18;
      m.x = c.x + 46;
      m.y = c.y - 34;
      m.gone = 0;
      if (K.i + 1 < K.n && t > UP + 0.25) {
        K.i++;
        this.swGrabNew(m, p, K);
        return;
      }
      if (t > UP + 0.3) return 1;
    }
  }
  // ---------- 2페이즈: 손바닥 ① 달려와 합쳐지기 (+ 블랙홀 → 초신성) ----------
  sw_palms0(m, p, K) {
    K.hole = K.k == 'hole';
    const r = m.hp / m.mh;
    K.np = K.hole ? (r < 0.3 ? 5 : 4) : r < 0.3 ? 6 : r < 0.4 ? 4 : 3;
    K.c = { x: Phaser.Math.Clamp(p.x, 90, 710), y: Phaser.Math.Clamp(p.y, 80, 280) };
    K.base = Math.random() * 6.283;
    K.ex = K.hole ? 2.8 : 2.4;
    K.food = K.hole ? 5 : 4;
    K.R = 50;
    if ((m.paN = (m.paN || 0) + 1) <= 2) this.dtx(400, 64, '손바닥들을 피하시오', '#ffe066');
  }
  // 패턴: 두 손바닥
  sw_palms(m, dt, p, K) {
    const g = m.tg,
      t = K.t,
      c = K.c,
      n = m.P.length,
      FORM = 0.55,
      RUN = 1.25,
      MERGE = FORM + RUN,
      now = this.time.now / 1000,
      D0 = 240;
    if (t < MERGE) {
      const k = t < FORM ? 0 : Math.min(1, (t - FORM) / RUN),
        e = k * k * (3 - 2 * k),
        rr = D0 * (1 - e) + 8 * e,
        pu = 0.5 + 0.5 * Math.sin(now * 14);
      g.fillStyle(0xff3b4f, 0.08 + 0.14 * (t / MERGE)).fillEllipse(c.x, c.y, K.R * 2, K.R * 1.44);
      g.lineStyle(2, 0xff5a7a, 0.6 + 0.3 * pu).strokeEllipse(c.x, c.y, K.R * 2, K.R * 1.44);
      const per = Math.floor(n / K.np),
        Hs = [];
      for (let h = 0; h < K.np; h++) {
        const a = K.base + (h / K.np) * 6.283,
          hx = c.x + Math.cos(a) * rr * 1.15,
          hy = c.y + Math.sin(a) * rr * 0.8,
          H = { x: hx, y: hy, s: 40, a: Math.atan2(c.x - hx, -(c.y - hy)), cl: 0.0 };
        Hs.push(H);
        if (t > FORM * 0.5) this.swPalmDraw(g, H, 0x5a2a90, 0.32);
        g.lineStyle(1, 0xff5a7a, 0.22).lineBetween(
          c.x + Math.cos(a) * D0 * 1.15,
          c.y + Math.sin(a) * D0 * 0.8,
          c.x,
          c.y
        );
        this.swToPalm(m, H, h * per, per, 0);
      }
      K.kf = t < FORM ? 5 : 14;
      m.gone = 1;
      m.x = c.x;
      m.y = c.y - 200;
      if (t > FORM)
        for (const H of Hs)
          if (this.swHitPalm(p.x, p.y, H)) {
            this.swHurt(m, 10, '달려드는 손바닥', 0.6);
            break;
          }
      m.hzF = (x, y) =>
        ((x - c.x) / (K.R + 18)) ** 2 + ((y - c.y) / (K.R * 0.72 + 14)) ** 2 < 1 ||
        Hs.some(H => this.swHitPalm(x, y, { ...H, s: H.s * 1.3 }));
      return;
    }
    if (!K.m) {
      K.m = 1;
      this.cameras.main.shake(260, 0.01);
      if (((p.x - c.x) / K.R) ** 2 + ((p.y - c.y) / (K.R * 0.72)) ** 2 < 1) {
        this.swHurt(m, 24, '손바닥에 삼켜졌다');
        this.slow = Math.max(this.slow || 0, 1.2);
      }
      m.x = c.x;
      m.y = c.y;
      if (K.hole) {
        K.G = [
          [Math.random() * 6.283, 0.34],
          [0, 0.34]
        ];
        K.G[1][0] = K.G[0][0] + 2.4 + Math.random() * 1.4;
      }
    }
    if (!K.hole) {
      for (const q of m.P)
        if (q.on) {
          q.tx = c.x + q.bx * 1.5;
          q.ty = c.y + q.by * 1.5;
        }
      K.kf = 16;
      m.gone = t < MERGE + 0.3 ? 1 : 0;
      return t > MERGE + 0.35;
    }
    // 블랙홀: 끌어당긴다 → 초신성 고리 (틈 둘은 미리 금빛으로 보인다)
    const th = t - MERGE,
      PULL = 2.2;
    if (th < PULL) {
      this.emPull = { x: c.x, y: c.y, v: 50 + 40 * (th / PULL) };
      const pu = 0.5 + 0.5 * Math.sin(now * 10);
      for (let r = 0; r < 5; r++) {
        const rr = 1 - ((now * 0.8 + r / 5) % 1);
        g.lineStyle(1.5, 0xb07aff, 0.5 * rr).strokeEllipse(c.x, c.y, 320 * rr, 200 * rr);
      }
      g.fillStyle(0x000000, 0.9).fillCircle(c.x, c.y, 10 + 4 * pu);
      this.swRingDraw(g, c.x, c.y, 90, K.G, 0.0, pu, 0.8);
      for (const [a, w] of K.G) {
        g.lineStyle(2, 0xffe066, 0.35 + 0.3 * pu).lineBetween(
          c.x + Math.cos(a) * 30,
          c.y + Math.sin(a) * 24,
          c.x + Math.cos(a) * 380,
          c.y + Math.sin(a) * 300
        );
      }
      for (const q of m.P)
        if (q.on) {
          const a = Math.atan2(q.y - c.y, q.x - c.x) + dt * 3,
            r = Math.max(6, Math.hypot(q.x - c.x, q.y - c.y) * 0.96);
          q.tx = c.x + Math.cos(a) * r;
          q.ty = c.y + Math.sin(a) * r * 0.8;
        }
      K.kf = 12;
      for (const f of this.cur.food)
        if (f.on && f.spr) {
          const fx = c.x - f.x,
            fy = c.y - f.y,
            fd = Math.hypot(fx, fy) || 1;
          if (fd < 320) {
            f.x += (fx / fd) * 60 * dt;
            f.y += (fy / fd) * 60 * dt;
            f.spr.setPosition(f.x, f.y);
          }
        }
      if (Math.hypot(p.x - c.x, p.y - c.y) < 22) this.swHurt(m, 8, '블랙홀', 0.5);
      m.gone = 1;
      m.hzF = (x, y) => Math.hypot(x - c.x, y - c.y) < 60;
      if (th < 0.1 && !K.ht) {
        K.ht = 1;
        this.dtx(c.x, c.y - 50, '금빛 틈 쪽으로 버티시오', '#ffe066');
      }
      return;
    }
    this.emPull = null;
    const k = Math.min(1, (th - PULL) / 1.4),
      R = 24 + k * 440;
    if (th - PULL > 1.45) return 1;
    this.swRingDraw(g, c.x, c.y, R, K.G, 0.8, 0.8, 0.8);
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      let a = (j / n) * 6.283;
      for (const [gc, w] of K.G) if (Math.abs(Phaser.Math.Angle.Wrap(a - gc)) < w) a = gc + w * 1.05;
      q.tx = c.x + Math.cos(a) * R;
      q.ty = c.y + Math.sin(a) * R * 0.8;
      q.x = q.tx;
      q.y = q.ty;
    }
    if (this.swOnRing(p.x, p.y, c.x, c.y, R, K.G, 0.8, 12)) this.swHurt(m, 18, '초신성', 0.8);
    m.hzF = (x, y) => {
      const d = Math.hypot(x - c.x, (y - c.y) / 0.8);
      return (
        d > R - 14 &&
        d < R + 70 &&
        !this.swInGap(
          Math.atan2((y - c.y) / 0.8, x - c.x),
          K.G.map(([a, w]) => [a, w * 0.8])
        )
      );
    };
    m.x = c.x;
    m.y = c.y;
    m.gone = 0;
  }
  // ---------- 2페이즈: 세포 분열 + 진짜 여왕 ----------
  sw_mitosis0(m, p, K) {
    K.cl = [{ x: m.x, y: m.y, vx: 0, vy: 0, ids: m.P.map((q, i) => i), real: 1 }];
    K.stg = 0;
    K.ex = 1.6;
    K.food = 2;
    this.dtx(400, 64, '금빛 테두리 여왕을 무시오', '#ffe066');
  }
  // 패턴: 세포 분열
  sw_mitosis(m, dt, p, K) {
    const g = m.tg,
      t = K.t,
      now = this.time.now / 1000;
    const want = t < 0.4 ? 1 : t < 1.9 ? 2 : t < 3.4 ? 4 : 8;
    while (K.cl.length < want && K.stg < 3) {
      const nc = [];
      for (const c of K.cl) {
        const a = Math.random() * 6.283,
          h = c.ids.length >> 1,
          A = {
            x: c.x,
            y: c.y,
            vx: Math.cos(a) * 160,
            vy: Math.sin(a) * 120,
            ids: c.ids.slice(0, h),
            real: 0
          },
          B = {
            x: c.x,
            y: c.y,
            vx: -Math.cos(a) * 160,
            vy: -Math.sin(a) * 120,
            ids: c.ids.slice(h),
            real: 0
          };
        if (c.real) (Math.random() < 0.5 ? A : B).real = 1;
        nc.push(A, B);
      }
      K.cl = nc;
      K.stg++;
      this.cameras.main.shake(120, 0.004);
    }
    const sp = 46 + 12 * K.stg;
    for (const c of K.cl) {
      const dx = p.x - c.x,
        dy = p.y - c.y,
        d = Math.hypot(dx, dy) || 1;
      c.vx += ((dx / d) * sp - c.vx) * Math.min(1, dt * 1.6);
      c.vy += ((dy / d) * sp - c.vy) * Math.min(1, dt * 1.6);
      for (const o of K.cl)
        if (o !== c) {
          const ex = c.x - o.x,
            ey = c.y - o.y,
            ed = Math.hypot(ex, ey) || 1;
          if (ed < 50) {
            c.vx += (ex / ed) * 90 * dt * 4;
            c.vy += (ey / ed) * 90 * dt * 4;
          }
        }
      c.x = Phaser.Math.Clamp(c.x + c.vx * dt, 50, 750);
      c.y = Phaser.Math.Clamp(c.y + c.vy * dt, 50, 310);
      const rad = Math.sqrt(c.ids.length) * 1.7 + 4;
      c.rad = rad;
      for (const id of c.ids) {
        const q = m.P[id];
        if (!q.on) continue;
        q.tx = c.x + (q.bx / 30) * rad;
        q.ty = c.y + (q.by / 30) * rad;
      }
      if (c.real) {
        const pu = 0.5 + 0.5 * Math.sin(now * 9);
        g.lineStyle(2, 0xffe066, 0.5 + 0.4 * pu).strokeCircle(c.x, c.y, rad + 7);
        m.x = c.x;
        m.y = c.y;
        m.vx = c.vx;
        m.vy = c.vy;
      }
      if (Math.hypot(p.x - c.x, p.y - c.y) < rad * 0.8 + 4) this.swHurt(m, 7, '분열한 무리', 0.8);
    }
    K.kf = 7;
    m.gone = 0;
    m.ex = 1;
    m.hzF = (x, y) => K.cl.some(c => Math.hypot(x - c.x, y - c.y) < (c.rad || 10) + 18);
    if (t > 7.2) {
      m.ex = 0;
      this.swMcFrom(m, K);
      for (const q of m.P)
        if (q.on) {
          q.tx = m.x;
          q.ty = m.y;
        }
      m.hist = [];
      return 1;
    }
  }
  // 무는 동작: 가짜 무리는 터져 먹이가 된다
  swBite(fx, fy) {
    const m = this.swOn;
    if (m && m.on && m.MC && this.swMcBite(m, fx, fy)) return 1;
    if (m && m.on && m.st == 'sk' && m.sk && m.sk.k == 'hand' && this.swHandBite(m, fx, fy)) return 1;
    if (!m || !m.on || m.st != 'sk' || !m.sk || m.sk.k != 'mitosis') return 0;
    const p = this.pl,
      K = m.sk;
    let hit = 0;
    for (const c of K.cl.slice()) {
      if (c.real) continue;
      const dx = c.x - p.x,
        dy = c.y - p.y,
        d = Math.hypot(dx, dy);
      if (d < C.BITE.range + (c.rad || 8) && (dx * fx + dy * fy) / (d || 1) > 0.2) {
        K.cl.splice(K.cl.indexOf(c), 1);
        let k = 0;
        for (const id of c.ids) {
          const q = m.P[id];
          if (q.on && k < 3) {
            k++;
          }
          q.on = 0;
        }
        this.swFood(m, c.x, c.y, Math.min(3, Math.max(1, (c.ids.length / 25) | 0)));
        this.dtx(c.x, c.y - 16, '가짜 무리가 터졌다', '#9fe8b0');
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * 6.283,
            b = this.add.circle(c.x, c.y, 2, 0x7ae698).setDepth(12);
          this.tweens.add({
            targets: b,
            x: c.x + Math.cos(a) * 30,
            y: c.y + Math.sin(a) * 22,
            alpha: 0,
            duration: 300,
            onComplete: () => b.destroy()
          });
        }
        hit = 1;
        break;
      }
    }
    return hit;
  }
  // ---------- 2페이즈: 행성 고리 + 펄서 ----------
  sw_orbit0(m, p, K) {
    K.cx = 400;
    K.cy = 180;
    K.wu = 1.1;
    K.dur = 6.2;
    K.ex = 2.6;
    K.food = 4;
    K.b0 = Math.atan2(p.y - 180, p.x - 400) + 1.6;
    this.dtx(400, 64, '행성 고리를 피하시오', '#ffe066');
  }
  // 패턴: 행성 궤도
  sw_orbit(m, dt, p, K) {
    const g = m.tg,
      t = K.t,
      now = this.time.now / 1000,
      n = m.P.length;
    if (t < 0.6) {
      m.x += (K.cx - m.x) * Math.min(1, dt * 4);
      m.y += (K.cy - m.y) * Math.min(1, dt * 4);
      this.swBody(m, dt, p, 0);
      return;
    }
    const tt = t - 0.6;
    if (tt > K.dur) return 1;
    const RG = [
        [235, 58, 0.35 * tt + 0.2],
        [165, 96, -0.28 * tt + 1.1]
      ],
      ba = K.b0 + tt * (0.5 + 0.04 * tt),
      pt = (r, a) => {
        const [rx, ry, ti] = r,
          x = Math.cos(a) * rx,
          y = Math.sin(a) * ry;
        return [K.cx + x * Math.cos(ti) - y * Math.sin(ti), K.cy + x * Math.sin(ti) + y * Math.cos(ti)];
      };
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      if (j % 10 < 6) {
        const r = RG[j % 2],
          a = (j / n) * 6.283 * 3 + now * 0.4,
          w = pt(r, a);
        q.tx = w[0];
        q.ty = w[1];
        q.cc = q.c;
      } else {
        const s = j % 2 ? 1 : -1,
          L = 20 + (((j * 37) % 170) / 170) * 380,
          a = ba + (s < 0 ? Math.PI : 0);
        q.tx = K.cx + Math.cos(a) * L;
        q.ty = K.cy + Math.sin(a) * L * 0.62;
        q.cc = 2;
      }
    }
    K.kf = tt < K.wu ? 3 : 12;
    K.snap = tt > K.wu * 0.8;
    m.x = K.cx;
    m.y = K.cy;
    m.gone = 0;
    if (tt >= K.wu) {
      for (const r of RG) {
        g.lineStyle(6, 0xa46ef2, 0.18);
        g.beginPath();
        for (let k = 0; k <= 48; k++) {
          const w = pt(r, (k / 48) * 6.283);
          if (k) g.lineTo(w[0], w[1]);
          else g.moveTo(w[0], w[1]);
        }
        g.strokePath();
      }
      for (const s of [0, Math.PI])
        g.lineStyle(10, 0xffc860, 0.22).lineBetween(
          K.cx,
          K.cy,
          K.cx + Math.cos(ba + s) * 400,
          K.cy + Math.sin(ba + s) * 400 * 0.62
        );
    }
    if (tt < K.wu) {
      for (const r of RG) {
        g.lineStyle(2, 0xff3b4f, 0.25);
        g.beginPath();
        for (let k = 0; k <= 40; k++) {
          const w = pt(r, (k / 40) * 6.283);
          if (k) g.lineTo(w[0], w[1]);
          else g.moveTo(w[0], w[1]);
        }
        g.strokePath();
      }
      for (const s of [0, Math.PI])
        g.lineStyle(2, 0xffe066, 0.3).lineBetween(
          K.cx,
          K.cy,
          K.cx + Math.cos(ba + s) * 400,
          K.cy + Math.sin(ba + s) * 400 * 0.62
        );
    }
    const onR = (x, y, th) => {
        for (const r of RG)
          for (let k = 0; k < 48; k++) {
            const w = pt(r, (k / 48) * 6.283);
            if (Math.hypot(x - w[0], y - w[1]) < th) return true;
          }
        return false;
      },
      onB = (x, y, th) => {
        for (const s of [0, Math.PI]) {
          const ux = Math.cos(ba + s),
            uy = Math.sin(ba + s) * 0.62,
            ul = Math.hypot(ux, uy),
            dx = x - K.cx,
            dy = y - K.cy,
            al = (dx * ux + dy * uy) / ul;
          if (al > 20 && Math.abs(dx * uy - dy * ux) / ul < th) return true;
        }
        return false;
      };
    if (tt >= K.wu) {
      if (onR(p.x, p.y, 10)) this.swHurt(m, 8, '행성 고리', 0.6);
      else if (onB(p.x, p.y, 9)) this.swHurt(m, 10, '펄서', 0.6);
    }
    if (Math.hypot(p.x - K.cx, p.y - K.cy) < 26) this.swHurt(m, 7, '거대 유충의 몸', 0.8);
    m.hzF = (x, y) => onR(x, y, 24) || onB(x, y, 26) || Math.hypot(x - K.cx, y - K.cy) < 40;
  }
  // ---------- 2페이즈 (체력 15% 이하): 밀물 + 잡아채는 손 ----------
  sw_tide0(m, p, K) {
    m.tided = 1;
    K.isl = [
      { x: 230, y: 110 },
      { x: 560, y: 96 },
      { x: 400, y: 240 },
      { x: 660, y: 262 },
      { x: 150, y: 262 }
    ];
    K.L2R = Math.random() < 0.5;
    K.ex = 3.0;
    K.food = 5;
    K.gt = 0;
    K.gc = null;
    this.dtx(400, 64, '바위 섬 위로 피하시오', '#ffe066');
  }
  // 패턴: 밀물
  sw_tide(m, dt, p, K) {
    const g = m.tg,
      t = K.t,
      n = m.P.length,
      now = this.time.now / 1000,
      IN = 3.0,
      HOLD = 6.2,
      OUT = 7.6;
    if (t > OUT) return 1;
    const fr = t < IN ? t / IN : t < HOLD ? 1 : Math.max(0, 1 - (t - HOLD) / (OUT - HOLD)),
      edge = K.L2R ? -40 + fr * 880 : 840 - fr * 880,
      inT = x => (K.L2R ? x < edge : x > edge);
    for (const s of K.isl) {
      g.fillStyle(0x5a5070, 1).fillEllipse(s.x, s.y + 4, 80, 52);
      g.fillStyle(0x857aa0, 1).fillEllipse(s.x, s.y, 76, 48);
      g.lineStyle(1.5, 0xc8c0e0, 0.8).strokeEllipse(s.x, s.y, 76, 48);
    }
    g.fillStyle(0x3a8a5a, 0.18).fillRect(
      K.L2R ? 0 : Math.max(0, edge),
      0,
      K.L2R ? Math.max(0, edge) : 800 - Math.max(0, edge),
      360
    );
    const onIsl = (x, y) => K.isl.find(s => ((x - s.x) / 38) ** 2 + ((y - s.y) / 24) ** 2 < 1);
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      const yy = 20 + (((j * 53) % n) / n) * 320,
        band = K.L2R ? Math.max(0, edge) : 800 - Math.max(0, 800 - edge);
      let xx;
      if (j % 3 == 0) xx = edge + Math.sin(now * 3 + yy * 0.05) * 10;
      else {
        const w = K.L2R ? Math.max(10, edge) : Math.max(10, 800 - edge);
        xx = K.L2R ? (((j * 97) % 1000) / 1000) * w : 800 - (((j * 97) % 1000) / 1000) * w;
      }
      const isl = onIsl(xx, yy);
      if (isl) xx += xx < isl.x ? -40 : 40;
      q.tx = xx;
      q.ty = yy;
    }
    K.kf = 6;
    m.gone = 1;
    m.x = K.L2R ? Math.max(40, edge - 30) : Math.min(760, edge + 30);
    m.y = 180;
    if (inT(p.x) && !onIsl(p.x, p.y)) this.swHurt(m, 3, '밀물', 0.8);
    // 서 있는 섬 밑에서 손이 올라온다
    if (t > IN + 0.3 && t < HOLD) {
      K.gt -= dt;
      const me = onIsl(p.x, p.y);
      if (!K.gc && K.gt <= 0 && me) {
        K.gc = { s: me, t: 0 };
        K.gt = 1.7;
      }
      if (K.gc) {
        const G = K.gc;
        G.t += dt;
        const k = Math.min(1, G.t / 0.9),
          pu = 0.5 + 0.5 * Math.sin(now * 14);
        g.fillStyle(0xff3b4f, 0.1 + 0.2 * k).fillEllipse(G.s.x, G.s.y, 70, 44);
        g.lineStyle(2, 0xff5a7a, 0.6 + 0.3 * pu).strokeEllipse(G.s.x, G.s.y, 70, 44);
        if (G.t >= 0.9 && !G.h) {
          G.h = 1;
          this.cameras.main.shake(140, 0.006);
          if (onIsl(p.x, p.y) === G.s) {
            this.swHurt(m, 16, '섬 밑에서 잡아채는 손');
            this.slow = Math.max(this.slow || 0, 0.8);
          }
        }
        if (G.t > 1.5) K.gc = null;
      }
    }
    m.hzF = (x, y) => (inT(x) && !onIsl(x, y)) || (K.gc && onIsl(x, y) === K.gc.s);
  }
  // ---------- 변신: 여왕이 무리를 입는다 ----------
  swTrans(m) {
    m.ms = null;
    m.st = 'trans';
    m.tm = 0;
    m.sk = null;
    m.ex = 0;
    this.emPull = null;
    this.tel = this.tel.filter(q => q.m !== m);
    m.hp = Math.max(m.hp, m.mh * 0.5);
    this.inv = Math.max(this.inv, 3);
    const t1 = this.add
        .text(400, 74, '무리를 입은 여왕', ST({ fontSize: '24px', fontStyle: 'bold', color: '#ffc860' }))
        .setOrigin(0.5)
        .setDepth(151)
        .setAlpha(0),
      t2 = this.add
        .text(400, 104, '여왕이 거대한 유충이 된다', ST({ fontSize: '12px', color: '#e8d8c0' }))
        .setOrigin(0.5)
        .setDepth(151)
        .setAlpha(0);
    m.tt = [t1, t2];
    this.tweens.add({ targets: [t1, t2], alpha: 1, duration: 400 });
  }
  // 2페이즈로 넘어가는 연출
  swTransU(m, dt) {
    m.tm += dt;
    const t = m.tm,
      now = this.time.now / 1000;
    m.x += (400 - m.x) * Math.min(1, dt * 2);
    m.y += (170 - m.y) * Math.min(1, dt * 2);
    for (const q of m.P) {
      if (!q.on && t > 0.5 && Math.random() < 0.02) {
        q.on = 1;
        q.x = Math.random() * 800;
        q.y = Math.random() < 0.5 ? -10 : 370;
      }
      if (!q.on) continue;
      const a = Math.atan2(q.y - m.y, q.x - m.x) + dt * 4,
        r = Math.max(4, Math.hypot(q.x - m.x, q.y - m.y) * (t < 1.6 ? 0.95 : 1.0));
      q.tx = m.x + Math.cos(a) * r;
      q.ty = m.y + Math.sin(a) * r;
    }
    this.swMove(m, dt, 10);
    if (m.spr)
      m.spr
        .setPosition(m.x, m.y)
        .setScale(1.2 + 0.7 * Math.min(1, t / 2))
        .setRotation(t * 3)
        .setTint(0xffffff);
    if (t > 1.9 && !m.fl2) {
      m.fl2 = 1;
      this.cameras.main.flash(300, 255, 220, 160);
      this.cameras.main.shake(500, 0.012);
      m.N = 420;
      while (m.P.length < m.N) {
        const a = Math.random() * 6.283,
          r = Math.abs(Math.random() + Math.random() + Math.random() - 1.5) * 30;
        m.P.push({
          x: m.x,
          y: m.y,
          tx: m.x,
          ty: m.y,
          bx: Math.cos(a) * r,
          by: Math.sin(a) * r * 0.75,
          ph: Math.random() * 6.283,
          c: m.P.length % 2,
          on: 1,
          k: 2 + Math.random() * 2
        });
      }
      for (const q of m.P) q.on = 1;
    }
    this.swDraw(m);
    if (t > 2.8) {
      m.ph = 2;
      m.st = 'idle';
      m.cd = 1;
      m.hist = [];
      m.bag = null;
      m.seq = 0;
      if (m.spr) m.spr.clearTint();
      (m.tt || []).forEach(o =>
        this.tweens.add({ targets: o, alpha: 0, duration: 500, onComplete: () => o.destroy() })
      );
      m.tt = null;
    }
  }
  // ---------- 처치 ----------
  swDie(m) {
    if (!m.on) return;
    if (m.ph == 1) {
      if (m.st != 'trans') {
        m.hp = m.mh * 0.5;
        this.swTrans(m);
      }
      return;
    }
    m.on = 0;
    m.gone = 1;
    m.st = 'dead';
    if (this.rec && this.rec.sw0) this.rec.swT = Math.round((this.time.now - this.rec.sw0) / 1000);
    this.kc = (this.kc || 0) + 1;
    this.emPull = null;
    this.tel = this.tel.filter(q => q.m !== m);
    if (m.lvT) {
      m.lvT.destroy();
      m.lvT = null;
    }
    if (this.swNm) {
      this.swNm.destroy();
      this.swNm = null;
    }
    const x = m.x,
      y = m.y,
      s = m.spr;
    m.spr = null;
    if (m.tg) m.tg.clear();
    if (m.fg) m.fg.clear();
    const P = m.P.concat(...(m.MC || []).map(c => c.P)).filter(q => q.on);
    if (m.pg) m.pg.clear();
    m.MC = null;
    m.ms = null;
    this.gainXp(220);
    this.dtx(x, y - 50, '여왕이 무너진다', '#ffe066');
    this.swOn = null;
    this.time.delayedCall(30, () => {
      if (!this.over) this.swImplode(m, x, y, s, P);
    });
  }
  // 자동 테스트용: 지금 위험한 자리인가 (예고 포함)
  swDanger(x, y) {
    const m = this.swOn;
    if (!m || !m.on) return false;
    try {
      if (m.MC && m.MC.some(c => Math.hypot(x - c.x, y - c.y) < c.rad + 18)) return true;
      if (m.ms && m.ms.some(q => Math.hypot(x - q.x, y - q.y) < 34)) return true;
      if (m.hzF && m.hzF(x, y)) return true;
      for (const q of this.tel) if (q.dmg && this.telIn(q, x, y)) return true;
    } catch (e) {}
    return false;
  }
  // ===== v38: 1페이즈 세 겹 고리 (틈이 계단처럼 어긋난다) =====
  sw_ring30(m, p, K) {
    K.cx = Phaser.Math.Clamp(p.x, 60, 740);
    K.cy = Phaser.Math.Clamp(p.y, 60, 300);
    const b = Math.random() * 6.283,
      sd = Math.random() < 0.5 ? 1 : -1,
      st = () => sd * (0.62 + Math.random() * 0.18);
    K.R = [{ R0: 118, ga: b }];
    K.R.push({ R0: 183, ga: K.R[0].ga + st() });
    K.R.push({ R0: 248, ga: K.R[1].ga + st() });
    K.gw = 0.56;
    K.wu = 0.95;
    K.v = m.ph == 2 ? 88 : 76;
    K.ex = 1.3;
    K.src = '세 겹 고리';
    if ((m.r3N = (m.r3N || 0) + 1) <= 2) this.dtx(400, 64, '고리의 금빛 틈으로 피하시오', '#ffe066');
  }
  // 패턴: 세 겹 고리
  sw_ring3(m, dt, p, K) {
    const g = m.tg,
      pu = 0.5 + 0.5 * Math.sin(this.time.now / 70),
      tt = Math.max(0, K.t - K.wu);
    let alive = 0;
    const rs = K.R.map(r => {
      const R = r.R0 - tt * K.v;
      if (R > 14) alive++;
      return { R: Math.max(14, R), ga: r.ga, on: R > 14 };
    });
    if (!alive) return 1;
    for (const r of rs)
      if (r.on) this.swRingDraw(g, K.cx, K.cy, r.R, [[r.ga, K.gw]], K.t < K.wu ? 0.35 : 0.75, pu);
    const n = m.P.length,
      per = Math.ceil(n / 3);
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      const ri = j % 3,
        r = rs[ri];
      j++;
      if (!r.on) {
        q.tx = K.cx + q.bx * 0.4;
        q.ty = K.cy + q.by * 0.4;
        continue;
      }
      const a = r.ga + K.gw + ((((j / 3) | 0) % per) / per) * (6.283 - 2 * K.gw);
      q.tx = K.cx + Math.cos(a) * (r.R + Math.sin(q.ph) * 2);
      q.ty = K.cy + Math.sin(a) * (r.R + Math.sin(q.ph) * 2) * 0.8;
    }
    const out = rs[2],
      oa = out.ga + Math.PI;
    m.x = K.cx + Math.cos(oa) * out.R;
    m.y = K.cy + Math.sin(oa) * out.R * 0.8;
    m.gone = 1;
    K.kf = K.t < K.wu ? 4 : 12;
    if (K.t > K.wu)
      for (const r of rs)
        if (r.on && this.swOnRing(p.x, p.y, K.cx, K.cy, r.R, [[r.ga, K.gw]], 0.8, 10)) {
          this.swHurt(m, 9, K.src, 0.7);
          break;
        }
    m.hzF = (x, y) =>
      rs.some(r => {
        if (!r.on) return false;
        const d = Math.hypot(x - K.cx, (y - K.cy) / 0.8);
        return (
          d < r.R + 22 &&
          d > r.R - 46 &&
          !this.swInGap(Math.atan2((y - K.cy) / 0.8, x - K.cx), [[r.ga, K.gw * 0.8]])
        );
      });
  }
  // ===== v38: 세포 분열 무리가 다음 패턴이 끝날 때까지 남아 쫓아온다 =====
  swMcFrom(m, K) {
    const keep = [];
    const dead = new Set();
    for (const c of K.cl) {
      if (c.real) continue;
      const objs = c.ids.map(id => m.P[id]).filter(q => q && q.on),
        k = Math.max(4, Math.round(objs.length * 0.45)),
        P = objs.slice(0, k);
      if (P.length < 4) continue;
      P.forEach(q => dead.add(q));
      keep.push({ x: c.x, y: c.y, vx: c.vx, vy: c.vy, P, rad: Math.sqrt(P.length) * 1.9 + 4 });
    }
    m.P = m.P.filter(q => !dead.has(q));
    m.MC = keep.length ? keep : null;
    m.mcLeft = 2;
    if (m.MC && (m.mcN = (m.mcN || 0) + 1) <= 2) this.dtx(400, 84, '금빛 테두리 여왕을 무시오', '#9fe8b0');
  }
  // 분열한 작은 무리 쫓아오기
  swMcU(m, dt, p) {
    const now = this.time.now / 1000;
    for (const c of m.MC) {
      const dx = p.x - c.x,
        dy = p.y - c.y,
        d = Math.hypot(dx, dy) || 1,
        sp = 64;
      c.vx += ((dx / d) * sp - c.vx) * Math.min(1, dt * 1.4);
      c.vy += ((dy / d) * sp - c.vy) * Math.min(1, dt * 1.4);
      for (const o of m.MC)
        if (o !== c) {
          const ex = c.x - o.x,
            ey = c.y - o.y,
            ed = Math.hypot(ex, ey) || 1;
          if (ed < 46) {
            c.vx += (ex / ed) * 240 * dt;
            c.vy += (ey / ed) * 240 * dt;
          }
        }
      c.x = Phaser.Math.Clamp(c.x + c.vx * dt, 40, 760);
      c.y = Phaser.Math.Clamp(c.y + c.vy * dt, 40, 320);
      for (const q of c.P) {
        q.tx = c.x + (q.bx / 30) * c.rad + Math.sin(now * 3 + q.ph) * 1.5;
        q.ty = c.y + (q.by / 30) * c.rad;
        const f = Math.min(1, dt * 8);
        q.x += (q.tx - q.x) * f;
        q.y += (q.ty - q.y) * f;
      }
      if (Math.hypot(p.x - c.x, p.y - c.y) < c.rad * 0.8 + 5) this.swHurt(m, 7, '분열한 무리', 0.8);
    }
  }
  // 분열한 무리 다시 합치기
  swMcMerge(m) {
    if (!m.MC) return;
    for (const c of m.MC)
      for (const q of c.P) {
        q.tx = m.x;
        q.ty = m.y;
        m.P.push(q);
      }
    m.MC = null;
  }
  // 분열한 무리 물기
  swMcBite(m, fx, fy) {
    const p = this.pl;
    for (const c of m.MC.slice()) {
      const dx = c.x - p.x,
        dy = c.y - p.y,
        d = Math.hypot(dx, dy);
      if (d < C.BITE.range + c.rad && (dx * fx + dy * fy) / (d || 1) > 0.2) {
        m.MC.splice(m.MC.indexOf(c), 1);
        c.P.forEach(q => (q.on = 0));
        if (!m.MC.length) m.MC = null;
        this.swFood(m, c.x, c.y, Math.min(3, Math.max(1, (c.P.length / 12) | 0)));
        this.dtx(c.x, c.y - 16, '무리가 터졌다', '#9fe8b0');
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * 6.283,
            b = this.add.circle(c.x, c.y, 2, 0x7ae698).setDepth(12);
          this.tweens.add({
            targets: b,
            x: c.x + Math.cos(a) * 30,
            y: c.y + Math.sin(a) * 22,
            alpha: 0,
            duration: 300,
            onComplete: () => b.destroy()
          });
        }
        return 1;
      }
    }
    return 0;
  }
  // ===== v39: 1페이즈 R1 — 회전하는 세 겹 고리 =====
  sw_ringr0(m, p, K) {
    m.r3N = 9;
    this.sw_ring30(m, p, K);
    const s0 = Math.random() < 0.5 ? 1 : -1;
    K.R.forEach((r, i) => {
      r.w = (i % 2 ? -1 : 1) * s0 * (0.45 + i * 0.1);
    });
    K.src = '회전하는 세 겹 고리';
    K.wu = 1.0;
    if ((m.rrN = (m.rrN || 0) + 1) <= 2) this.dtx(400, 64, '도는 고리의 틈으로 피하시오', '#ffe066');
  }
  // 패턴: 회전하는 고리
  sw_ringr(m, dt, p, K) {
    const g = m.tg,
      pu = 0.5 + 0.5 * Math.sin(this.time.now / 70),
      tt = Math.max(0, K.t - K.wu);
    let alive = 0;
    const rs = K.R.map(r => {
      const R = r.R0 - tt * K.v;
      if (R > 14) alive++;
      return { R: Math.max(14, R), ga: r.ga + r.w * tt, w: r.w, on: R > 14 };
    });
    if (!alive) return 1;
    for (const r of rs)
      if (r.on) {
        this.swRingDraw(g, K.cx, K.cy, r.R, [[r.ga, K.gw]], K.t < K.wu ? 0.35 : 0.75, pu);
        // 틈이 도는 방향 (금빛 화살)
        const sg = Math.sign(r.w),
          a0 = r.ga + sg * (K.gw + 0.06),
          a1 = a0 + sg * 0.32,
          R2 = r.R + 9;
        g.lineStyle(2, 0xffe066, 0.55 + 0.4 * pu);
        g.beginPath();
        for (let k = 0; k <= 6; k++) {
          const a = a0 + ((a1 - a0) * k) / 6,
            x = K.cx + Math.cos(a) * R2,
            y = K.cy + Math.sin(a) * R2 * 0.8;
          if (k) g.lineTo(x, y);
          else g.moveTo(x, y);
        }
        g.strokePath();
        const ax = K.cx + Math.cos(a1) * R2,
          ay = K.cy + Math.sin(a1) * R2 * 0.8,
          ta = Math.atan2(Math.cos(a1) * R2 * 0.8 * sg, -Math.sin(a1) * R2 * sg);
        g.fillStyle(0xffe066, 0.55 + 0.4 * pu).fillTriangle(
          ax + Math.cos(ta) * 5,
          ay + Math.sin(ta) * 5,
          ax + Math.cos(ta + 2.4) * 4,
          ay + Math.sin(ta + 2.4) * 4,
          ax + Math.cos(ta - 2.4) * 4,
          ay + Math.sin(ta - 2.4) * 4
        );
      }
    const n = m.P.length,
      per = Math.ceil(n / 3);
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      const r = rs[j % 3];
      j++;
      if (!r.on) {
        q.tx = K.cx + q.bx * 0.4;
        q.ty = K.cy + q.by * 0.4;
        continue;
      }
      const a = r.ga + K.gw + ((((j / 3) | 0) % per) / per) * (6.283 - 2 * K.gw);
      q.tx = K.cx + Math.cos(a) * r.R;
      q.ty = K.cy + Math.sin(a) * r.R * 0.8;
    }
    const out = rs[2],
      oa = out.ga + Math.PI;
    m.x = K.cx + Math.cos(oa) * out.R;
    m.y = K.cy + Math.sin(oa) * out.R * 0.8;
    m.gone = 1;
    K.kf = K.t < K.wu ? 4 : 14;
    K.snap = K.t > K.wu;
    if (K.t > K.wu)
      for (const r of rs)
        if (r.on && this.swOnRing(p.x, p.y, K.cx, K.cy, r.R, [[r.ga, K.gw]], 0.8, 10)) {
          this.swHurt(m, 8, K.src, 0.7);
          break;
        }
    m.hzF = (x, y) =>
      rs.some(r => {
        if (!r.on) return false;
        const d = Math.hypot(x - K.cx, (y - K.cy) / 0.8);
        return (
          d < r.R + 22 &&
          d > r.R - 46 &&
          !this.swInGap(Math.atan2((y - K.cy) / 0.8, x - K.cx), [[r.ga + r.w * 0.25, K.gw * 0.75]])
        );
      });
  }
  // ===== v39: 2페이즈 R3 — 쫓아오는 고리 (어렵게) =====
  sw_ringc0(m, p, K) {
    K.rs = [];
    K.n = 0;
    K.N = 6;
    K.iv = 0.5;
    K.nx = 0;
    K.ex = 1.5;
    K.src = '쫓아오는 고리';
    K.gw = 0.48;
    K.v = 106;
    K.R0 = 126;
    K.wu = 0.42;
    if ((m.rcN = (m.rcN || 0) + 1) <= 2) this.dtx(400, 64, '쫓아오는 고리를 피하시오', '#ffe066');
  }
  // 패턴: 쫓아오는 고리
  sw_ringc(m, dt, p, K) {
    const g = m.tg,
      pu = 0.5 + 0.5 * Math.sin(this.time.now / 60),
      b = this.pl.body,
      vx = b ? b.velocity.x : 0,
      vy = b ? b.velocity.y : 0;
    K.nx -= dt;
    if (K.n < K.N && K.nx <= 0) {
      K.nx = K.iv;
      const lead = K.n % 2 ? 0.5 : 0.15;
      K.rs.push({
        x: Phaser.Math.Clamp(p.x + vx * lead, 40, 760),
        y: Phaser.Math.Clamp(p.y + vy * lead, 40, 320),
        ga: Math.random() * 6.283,
        t: 0
      });
      K.n++;
    }
    let act = 0;
    for (const r of K.rs) {
      r.t += dt;
      const tt = Math.max(0, r.t - K.wu);
      r.R = K.R0 - tt * K.v;
      r.on = r.R > 12;
      if (r.on) act++;
    }
    if (K.n >= K.N && !act) return 1;
    for (const r of K.rs)
      if (r.on) {
        this.swRingDraw(g, r.x, r.y, r.R, [[r.ga, K.gw]], r.t < K.wu ? 0.28 : 0.78, pu);
        if (r.t < K.wu) {
          g.fillStyle(0xff3b4f, 0.5).fillCircle(r.x, r.y, 3);
        }
      }
    const A = K.rs.filter(r => r.on),
      n = m.P.length;
    let j = 0;
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      if (!A.length) {
        q.tx = m.x + q.bx;
        q.ty = m.y + q.by;
        continue;
      }
      const r = A[j % A.length],
        k = (((j / A.length) | 0) % 60) / 60,
        a = r.ga + K.gw + k * (6.283 - 2 * K.gw);
      q.tx = r.x + Math.cos(a) * r.R;
      q.ty = r.y + Math.sin(a) * r.R * 0.8;
    }
    K.kf = 16;
    K.snap = 1;
    m.gone = 1;
    const L = K.rs[K.rs.length - 1];
    if (L) {
      m.x = L.x;
      m.y = L.y;
    }
    for (const r of A)
      if (r.t > K.wu && this.swOnRing(p.x, p.y, r.x, r.y, r.R, [[r.ga, K.gw]], 0.8, 10)) {
        this.swHurt(m, 8, K.src, 0.6);
        break;
      }
    m.hzF = (x, y) =>
      A.some(r => {
        const d = Math.hypot(x - r.x, (y - r.y) / 0.8);
        return (
          d < r.R + 22 &&
          d > r.R - 50 &&
          !this.swInGap(Math.atan2((y - r.y) / 0.8, x - r.x), [[r.ga, K.gw * 0.75]])
        );
      }) ||
      (K.n < K.N && Math.hypot(x - p.x, y - p.y) < 20);
  }
  // ===== v39: G3 별똥 은하 + 은하 끝의 금빛 유도탄 =====
  sw_gstar0(m, p, K) {
    K.cx = 400;
    K.cy = 180;
    K.rot = Math.random() * 6.283;
    K.mv = 0.7;
    K.wu = 1.0;
    K.dur = 5.6;
    K.ex = 2.4;
    K.food = 4;
    K.cn = 1.1;
    K.mn = 1.6;
    K.cm = [];
    K.dir = Math.random() < 0.5 ? 1 : -1;
    this.dtx(400, 64, '별똥과 금빛 유도탄을 피하시오', '#ffe066');
  }
  // 패턴: 금빛 별 유도탄
  sw_gstar(m, dt, p, K) {
    const g = m.tg,
      now = this.time.now / 1000,
      n = m.P.length,
      RM = 300,
      AK = 0.017,
      AR = 4,
      SP = 6.283 / AR;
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
    const t = K.t - K.mv;
    if (t > K.dur + 0.2 && !K.cm.length) return 1;
    const sp = (0.5 + 0.25 * Math.min(1, t / K.dur)) * K.dir;
    K.rot += sp * dt;
    const tip = arm => K.rot + RM * AK + arm * SP,
      armHit = (x, y, th) => {
        const dx = x - K.cx,
          dy = (y - K.cy) / 0.62,
          r = Math.hypot(dx, dy);
        if (r < 22 || r > RM + 8) return false;
        const a = Math.atan2(dy, dx);
        for (let k = 0; k < AR; k++)
          if (Math.abs(Phaser.Math.Angle.Wrap(a - (K.rot + r * AK + k * SP))) * r < th) return true;
        return false;
      };
    // 팔 (4개)
    const al = t < K.wu ? 0.3 : 1;
    let j = 0;
    const CM = Math.floor(n * 0.06);
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      if (j <= CM && K.cm.length) {
        const c = K.cm[j % K.cm.length];
        if (c.t > 0) {
          const b = ((j % 8) / 8) * 40;
          q.tx = K.cx + Math.cos(c.a) * Math.max(20, c.r - b);
          q.ty = K.cy + Math.sin(c.a) * Math.max(20, c.r - b) * 0.62;
          q.cc = 2;
          continue;
        }
      }
      q.cc = q.c;
      const arm = i % AR,
        r = 24 + (((i / AR) | 0) / (n / AR)) * (RM - 24),
        a = K.rot + r * AK + arm * SP + Math.sin(now * 2 + q.ph) * 0.025;
      q.tx = K.cx + Math.cos(a) * r;
      q.ty = K.cy + Math.sin(a) * r * 0.62;
    }
    K.kf = t < K.wu ? 3 : 12;
    K.snap = t > K.wu + 0.3;
    m.x = K.cx;
    m.y = K.cy;
    m.gone = 1;
    if (t < K.wu)
      for (let arm = 0; arm < AR; arm++) {
        g.lineStyle(2, 0xff3b4f, 0.22);
        g.beginPath();
        for (let r = 24; r <= RM; r += 14) {
          const a = K.rot + r * AK + arm * SP,
            x = K.cx + Math.cos(a) * r,
            y = K.cy + Math.sin(a) * r * 0.62;
          if (r > 24) g.lineTo(x, y);
          else g.moveTo(x, y);
        }
        g.strokePath();
      }
    if (t >= K.wu && t < K.dur) {
      // 별똥: 팔 끝이 빛난 뒤 바깥 방향 직선으로 튀어 나간다
      K.cn -= dt;
      if (K.cn <= 0) {
        K.cn = 1.25;
        const arms = Phaser.Utils.Array.Shuffle([0, 1, 2, 3]).slice(0, 2);
        for (const arm of arms) {
          const a = tip(arm) + K.dir * 0.35;
          K.cm.push({ a, r: 30, t: -0.6, arm });
          this.telAdd({
            k: 'l',
            x: K.cx + Math.cos(a) * 30,
            y: K.cy + Math.sin(a) * 30 * 0.62,
            x2: K.cx + Math.cos(a) * 460,
            y2: K.cy + Math.sin(a) * 460 * 0.62,
            w: 20,
            t: 0.6,
            src: '',
            fx: 0,
            m
          });
        }
      }
      // 금빛 유도탄: 은하 끝에서
      K.mn -= dt;
      if (K.mn <= 0) {
        K.mn = 1.5;
        m.ms = m.ms || [];
        for (const arm of Phaser.Utils.Array.Shuffle([0, 1, 2, 3]).slice(0, 2)) {
          const a = tip(arm),
            x = K.cx + Math.cos(a) * RM,
            y = K.cy + Math.sin(a) * RM * 0.62;
          if (x < 20 || x > 780 || y < 20 || y > 340) continue;
          m.ms.push({ x, y, a: a + (K.dir * Math.PI) / 2, v: 115, t: 0, tr: [] });
          const fl = this.add.circle(x, y, 9, 0xffe066, 0.8).setDepth(12);
          this.tweens.add({
            targets: fl,
            scale: 2.2,
            alpha: 0,
            duration: 350,
            onComplete: () => fl.destroy()
          });
        }
      }
      if (armHit(p.x, p.y, 9)) this.swHurt(m, 6, '별똥 은하', 0.8);
    }
    for (const c of K.cm) {
      c.t += dt;
      if (c.t > 0) {
        c.r += 560 * dt;
        const hx = K.cx + Math.cos(c.a) * c.r,
          hy = K.cy + Math.sin(c.a) * c.r * 0.62;
        g.fillStyle(0xffe066, 0.9).fillCircle(hx, hy, 5);
        g.fillStyle(0xffc860, 0.35).fillCircle(hx, hy, 10);
        if (Math.hypot(p.x - hx, p.y - hy) < 15) this.swHurt(m, 10, '별똥', 0.6);
      }
    }
    K.cm = K.cm.filter(c => c.r < 480);
    // 끝: 팔이 고리로 굳어 조여 온다 (틈 넷 = 팔 사이)
    if (t >= K.dur) {
      const k = Math.min(1, (t - K.dur) / 1.4),
        R = RM * (1 - k) + 18 * k,
        G = [0, 1, 2, 3].map(i => [K.rot + RM * AK * 0.5 + i * SP + SP / 2, 0.36]);
      if (t - K.dur > 1.5 && !K.cm.length) return 1;
      this.swRingDraw(g, K.cx, K.cy, R, G, 0.6, 0.5 + 0.5 * Math.sin(now * 12), 0.62);
      let jj = 0;
      for (let i = 0; i < n; i++) {
        const q = m.P[i];
        if (!q.on) continue;
        jj++;
        let a = (jj / n) * 6.283;
        for (const [c, w] of G)
          if (Math.abs(Phaser.Math.Angle.Wrap(a - c)) < w)
            a = c + w * (Phaser.Math.Angle.Wrap(a - c) > 0 ? 1.05 : -1.05);
        q.tx = K.cx + Math.cos(a) * R;
        q.ty = K.cy + Math.sin(a) * R * 0.62;
        q.cc = q.c;
      }
      if (this.swOnRing(p.x, p.y, K.cx, K.cy, R, G, 0.62, 10)) this.swHurt(m, 9, '은하의 고리', 0.6);
      m.hzF = (x, y) => {
        const d = Math.hypot(x - K.cx, (y - K.cy) / 0.62);
        return (
          d < R + 24 &&
          d > R - 60 &&
          !this.swInGap(
            Math.atan2((y - K.cy) / 0.62, x - K.cx),
            G.map(([c, w]) => [c, w * 0.8])
          )
        );
      };
      return;
    }
    m.hzF = (x, y) =>
      armHit(x, y, 26) ||
      Math.hypot(x - K.cx, y - K.cy) < 30 ||
      K.cm.some(c => {
        const ux = Math.cos(c.a),
          uy = Math.sin(c.a) * 0.62,
          ul = Math.hypot(ux, uy),
          dx = x - K.cx,
          dy = y - K.cy,
          al = (dx * ux + dy * uy) / ul;
        return al > c.r * ul - 30 && Math.abs(dx * uy - dy * ux) / ul < 22;
      });
  }
  // 금빛 유도탄 (패턴이 끝나도 수명 동안 쫓아온다)
  swMsU(m, dt, p) {
    const f = m.fg;
    for (const q of m.ms) {
      q.t += dt;
      const ta = Math.atan2(p.y - q.y, p.x - q.x),
        turn = q.t < 0.5 ? 0 : 2.1;
      q.a += Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(ta - q.a), -turn * dt, turn * dt);
      q.v = Math.min(165, q.v + 30 * dt);
      q.x += Math.cos(q.a) * q.v * dt;
      q.y += Math.sin(q.a) * q.v * dt;
      q.tr.push([q.x, q.y]);
      if (q.tr.length > 9) q.tr.shift();
      q.tr.forEach(([x, y], i) => f.fillStyle(0xffc860, 0.08 + 0.05 * i).fillCircle(x, y, 2 + i * 0.25));
      f.fillStyle(0xfff0b0, 1).fillCircle(q.x, q.y, 4);
      f.lineStyle(1.5, 0xffb030, 0.9).strokeCircle(q.x, q.y, 6.5);
      if (Math.hypot(p.x - q.x, p.y - q.y) < 11) {
        q.dead = 1;
        this.swHurt(m, 8, '금빛 유도탄');
        const b = this.add.circle(q.x, q.y, 5, 0xffe066).setDepth(12);
        this.tweens.add({ targets: b, scale: 3, alpha: 0, duration: 260, onComplete: () => b.destroy() });
      }
      if (q.t > 4.2 || q.x < -20 || q.x > 820 || q.y < -20 || q.y > 380) q.dead = 1;
    }
    m.ms = m.ms.filter(q => !q.dead);
  }
  // ===== v39 손 공격: 쓸어 가는 손(P1) → 기어 오는 손(P4) =====
  // ① 화면 끝에서 거대한 손이 손가락 다섯 줄로 바닥을 쓴다 (손가락 사이 틈 줄이 안전, 2페이즈는 반대쪽에서 한 번 더)
  // ② 그 손이 손가락 끝으로 서서 나를 따라 걸어오며 찍는다 → 박혀 있는 손끝마디를 물면 터지고 느려진다 → 다섯 개를 다 터뜨리면 멈추고 무너진다
  sw_hand0(m, p, K) {
    const P2 = m.ph == 2;
    K.dir = p.x < 400 ? -1 : 1;
    K.sw = 0;
    K.nsw = P2 ? 2 : 1;
    K.st = 'sweep';
    K.t0 = 0;
    K.pop = 0;
    K.sp = 1;
    K.stp = 0;
    K.maxS = P2 ? 7 : 6;
    K.ex = 2;
    K.food = 2;
    this.swHandLanes(K);
    if ((m.hdN = (m.hdN || 0) + 1) <= 2) this.dtx(400, 64, '손가락을 피하시오', '#ffe066');
  }
  // 손 쓸기 줄 위치
  swHandLanes(K) {
    const o = (Math.random() - 0.5) * 30 + (K.sw % 2 ? 31 : 0);
    K.L = [0, 1, 2, 3, 4].map(i => 50 + i * 64 + o);
  }
  // 패턴: 따라 걷는 손
  sw_hand(m, dt, p, K) {
    if (K.st != 'sweep') return this.swHandWalk(m, dt, p, K);
    const g = m.tg,
      n = m.P.length,
      now = this.time.now / 1000,
      t = K.t - K.t0,
      TEL = K.sw ? 0.8 : 0.9,
      EXT = 0.5,
      HOLD = 0.18,
      RET = 0.42,
      X1 = K.dir < 0 ? 14 : 786,
      PX = K.dir < 0 ? 772 : 28;
    let tip;
    if (t < TEL) tip = PX;
    else if (t < TEL + EXT) {
      const k = (t - TEL) / EXT;
      tip = PX + (X1 - PX) * (k * k * (3 - 2 * k));
    } else if (t < TEL + EXT + HOLD) tip = X1;
    else {
      const k = Math.min(1, (t - TEL - EXT - HOLD) / RET);
      tip = X1 + (PX - X1) * k * k;
    }
    const pu = 0.5 + 0.5 * Math.sin(now * 14);
    for (const l of K.L) {
      g.fillStyle(0xff3b4f, t < TEL ? 0.08 + 0.16 * (t / TEL) : 0.1).fillRect(0, l - 14, 800, 28);
      g.lineStyle(1.5, 0xff5a7a, t < TEL ? 0.45 + 0.4 * pu : 0.3).strokeRect(-4, l - 14, 808, 28);
    }
    if (t >= TEL) {
      const lo = Math.min(tip, PX),
        hi = Math.max(tip, PX);
      for (const l of K.L) {
        g.fillStyle(0x3a1d66, 0.55).fillRoundedRect(lo, l - 11, hi - lo, 22, 10);
        g.lineStyle(1, 0xc8a8ff, 0.5).strokeRoundedRect(lo, l - 11, hi - lo, 22, 10);
      }
    }
    if (t < TEL)
      for (let i = 0; i < 4; i++) {
        const y = (K.L[i] + K.L[i + 1]) / 2;
        for (let x = 16; x < 790; x += 24) g.lineStyle(1.5, 0xffe066, 0.55).lineBetween(x, y, x + 11, y);
      }
    // 점: 손등은 화면 끝, 손가락 다섯 줄은 손끝까지
    let j = 0;
    const pa = Math.floor(n * 0.3);
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      if (j <= pa) {
        q.tx = PX - K.dir * (16 + Math.abs(q.bx) * 1.3);
        q.ty = K.L[2] + q.by * 3.2;
      } else {
        const f = j % 5,
          u = ((j * 7) % 37) / 37;
        q.tx = PX + (tip - PX) * u + K.dir * Math.sin(q.ph) * 3;
        q.ty = K.L[f] + Math.sin(q.ph + u * 9) * 6;
      }
    }
    // 손끝 (금빛 손톱)
    if (t >= TEL)
      for (const l of K.L) {
        m.fg.fillStyle(0xffe8b0, 0.9).fillCircle(tip, l, 5);
        m.fg.lineStyle(2, 0xffffff, 0.5).strokeCircle(tip, l, 8);
      }
    K.kf = t < TEL ? 6 : t < TEL + EXT ? 22 : 14;
    m.gone = 1;
    m.x = PX;
    m.y = K.L[2];
    const lo = Math.min(tip, PX),
      hi = Math.max(tip, PX);
    if (t >= TEL && p.x > lo - 6 && p.x < hi + 6 && K.L.some(l => Math.abs(p.y - l) < 16))
      this.swHurt(m, 10, '쓸어 가는 손가락', 1.0);
    m.hzF = (x, y) => K.L.some(l => Math.abs(y - l) < 26) && (t < TEL || (x > lo - 30 && x < hi + 30));
    if (t >= TEL + EXT + HOLD + RET) {
      K.sw++;
      if (K.sw < K.nsw) {
        K.dir = -K.dir;
        this.swHandLanes(K);
        K.t0 = K.t;
        return;
      }
      this.swHandStart(m, p, K);
    }
  }
  // 손 패턴 시작
  swHandStart(m, p, K) {
    K.st = 'walk';
    const mir = Math.random() < 0.5 ? 1 : -1;
    K.F = [
      [-1.2, 0.72],
      [-0.48, 0.95],
      [-0.16, 1.05],
      [0.16, 0.98],
      [0.48, 0.82]
    ].map(([da, l]) => ({ da: da * mir, l, on: 1 }));
    const x = K.dir < 0 ? 690 : 110,
      y = Phaser.Math.Clamp(p.y, 110, 250);
    K.H = { x, y, a: Math.atan2(p.y - y, p.x - x) };
    K.tp = this.swHandTipsAt(K, K.H);
    this.swHandStep(m, p, K);
    if ((m.hwN = (m.hwN || 0) + 1) <= 2) this.dtx(400, 64, '금색 손끝마디를 무시오', '#ffe066');
  }
  // 손가락 끝 위치
  swHandTipsAt(K, H) {
    return K.F.map(f => ({
      x: H.x + Math.cos(H.a + f.da) * (26 + 62 * f.l),
      y: H.y + Math.sin(H.a + f.da) * (26 + 62 * f.l) * 0.85
    }));
  }
  // 손 한 걸음
  swHandStep(m, p, K) {
    const H = K.H,
      P2 = m.ph == 2,
      sp = K.sp;
    K.T = (P2 ? 1.25 : 1.45) / sp;
    K.ft = 0;
    K.stomped = 0;
    const vx = P2 && p.body ? p.body.velocity.x * 0.25 : 0,
      vy = P2 && p.body ? p.body.velocity.y * 0.25 : 0,
      tx = p.x + vx,
      ty = p.y + vy,
      dx = tx - H.x,
      dy = ty - H.y,
      d = Math.hypot(dx, dy) || 1;
    const mv = Math.min(Math.max(0, d - 80), (P2 ? 100 : 88) * sp),
      nx = Phaser.Math.Clamp(H.x + (dx / d) * mv, 80, 720),
      ny = Phaser.Math.Clamp(H.y + (dy / d) * mv, 80, 280);
    K.H0 = { x: H.x, y: H.y, a: H.a };
    K.H1 = { x: nx, y: ny, a: Math.atan2(ty - ny, tx - nx) };
    K.nt = this.swHandTipsAt(K, K.H1);
    K.stp++;
  }
  // 손 걷기 진행
  swHandWalk(m, dt, p, K) {
    const g = m.tg,
      n = m.P.length,
      now = this.time.now / 1000,
      H = K.H;
    if (K.st == 'fall') {
      K.fa += dt;
      for (const q of m.P)
        if (q.on) {
          q.tx = H.x + q.bx * 1.9;
          q.ty = H.y + q.by * 1.7 + K.fa * 24;
        }
      K.kf = 4;
      m.gone = K.fa < 0.3 ? 1 : 0;
      m.x = H.x;
      m.y = H.y;
      m.hzF = null;
      return K.fa > 0.5;
    }
    K.ft += dt;
    const LIFT = 0.48,
      f = K.ft / K.T;
    if (f < LIFT) {
      const k = f / LIFT,
        e = k * k * (3 - 2 * k);
      H.x = K.H0.x + (K.H1.x - K.H0.x) * e;
      H.y = K.H0.y + (K.H1.y - K.H0.y) * e;
      H.a = K.H0.a + Phaser.Math.Angle.Wrap(K.H1.a - K.H0.a) * e;
    } else if (!K.stomped) {
      K.stomped = 1;
      H.x = K.H1.x;
      H.y = K.H1.y;
      H.a = K.H1.a;
      K.tp = K.nt;
      this.cameras.main.shake(110, 0.004);
      let hit = 0;
      K.F.forEach((fg, i) => {
        if (!fg.on) return;
        const c = K.tp[i];
        if (!hit && ((p.x - c.x) / 25) ** 2 + ((p.y - c.y) / 19) ** 2 < 1) {
          hit = 1;
          this.swHurt(m, 10, '손끝 찍기');
        }
        const r = this.add.ellipse(c.x, c.y, 30, 20).setStrokeStyle(2, 0xe8d6ff, 0.7).setDepth(12);
        this.tweens.add({
          targets: r,
          scaleX: 2,
          scaleY: 2,
          alpha: 0,
          duration: 320,
          onComplete: () => r.destroy()
        });
      });
    }
    const lift = f < LIFT ? Math.sin((Math.PI * f) / LIFT) : 0,
      cur = f < LIFT ? this.swHandTipsAt(K, H) : K.tp,
      al = K.F.map((x, i) => (x.on ? i : -1)).filter(i => i >= 0);
    if (f < LIFT) {
      const k = f / LIFT;
      for (const i of al) {
        const c = K.nt[i];
        g.fillStyle(0xff3b4f, 0.08 + 0.2 * k).fillEllipse(c.x, c.y, 54, 40);
        g.lineStyle(2, 0xff5a7a, 0.5 + 0.4 * k).strokeEllipse(c.x, c.y, 54, 40);
      }
    } else
      for (const i of al) {
        const c = K.tp[i],
          pu = 0.5 + 0.5 * Math.sin(now * 10 + i);
        g.fillStyle(0xffe066, 0.22 + 0.2 * pu).fillCircle(c.x, c.y, 9);
        m.fg.lineStyle(2, 0xffe066, 0.55 + 0.35 * pu).strokeCircle(c.x, c.y, 10 + 2 * pu);
      }
    // 점: 손바닥(들림) + 남은 손가락
    let j = 0;
    const pa = Math.floor(n * (0.34 + (0.12 * (5 - al.length)) / 5));
    for (let i = 0; i < n; i++) {
      const q = m.P[i];
      if (!q.on) continue;
      j++;
      if (j <= pa || !al.length) {
        q.tx = H.x + q.bx * 1.05;
        q.ty = H.y + q.by * 1.05 - lift * 6;
      } else {
        const fi = al[j % al.length],
          c = cur[fi],
          da = K.F[fi].da,
          bx = H.x + Math.cos(H.a + da) * 22,
          by = H.y + Math.sin(H.a + da) * 22 * 0.85,
          u = ((j * 7) % 29) / 29;
        q.tx = bx + (c.x - bx) * u + Math.sin(q.ph) * 2;
        q.ty = by + (c.y - by) * u - lift * 18 * Math.sin(Math.PI * Math.min(1, u * 1.1));
      }
    }
    m.gone = 1;
    m.x = H.x;
    m.y = H.y;
    K.kf = f < LIFT ? 10 : 16;
    m.hzF = f < LIFT ? (x, y) => al.some(i => Math.hypot(x - K.nt[i].x, y - K.nt[i].y) < 36) : null;
    if (K.ft >= K.T) {
      if (K.stp >= K.maxS) {
        K.ex = 2;
        K.food = 2;
        K.st = 'fall';
        K.fa = 0;
        this.dtx(H.x, H.y - 40, '손이 지쳐 무너진다', '#c8b8e8');
        return;
      }
      this.swHandStep(m, p, K);
    }
  }
  // 박혀 있는 손끝마디 (자동 테스트·물기 판정용)
  swHandTips() {
    const m = this.swOn;
    if (!m || !m.on || m.st != 'sk' || !m.sk || m.sk.k != 'hand') return null;
    const K = m.sk;
    if (K.st != 'walk' || K.ft / K.T < 0.48 || !K.tp) return null;
    return K.F.map((f, i) => (f.on ? K.tp[i] : null)).filter(Boolean);
  }
  // 손가락 끝 물기
  swHandBite(m, fx, fy) {
    const K = m.sk;
    if (!this.swHandTips()) return 0;
    const p = this.pl;
    for (let i = 0; i < 5; i++) {
      const fg = K.F[i];
      if (!fg.on) continue;
      const c = K.tp[i],
        dx = c.x - p.x,
        dy = c.y - p.y,
        d = Math.hypot(dx, dy);
      if (d < 50 && (dx * fx + dy * fy) / (d || 1) > 0.1) {
        fg.on = 0;
        K.pop++;
        K.sp = 1 - 0.1 * K.pop;
        let k = 0;
        for (const q of m.P)
          if (q.on && k < 14 && Math.hypot(q.x - c.x, q.y - c.y) < 40) {
            q.on = 0;
            k++;
          }
        this.swFood(m, c.x, c.y, 1);
        m.hp = Math.max(1, m.hp - m.mh * 0.02);
        this.dtx(c.x, c.y - 18, '손끝마디가 터졌다 (' + K.pop + '/5)', '#ffe066');
        for (let s = 0; s < 10; s++) {
          const a = (s / 10) * 6.283,
            b = this.add.circle(c.x, c.y, 2, 0xffe066).setDepth(12);
          this.tweens.add({
            targets: b,
            x: c.x + Math.cos(a) * 28,
            y: c.y + Math.sin(a) * 20,
            alpha: 0,
            duration: 300,
            onComplete: () => b.destroy()
          });
        }
        if (K.pop >= 5) {
          K.st = 'fall';
          K.fa = 0;
          K.ex = 3.2;
          K.food = 4;
          this.cameras.main.shake(260, 0.008);
          this.dtx(K.H.x, K.H.y - 46, '지금 여왕을 무시오', '#ffe066');
        }
        return 1;
      }
    }
    return 0;
  }
  // 블랙홀: 손바닥 없이 무리가 바로 소용돌이치며 빨려 든다
  sw_hole0(m, p, K) {
    const n0 = m.paN;
    m.paN = 9;
    this.sw_palms0(m, p, K);
    m.paN = n0;
    if ((m.hoN = (m.hoN || 0) + 1) <= 2) this.dtx(400, 64, '소용돌이를 피하시오', '#ffe066');
  }
  // 패턴: 블랙홀
  sw_hole(m, dt, p, K) {
    const t = K.t,
      FORM = 0.55,
      RUN = 1.25,
      MERGE = FORM + RUN;
    if (t < MERGE) {
      const g = m.tg,
        c = K.c,
        now = this.time.now / 1000,
        k = t < FORM ? 0 : Math.min(1, (t - FORM) / RUN),
        e = k * k * (3 - 2 * k),
        pu = 0.5 + 0.5 * Math.sin(now * 14);
      g.fillStyle(0xff3b4f, 0.08 + 0.14 * (t / MERGE)).fillEllipse(c.x, c.y, K.R * 2, K.R * 1.44);
      g.lineStyle(2, 0xff5a7a, 0.6 + 0.3 * pu).strokeEllipse(c.x, c.y, K.R * 2, K.R * 1.44);
      let j = 0;
      const n = m.P.length;
      for (const q of m.P) {
        if (!q.on) continue;
        j++;
        const a = (j / n) * 6.283 * 3 + t * (2 + 5 * e),
          r = (250 * (1 - e) + 10) * (0.6 + (0.4 * ((j * 13) % 17)) / 17);
        q.tx = c.x + Math.cos(a) * r;
        q.ty = c.y + Math.sin(a) * r * 0.75;
      }
      K.kf = t < FORM ? 5 : 10;
      m.gone = 1;
      m.x = c.x;
      m.y = c.y - 200;
      m.hzF = (x, y) => ((x - c.x) / (K.R + 18)) ** 2 + ((y - c.y) / (K.R * 0.72 + 14)) ** 2 < 1;
      return;
    }
    return this.sw_palms(m, dt, p, K);
  }
  // ===== v39 엔딩 직전: 빨려 드는 정적 (E1) — 무리가 여왕 한 점으로 빨려 들고, 빛이 꺼진 뒤 그 한 점에서 끝난다 =====
  swImplode(m, x, y, s, P) {
    if (this.impS || this.over) return;
    const cam = this.cameras.main,
      g = this.add.graphics().setDepth(8.7),
      dk = this.add.rectangle(400, 180, 800, 360, 0x000000, 1).setDepth(8.4).setAlpha(0),
      pt = this.add.graphics().setDepth(8.8);
    const I = (this.impS = { g, dk, pt, P }),
      CX = 400,
      CY = 168,
      sc0 = s ? s.scaleX : 1.9;
    for (const q of P) {
      q.r = Math.hypot(q.x - x, (q.y - y) / 0.8);
      q.a = Math.atan2((q.y - y) / 0.8, q.x - x);
    }
    if (s) {
      s.clearTint();
      s.setTint(0xffe8a0);
    }
    const drawPt = (px, py, r, al) => {
      pt.clear();
      pt.fillStyle(0xfff4dc, 0.07 * al).fillCircle(px, py, r * 7);
      pt.fillStyle(0xfff4dc, 0.18 * al).fillCircle(px, py, r * 3.2);
      pt.fillStyle(0xffffff, al).fillCircle(px, py, r);
    };
    const kill = () => {
      if (s && s.scene) s.destroy();
      s = null;
    };
    this.cineStart(
      4.6,
      (t, dt) => {
        dt = dt || 0.016;
        const now = this.time.now / 1000;
        if (t < 2.1) {
          const k = t / 2.1,
            w = 1.5 + 9 * k * k,
            sh = Math.exp(-dt * (0.15 + 9 * k * k * k * k));
          g.clear();
          for (const q of P) {
            if (q.r <= 0) continue;
            q.a += w * dt * (60 / (q.r + 40));
            q.r *= sh;
            if (q.r < 6) q.r = 0;
            q.x = x + Math.cos(q.a) * q.r;
            q.y = y + Math.sin(q.a) * q.r * 0.8;
            g.fillStyle(q.c ? 0xa46ef2 : 0x7ae698, Math.min(1, q.r / 30 + 0.25)).fillRect(
              q.x - 1,
              q.y - 1,
              q.r > 40 ? 3 : 2,
              2
            );
          }
          dk.setAlpha(0.9 * k * k);
          if (s) s.setScale(sc0 * (1 - 0.55 * k)).setRotation(t * t * 2);
        } else if (t < 2.45) {
          g.clear();
          const k = (t - 2.1) / 0.35;
          dk.setAlpha(0.9 + 0.1 * k);
          if (s) s.setScale(sc0 * 0.45 * (1 - k)).setAlpha(1 - k * 0.5);
          drawPt(x, y, 1.2 + 1.2 * k, k);
        } else if (t < 3.1) {
          kill();
          g.clear();
          dk.setAlpha(1);
          drawPt(x, y, 2.4, 1);
        } else {
          kill();
          g.clear();
          dk.setAlpha(1);
          const k = Math.min(1, (t - 3.1) / 1.3),
            e = k * k * (3 - 2 * k);
          drawPt(x + (CX - x) * e, y + (CY - y) * e, 2.4 + 0.4 * Math.sin(now * 2.2), 1);
        }
        if (t > 0.3 && t < 0.32) cam.zoomTo(VZ * 1.1, 2200, 'Sine.easeInOut');
        if (t > 3.1 && t < 3.12) cam.zoomTo(VZ * 1, 1300, 'Sine.easeInOut');
      },
      () => {
        kill();
        g.clear();
        dk.setAlpha(1);
        cam.zoomTo(VZ * 1, 300);
        this.hudVis(false);
        this.ending('흩어진 무리가 빨려 든 자리에, 빛 한 점만이 남았다.', 2);
        let tt = 0;
        I.ev = this.time.addEvent({
          delay: 16,
          loop: true,
          callback: () => {
            tt += 0.016;
            if (!pt.scene) {
              I.ev.remove();
              return;
            }
            drawPt(CX, CY, 2.4 + 0.4 * Math.sin(tt * 2.2), 1);
          }
        });
      }
    );
  }
