// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 제목 화면·설정·기록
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
      ['선명하게', 'hi'],
      ['균형', 'auto'],
      ['절약', 'lo']
    ].forEach(([t, v], i) =>
      pill(
        356 + i * 68,
        Y[4],
        t,
        q == v,
        () => {
          try {
            localStorage.setItem('vp_q', v);
          } catch (e) {}
        },
        64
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
          532,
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
      // 진단 한 줄(IMP-01): 폰에서 발열·끊김을 말할 때 숫자를 바로 읽을 수 있게(화질·실제 화면 크기·프레임)
      o.push(
        this.add
          .text(
            792,
            352,
            '화질 ' +
              ({ hi: '선명하게', lo: '절약' }[window.__vpQ0] || '균형') +
              '  ·  ' +
              this.game.canvas.width +
              '×' +
              this.game.canvas.height +
              '  ·  ' +
              (window.__vpFrps == null ? '?' : window.__vpFrps) +
              'fps',
            ST({ fontSize: '12px', color: '#958cb2' })
          )
          .setOrigin(1, 1)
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

