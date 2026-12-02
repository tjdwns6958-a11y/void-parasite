// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 저장·이어하기·끝
  // ----- v33: 저장 · 이어하기 · 그래픽 끊김 대응 -----
  saveG() {
    if (this.over || window.__vpNoSave || this.rsO || this.codeR) return;
    try {
      const d = {
        v: 1,
        zi: this.boss ? 3 : this.zi || 1,
        plv: this.plv,
        xp: this.xp,
        lin: this.lin,
        molts: this.molts,
        org: this.org,
        mn: this.mn,
        ve: this.ve,
        spO: this.spO,
        spM: this.spM,
        spV: this.spV,
        feast: this.feast,
        cry: this.cry,
        skl: this.skl || null,
        mq: this.mq ? { k: this.mq.k, st: this.mq.st } : null,
        rvU: this.rvU || 0,
        kc: this.kc || 0,
        rec: this.rec
          ? {
              m: this.rec.m,
              food: this.rec.food,
              mb: this.rec.mb && this.rec.mb.dt != null ? { nm: this.rec.mb.nm, dt: this.rec.mb.dt } : null
            }
          : null,
        t: Math.round((this.time.now - this.t0) / 1000),
        at: Date.now()
      };
      localStorage.setItem('vp_save', JSON.stringify(d));
    } catch (e) {}
  }
  // 저장 지우기(localStorage 'vp_save')
  clearSave() {
    try {
      localStorage.removeItem('vp_save');
    } catch (e) {}
  }
  // 저장 불러오기(형식이 맞을 때만)
  loadSave() {
    try {
      const d = JSON.parse(localStorage.getItem('vp_save') || 'null');
      return d && d.v == 1 && d.lin ? d : null;
    } catch (e) {
      return null;
    }
  }
  // 저장이 있으면 "이어하기/새로 하기" 창
  resumeAsk(sv) {
    this.paused = true;
    this.physics.pause();
    const O = (this.rsO = []),
      A = o => {
        O.push(o);
        return o;
      };
    A(this.add.rectangle(400, 180, 800, 360, 0x0b0716, 0.94).setDepth(330).setInteractive());
    A(
      this.add
        .text(400, 92, '이어서 할까요?', ST({ fontSize: '22px', fontStyle: 'bold' }))
        .setOrigin(0.5)
        .setDepth(331)
    );
    const L = sv.lin,
      where = sv.zi >= 3 ? '보스 앞' : sv.zi + '구역 처음';
    A(
      this.add
        .text(
          400,
          130,
          '지난 판: Lv.' +
            sv.plv +
            ' · 포식 ' +
            L.p +
            ' · 갑각 ' +
            L.c +
            ' · 공허 ' +
            L.v +
            (sv.skl ? ' · 특수 스킬 「' + MBQ[sv.skl].s + '」' : '') +
            '\n이어하면 ' +
            where +
            '에서 다시 시작하고, 레벨·진화·재료는 그대로 남는다',
          ST({ fontSize: '12px', color: '#c8bce0', align: 'center', lineSpacing: 4 })
        )
        .setOrigin(0.5)
        .setDepth(331)
    );
    const bt = (x, t, col, fn) => {
      const b = A(
        this.add
          .text(
            x,
            220,
            t,
            ST({
              fontSize: '16px',
              fontStyle: 'bold',
              color: '#12091f',
              backgroundColor: col,
              padding: { x: 16, y: 10 }
            })
          )
          .setOrigin(0.5)
          .setDepth(332)
          .setInteractive()
      );
      b.on('pointerdown', () => {
        this.time.delayedCall(10, fn);
      });
    };
    bt(290, '이어하기 ▶', '#a65cff', () => {
      this.rsClose();
      this.resume(sv);
    });
    bt(520, '새로 시작', '#8a80a8', () => {
      this.rsClose();
      this.clearSave();
      this.bsOpen(1);
    });
    this.rsK = e => {
      if (!this.rsO) return;
      if (e.key == 'Enter') {
        this.rsClose();
        this.resume(sv);
      }
    };
    this.input.keyboard.on('keydown', this.rsK);
  }
  // 이어하기 창 닫기
  rsClose() {
    if (!this.rsO) return;
    if (this.rsK) this.input.keyboard.off('keydown', this.rsK);
    this.rsO.forEach(o => o.destroy());
    this.rsO = null;
    this.paused = false;
    this.physics.resume();
  }
  // 저장값으로 진행 상태 되살리기
  resume(sv) {
    for (const k of [
      'plv',
      'xp',
      'molts',
      'org',
      'mn',
      've',
      'spO',
      'spM',
      'spV',
      'feast',
      'cry',
      'rvU',
      'kc'
    ])
      if (sv[k] != null) this[k] = sv[k];
    this.lin = Object.assign({ p: 0, c: 0, v: 0 }, sv.lin);
    if (sv.rec) this.rec = Object.assign({ m: [], mb: null, food: 0, swT: null }, sv.rec);
    this.skl = sv.skl || null;
    this.skCd = 0;
    this.t0 = this.time.now - (sv.t || 0) * 1000;
    this.recalc();
    this.wormSkin();
    this.en = this.emax;
    if (this.hint) {
      this.hint.destroy();
      this.hint = null;
    }
    if (sv.zi >= 3) {
      this.zi = 2;
      this.bossStart();
    } else if (sv.zi == 2) {
      this.zi = 1;
      this.nextZone();
    }
    if (sv.mq) {
      this.mq = { k: sv.mq.k, st: sv.mq.st, room: this.boss ? null : this.lv.start, x: null, y: null };
      if (this.mq.st == 'open' && !this.boss && this.cur === this.lv.start) this.mqRift(this.cur);
    }
    this.pop('이어하기 — Lv.' + this.plv, 400, 150);
  }
  // 다른 구역으로 갈 때 안 쓰는 방 텍스처 지우기
  freeTex(lv, z) {
    try {
      const keep = new Set();
      for (const a of this.lv.rooms) {
        (a.obs || []).forEach(o => keep.add('rkc' + o[3]));
        (a.pl || []).forEach(q => keep.add('pl' + q.id));
      }
      for (const a of lv.rooms) {
        (a.obs || []).forEach(o => {
          const k = 'rkc' + o[3];
          if (!keep.has(k) && this.textures.exists(k)) this.textures.remove(k);
        });
        (a.pl || []).forEach(q => {
          const k = 'pl' + q.id;
          if (!keep.has(k) && this.textures.exists(k)) this.textures.remove(k);
        });
        const b = 'bm' + z + '_' + a.r + '_' + a.c;
        if (this.textures.exists(b)) this.textures.remove(b);
      }
    } catch (e) {}
  }
  // WebGL 문맥을 잃으면 안내 띄우고 되살아나면 다시 그림
  glWatch() {
    const cv = this.sys.game.canvas;
    if (!cv || this.glW) return;
    this.glW = 1;
    let el = null;
    cv.addEventListener(
      'webglcontextlost',
      () => {
        if (el) return;
        el = document.createElement('div');
        el.style.cssText =
          'position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0b0716;color:#ece6f7;font:15px sans-serif;z-index:9;text-align:center;gap:14px';
        el.innerHTML =
          '그래픽이 잠시 끊겼어요<br><span style="font-size:12px;color:#a99fc2">다시 불러오면 저장된 곳부터 이어서 할 수 있어요</span>';
        const b = document.createElement('button');
        b.textContent = '다시 불러오기';
        b.style.cssText =
          'font:bold 15px sans-serif;padding:10px 18px;border:0;border-radius:8px;background:#a65cff;color:#12091f';
        b.onclick = () => {
          this.saveG();
          location.reload();
        };
        el.appendChild(b);
        document.body.appendChild(el);
        this.saveG();
      },
      false
    );
    cv.addEventListener(
      'webglcontextrestored',
      () => {
        if (el) {
          el.remove();
          el = null;
        }
      },
      false
    );
  }
  // 게임 오버 화면: 쓰러진 몸(채도 뺌·꼬리 꺾임)·균사·공허 입자, 기록 칸, '다음엔' 팁, 다시 시작 / 제목으로
  end(a, b, c, tip) {
    this.clearSave();
    this.over = true;
    this.pl.setVelocity(0, 0);
    this.pl.anims.stop();
    this.hudVis(false);
    const D = 200,
      cx = 400,
      cy = 92;
    this.add.rectangle(400, 180, 800, 360, 0x07040e, 0.97).setDepth(D);
    const g = this.add.graphics().setDepth(D + 0.5);
    // 바닥 얼룩: 2px 계단으로 몸 아래에 깔린 어두운 자국 + 젖은 자국 3개
    g.fillStyle(0x1a1424, 0.6);
    for (let r = 0; r < 5; r++) {
      const w = [56, 76, 88, 80, 60][r];
      g.fillRect(Math.round(cx - 22 - w / 2), cy + 2 + r * 2, w, 2);
    }
    g.fillStyle(0x2a2238, 0.7);
    for (const [x, y, w] of [
      [cx - 70, cy + 10, 6],
      [cx + 30, cy + 12, 4],
      [cx - 6, cy + 14, 8]
    ])
      g.fillRect(x, y, w, 2);
    // 쓰러진 몸: 지금 몸의 그림(진화 모양 그대로)을 흑백으로(채도 약 15%), 꼬리 두 마디는 꺾이고 마디 사이가 벌어짐
    const sk = (this.sg || []).map(o => o.texture.key),
      hk = this.hd ? this.hd.texture.key : 'wh',
      SEG = [
        [-14, 2, -4],
        [-29, 4, -8],
        [-45, 8, -20],
        [-61, 15, -30]
      ],
      dead = im => {
        if (im.preFX) im.preFX.addColorMatrix().grayscale(0.85);
        return im.setTint(im.preFX ? 0xa8a0b4 : 0x7a7088).setDepth(D + 1);
      };
    sk.slice(0, 4).forEach((k, i) =>
      dead(
        this.add
          .image(cx + 26 + SEG[i][0] * 1.4, cy + SEG[i][1], k)
          .setScale(1.4)
          .setAngle(SEG[i][2])
      )
    );
    dead(this.add.image(cx + 26, cy - 2, hk).setScale(1.4).setAngle(22)).setDepth(D + 1.1);
    // 균사 실 4가닥: 마디 가장자리에서 나와 바닥을 따라 옆으로 퍼짐(2px 계단), 가지 하나씩, 끝에 1px 점. 한 가닥은 마디 위를 덮음
    const thread = (x, y, steps, al) => {
      g.fillStyle(0xd8d0e0, al);
      for (const [dx, dy] of steps) {
        x += dx;
        y += dy;
        g.fillRect(x, y, 2, 2);
      }
      g.fillRect(x + (steps[steps.length - 1][0] > 0 ? 2 : -1), y + 2, 1, 1);
      return [x, y];
    };
    const R = [2, 0],
      L = [-2, 0],
      Dn = [0, 2],
      RD = [2, 2],
      LD = [-2, 2];
    let e = thread(cx - 58, cy + 12, [Dn, LD, L, L, L, LD, L, L], 0.55);
    thread(e[0] + 6, e[1], [Dn, LD, L], 0.45);
    e = thread(cx - 26, cy + 10, [Dn, Dn, RD, R, R, R, RD, R], 0.55);
    thread(e[0] - 4, e[1], [Dn, RD], 0.45);
    e = thread(cx + 18, cy + 8, [Dn, RD, R, R, R, RD, R, R, R], 0.55);
    thread(e[0] - 6, e[1], [Dn, Dn, R], 0.45);
    // 마디 위를 덮는 실(몸 위에 그리도록 따로)
    const g2 = this.add.graphics().setDepth(D + 1.15);
    g2.fillStyle(0xd8d0e0, 0.5);
    for (let k = 0; k < 6; k++) g2.fillRect(cx - 40 + k * 4, cy + 2 + (k % 2) * 2, 2, 2);
    // 공허 입자 8개: 몸에서 피어올라 사라짐(다시 솟을 때마다 자리를 새로 뽑음)
    for (let i = 0; i < 8; i++) {
      const d = this.add.rectangle(0, 0, 2, 2, 0xb08cff, 0.8).setDepth(D + 1.2),
        put = () => d.setPosition(Math.round(cx - 62 + Math.random() * 100), Math.round(cy - 2 + Math.random() * 10));
      put();
      this.tweens.add({
        targets: d,
        y: '-=' + Math.round(22 + Math.random() * 18),
        alpha: 0,
        delay: Math.random() * 900,
        duration: 1600 + Math.random() * 900,
        repeat: -1,
        onRepeat: () => {
          put();
          d.setAlpha(0.8);
        }
      });
    }
    this.add
      .text(400, 34, a, ST({ fontSize: '24px', fontStyle: 'bold', color: '#f0e6ff' }))
      .setOrigin(0.5)
      .setDepth(D + 2);
    this.add
      .text(400, 128, '균사가 몸을 분해하기 시작한다', ST({ fontSize: '12px', color: '#a99fc2' }))
      .setOrigin(0.5)
      .setDepth(D + 2);
    // 기록 칸: '생존 0:12 · Lv.3 …'을 이름표 / 값으로 나눔
    const it = b
        .split('·')
        .map(t => t.trim())
        .filter(Boolean)
        .map(t => {
          let m = t.match(/^(\d+)(구역)$/);
          if (m) return ['구역', m[1]];
          m = t.match(/^(.*?)\s*(\d.*)$/);
          if (m) return [m[1].replace(/\.$/, '') || t, m[2]];
          return ['난이도', t];
        }),
      gap = 8,
      W = Math.min(110, (720 - gap * (it.length - 1)) / it.length),
      x0 = 400 - (it.length * W + (it.length - 1) * gap) / 2;
    it.forEach(([lb, v], i) => {
      const x = x0 + i * (W + gap);
      g.fillStyle(0x1d1633, 1).fillRoundedRect(x, 146, W, 48, 8);
      g.lineStyle(1, 0x4a3f6a, 1).strokeRoundedRect(x, 146, W, 48, 8);
      this.add
        .text(x + W / 2, 159, lb, ST({ fontSize: '12px', color: '#c3b8dc' }))
        .setOrigin(0.5)
        .setDepth(D + 2);
      this.add
        .text(x + W / 2, 180, v, ST({ fontSize: '16px', fontStyle: 'bold', color: '#ece6f7' }))
        .setOrigin(0.5)
        .setDepth(D + 2);
    });
    if (tip) {
      const tt = this.add
        .text(178, 228, tip, ST({ fontSize: '12px', color: '#d8d0ec', wordWrap: { width: 500, useAdvancedWrap: true } }))
        .setOrigin(0, 0.5)
        .setDepth(D + 2);
      const h = Math.max(40, tt.height + 16);
      g.fillStyle(0x16102a, 1).fillRoundedRect(110, 228 - h / 2, 580, h, 8);
      this.add
        .text(126, 228, '다음엔', ST({ fontSize: '12px', fontStyle: 'bold', color: '#ffd27a' }))
        .setOrigin(0, 0.5)
        .setDepth(D + 2);
    }
    const bt = (x, lb, pri, fn) => {
      const o = this.add
        .text(
          x,
          300,
          lb,
          ST({
            fontSize: '17px',
            fontStyle: 'bold',
            color: pri ? '#12091f' : '#ece6f7',
            backgroundColor: pri ? '#a65cff' : '#2a2342',
            padding: { x: 26, y: 12 }
          })
        )
        .setOrigin(0.5)
        .setDepth(D + 2)
        .setInteractive({ useHandCursor: true })
        .on('pointerdown', fn);
      this.tapPad(o);
      return o;
    };
    // 두 단추 사이 간격 32px
    const b1 = bt(0, c, 1, () => this.scene.restart()),
      b2 = bt(0, '제목으로', 0, () => {
        window.__vpTitled = 0;
        this.scene.restart();
      });
    b1.x = 400 - 16 - b1.width / 2;
    b2.x = 400 + 16 + b2.width / 2;
    // 2차 단추(제목으로)는 테두리로 구분
    this.add
      .graphics()
      .setDepth(D + 2.1)
      .lineStyle(1, 0x5a4a80, 1)
      .strokeRect(b2.x - b2.width / 2, b2.y - b2.height / 2, b2.width, b2.height);
    // 키보드: Enter = 다시 시작
    this.input.keyboard.once('keydown-ENTER', () => this.over && this.scene.restart());
  }
