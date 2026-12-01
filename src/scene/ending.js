// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // 엔딩(최종 보스 처치 후 선택·연출)
  ending(sub, pt) {
    this.over = true;
    this.pl.setVelocity(0, 0);
    this.pl.anims.stop();
    const tm = Math.round((this.time.now - this.t0) / 1000),
      stat =
        '생존 ' +
        Math.floor(tm / 60) +
        ':' +
        String(tm % 60).padStart(2, '0') +
        '  ·  Lv.' +
        this.plv +
        '  ·  탈피 ' +
        this.molts +
        '회  ·  처치 ' +
        (this.kc || 0);
    const O = [],
      A = o => {
        O.push(o);
        return o;
      };
    this.hudVis(false);
    A(this.add.rectangle(400, 180, 800, 360, 0x07040e, pt ? 0.32 : 0.97).setDepth(200));
    A(
      this.add
        .text(
          400,
          pt ? 34 : 70,
          pt == 2 ? '어둠 한가운데 빛 한 점이 남았다' : '틈 너머에서 바깥의 빛이 새어 든다',
          ST({
            fontSize: '22px',
            fontStyle: 'bold',
            backgroundColor: pt ? '#0b0716' : undefined,
            padding: pt ? { x: 12, y: 4 } : undefined
          })
        )
        .setOrigin(0.5)
        .setDepth(201)
    );
    A(
      this.add
        .text(
          400,
          pt ? 332 : 102,
          sub || '공허를 걷는 자가 지키던 틈이 열렸다. 어디로 갈 것인가.',
          ST({
            fontSize: '13px',
            color: '#c8bfe0',
            backgroundColor: pt ? '#0b0716' : undefined,
            padding: pt ? { x: 10, y: 4 } : undefined
          })
        )
        .setOrigin(0.5)
        .setDepth(201)
    );
    const fin = (t, body, wa) => {
      O.forEach(o => o.destroy());
      this.clearSave();
      this.recCard(t, body);
      // 밖으로: 남은 흰 빛이 기록 카드 위에서 0.25초 동안 걷힘
      if (wa) {
        const w = this.add.rectangle(400, 180, 800, 360, 0xfff1cc, wa).setDepth(260);
        this.tweens.add({ targets: w, alpha: 0, duration: 250, onComplete: () => w.destroy() });
      }
    };
    const bx = pt ? 622 : 530,
      R = this.endRift(bx, A);
    // 고르면 낮은 '웅'(1.5초) + 남는다 = 빛이 닫힘 · 밖으로 = 빛 한 점이 틈으로 끌려가 빛 기둥이 오름, 1.5초 뒤 기록 카드
    let picked = 0;
    const B = [],
      pick = (stay, t, body) => {
      if (picked) return;
      picked = 1;
      // 고르지 않은 쪽 단추·설명은 흐리게
      B[stay ? 1 : 0].forEach(o => o.setAlpha(0.3));
      VPS.sfx(stay ? 'endv' : 'endo');
      this.tweens.killTweensOf(R);
      const [gl, , th, sp, col] = R.list;
      if (stay) {
        // 빛 한 점이 먼저 닫히고(0.4초), 그 뒤 틈이 좁아지며 화면이 어두워짐
        this.tweens.add({ targets: [sp, th], alpha: 0, duration: 400 });
        this.tweens.add({ targets: R, alpha: 0, scaleX: 0.2, duration: 900, delay: 300, ease: 'Quad.easeIn' });
        const dk = A(this.add.rectangle(400, 180, 800, 360, 0x000000, 0).setDepth(200.8));
        this.tweens.add({ targets: dk, fillAlpha: 0.85, duration: 1400 });
        this.time.delayedCall(1500, () => fin(t, body));
      } else {
        // 빛 한 점이 실을 따라 틈 윗끝으로 끌려가고(0.35초) → 틈에서 흰 금색 기둥이 오르고 번짐이 부풀어 → 화면이 밝아졌다 걷힘
        this.tweens.killTweensOf(gl);
        R.setAlpha(1);
        sp.setAlpha(1);
        this.tweens.chain({
          targets: sp,
          tweens: [
            { x: -42, y: 250, duration: 270, ease: 'Quad.easeIn' },
            { x: 0, y: 244, duration: 80 }
          ]
        });
        this.tweens.add({ targets: col, scaleY: 1, alpha: 1, duration: 400, delay: 350, ease: 'Quad.easeOut' });
        this.tweens.add({ targets: gl, alpha: 1, scaleX: 1.6, scaleY: 2.2, y: -432, duration: 900, delay: 350, ease: 'Quad.easeIn' });
        const wl = A(this.add.rectangle(400, 180, 800, 360, 0xfff1cc, 0).setDepth(200.8));
        this.tweens.add({ targets: wl, fillAlpha: 0.9, duration: 200, delay: 900 });
        this.tweens.add({ targets: wl, fillAlpha: 0.5, duration: 400, delay: 1100 });
        this.time.delayedCall(1500, () => fin(t, body, 0.5));
      }
    };
    const btn = (x, lb, sub, col, fn) => {
      B.push([]);
      const P = B[B.length - 1];
      P.push(A(
        this.add
          .text(
            x,
            180,
            lb,
            ST({
              fontSize: '18px',
              fontStyle: 'bold',
              color: '#12091f',
              backgroundColor: col,
              padding: { x: 22, y: 12 }
            })
          )
          .setOrigin(0.5)
          .setDepth(201)
          .setInteractive()
          .on('pointerdown', fn)
      ));
      P.push(A(
        this.add
          .text(x, 222, sub, ST({ fontSize: '12px', color: '#a39bbd' }))
          .setOrigin(0.5)
          .setDepth(201)
      ));
    };
    btn(pt ? 178 : 270, '공허에 남는다', '이 몸은 이미 공허의 일부다', '#a65cff', () =>
      pick(1, '엔딩 Ⅰ — 공허에 남다', '기생충은 빛을 등지고 어둠으로 돌아갔다 · 공허는 또 하나의 포식자를 얻었다')
    );
    btn(bx, '밖으로 나간다', '아무도 모르는 바깥으로', '#e8d8ff', () =>
      pick(
        0,
        '엔딩 Ⅱ — 밖으로',
        '기생충은 빛 한 점을 지나 낯선 바깥으로 기어 나왔다 · 바깥은 아직 모른다, 공허가 무엇을 내보냈는지'
      )
    );
  }
  // 엔딩 선택: '밖으로' 단추 축 아래로 내려가는 픽셀 지그재그 틈 + 바닥의 낮은 계단식 번짐(ART-R09). 틈·번짐 묶음(컨테이너) 반환
  endRift(bx, A) {
    const C = A(this.add.container(bx, 0).setDepth(200.5)),
      g = this.add.graphics(),
      gl = this.add.graphics().setBlendMode(Phaser.BlendModes.ADD),
      COL = [0xb08cff, 0xcbb0ff, 0xe8d8ff, 0xfff1cc]; // 위 보라 → 아래 흰 금색(4단계, 매끈한 그라데이션 없음)
    C.add([gl, g]);
    // 번짐: 화면 아래 가장자리에 반쯤 잠긴 타원 3겹(겹친 가운데 α ≈ .45)
    [
      [150, 60, 0.1, 0x6a4aa8],
      [104, 40, 0.12, 0xb08cff],
      [60, 22, 0.18, 0xfff1cc]
    ].forEach(([w, h, a, c]) => gl.fillStyle(c, a).fillEllipse(0, 360, w, h));
    let rs = 9; // 늘 같은 모양이 나오도록 고정 난수
    const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647),
      seg = (x, y, y1, w0, dir) => {
        while (y < y1) {
          const h = 4 + Math.floor(rnd() * 5),
            nx = x + (2 + Math.floor(rnd() * 3)) * dir,
            k = Math.min(3, Math.floor(((y - 238) / 122) * 4)),
            w = w0 + (k >= 2 ? 1 : 0);
          g.fillStyle(COL[Math.max(0, k)], 1);
          for (let i = 0; i < h; i++) g.fillRect(Math.round(x + ((nx - x) * i) / h) - (w >> 1), y + i, w, 1);
          x = nx;
          y += h;
          dir = -dir;
          if (y1 > 300 && rnd() < 0.18 && C.br < 3) {
            C.br++;
            seg(x, y, y + 10 + Math.floor(rnd() * 8), 1, dir * 2);
          }
        }
      };
    C.br = 0;
    seg(0, 244, 360, 2, 1);
    // 가운데 빛 한 점(400,168)에서 틈 윗끝까지 1px 점선 실(4px 간격) — 같은 틈에서 나온 빛으로 읽히게
    // 단추 설명 글(y 222)을 가로지르지 않게 설명 아래(-42, 250)로 한 번 꺾음
    const th = this.add.graphics(),
      sx = 400 - bx,
      P = [
        [sx, 168],
        [-42, 250],
        [0, 244]
      ];
    th.fillStyle(0xb08cff, 0.5);
    for (let j = 0; j < 2; j++) {
      const [x0, y0] = P[j],
        [x1, y1] = P[j + 1],
        n = Math.floor(Math.hypot(x1 - x0, y1 - y0) / 4);
      for (let i = j ? 0 : 1; i < n; i++) th.fillRect(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), 1, 1);
    }
    // 밖으로를 고르면 실을 따라 끌려가는 빛 점(3×3), 틈에서 오르는 흰 금색 기둥(폭 12)
    const sp = this.add.rectangle(sx, 168, 3, 3, 0xfff1cc).setAlpha(0),
      col = this.add.rectangle(0, 360, 12, 116, 0xfff1cc, 0.85).setOrigin(0.5, 1).setScale(1, 0).setAlpha(0);
    C.add([th, sp, col]);
    th.setAlpha(0);
    this.tweens.add({ targets: th, alpha: 1, duration: 900, delay: 900 });
    C.setAlpha(0);
    this.tweens.add({ targets: C, alpha: 1, duration: 900, delay: 300 });
    this.tweens.add({ targets: gl, alpha: 0.8, duration: 1600, yoyo: true, repeat: -1, ease: 'Sine.easeInOut', delay: 1200 });
    return C;
  }
  // ===== v38: 엔딩 B — 진화 기록 카드 =====
  recEp() {
    const L = this.lin || { p: 0, c: 0, v: 0 },
      EP = {
        p: ['굶주린 턱', '허기의 사냥꾼', '허기의 군주'],
        c: ['결정 껍질', '수정 갑주', '공명하는 껍질'],
        v: ['틈을 엿보는 자', '공허의 눈', '틈을 걷는 자']
      };
    const mx = Math.max(L.p, L.c, L.v);
    if (!mx) return '이름 없는 기생충';
    const top = ['p', 'c', 'v'].filter(k => L[k] == mx);
    if (top.length > 1) return '뒤섞인 ' + (mx >= 2 ? '포식자' : '기생충');
    return EP[top[0]][mx - 1];
  }
  // 진화 기록 카드(별명·탈피 순서·보스 기록·지난 기록)
  recCard(title, body) {
    const R = this.rec || { m: [] },
      tm = Math.round((this.time.now - this.t0) / 1000),
      mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'),
      O = [],
      A = o => {
        O.push(o);
        return o;
      },
      D = 210,
      LC = { p: 0xff7a9a, c: 0x9fd8ff, v: 0xc98bff },
      LT = { p: '포', c: '갑', v: '공' };
    const ep = this.recEp(),
      cam = this.cameras.main;
    A(this.add.rectangle(400, 180, 800, 360, 0x07040e, 0.78).setDepth(D));
    const g = A(this.add.graphics().setDepth(D + 1));
    g.fillStyle(0x16102a, 0.97).fillRoundedRect(20, 14, 760, 332, 14);
    g.lineStyle(2, 0x7a5ab4, 1).strokeRoundedRect(20, 14, 760, 332, 14);
    A(this.add.text(40, 26, title, ST({ fontSize: '13px', color: '#c8bfe0' })).setDepth(D + 2));
    const et = A(
      this.add
        .text(40, 44, '「' + ep + '」', ST({ fontSize: '28px', fontStyle: 'bold', color: '#ffe078' }))
        .setDepth(D + 2)
    );
    A(
      this.add
        .text(40, 84, body || '', ST({ fontSize: '12px', color: '#a99fc2', wordWrap: { width: 720 } }))
        .setDepth(D + 2)
    );
    // 최종 모습
    g.fillStyle(0x0c0818, 1).fillRoundedRect(40, 108, 190, 194, 10);
    g.lineStyle(1, 0x5a4690, 1).strokeRoundedRect(40, 108, 190, 194, 10);
    const wc = this.add.container(135, 196).setDepth(D + 2);
    A(wc);
    const keys = [this.hd.texture.key, ...this.sg.map(o => o.texture.key)],
      sc = 1.7;
    for (let i = keys.length - 1; i >= 0; i--) {
      const o = this.add
        .image(46 - i * 22, Math.sin(i * 1.1) * 6, keys[i])
        .setScale(sc)
        .setRotation(Math.cos(i * 1.1) * 0.18);
      wc.add(o);
    }
    this.tweens.add({
      targets: wc,
      y: { from: 200, to: 192 },
      duration: 1400,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut'
    });
    const ring = A(
      this.add
        .ellipse(135, 214, 150, 34)
        .setStrokeStyle(1.5, 0xb07aff, 0.5)
        .setDepth(D + 1.5)
    );
    this.tweens.add({ targets: ring, alpha: { from: 0.3, to: 0.9 }, duration: 900, yoyo: true, repeat: -1 });
    A(
      this.add
        .text(135, 286, '최종 모습 · Lv.' + this.plv, ST({ fontSize: '12px', color: '#c8bfe0' }))
        .setOrigin(0.5)
        .setDepth(D + 2)
    );
    // 진화 기록 (탈피 순서)
    A(this.add.text(256, 108, '진화 기록', ST({ fontSize: '14px', fontStyle: 'bold' })).setDepth(D + 2));
    const M = R.m.slice(0, 5),
      x0 = 284,
      dx = M.length > 1 ? Math.min(112, 440 / (M.length - 1)) : 0;
    if (!M.length)
      A(
        this.add.text(256, 140, '탈피하지 않았다', ST({ fontSize: '12px', color: '#a39bbd' })).setDepth(D + 2)
      );
    M.forEach(([k, nm, t], i) => {
      const x = x0 + i * dx;
      if (i < M.length - 1) g.lineStyle(2, 0x4a3a70, 1).lineBetween(x + 14, 148, x + dx - 14, 148);
      const c = A(
          this.add
            .circle(x, 148, 13, LC[k])
            .setDepth(D + 2)
            .setScale(0)
        ),
        lt = A(
          this.add
            .text(x, 148, LT[k], ST({ fontSize: '12px', fontStyle: 'bold', color: '#140a20' }))
            .setOrigin(0.5)
            .setDepth(D + 3)
            .setAlpha(0)
        ),
        n = A(
          this.add
            .text(x, 168, nm, ST({ fontSize: '12px' }))
            .setOrigin(0.5, 0)
            .setDepth(D + 2)
            .setAlpha(0)
        ),
        tt = A(
          this.add
            .text(x, 184, mmss(t), ST({ fontSize: '12px', color: '#a99fc2' }))
            .setOrigin(0.5, 0)
            .setDepth(D + 2)
            .setAlpha(0)
        );
      this.tweens.add({ targets: c, scale: 1, delay: 400 + i * 260, duration: 280, ease: 'Back.out' });
      this.tweens.add({ targets: [lt, n, tt], alpha: 1, delay: 520 + i * 260, duration: 300 });
    });
    // 쓰러뜨린 것
    A(this.add.text(256, 212, '쓰러뜨린 것', ST({ fontSize: '14px', fontStyle: 'bold' })).setDepth(D + 2));
    const B = [];
    if (R.mb && R.mb.dt != null) B.push(['★ ' + R.mb.nm, mmss(R.mb.dt)]);
    B.push(['★ 한 몸의 무리', R.swT != null ? mmss(R.swT) : '—']);
    B.forEach(([a, b], i) => {
      const x = 256 + i * 258;
      g.fillStyle(0x2a1d46, 1).fillRoundedRect(x, 236, 244, 30, 8);
      A(
        this.add
          .text(x + 10, 243, a, ST({ fontSize: '12px', fontStyle: 'bold', color: '#ffe078' }))
          .setDepth(D + 2)
      );
      A(
        this.add
          .text(x + 234, 244, b, ST({ fontSize: '12px' }))
          .setOrigin(1, 0)
          .setDepth(D + 2)
      );
    });
    A(
      this.add
        .text(
          256,
          280,
          mmss(tm) +
            '  ·  처치 ' +
            (this.kc || 0) +
            '  ·  먹은 먹이 ' +
            (R.food || 0) +
            '  ·  탈피 ' +
            this.molts,
          ST({ fontSize: '12px', color: '#c8bfe0' })
        )
        .setDepth(D + 2)
    );
    // 기록 저장 (이 기기 안에만)
    let hist = [];
    try {
      hist = JSON.parse(localStorage.getItem('vp_rec') || '[]');
    } catch (e) {}
    const me = {
      d: Date.now(),
      e: title,
      ep,
      t: tm,
      lv: this.plv,
      lin: this.skinKey(this.lin),
      mb: R.mb && R.mb.dt != null ? R.mb.nm + ' ' + mmss(R.mb.dt) : '',
      sw: R.swT != null ? mmss(R.swT) : ''
    };
    if (!this.recSaved && !this.codeR) {
      this.recSaved = 1;
      hist.unshift(me);
      hist = hist.slice(0, 20);
      try {
        localStorage.setItem('vp_rec', JSON.stringify(hist));
      } catch (e) {}
    }
    const btn = (x, lb, col, fn) => {
      const b = A(
        this.add
          .text(
            x,
            318,
            lb,
            ST({
              fontSize: '13px',
              fontStyle: 'bold',
              color: '#140a20',
              backgroundColor: col,
              padding: { x: 14, y: 5 }
            })
          )
          .setOrigin(0.5)
          .setDepth(D + 3)
          .setInteractive()
      );
      b.on('pointerdown', fn);
      return b;
    };
    btn(660, '처음부터', '#a65cff', () => this.scene.restart());
    let list = null;
    btn(540, '지난 기록 ' + hist.length, '#d8c8f8', () => {
      if (list) {
        list.forEach(o => o.destroy());
        list = null;
        return;
      }
      list = [];
      const lg = this.add.graphics().setDepth(D + 5);
      lg.fillStyle(0x0c0818, 1).fillRoundedRect(400, 40, 370, 250, 10);
      lg.lineStyle(1.5, 0xb07aff, 1).strokeRoundedRect(400, 40, 370, 250, 10);
      list.push(lg);
      list.push(
        this.add
          .text(414, 50, '지난 기록 (이 기기)', ST({ fontSize: '13px', fontStyle: 'bold', color: '#ffe078' }))
          .setDepth(D + 6)
      );
      hist.slice(0, 8).forEach((h, i) => {
        list.push(
          this.add
            .text(
              414,
              74 + i * 26,
              (i == 0 ? '▶ ' : '') +
                '「' +
                h.ep +
                '」 ' +
                h.e.replace('엔딩 ', '') +
                '\n   ' +
                mmss(h.t) +
                ' · Lv.' +
                h.lv +
                (h.sw ? ' · 무리 ' + h.sw : ''),
              ST({ fontSize: '12px', color: i == 0 ? '#ffffff' : '#c8bfe0', lineSpacing: 0 })
            )
            .setDepth(D + 6)
        );
      });
      const lb = this.add
        .text(756, 52, '✕', ST({ fontSize: '14px' }))
        .setOrigin(1, 0)
        .setDepth(D + 6)
        .setInteractive()
        .on('pointerdown', () => {
          list.forEach(o => o.destroy());
          list = null;
        });
      list.push(lb);
    });
    // 카드 등장
    O.forEach(o => {
      if (o.alpha !== undefined && o.alpha > 0 && !(o.scale === 0)) {
        const a = o.alpha;
        o.setAlpha(0);
        this.tweens.add({ targets: o, alpha: a, duration: 500 });
      }
    });
    cam.flash(250, 40, 20, 70);
    this.tweens.add({ targets: et, scale: { from: 1.25, to: 1 }, duration: 700, ease: 'Back.out' });
  }
