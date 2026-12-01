// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // ===== v60: 계통 기초 슬라이드 2장 (처음 시작할 때 · 일시정지 → 게임 설명) — 넘기기 / 화살표 / 아래 단추 =====
  bsOpen(st) {
    if (this.bsO) return;
    const fp = this.paused;
    if (!fp) {
      this.paused = true;
      this.physics.pause();
      this.tweens.pauseAll();
      this.time.paused = true;
      this.joy = null;
      this.eat = null;
      if (this.pl) this.pl.setVelocity(0, 0);
    }
    const O = (this.bsO = { st, fp, pg: 0, A: [], D: [] });
    O.A.push(this.add.rectangle(400, 180, 800, 360, 0x0b0716, 0.97).setDepth(330).setInteractive());
    this.bsDraw();
  }
  // 시작 설명서 닫기(처음 본 뒤 vp_seen 저장은 훅)
  bsClose() {
    const O = this.bsO;
    if (!O) return;
    O.D.forEach(o => o.destroy());
    O.A.forEach(o => o.destroy());
    this.bsO = null;
    if (!O.fp) {
      this.paused = false;
      this.physics.resume();
      this.tweens.resumeAll();
      this.time.paused = false;
    }
  }
  // 설명서 쪽 넘기기
  bsGo(d) {
    const O = this.bsO;
    if (!O) return;
    const n = O.pg + d;
    if (n >= 2) {
      this.bsClose();
      return;
    }
    O.pg = Math.max(0, n);
    this.bsDraw();
  }
  // 설명서 터치 시작 위치 기억
  bsTap(x, y) {
    if (this.bsO) this.bsO.dn = { x, y };
  }
  // 설명서 밀기(스와이프) 처리
  bsUp(P) {
    const O = this.bsO;
    if (!O || !O.dn) return;
    const x = P.x / VZ,
      y = P.y / VZ,
      dx = x - O.dn.x,
      dy = y - O.dn.y;
    O.dn = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      this.bsGo(dx < 0 ? 1 : -1);
      return;
    }
    if (x > 690 && y < 44) {
      this.bsClose();
      return;
    }
    if (y > 318 && Math.abs(x - 400) < 80) {
      this.bsGo(1);
      return;
    }
    if (x < 70 && Math.abs(y - 178) < 70) {
      this.bsGo(-1);
      return;
    }
    if (x > 730 && Math.abs(y - 178) < 70) this.bsGo(1);
  }
  // 설명서 쪽 그리기
  bsDraw() {
    const O = this.bsO;
    O.D.forEach(o => o.destroy());
    O.D = [];
    const D = o => {
        O.D.push(o);
        return o;
      },
      dep = 331,
      g = D(this.add.graphics().setDepth(dep)),
      pg = O.pg;
    const T = (x, y, s, o, ox, oy) =>
      D(
        this.add
          .text(x, y, s, ST(Object.assign({ fontSize: '12px' }, o)))
          .setOrigin(ox ?? 0.5, oy ?? 0.5)
          .setDepth(dep + 0.2)
      );
    T(400, 22, pg ? '계통마다 싸우는 법' : '먹으면 몸이 변한다', { fontSize: '18px', fontStyle: 'bold' });
    T(
      400,
      42,
      pg ? '★ = 3단계 + 중간 보스를 이기면 얻는 특수 스킬' : '먹은 재료에 따라 3갈래 · 섞어서 키워도 된다',
      { fontSize: '12px', color: '#a99fc2' }
    );
    T(
      784,
      16,
      O.st ? '건너뛰기 ▸▸' : '✕',
      { color: '#c9c0de', backgroundColor: '#241c38', padding: { x: 10, y: 7 } },
      1,
      0
    );
    const X = [150, 400, 650],
      FD = {
        p: [
          ['f_s', 14],
          ['fl1', 18],
          ['kha', 24]
        ],
        c: [
          ['f_c', 18],
          ['gna', 16],
          ['rek', 24]
        ],
        v: [
          ['vdl', 22],
          ['cor', 24]
        ]
      },
      KW = { p: ['공격 ▲', '흡수'], c: ['방어 ▲', '반사', '이동 ▼'], v: ['원거리', '감각', '권속'] },
      AT = { p: '턱으로 물기', c: '몸통 박치기 (느리지만 강함)', v: '검은 구체 (원거리)' };
    LK.forEach((k, i) => {
      const x = X[i];
      g.fillStyle(0x140e24, 1).fillRoundedRect(x - 112, 54, 224, 252, 10);
      g.lineStyle(1.5, LCN[k], 0.7).strokeRoundedRect(x - 112, 54, 224, 252, 10);
      g.fillStyle(LCN[k], 1).fillRoundedRect(x - 36, 64, 72, 22, 11);
      T(x, 75, LN[k], { fontSize: '13px', fontStyle: 'bold', color: '#12091f' });
      if (!pg) {
        const F = FD[k],
          w = F.length * 48;
        F.forEach(([key, h], j) => this.artImg(D, key, x - w / 2 + 24 + j * 48, 116, h, dep + 0.1));
        if (k == 'v') this.lqIcon(g, 'v', x + 48, 116, 7, LCN.v, 1);
        g.fillStyle(0x241c38, 1).fillRoundedRect(x - 50, 134, 100, 20, 10);
        this.lqIcon(g, k, x - 36, 144, 5, LCN[k], 1);
        T(x + 6, 144, LRS[k], { fontStyle: 'bold', color: LCS[k] });
        g.fillStyle(LCN[k], 0.8).fillTriangle(x - 9, 164, x + 9, 164, x, 174);
        g.fillStyle(0x0b0716, 1).fillRoundedRect(x - 62, 182, 124, 64, 8);
        g.lineStyle(1.5, LCN[k], 0.9).strokeRoundedRect(x - 62, 182, 124, 64, 8);
        this.artWorm(D, x + 30, 214, this.artLv(k, 2), 2, dep + 0.1);
        const kw = KW[k],
          cw = 58;
        kw.forEach((s, j) => {
          const cx2 = x - ((kw.length - 1) * cw) / 2 + j * cw;
          g.fillStyle(LCN[k], 0.18).fillRoundedRect(cx2 - 26, 262, 52, 22, 11);
          T(cx2, 273, s, { fontStyle: 'bold', color: LCS[k] });
        });
      } else {
        g.fillStyle(0x0b0716, 1).fillRoundedRect(x - 100, 94, 200, 82, 8);
        this.artScene(D, 'atk', k, x, 135, 1, dep + 0.1);
        T(x, 188, AT[k], { fontSize: '12px', fontStyle: 'bold', color: LCS[k] });
        g.fillStyle(0x0b0716, 1).fillRoundedRect(x - 100, 204, 200, 74, 8);
        g.lineStyle(1, 0xffe066, 0.5).strokeRoundedRect(x - 100, 204, 200, 74, 8);
        this.artScene(D, 'sk', k, x, 241, 0.95, dep + 0.1);
        T(x, 291, '★ ' + MBQ[k].s, { fontSize: '12px', fontStyle: 'bold', color: '#ffe066' });
      }
    });
    for (let i = 0; i < 2; i++)
      g.fillStyle(i == pg ? 0xc98bff : 0x3a2f57, 1).fillCircle(392 + i * 16, 316, 3.5);
    T(400, 338, pg ? (O.st ? '시작 ▶' : '닫기') : '다음 ▶', {
      fontSize: '14px',
      fontStyle: 'bold',
      color: '#12091f',
      backgroundColor: '#a65cff',
      padding: { x: 18, y: 5 }
    });
    if (pg > 0) T(28, 178, '◀', { fontSize: '22px', color: '#c9c0de' });
    if (pg < 1) T(772, 178, '▶', { fontSize: '22px', color: '#c9c0de' });
    this.bsNames();
  }
  // ===== v60: 일시정지 → 게임 설명 (진화 나무 / 포식·갑각·공허 기초) =====
  helpOpen() {
    if (this.hpO || !this.pzo) return;
    const H = (this.hpO = []),
      A = x => {
        H.push(x);
        this.pzo.push(x);
        return x;
      },
      dep = 305;
    A(this.add.rectangle(400, 180, 800, 360, 0x0b0716, 0.94).setDepth(dep).setInteractive());
    A(
      this.add
        .text(400, 36, '게임 설명', ST({ fontSize: '20px', fontStyle: 'bold' }))
        .setOrigin(0.5)
        .setDepth(dep + 0.2)
    );
    const g = A(this.add.graphics().setDepth(dep + 0.05));
    const btn = (x, title, draw, fn) => {
      g.fillStyle(0x1c1430, 1).fillRoundedRect(x - 140, 70, 280, 200, 12);
      g.lineStyle(2, 0xc98bff, 0.8).strokeRoundedRect(x - 140, 70, 280, 200, 12);
      draw(x);
      A(
        this.add
          .text(x, 246, title, ST({ fontSize: '15px', fontStyle: 'bold' }))
          .setOrigin(0.5)
          .setDepth(dep + 0.2)
      );
      A(
        this.add
          .zone(x, 170, 280, 200)
          .setInteractive()
          .setDepth(dep + 0.3)
          .on('pointerdown', fn)
      );
    };

    btn(
      400,
      '포식 · 갑각 · 공허',
      x => {
        LK.forEach((k, i) => {
          const y = 104 + i * 44;
          g.fillStyle(LCN[k], 0.16).fillRoundedRect(x - 110, y - 17, 220, 34, 8);
          this.artWorm(A, x - 30, y, this.artLv(k, 2), 1.1, dep + 0.1);
          A(
            this.add
              .text(x + 40, y, LN[k], ST({ fontSize: '13px', fontStyle: 'bold', color: LCS[k] }))
              .setOrigin(0.5)
              .setDepth(dep + 0.2)
          );
        });
      },
      () => this.bsOpen(0)
    );
    A(
      this.add
        .text(
          400,
          310,
          '◀ 돌아가기',
          ST({
            fontSize: '13px',
            fontStyle: 'bold',
            color: '#ece6f7',
            backgroundColor: '#3a2f57',
            padding: { x: 14, y: 6 }
          })
        )
        .setOrigin(0.5)
        .setDepth(dep + 0.2)
        .setInteractive()
        .on('pointerdown', () => this.helpClose())
    );
  }
  // ===== v78: 코드 (임시 · 일시정지 → 코드) — 계통 단계·레벨을 고르고 보스를 누르면 바로 그 보스와 싸운다 =====
  codeOpen() {
    if (this.cdO || !this.pzo) return;
    const H = (this.cdO = []),
      A = x => {
        H.push(x);
        this.pzo.push(x);
        return x;
      },
      dep = 310;
    const L =
      this.cdL || (this.cdL = { p: this.lin.p, c: this.lin.c, v: this.lin.v, lv: Math.max(8, this.plv) });
    A(this.add.rectangle(400, 180, 800, 360, 0x0b0716, 1).setDepth(dep).setInteractive());
    A(
      this.add
        .text(
          400,
          26,
          '코드 (임시 · 테스트용)',
          ST({ fontSize: '19px', fontStyle: 'bold', color: '#ffe9a8' })
        )
        .setOrigin(0.5)
        .setDepth(dep + 0.2)
    );
    A(
      this.add
        .text(
          400,
          50,
          '① 계통 단계와 레벨을 고르고  ② 보스를 누르면 바로 그 보스와 싸운다  ·  이 판은 기록·이어하기에 저장되지 않는다',
          ST({ fontSize: '12px', color: '#a99fc2' })
        )
        .setOrigin(0.5)
        .setDepth(dep + 0.2)
    );
    const cells = {},
      W = [];
    let lvT = null;
    const refresh = () => {
      for (const k of LK)
        cells[k].forEach((c, i) => {
          const on = i == L[k];
          c.r.setFillStyle(i == 0 ? (on ? 0x8a80a8 : 0x2a2342) : LCN[k], i == 0 ? 1 : i <= L[k] ? 1 : 0.18);
          c.r.setStrokeStyle(on ? 2 : 1, on ? 0xffffff : 0x4a3f6a, 1);
          c.t.setColor((i <= L[k] && i > 0) || on ? '#12091f' : '#a39bbd');
        });
      lvT.setText('Lv.' + L.lv);
      W.forEach(o => o.destroy());
      W.length = 0;
      this.artWorm(
        o => {
          W.push(o);
          return A(o);
        },
        650,
        132,
        { p: L.p, c: L.c, v: L.v },
        2.6,
        dep + 0.2
      );
      sumT.setText('포식 ' + L.p + ' · 갑각 ' + L.c + ' · 공허 ' + L.v);
    };
    LK.forEach((k, j) => {
      const y = 88 + j * 40;
      A(
        this.add
          .text(
            200,
            y,
            LN[k],
            ST({ fontSize: '15px', fontStyle: 'bold', color: '#' + LCN[k].toString(16).padStart(6, '0') })
          )
          .setOrigin(1, 0.5)
          .setDepth(dep + 0.2)
      );
      cells[k] = [];
      for (let i = 0; i < 4; i++) {
        const x = 240 + i * 52,
          r = A(
            this.add
              .rectangle(x, y, 44, 30, 0x2a2342, 1)
              .setDepth(dep + 0.1)
              .setInteractive()
          ),
          t = A(
            this.add
              .text(x, y, i ? String(i) : '0', ST({ fontSize: '14px', fontStyle: 'bold' }))
              .setOrigin(0.5)
              .setDepth(dep + 0.2)
          );
        r.on('pointerdown', () => {
          L[k] = i;
          refresh();
        });
        cells[k].push({ r, t });
      }
    });
    const sumT = A(
      this.add
        .text(640, 186, '', ST({ fontSize: '12px', color: '#c8bce0' }))
        .setOrigin(0.5)
        .setDepth(dep + 0.2)
    );
    {
      const y = 210;
      A(
        this.add
          .text(200, y, '레벨', ST({ fontSize: '15px', fontStyle: 'bold' }))
          .setOrigin(1, 0.5)
          .setDepth(dep + 0.2)
      );
      const pm = (x, t, d) =>
        A(
          this.add
            .text(
              x,
              y,
              t,
              ST({
                fontSize: '16px',
                fontStyle: 'bold',
                color: '#ece6f7',
                backgroundColor: '#3a2f57',
                padding: { x: 12, y: 4 }
              })
            )
            .setOrigin(0.5)
            .setDepth(dep + 0.2)
            .setInteractive()
            .on('pointerdown', () => {
              L.lv = Phaser.Math.Clamp(L.lv + d, 1, 16);
              refresh();
            })
        );
      pm(240, '−', -1);
      lvT = A(
        this.add
          .text(318, y, '', ST({ fontSize: '16px', fontStyle: 'bold' }))
          .setOrigin(0.5)
          .setDepth(dep + 0.2)
      );
      pm(396, '+', 1);
    }
    A(
      this.add
        .text(400, 246, '보스 선택', ST({ fontSize: '12px', color: '#a39bbd', fontStyle: 'bold' }))
        .setOrigin(0.5)
        .setDepth(dep + 0.2)
    );
    [
      ['p', '허기의 왕관', '포식 중간 보스', '#ff9ab2'],
      ['c', '정동 집게왕', '갑각 중간 보스', '#9fd8ff'],
      ['v', '틈 너머의 관찰자', '공허 중간 보스', '#c98bff'],
      ['sw', '한 몸의 무리', '최종 보스', '#ffe0a0']
    ].forEach(([b, nm, sub, col], i) => {
      A(
        this.add
          .text(
            115 + i * 190,
            284,
            nm + '\n' + sub,
            ST({
              fontSize: '14px',
              fontStyle: 'bold',
              color: '#12091f',
              backgroundColor: col,
              align: 'center',
              padding: { x: 14, y: 8 },
              lineSpacing: 2
            })
          )
          .setOrigin(0.5)
          .setDepth(dep + 0.2)
          .setInteractive()
          .on('pointerdown', () => this.codeGo(b))
      );
    });
    A(
      this.add
        .text(
          400,
          334,
          '닫기',
          ST({
            fontSize: '14px',
            fontStyle: 'bold',
            color: '#ece6f7',
            backgroundColor: '#3a2f57',
            padding: { x: 20, y: 6 }
          })
        )
        .setOrigin(0.5)
        .setDepth(dep + 0.2)
        .setInteractive()
        .on('pointerdown', () => this.codeClose())
    );
    refresh();
  }
  // 코드(보스 바로 플레이) 창 닫기
  codeClose() {
    const H = this.cdO;
    if (!H) return;
    H.forEach(x => x.destroy());
    this.pzo = (this.pzo || []).filter(x => !H.includes(x));
    this.cdO = null;
  }
  // 코드 플레이 시작(장면 다시 시작)
  codeGo(b) {
    const L = this.cdL;
    window.__vpCodeQ = { b, p: L.p, c: L.c, v: L.v, lv: L.lv };
    this.paused = false;
    this.time.paused = false;
    this.scene.restart();
  }
  // 코드 플레이: 계통·레벨 맞추고 보스 방으로
  codeRun(q) {
    this.codeR = 1;
    if (this.hint) {
      this.hint.destroy();
      this.hint = null;
    }
    this.plv = q.lv;
    this.lin = { p: q.p, c: q.c, v: q.v };
    this.molts = q.p + q.c + q.v;
    this.zi = 2;
    this.recalc();
    this.wormSkin();
    this.wormDeco && this.wormDeco();
    this.en = this.emax;
    if (q.b == 'sw') {
      const k3 = LK.filter(k => this.lin[k] >= 3),
        d = this.domK();
      this.skl = k3.includes(d) ? d : k3[0] || null;
      this.skCd = 0;
      this.bossStart();
    } else {
      this.mq = { k: q.b, st: 'open', room: this.cur, x: this.pl.x, y: this.pl.y };
      this.mbEnter();
    }
    const t = this.add
      .text(8, 346, '코드 플레이 · 기록 저장 안 됨', ST({ fontSize: '12px', color: '#ffe9a8' }))
      .setOrigin(0, 1)
      .setDepth(62)
      .setAlpha(0.7);
    this.events.once('shutdown', () => t.destroy());
  }
  // 도움말 창 닫기
  helpClose() {
    const H = this.hpO;
    if (!H) return;
    H.forEach(x => x.destroy());
    this.pzo = (this.pzo || []).filter(x => !H.includes(x));
    this.hpO = null;
  }
  // ===== 엔딩: 공허에 차원이 열린다 (v37) =====
  // 금이 번지고 → 세로로 찢어진 틈이 열리며 → 바깥의 빛·별이 쏟아지고 → 부서진 공허 조각이 빨려 든다
  dimOpen(sub) {
    if (this.dimS || this.over) return;
    const cx = 400,
      cy = 168,
      cam = this.cameras.main,
      R = () => Math.random();
    const g = this.add.graphics().setDepth(150),
      gl = this.add.graphics().setDepth(151).setBlendMode(Phaser.BlendModes.ADD),
      vg = this.add.graphics().setDepth(149);
    const cr = [],
      branch = (x, y, a, len, dp, t0) => {
        const pts = [[x, y]];
        let L = 0;
        while (L < len) {
          const st = 9 + R() * 14;
          a += (R() - 0.5) * 1.1;
          x += Math.cos(a) * st;
          y += Math.sin(a) * st * 0.78;
          L += st;
          pts.push([x, y, L]);
          if (dp < 2 && R() < 0.11)
            branch(x, y, a + (R() < 0.5 ? 1 : -1) * (0.5 + R() * 0.7), len * 0.45, dp + 1, t0 + L / 380);
        }
        cr.push({ pts, t0, w: Math.max(1, 2.6 - dp * 0.8) });
      };
    for (let i = 0; i < 7; i++) branch(cx, cy, (i / 8) * 6.283 + R() * 0.5, 240 + R() * 200, 0, i * 0.05);
    const sh = [];
    for (let i = 0; i < 30; i++) {
      const a = R() * 6.283,
        r = 140 + R() * 320;
      sh.push({
        x: cx + Math.cos(a) * r,
        y: cy + Math.sin(a) * r * 0.62,
        a: R() * 6.283,
        s: 5 + R() * 12,
        va: (R() - 0.5) * 5,
        t0: 2.9 + R() * 2.2,
        v: 0,
        c: R() < 0.5 ? 0x2a1a40 : 0x3d2660
      });
    }
    const st = [];
    for (let i = 0; i < 120; i++)
      st.push({
        a: R() * 6.283,
        r: R(),
        v: 0.18 + R() * 0.5,
        c: R() < 0.25 ? 0xffe6b0 : R() < 0.5 ? 0xcfe8ff : 0xffffff
      });
    const ray = [];
    for (let i = 0; i < 12; i++)
      ray.push({ a: (i / 12) * 6.283 + R() * 0.3, w: 0.04 + R() * 0.05, l: 300 + R() * 240 });
    const S = (this.dimS = { g, gl, vg, cx, cy, cr, sh, st, ray, t: 0 });
    const ease = k => (k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k)),
      OPEN0 = 2.7,
      OPEN1 = 5.2;
    // 틈 모양(세로로 긴 눈꼴): 높이 H, 폭 W
    const eye = (H, W, n) => {
      const P = [];
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI;
        P.push({ x: cx + Math.sin(a) * W * (i <= n ? 1 : 0), y: cy - Math.cos(a) * H });
      }
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI;
        P.push({ x: cx - Math.sin(a) * W, y: cy + Math.cos(a) * H });
      }
      return P;
    };
    const inEye = (x, y, H, W) => {
      if (H < 1) return false;
      const v = (y - cy) / H;
      if (Math.abs(v) > 1) return false;
      return Math.abs(x - cx) < W * Math.sqrt(1 - v * v);
    };
    S.draw = (t, dt) => {
      g.clear();
      gl.clear();
      vg.clear();
      const now = this.time.now / 1000;
      // 어두워지는 가장자리
      const dk = Math.min(0.55, t * 0.18);
      vg.fillStyle(0x05020c, dk * 0.6).fillRect(0, 0, 800, 360);
      // 금
      for (const c of cr) {
        const vis = (t - 0.5 - c.t0) * 420;
        if (vis <= 0) continue;
        const op = t < OPEN1 ? 1 : Math.max(0.25, 1 - (t - OPEN1) * 0.5);
        let prev = c.pts[0];
        for (let i = 1; i < c.pts.length; i++) {
          const q = c.pts[i];
          if (q[2] > vis) break;
          gl.lineStyle(c.w + 5, 0x9a5cff, 0.18 * op).lineBetween(prev[0], prev[1], q[0], q[1]);
          g.lineStyle(c.w, 0xf4ecff, 0.9 * op).lineBetween(prev[0], prev[1], q[0], q[1]);
          prev = q;
        }
      }
      // 틈
      const k = ease((t - OPEN0) / (OPEN1 - OPEN0)),
        pul = 1 + 0.03 * Math.sin(now * 3),
        H = (14 + 216 * k) * pul,
        W = (3 + 92 * k) * pul;
      if (t > OPEN0 - 0.4) {
        for (const r of ray) {
          const ra = r.a + now * 0.05,
            l = r.l * k,
            a1 = ra - r.w,
            a2 = ra + r.w;
          gl.fillStyle(0xfff0d0, 0.09 * k).fillTriangle(
            cx,
            cy,
            cx + Math.cos(a1) * l,
            cy + Math.sin(a1) * l * 0.7,
            cx + Math.cos(a2) * l,
            cy + Math.sin(a2) * l * 0.7
          );
        }
        const lay = [
          [1.22, 0x7a3cff, 0.35],
          [1.1, 0xc89bff, 0.55],
          [1.0, 0xfff4e0, 1],
          [0.9, 0xd8e8ff, 1],
          [0.78, 0x9cc2f2, 1],
          [0.6, 0x6f9fe0, 1],
          [0.4, 0x88b4ee, 1],
          [0.18, 0xfff2d8, 0.9]
        ];
        for (const [f, col, al] of lay) {
          g.fillStyle(col, al).fillPoints(eye(H * f, W * f, 22), true);
        }
        // 바깥의 별이 쏟아져 나온다
        for (const s of st) {
          s.r += s.v * dt * (0.4 + k);
          if (s.r > 1) {
            s.r = 0;
            s.a = R() * 6.283;
          }
          const rr = s.r * s.r,
            x = cx + Math.cos(s.a) * W * 1.6 * rr,
            y = cy + Math.sin(s.a) * H * 1.05 * rr;
          if (inEye(x, y, H * 0.9, W * 0.9)) {
            g.fillStyle(s.c, 1).fillRect(x - 1, y - 1, 2, 2);
          } else if (k > 0.6 && rr < 1.6) {
            gl.fillStyle(s.c, 0.5 * (1 - rr / 1.6)).fillRect(x - 1, y - 1, 2, 2);
          }
        }
        gl.lineStyle(3, 0xffe6b0, 0.5 + 0.3 * Math.sin(now * 9)).strokePoints(eye(H, W, 22), true, true);
        gl.lineStyle(10, 0xb07aff, 0.16).strokePoints(eye(H * 1.06, W * 1.12, 22), true, true);
      }
      // 부서진 공허 조각이 빨려 든다
      for (const q of sh) {
        if (t < q.t0) continue;
        const dx = cx - q.x,
          dy = cy - q.y,
          d = Math.hypot(dx, dy) || 1;
        q.v += dt * (120 + 300 * k);
        q.x += (dx / d) * q.v * dt;
        q.y += (dy / d) * q.v * dt;
        q.a += q.va * dt;
        const sc = Math.min(1, d / 90);
        if (d < 10 || sc <= 0.05) continue;
        const s2 = q.s * sc,
          ca = Math.cos(q.a),
          sa = Math.sin(q.a);
        const P = [
          [1, 0],
          [-0.6, 0.8],
          [-0.5, -0.9]
        ].map(([u, v]) => ({ x: q.x + (u * ca - v * sa) * s2, y: q.y + (u * sa + v * ca) * s2 }));
        g.fillStyle(q.c, 0.95 * sc).fillPoints(P, true);
        g.lineStyle(1, 0xc8a8ff, 0.8 * sc).strokePoints(P, true, true);
      }
    };
    // 남은 먹이·무리 점도 틈으로
    const food = (this.cur.food || []).filter(f => f.on && f.spr);
    this.cineStart(
      6.8,
      (t, dt) => {
        S.t = t;
        S.draw(t, dt || 0.016);
        const p = this.pl;
        this.ang = Math.atan2(cy - p.y, cx - p.x);
        if (t > 0.4 && t < 0.45) cam.zoomTo(VZ * 1.12, 5200, 'Sine.easeInOut');
        for (const tt of [1.0, 1.7, 2.3, 2.75])
          if (Math.abs(t - tt) < 0.009) cam.shake(220, 0.004 + tt * 0.002);
        if (t > 3.2)
          for (const f of food) {
            if (!f.on || !f.spr) continue;
            const dx = cx - f.x,
              dy = cy - f.y,
              d = Math.hypot(dx, dy);
            if (d < 14) {
              f.spr.setVisible(false);
              continue;
            }
            f.x += (dx / d) * Math.min(d, (t - 3.2) * 70) * (dt || 0.016);
            f.y += (dy / d) * Math.min(d, (t - 3.2) * 70) * (dt || 0.016);
            f.spr.setPosition(f.x, f.y).setRotation(t * 4);
          }
        if (Math.abs(t - 5.25) < 0.009) {
          cam.flash(700, 255, 244, 224);
          cam.shake(400, 0.008);
        }
      },
      () => {
        cam.zoomTo(VZ * 1, 900, 'Sine.easeInOut');
        this.hudVis(false);
        this.ending(sub, 1);
        // 엔딩 화면 뒤에서도 틈이 계속 숨 쉰다
        let tt = 6.8;
        S.ev = this.time.addEvent({
          delay: 16,
          loop: true,
          callback: () => {
            tt += 0.016;
            if (!g.scene) {
              S.ev.remove();
              return;
            }
            S.draw(tt, 0.016);
          }
        });
      }
    );
  }
  // 전체 화면 버튼
  fsBtn(x, y, dp) {
    const lb = () => (vpFS.on() ? '전체 화면 끄기' : '⛶ 전체 화면');
    const b = this.add
      .text(
        x,
        y,
        lb(),
        ST({
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#ece6f7',
          backgroundColor: '#2a2342',
          padding: { x: 10, y: 6 }
        })
      )
      .setOrigin(1, 0)
      .setDepth(dp)
      .setInteractive();
    this.tapPad(b);
    b.on('pointerup', () => {
      const was = vpFS.on();
      if (vpFS.toggle()) {
        setTimeout(() => {
          if (b.scene) this.tapPad(b.setText(vpFS.on() ? '전체 화면 끄기' : '⛶ 전체 화면'));
        }, 400);
        if (!was)
          setTimeout(() => {
            if (b.scene && !vpFS.on()) this.fsMsg(b);
          }, 700);
      } else this.fsMsg(b);
    });
    return b;
  }
  // 전체 화면을 못 쓸 때 안내
  fsMsg(b) {
    if (b.msg && b.msg.scene) return;
    const t = this.add
      .text(
        782,
        b.y + b.height + 6,
        '이 화면에서는 전체 화면을 쓸 수 없어요\n링크를 크롬·사파리 같은 브라우저에서 열어 주세요\n(아이폰: 사파리 공유 → 홈 화면에 추가)',
        ST({
          fontSize: '12px',
          color: '#ffe9a8',
          backgroundColor: '#1a1428',
          padding: { x: 8, y: 6 },
          align: 'right',
          lineSpacing: 3
        })
      )
      .setOrigin(1, 0)
      .setDepth(b.depth + 1);
    b.msg = t;
    (this.pzo || this.treeO || []).push(t);
    setTimeout(() => {
      if (t.scene) t.destroy();
    }, 5000);
  }
  // ===== v42: 계통 퀘스트 창 (에너지 막대 밑) · 경험치 막대 (화면 맨 밑) =====
  lqInfo(k) {
    const t = this.lin[k],
      lk = this.nodeLock(k),
      c = t < 3 ? this.lcost(k) : 1,
      a = Math.max(0, this.lavail(k)),
      r = t >= 3 ? 1 : Math.min(1, a / c);
    let st = 'prog',
      tx = a + ' / ' + c;
    if (t >= 3) {
      st = 'done';
      tx = '완성';
    } else if (lk === '') {
      st = 'ready';
      tx = '탈피 가능!';
    } else if (lk.indexOf('한계') >= 0) {
      st = 'cap';
      tx = '한계';
    } else if (lk.indexOf('다른 계통') >= 0) {
      st = 'need';
      tx = '다른 계통 1단계 필요';
    }
    return { k, t, st, tx, r, a, c, next: t < 3 ? ND[k][t][0] : '', mat: LRS[k], nm: LN[k] };
  }
  // 퀘스트 알약 색
  lqCol(q) {
    return q.st == 'ready' ? 0x7be0a8 : q.st == 'done' ? 0xffe066 : q.st == 'cap' ? 0x6b6280 : LCN[q.k];
  }
  // 계통 아이콘 그리기
  lqIcon(g, k, x, y, s, col, al) {
    g.fillStyle(col, al);
    if (k == 'p') {
      g.fillTriangle(x - s, y - s * 0.55, x - s * 0.15, y - s * 0.55, x - s * 0.6, y + s * 0.8);
      g.fillTriangle(x + s * 0.15, y - s * 0.55, x + s, y - s * 0.55, x + s * 0.6, y + s * 0.8);
      g.fillRect(x - s, y - s * 0.8, s * 2, s * 0.35);
    } else if (k == 'c') {
      const P = [];
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * 6.283 + Math.PI / 6;
        P.push({ x: x + Math.cos(a) * s, y: y + Math.sin(a) * s });
      }
      g.fillPoints(P, true);
      g.fillStyle(0x0d0818, al * 0.55).fillPoints(
        P.map(p => ({ x: x + (p.x - x) * 0.45, y: y + (p.y - y) * 0.45 })),
        true
      );
    } else {
      g.fillEllipse(x, y, s * 2.3, s * 1.25);
      g.fillStyle(0x0d0818, al).fillCircle(x, y, s * 0.42);
      g.fillStyle(col, al).fillCircle(x, y, s * 0.16);
    }
  }
  // ===== v43: 퀘스트 창 = 알리미(Q2) 고정 + 세 계통 펼치기/접기 · 경험치 막대 연하게 =====
  lqFocus(Q) {
    let f = Q.find(q => q.st == 'ready');
    if (!f) {
      let br = -1;
      for (const q of Q)
        if (q.st == 'prog' && q.r > br) {
          br = q.r;
          f = q;
        }
    }
    return f || Q.find(q => q.st == 'need') || Q.find(q => q.st != 'done') || Q[0];
  }
  // 퀘스트 상태 설명 문장
  lqMsg(q) {
    return q.st == 'ready'
      ? '적이 없는 곳에서 탈피하자!'
      : q.st == 'need'
        ? '다른 계통을 1단계 올려야 열린다'
        : q.st == 'cap'
          ? (this.zi || 1) < 2
            ? '1구역 변이 한계 — 2구역에서 다시'
            : '변이 한계 도달'
          : q.st == 'done'
            ? '모든 단계를 마쳤다'
            : q.mat + (q.k == 'v' ? '를' : '을') + ' 모으자';
  }
  // 퀘스트 제목
  lqTitle(q) {
    return q.st == 'done' ? '[' + q.nm + '] 완성' : '[' + q.nm + '] ' + (q.t + 1) + '단계 · ' + q.next;
  }
  // 글자 재사용 시 색·크기·굵기도 갱신 (v42 lqTx는 처음 만들 때만 스타일을 정함)
  lqTx(id, x, y, s, o) {
    const T = this.lqT || (this.lqT = {});
    let t = T[id];
    o = o || {};
    if (!t) {
      t = T[id] = this.add.text(0, 0, '', ST(Object.assign({ fontSize: '12px' }, o))).setDepth(61);
    } else {
      if (o.color && t.style.color !== o.color) t.setColor(o.color);
      const fs = ST({ fontSize: o.fontSize || '11px' }).fontSize;
      if (t.style.fontSize !== fs) t.setFontSize(fs);
      const st = o.fontStyle || '';
      if (t.style.fontStyle !== st) t.setFontStyle(st);
    }
    t.setVisible(true).setPosition(x, y);
    if (t.text !== s) t.setText(s);
    t.__u = 1;
    return t;
  }
  // 퀘스트 창 펼치기/접기
  lqToggle() {
    this.lqO = !this.lqO;
    this.lqOt = this.time.now;
  }
  // 접힘: 단추 누르면 펼침 · 펼침: 창 아무 데나 누르면 접힘
  lqTap(x, y) {
    if (this.boss || !this.gQ || !this.gQ.visible) return false;
    const X = 8,
      Y = 30,
      W = this.lqO ? 232 : this.lqW || 110,
      H = this.lqH || 20;
    if (x < X - 4 || x > X + W + 4 || y < Y - 4 || y > Y + H + 4) return false;
    this.lqToggle();
    return true;
  }
  // 퀘스트 알약 글자
  lqPill(q) {
    return q.st == 'ready'
      ? '탈피 준비!'
      : q.st == 'done'
        ? '진화 완료'
        : q.st == 'prog'
          ? q.nm + ' ' + Math.min(q.a, q.c) + '/' + q.c
          : q.st == 'cap'
            ? '변이 한계'
            : q.nm + ' 잠김';
  }
  // 계통 퀘스트 창(HUD) 그리기
  lqDraw() {
    const g = this.gQ || (this.gQ = this.add.graphics().setDepth(50));
    g.clear();
    const T = this.lqT || (this.lqT = {});
    for (const k in T) T[k].__u = 0;
    if ((this.gfx && !this.gfx.visible) || this.boss) {
      for (const k in T) T[k].setVisible(false);
      return;
    }
    const now = this.time.now,
      pu = 0.6 + 0.4 * Math.sin(now / 170),
      Q = LK.map(k => this.lqInfo(k)),
      X = 8,
      Y = 30,
      W = 232;
    if (this.lqO && now - (this.lqOt || 0) > 9000) this.lqO = false; // 펼친 창은 9초 뒤 저절로 접힘
    const f = this.lqFocus(Q),
      rd = f.st == 'ready',
      dn = f.st == 'done';
    if (!this.lqO) {
      // 접힌 단추: 표시 + 한 줄 + 아주 얇은 진행 막대
      const t = this.lqTx('p', X + 22, Y + 8, this.lqPill(f), {
        fontSize: '12px',
        fontStyle: 'bold',
        color: rd ? '#7be0a8' : dn ? '#ffe9a8' : LCS[f.k]
      }).setOrigin(0, 0.5);
      const w = Math.ceil(t.width) + 36;
      this.lqW = w;
      this.lqH = 20;
      g.fillStyle(0x0d0818, 0.5).fillRoundedRect(X, Y, w, 20, 6);
      if (rd) g.lineStyle(1.5, 0x7be0a8, pu).strokeRoundedRect(X, Y, w, 20, 6);
      g.fillStyle(dn ? 0xffe066 : rd ? 0x7be0a8 : 0xffd34a, rd ? pu : 0.9).fillCircle(X + 11, Y + 10, 6);
      this.lqTx('pq', X + 11, Y + 10, dn ? '★' : '!', {
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#2a1a00'
      }).setOrigin(0.5);
      if (!dn) {
        g.fillStyle(0x3a2f57, 1).fillRect(X + 22, Y + 16, w - 36, 2);
        g.fillStyle(this.lqCol(f), rd ? pu : 1).fillRect(X + 22, Y + 16, Math.max(1, (w - 36) * f.r), 2);
      }
      this.lqTx('pv', X + w - 7, Y + 10, '▾', { fontSize: '12px', color: '#a99fc2' }).setOrigin(1, 0.5);
    } else {
      // 펼친 창: 세 계통 모두
      const H = 24 + 3 * 40;
      this.lqH = H;
      this.lqW = W;
      g.fillStyle(0x0d0818, 0.72).fillRoundedRect(X, Y, W, H, 8);
      this.lqTx('hd', X + 10, Y + 11, '진화 퀘스트', {
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#c8b8ff'
      }).setOrigin(0, 0.5);
      this.lqTx('tg', X + W - 8, Y + 11, '▴ 접기', {
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#a99fc2'
      }).setOrigin(1, 0.5);
      Q.forEach((q, i) => {
        const y0 = Y + 22 + i * 40,
          r = q.st == 'ready',
          d = q.st == 'done',
          id = 'e' + i;
        g.fillStyle(0x3a2f57, 0.7).fillRect(X + 10, y0 - 2, W - 20, 1);
        if (r) g.fillStyle(0x7be0a8, 0.08 + 0.07 * pu).fillRoundedRect(X + 3, y0, W - 6, 38, 5);
        g.fillStyle(d ? 0xffe066 : r ? 0x7be0a8 : 0xffd34a, r ? pu : 1).fillCircle(X + 14, y0 + 9, 6);
        this.lqTx(id + 'q', X + 14, y0 + 9, d ? '★' : '!', {
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#2a1a00'
        }).setOrigin(0.5);
        this.lqTx(id + 't', X + 25, y0 + 9, this.lqTitle(q), {
          fontSize: '12px',
          fontStyle: 'bold',
          color: LCS[q.k]
        }).setOrigin(0, 0.5);
        this.lqTx(id + 'm', X + 12, y0 + 23, this.lqMsg(q), {
          fontSize: '12px',
          color: r ? '#7be0a8' : d ? '#ffe9a8' : '#c9c0de',
          fontStyle: r ? 'bold' : ''
        }).setOrigin(0, 0.5);
        if (q.st == 'prog' || r)
          this.lqTx(id + 'c', X + W - 8, y0 + 23, Math.min(q.a, q.c) + ' / ' + q.c, {
            fontSize: '12px',
            fontStyle: 'bold',
            color: '#ece6f7'
          }).setOrigin(1, 0.5);
        g.fillStyle(0x3a2f57, 1).fillRoundedRect(X + 10, y0 + 31, W - 20, 4, 2);
        g.fillStyle(this.lqCol(q), r ? pu : 1).fillRoundedRect(
          X + 10,
          y0 + 31,
          Math.max(4, (W - 20) * q.r),
          4,
          2
        );
      });
    }
    for (const k in T) if (!T[k].__u) T[k].setVisible(false);
  }
  // ===== v121: 첫 설명 페이지 — 몬스터 그림에 이름표 (PC는 마우스를 올리면, 폰은 누르면) =====
  bsNames() {
    const O = this.bsO;
    if (!O) return;
    const NM = {
        f_s: '결정 진드기 (작은 먹이)',
        fl1: '청개구리 (큰 먹이)',
        kha: '낫그늘',
        f_c: '결정 (무기물)',
        gna: '제르사이 유생',
        rek: '땅울음',
        vdl: '보이드링',
        cor: '공허 산호'
      },
      dep = 334;
    let tip = null;
    const show = (t, x, y) => {
        if (tip) tip.destroy();
        tip = this.add
          .text(
            x,
            Math.max(14, y),
            t,
            ST({
              fontSize: '12px',
              fontStyle: 'bold',
              color: '#ffffff',
              backgroundColor: '#2a2044',
              padding: { x: 8, y: 4 }
            })
          )
          .setOrigin(0.5, 1)
          .setDepth(dep + 1);
        O.D.push(tip);
      },
      hide = () => {
        if (tip) {
          tip.destroy();
          tip = null;
        }
      };
    const add = (x, y, w, h, t) => {
      const z = this.add
        .zone(x, y, Math.max(26, w), Math.max(40, h))
        .setDepth(dep)
        .setInteractive({ useHandCursor: true });
      O.D.push(z);
      const ty = y - Math.max(40, h) / 2 - 2;
      z.on('pointerover', () => show(t, x, ty));
      z.on('pointerout', hide);
      z.on('pointerdown', () => show(t, x, ty));
    };
    for (const o of O.D.slice())
      if (o.type === 'Image' && o.texture && NM[o.texture.key])
        add(o.x, o.y, o.displayWidth + 6, o.displayHeight + 6, NM[o.texture.key]);
    if (!O.pg) add(650 + 48, 116, 22, 18, '공허 정수');
  }
  // ===================== v143 제목 화면 · 설정 · 기록 =====================
  ttlOpen() {
    if (this.ttO) return;
    this.paused = true;
    this.physics.pause();
    if (this.pl) this.pl.setVelocity(0, 0);
    if (this.hint) {
      this.hint.destroy();
      this.hint = null;
    }
    const O = (this.ttO = []),
      A = o => {
        O.push(o);
        return o;
      },
      D = 340,
      sv = this.loadSave();
    VPS.setDuck(1);
    this.hudVis(false);
    A(this.add.rectangle(400, 180, 800, 360, 0x06030c, 0.78).setDepth(D).setInteractive());
    // 아래·위 어둡게 + 가운데 공허 빛
    const g = A(this.add.graphics().setDepth(D + 0.1));
    g.fillGradientStyle(0x06030c, 0x06030c, 0x06030c, 0x06030c, 1, 1, 0, 0);
    g.fillRect(0, 0, 800, 70);
    g.fillGradientStyle(0x06030c, 0x06030c, 0x06030c, 0x06030c, 0, 0, 1, 1);
    g.fillRect(0, 290, 800, 70);
    if (!this.textures.exists('ttlGlow')) {
      const ct = this.textures.createCanvas('ttlGlow', 256, 256),
        c = ct.getContext(),
        gr = c.createRadialGradient(128, 128, 0, 128, 128, 128);
      gr.addColorStop(0, 'rgba(150,90,255,.55)');
      gr.addColorStop(0.35, 'rgba(110,50,210,.28)');
      gr.addColorStop(0.7, 'rgba(70,25,150,.08)');
      gr.addColorStop(1, 'rgba(40,10,90,0)');
      c.fillStyle = gr;
      c.fillRect(0, 0, 256, 256);
      ct.refresh();
    }
    const glow = A(
      this.add
        .image(400, 124, 'ttlGlow')
        .setDisplaySize(720, 300)
        .setDepth(D + 0.15)
        .setBlendMode(Phaser.BlendModes.ADD)
    );
    this.tweens.add({
      targets: glow,
      alpha: { from: 0.75, to: 1 },
      duration: 2600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut'
    });
    // 떠다니는 공허 티끌
    for (let i = 0; i < 46; i++) {
      const x = Math.random() * 800,
        y = Math.random() * 360,
        c = A(
          this.add
            .circle(
              x,
              y,
              Math.random() < 0.2 ? 1.6 : 1,
              Math.random() < 0.3 ? 0xc9a2ff : 0x8a6ad0,
              0.2 + Math.random() * 0.5
            )
            .setDepth(D + 0.2)
        );
      this.tweens.add({
        targets: c,
        y: y - 40 - Math.random() * 60,
        x: x + (Math.random() - 0.5) * 30,
        alpha: 0,
        duration: 4000 + Math.random() * 5000,
        delay: Math.random() * 3000,
        repeat: -1,
        onRepeat: () => {
          c.y = 330 + Math.random() * 30;
          c.x = Math.random() * 800;
          c.alpha = 0.2 + Math.random() * 0.5;
        }
      });
    }
    // 제목
    const t1 = A(
      this.add
        .text(
          400,
          96,
          '공허 기생충',
          ST({ fontSize: '50px', fontStyle: 'bold', color: '#f1e8ff', stroke: '#2a1450', strokeThickness: 8 })
        )
        .setOrigin(0.5)
        .setDepth(D + 1)
        .setShadow(0, 0, '#a46cff', 18, true, true)
        .setAlpha(0)
    );
    this.tweens.add({ targets: t1, alpha: 1, y: 92, duration: 900, ease: 'Cubic.out' });
    const t2 = A(
      this.add
        .text(
          400,
          136,
          '먹고 · 변하고 · 살아남아라',
          ST({ fontSize: '13px', color: '#b9a6e0', letterSpacing: 4 })
        )
        .setOrigin(0.5)
        .setDepth(D + 1)
        .setAlpha(0)
    );
    this.tweens.add({ targets: t2, alpha: 1, delay: 500, duration: 900 });
    // 기생충: 마디마다 물결
    const wa = [];
    this.artWorm(
      o => {
        wa.push(o);
        O.push(o);
        return o;
      },
      446,
      192,
      { p: 0, c: 0, v: 0 },
      3.6,
      D + 0.9
    );
    wa.forEach((o, i) => {
      const y0 = o.y;
      o.setAlpha(0);
      this.tweens.add({ targets: o, alpha: 1, delay: 300, duration: 700 });
      this.tweens.add({
        targets: o,
        y: y0 - 4,
        duration: 900,
        delay: i * 120,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.inOut'
      });
    });
    // 단추
    const btn = (x, y, lb, o, fn) => {
      const b = A(
        this.add
          .text(
            x,
            y,
            lb,
            ST(
              Object.assign(
                {
                  fontSize: '16px',
                  fontStyle: 'bold',
                  color: '#12091f',
                  backgroundColor: '#a65cff',
                  padding: { x: 20, y: 10 }
                },
                o
              )
            )
          )
          .setOrigin(0.5)
          .setDepth(D + 2)
          .setInteractive({ useHandCursor: true })
      );
      this.tapPad(b);
      b.on('pointerover', () => b.setScale(1.05));
      b.on('pointerout', () => b.setScale(1));
      b.on('pointerdown', () => {
        VPS.unlock();
        VPS.sfx('ui');
        this.time.delayedCall(10, fn);
      });
      return b;
    };
    const go0 = () => {
        this.ttlClose();
        if (!vpSeen()) this.bsOpen(1);
      },
      go = () => {
        let asked = 0;
        try {
          asked = localStorage.getItem('vp_diff');
        } catch (e) {}
        if (asked || vpSeen()) return go0();
        this.diffAsk(go0);
      };
    this.ttMain = sv
      ? () => {
          this.ttlClose();
          this.resume(sv);
        }
      : go;
    if (sv) {
      btn(325, 246, '이어하기 ▶', {}, this.ttMain);
      btn(490, 246, '새로 시작', { backgroundColor: '#8a80a8' }, () => {
        this.clearSave();
        go();
      });
      A(
        this.add
          .text(
            400,
            275,
            '지난 판 Lv.' + sv.plv + ' · ' + (sv.zi >= 3 ? '보스 앞' : sv.zi + '구역'),
            ST({ fontSize: '12px', color: '#a39bbd' })
          )
          .setOrigin(0.5)
          .setDepth(D + 1)
      );
    } else btn(400, 246, '시작하기 ▶', { fontSize: '18px', padding: { x: 30, y: 11 } }, go);
    if (VPS.ST.easy && !sv)
      A(
        this.add
          .text(400, 278, '난이도: 쉬움 (받는 피해 60%)', ST({ fontSize: '12px', color: '#9fe8c0' }))
          .setOrigin(0.5)
          .setDepth(D + 1)
      );
    const sb = {
      fontSize: '12px',
      color: '#ded4f5',
      backgroundColor: '#241c38',
      padding: { x: 0, y: 7 },
      fixedWidth: 92,
      align: 'center'
    };
    btn(244, 312, '게임 방법', sb, () => this.bsOpen(0));
    btn(348, 312, '도감', sb, () => this.dexOpen());
    btn(452, 312, '설정', sb, () => this.setOpen());
    btn(556, 312, '기록', sb, () => this.recList());
    // 오른쪽 위 전체 화면, 아래 판 수·최고 기록·버전
    O.push(this.fsBtn(782, 14, D + 2));
    let H = [];
    try {
      H = JSON.parse(localStorage.getItem('vp_rec') || '[]');
    } catch (e) {}
    if (H.length) {
      const best = H.reduce((a, r) => Math.max(a, r.t || 0), 0),
        end = H.filter(r => /엔딩/.test(r.e || '')).length;
      A(
        this.add
          .text(
            16,
            342,
            '지난 기록 ' +
              H.length +
              '판 · 엔딩 ' +
              end +
              '번 · 가장 오래 ' +
              Math.floor(best / 60) +
              ':' +
              String(best % 60).padStart(2, '0'),
            ST({ fontSize: '12px', color: '#a39bbd' })
          )
          .setOrigin(0, 0.5)
          .setDepth(D + 1)
      );
    }
    A(
      this.add
        .text(784, 342, window.VP_VER || '', ST({ fontSize: '12px', color: '#958cb2' }))
        .setOrigin(1, 0.5)
        .setDepth(D + 1)
    );
    this.ttK = e => {
      if (!this.ttO || this.setO || this.bsO || this.rlO || this.dxO || this.dfO) return;
      if (e.key == 'Enter' || e.key == ' ') {
        VPS.unlock();
        this.ttMain();
      }
    };
    this.input.keyboard.on('keydown', this.ttK);
  }
  // 제목 화면 닫기
  ttlClose() {
    if (!this.ttO) return;
    this.ttO.forEach(o => {
      if (o.scene) o.destroy();
    });
    this.ttO = null;
    if (this.ttK) this.input.keyboard.off('keydown', this.ttK);
    this.hudVis(true);
    this.paused = false;
    this.physics.resume();
    this.t0 = this.time.now;
  }
  // 마지막으로 쓴 입력 방식: 'kb' · 'touch' · 'pad' (boot.js·VPPAD가 window.__vpIn에 기록)
  inMode() {
    return window.__vpIn || (this.sys.game.device.input.touch ? 'touch' : 'kb');
  }
  // 버튼 모양은 그대로 두고 누르는 범위만 최소 h×w px로 넓힘(터치 40px 기준)
  tapPad(o, h = 40, w = 0) {
    if (!o || !o.input) return o;
    const W = Math.max(o.width, w),
      H = Math.max(o.height, h);
    o.input.hitArea.setTo((o.width - W) / 2, (o.height - H) / 2, W, H);
    o.input.customHitArea = true;
    return o;
  }
  // 확인 창(되돌릴 수 없는 동작 전에): 막·판·질문·설명·[아니오][예]. Enter = 예, Esc = 아니오. 닫으면 o를 모두 지움.
  // yesPri: 1 = 실행 단추가 주 단추(보라), 0 = 실행이 위험한 쪽(어두운 장미색). 닫힌 직후 0.2초는 askT로 아래 창의 터치를 막음
  askBox(dep, q, sub, yes, no, onYes, onNo, yesPri) {
    const o = [],
      A = x => (o.push(x), x),
      box = { o, t: Date.now() },
      KB = this.input.keyboard,
      close = () => {
        if (box.dead) return;
        box.dead = 1;
        o.forEach(x => x.scene && x.destroy());
        KB.off('keydown-ENTER', kYes);
        KB.off('keydown-ESC', kNo);
        this.askT = Date.now();
        if (this.askO === box) this.askO = null;
      },
      // 키보드: Enter = 실행, Esc = 취소(창이 뜬 지 0.25초 안의 Enter는 무시해 연타로 바로 확정되지 않게)
      kYes = () => {
        if (box.dead || Date.now() - box.t < 250) return;
        close();
        onYes && onYes();
      },
      kNo = () => {
        if (box.dead) return;
        close();
        onNo && onNo();
      };
    box.close = close;
    box.yes = kYes;
    box.no = kNo;
    this.askO = box;
    KB.on('keydown-ENTER', kYes);
    KB.on('keydown-ESC', kNo);
    A(this.add.rectangle(400, 180, 800, 360, 0x05030a, 0.8).setDepth(dep).setInteractive());
    const g = A(this.add.graphics().setDepth(dep + 0.1));
    g.fillStyle(0x16102a, 1).fillRoundedRect(220, 104, 360, 152, 12);
    g.lineStyle(2, 0x7a5ab4, 1).strokeRoundedRect(220, 104, 360, 152, 12);
    A(this.add.text(400, 132, q, ST({ fontSize: '16px', fontStyle: 'bold' })).setOrigin(0.5).setDepth(dep + 1));
    A(
      this.add
        .text(400, 162, sub, ST({ fontSize: '12px', color: '#c9c0de', align: 'center', wordWrap: { width: 320 } }))
        .setOrigin(0.5)
        .setDepth(dep + 1)
    );
    const bt = (x, lb, pri, fn, dz) =>
      this.tapPad(
        A(
          this.add
            .text(
              x,
              222,
              lb,
              ST({
                fontSize: '14px',
                fontStyle: 'bold',
                color: pri ? '#12091f' : dz ? '#ff9fb2' : '#ece6f7',
                backgroundColor: pri ? '#a65cff' : dz ? '#3a1a26' : '#3a2f57',
                padding: { x: 18, y: 9 },
                fixedWidth: 150,
                align: 'center'
              })
            )
            .setOrigin(0.5)
            .setDepth(dep + 1)
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => {
              if (box.dead) return;
              VPS.sfx('ui');
              close();
              fn && fn();
            })
        )
      );
    bt(315, no, !yesPri, onNo);
    bt(485, yes, !!yesPri, onYes, !yesPri);
    return box;
  }
  // 설정 창
  setOpen() {
    if (this.setO) return;
    const O = (this.setO = []),
      A = o => {
        O.push(o);
        return o;
      },
      D = 380,
      ST2 = VPS.ST;
    A(this.add.rectangle(400, 180, 800, 360, 0x05030a, 0.7).setDepth(D).setInteractive());
    const g = A(this.add.graphics().setDepth(D + 0.1));
    g.fillStyle(0x16102a, 0.98).fillRoundedRect(180, 10, 440, 340, 14);
    g.lineStyle(2, 0x7a5ab4, 1).strokeRoundedRect(180, 10, 440, 340, 14);
    // 줄 간격 40px: 버튼마다 누르는 범위 40px가 위아래 줄과 겹치지 않게
    const Y = [70, 110, 150, 190, 230, 270, 310];
    A(
      this.add
        .text(400, 32, '설정', ST({ fontSize: '20px', fontStyle: 'bold' }))
        .setOrigin(0.5)
        .setDepth(D + 1)
    );
    const lab = (y, t) =>
      A(
        this.add
          .text(206, y, t, ST({ fontSize: '13px', color: '#d9cff0' }))
          .setOrigin(0, 0.5)
          .setDepth(D + 1)
      );
    const pill = (x, y, t, on, fn, w) => {
      const b = A(
        this.add
          .text(
            x,
            y,
            t,
            ST({
              fontSize: w == 22 ? '15px' : '12px',
              fontStyle: 'bold',
              color: on ? '#12091f' : '#cfc5e8',
              backgroundColor: on ? '#a65cff' : '#2a2342',
              padding: { x: 10, y: 7 },
              fixedWidth: w || 0,
              align: 'center'
            })
          )
          .setOrigin(0.5)
          .setDepth(D + 2)
          .setInteractive({ useHandCursor: true })
      );
      this.tapPad(b, 40, w == 22 ? 40 : 0);
      b.on('pointerdown', () => {
        fn();
        VPS.sfx('ui');
        this.time.delayedCall(10, () => {
          this.setClose();
          this.setOpen();
        });
      });
      return b;
    };
    const bar = (y, key) => {
      const x0 = 330,
        w = 200,
        v = ST2[key];
      g.fillStyle(0x2a2342, 1).fillRoundedRect(x0, y - 5, w, 10, 5);
      g.fillStyle(0xa65cff, 1).fillRoundedRect(x0, y - 5, Math.max(10, w * v), 10, 5);
      const z = A(
        this.add
          .zone(x0 + w / 2, y, w, 40)
          .setDepth(D + 2)
          .setInteractive()
      );
      z.on('pointerdown', P => {
        const px = P.x / VZ;
        ST2[key] = Math.round(Math.max(0, Math.min(1, (px - x0) / w)) * 10) / 10;
        ST2.mute = 0;
        VPS.save();
        VPS.apply();
        VPS.sfx(key == 's' ? 'hit' : 'ui');
        this.time.delayedCall(10, () => {
          this.setClose();
          this.setOpen();
        });
      });
      pill(
        x0 - 20,
        y,
        '−',
        0,
        () => {
          ST2[key] = Math.max(0, Math.round(ST2[key] * 10 - 1) / 10);
          ST2.mute = 0;
          VPS.save();
          VPS.apply();
        },
        22
      );
      pill(
        x0 + w + 22,
        y,
        '+',
        0,
        () => {
          ST2[key] = Math.min(1, Math.round(ST2[key] * 10 + 1) / 10);
          ST2.mute = 0;
          VPS.save();
          VPS.apply();
        },
        22
      );
      A(
        this.add
          .text(x0 + w + 52, y, Math.round(v * 100) + '%', ST({ fontSize: '12px', color: '#a99fc2' }))
          .setOrigin(0, 0.5)
          .setDepth(D + 1)
      );
    };
    lab(Y[0], '배경음');
    bar(Y[0], 'm');
    lab(Y[1], '효과음');
    bar(Y[1], 's');
    lab(Y[2], '소리');
    pill(
      360,
      Y[2],
      '켬',
      !ST2.mute,
      () => {
        ST2.mute = 0;
        VPS.save();
        VPS.apply();
      },
      60
    );
    pill(
      432,
      Y[2],
      '끔',
      !!ST2.mute,
      () => {
        ST2.mute = 1;
        VPS.save();
        VPS.apply();
      },
      60
    );
    lab(Y[3], '화면 흔들림');
    const sk = ST2.shk || 0;
    [
      ['켬', 0],
      ['약하게', 1],
      ['끔', 2]
    ].forEach(([t, v], i) =>
      pill(
        360 + i * 72,
        Y[3],
        t,
        sk == v,
        () => {
          ST2.shk = v;
          VPS.save();
        },
        60
      )
    );
    let q = 'auto';
    try {
      q = localStorage.getItem('vp_q') || 'auto';
    } catch (e) {}
    lab(Y[4], '화질');
    [
      ['선명하게', 'auto'],
      ['가볍게', 'lo']
    ].forEach(([t, v], i) =>
      pill(
        372 + i * 96,
        Y[4],
        t,
        q == v,
        () => {
          try {
            localStorage.setItem('vp_q', v);
          } catch (e) {}
        },
        84
      )
    );
    lab(Y[5], '진동');
    const vb = ST2.vib !== 0;
    pill(
      360,
      Y[5],
      '켬',
      vb,
      () => {
        ST2.vib = 1;
        VPS.save();
        VPPAD.buzz(30, 0.5);
      },
      60
    );
    pill(
      432,
      Y[5],
      '끔',
      !vb,
      () => {
        ST2.vib = 0;
        VPS.save();
      },
      60
    );
    lab(Y[6], '난이도');
    pill(
      360,
      Y[6],
      '보통',
      !ST2.easy,
      () => {
        ST2.easy = 0;
        VPS.save();
        if (this.lin && this.recalc) this.recalc();
      },
      60
    );
    pill(
      432,
      Y[6],
      '쉬움',
      !!ST2.easy,
      () => {
        ST2.easy = 1;
        VPS.save();
        if (this.lin && this.recalc) this.recalc();
      },
      60
    );
    A(
      this.add
        .text(474, Y[6], '받는 피해 60%', ST({ fontSize: '12px', color: '#a99fc2' }))
        .setOrigin(0, 0.5)
        .setDepth(D + 1)
    );
    A(
      this.add
        .text(
          400,
          336,
          '공허 기생충 ' +
            (window.VP_VER || '') +
            ' · 비상업 연습 작품 · 엔진 Phaser 3 (MIT) · 게임패드 지원',
          ST({ fontSize: '12px', color: '#958cb2' })
        )
        .setOrigin(0.5)
        .setDepth(D + 1)
    );
    A(
      this.add
        .text(
          560,
          Y[4],
          q == (window.__vpQ0 || 'auto') ? '' : '다시 켜면 적용',
          ST({ fontSize: '12px', color: '#ffd27a' })
        )
        .setOrigin(0, 0.5)
        .setDepth(D + 1)
    );
    const cb = A(
      this.add
        .text(
          574,
          30,
          '닫기 ✕',
          ST({
            fontSize: '13px',
            fontStyle: 'bold',
            color: '#ece6f7',
            backgroundColor: '#3a2f57',
            padding: { x: 12, y: 7 }
          })
        )
        .setOrigin(0.5)
        .setDepth(D + 2)
        .setInteractive({ useHandCursor: true })
    );
    this.tapPad(cb, 40, 40);
    cb.on('pointerdown', () => {
      VPS.sfx('ui');
      this.time.delayedCall(10, () => this.setClose());
    });
    this.setK = e => {
      if (e.key == 'Escape' && this.setO) {
        this.setClose();
      }
    };
    this.input.keyboard.on('keydown', this.setK);
  }
  // 설정 창 닫기
  setClose() {
    if (!this.setO) return;
    this.setO.forEach(o => {
      if (o.scene) o.destroy();
    });
    this.setO = null;
    if (this.setK) this.input.keyboard.off('keydown', this.setK);
  }
  // 기록 목록
  recList() {
    if (this.rlO) return;
    const O = (this.rlO = []),
      A = o => {
        O.push(o);
        return o;
      },
      D = 380;
    let H = [];
    try {
      H = JSON.parse(localStorage.getItem('vp_rec') || '[]');
    } catch (e) {}
    A(this.add.rectangle(400, 180, 800, 360, 0x05030a, 0.7).setDepth(D).setInteractive());
    const g = A(this.add.graphics().setDepth(D + 0.1));
    g.fillStyle(0x16102a, 0.98).fillRoundedRect(110, 30, 580, 300, 14);
    g.lineStyle(2, 0x7a5ab4, 1).strokeRoundedRect(110, 30, 580, 300, 14);
    A(
      this.add
        .text(400, 54, '지난 기록', ST({ fontSize: '20px', fontStyle: 'bold' }))
        .setOrigin(0.5)
        .setDepth(D + 1)
    );
    const mm = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    if (!H.length)
      A(
        this.add
          .text(
            400,
            170,
            '아직 끝낸 판이 없다 — 첫 판을 시작해 보자',
            ST({ fontSize: '13px', color: '#a99fc2' })
          )
          .setOrigin(0.5)
          .setDepth(D + 1)
      );
    H.slice(0, 8).forEach((r, i) => {
      const y = 88 + i * 26,
        d = new Date(r.d || 0);
      g.fillStyle(i % 2 ? 0x1d1633 : 0x221a3c, 1).fillRoundedRect(130, y - 11, 540, 22, 5);
      A(
        this.add
          .text(142, y, d.getMonth() + 1 + '/' + d.getDate(), ST({ fontSize: '12px', color: '#a39bbd' }))
          .setOrigin(0, 0.5)
          .setDepth(D + 1)
      );
      A(
        this.add
          .text(
            186,
            y,
            '「' + (r.ep || '?') + '」',
            ST({ fontSize: '12px', fontStyle: 'bold', color: /엔딩/.test(r.e || '') ? '#ffd27a' : '#e3d9f7' })
          )
          .setOrigin(0, 0.5)
          .setDepth(D + 1)
      );
      A(
        this.add
          .text(
            360,
            y,
            (r.e || '').replace(/\s+/g, ' ').slice(0, 22),
            ST({ fontSize: '12px', color: '#a99fc2' })
          )
          .setOrigin(0, 0.5)
          .setDepth(D + 1)
      );
      A(
        this.add
          .text(
            658,
            y,
            (r.easy ? '쉬움 · ' : '') + 'Lv.' + (r.lv || 1) + ' · ' + mm(r.t || 0),
            ST({ fontSize: '12px', color: '#c8bfe0' })
          )
          .setOrigin(1, 0.5)
          .setDepth(D + 1)
      );
    });
    const cb = A(
      this.add
        .text(
          400,
          306,
          '닫기',
          ST({
            fontSize: '14px',
            fontStyle: 'bold',
            color: '#12091f',
            backgroundColor: '#a65cff',
            padding: { x: 26, y: 7 }
          })
        )
        .setOrigin(0.5)
        .setDepth(D + 2)
        .setInteractive({ useHandCursor: true })
    );
    cb.on('pointerdown', () => {
      VPS.sfx('ui');
      this.time.delayedCall(10, () => {
        O.forEach(o => {
          if (o.scene) o.destroy();
        });
        this.rlO = null;
      });
    });
  }

  // 설정 버튼
  setBtn(x, y, dp) {
    const b = this.add
      .text(
        x,
        y,
        '설정',
        ST({
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#ece6f7',
          backgroundColor: '#2a2342',
          padding: { x: 10, y: 6 }
        })
      )
      .setOrigin(1, 0)
      .setDepth(dp)
      .setInteractive();
    this.tapPad(b);
    b.on('pointerup', () => {
      VPS.sfx('ui');
      this.setOpen();
    });
    return b;
  }
  // v151: 처음 한 번 난이도 고르기
  diffAsk(done) {
    if (this.dfO) return;
    const O = (this.dfO = []),
      A = o => {
        O.push(o);
        return o;
      },
      D = 390;
    A(this.add.rectangle(400, 180, 800, 360, 0x05030a, 0.82).setDepth(D).setInteractive());
    const g = A(this.add.graphics().setDepth(D + 0.1));
    g.fillStyle(0x16102a, 0.98).fillRoundedRect(170, 58, 460, 244, 14);
    g.lineStyle(2, 0x7a5ab4, 1).strokeRoundedRect(170, 58, 460, 244, 14);
    A(
      this.add
        .text(400, 88, '난이도를 고르세요', ST({ fontSize: '20px', fontStyle: 'bold' }))
        .setOrigin(0.5)
        .setDepth(D + 1)
    );
    A(
      this.add
        .text(400, 114, '나중에 설정에서 언제든 바꿀 수 있다', ST({ fontSize: '12px', color: '#a99fc2' }))
        .setOrigin(0.5)
        .setDepth(D + 1)
    );
    const pick = e => {
      VPS.ST.easy = e ? 1 : 0;
      VPS.save();
      try {
        localStorage.setItem('vp_diff', '1');
      } catch (_) {}
      VPS.sfx('ui');
      O.forEach(o => {
        if (o.scene) o.destroy();
      });
      this.dfO = null;
      this.time.delayedCall(10, done);
    };
    const card = (x, t, sub, col, e) => {
      const b = A(
        this.add
          .text(
            x,
            180,
            t,
            ST({
              fontSize: '18px',
              fontStyle: 'bold',
              color: '#12091f',
              backgroundColor: col,
              padding: { x: 0, y: 12 },
              fixedWidth: 170,
              align: 'center'
            })
          )
          .setOrigin(0.5)
          .setDepth(D + 2)
          .setInteractive({ useHandCursor: true })
      );
      b.on('pointerdown', () => pick(e));
      A(
        this.add
          .text(x, 226, sub, ST({ fontSize: '12px', color: '#c8bfe0', align: 'center', lineSpacing: 3 }))
          .setOrigin(0.5, 0)
          .setDepth(D + 1)
      );
      return b;
    };
    card(305, '쉬움', '처음이라면 추천\n받는 피해 60%', '#7be0a8', 1);
    card(495, '보통', '몬스터와 보스를\n제대로 상대하고 싶다면', '#a65cff', 0);
    this.dfPick = pick;
  }
  // 일시정지 켜기/끄기(창)
  pz() {
    if (this.over || this.molt || this.tr || this.treeO || this.cine || this.bsO) return;
    this.paused = !this.paused;
    if (this.paused) {
      if (this.hint) {
        this.hint.destroy();
        this.hint = null;
      }
      this.physics.pause();
      this.tweens.pauseAll();
      this.time.paused = true;
      const o = [];
      this.hudVis(false);
      o.push(this.add.rectangle(400, 180, 800, 360, 0x0d0818, 0.97).setDepth(300).setInteractive());
      o.push(
        this.add
          .text(400, 62, '일시정지', ST({ fontSize: '26px', fontStyle: 'bold' }))
          .setOrigin(0.5)
          .setDepth(301)
      );
      const tm = Math.round((this.time.now - this.t0) / 1000);
      o.push(
        this.add
          .text(
            400,
            94,
            this.zi +
              '구역  ·  생존 ' +
              Math.floor(tm / 60) +
              ':' +
              String(tm % 60).padStart(2, '0') +
              '  ·  Lv.' +
              this.plv +
              '  ·  탈피 ' +
              this.molts +
              '회  ·  방 ' +
              this.lv.rooms.filter(r => r.seen).length +
              ' / 16',
            ST({ fontSize: '13px', color: '#a99fc2' })
          )
          .setOrigin(0.5)
          .setDepth(301)
      );
      const b1 = this.add
        .text(
          310,
          140,
          '계속하기',
          ST({
            fontSize: '17px',
            color: '#12091f',
            fontStyle: 'bold',
            backgroundColor: '#a65cff',
            padding: { x: 22, y: 11 }
          })
        )
        .setOrigin(0.5)
        .setDepth(301)
        .setInteractive()
        .on('pointerdown', () => this.pz());
      // 처음부터: 왼쪽 아래 구석에 작게(장미색 글·1px 테두리), 누르면 확인 창(한 번 잘못 눌러서 판이 사라지지 않게)
      const b2 = this.add
        .text(
          62,
          326,
          '처음부터',
          ST({
            fontSize: '13px',
            color: '#e7a0b0',
            padding: { x: 14, y: 7 }
          })
        )
        .setOrigin(0.5)
        .setDepth(301)
        .setInteractive()
        .on('pointerdown', () => {
          const bx = this.askBox(
            320,
            '처음부터 다시 할까?',
            '지금 판의 진행은 사라진다',
            '처음부터',
            '계속하기',
            () => {
              this.paused = false;
              this.time.paused = false;
              this.scene.restart();
            },
            null,
            0
          );
          o.push(...bx.o);
        });
      this.tapPad(b2);
      o.push(
        this.add
          .graphics()
          .setDepth(301)
          .lineStyle(1, 0x6a4a5a, 1)
          .strokeRect(b2.x - b2.width / 2, b2.y - b2.height / 2, b2.width, b2.height)
      );
      const b3 = this.add
        .text(
          480,
          140,
          '게임 설명 ?',
          ST({
            fontSize: '17px',
            color: '#ece6f7',
            fontStyle: 'bold',
            backgroundColor: '#3a2f57',
            padding: { x: 22, y: 11 }
          })
        )
        .setOrigin(0.5)
        .setDepth(301)
        .setInteractive()
        .on('pointerdown', () => this.helpOpen());
      // 개발용 '코드'(보스 바로 플레이) 버튼은 window.__vpDev일 때만 만든다(출시본에는 없음)
      const b4 =
        window.__vpDev &&
        this.add
          .text(
            18,
            14,
            '⌨ 코드',
            ST({
              fontSize: '13px',
              fontStyle: 'bold',
              color: '#ffe9a8',
              backgroundColor: '#2a2342',
              padding: { x: 10, y: 6 }
            })
          )
          .setOrigin(0, 0)
          .setDepth(301)
          .setInteractive()
          .on('pointerdown', () => this.codeOpen());
      o.push(b1, b2, b3, this.fsBtn(782, 14, 301), this.setBtn(782, 58, 301));
      if (b4) o.push(b4);
      {
        const g = this.add.graphics().setDepth(301);
        o.push(g);
        const row = (y, items) => {
          let x = 400 - items.reduce((a, it) => a + it[2], 0) / 2;
          for (const [c, lb, w, sz] of items) {
            g.fillStyle(c, 1).fillRect(x, y - (sz || 12) / 2, sz || 12, sz || 12);
            o.push(
              this.add
                .text(x + (sz || 12) + 5, y, lb, ST({ fontSize: '12px', color: '#c9c0de' }))
                .setOrigin(0, 0.5)
                .setDepth(301)
            );
            x += w;
          }
        };
        o.push(
          this.add
            .text(400, 190, '지도 보는 법', ST({ fontSize: '12px', color: '#a39bbd', fontStyle: 'bold' }))
            .setOrigin(0.5)
            .setDepth(301)
        );
        row(214, [
          [0xece6f7, '지금 있는 방', 100],
          [0xa65cff, '가 본 방', 82],
          [0x3a2f57, '안 가 본 방', 94],
          [0xe0a84a, '출구', 58]
        ]);
        row(238, [
          [TR.haven[1], '둥지', 54, 7],
          [TR.brood[1], '번식지', 64, 7],
          [TR.mine[1], '광맥', 54, 7],
          [TR.swamp[1], '독 늪', 58, 7],
          [TR.flow[1], '소용돌이', 74, 7],
          ...(this.zi > 1
            ? [
                [TR.coral[1], '산호 숲', 70, 7],
                [TR.watch[1], '감시탑', 62, 7]
              ]
            : [[TR.lair[1], '포식자 둥지', 90, 7]]),
          [TR.dark[1], '암흑', 52, 7]
        ]);
        row(262, [
          [0x8a7ab0, '동굴 통로', 84, 6],
          [0xa07850, '땅울음 굴', 96, 6],
          [0xc070ff, '공허 균열', 86, 6]
        ]);
      }
      o.push(
        this.add
          .text(
            446,
            322,
            {
              touch: '조이스틱: 이동 (반만 밀면 살금살금)  ·  위 버튼 = 공격, 아래 버튼 누르고 있기 = 섭취',
              pad: '스틱: 이동  ·  LB: 살금살금  ·  A: 공격  ·  X: 섭취  ·  Y: 특수 스킬  ·  B: 대시  ·  RB: 탈피  ·  START: 일시정지',
              kb: '방향키: 이동  ·  Shift: 살금살금  ·  Q: 공격  ·  W: 섭취  ·  E: 특수 스킬  ·  R: 대시  ·  F: 탈피  ·  P·Esc: 일시정지'
            }[this.inMode()],
            ST({ fontSize: '12px', color: '#a39bbd' })
          )
          .setOrigin(0.5)
          .setDepth(301)
      );
      this.pzo = o;
    } else {
      this.physics.resume();
      this.tweens.resumeAll();
      this.time.paused = false;
      this.hudVis(true);
      (this.pzo || []).forEach(x => x.destroy());
      this.pzo = null;
      this.hpO = null;
      this.cdO = null;
    }
  }
