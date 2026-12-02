// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 첫 설명 슬라이드·게임 설명·코드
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
