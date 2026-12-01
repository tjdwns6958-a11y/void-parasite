// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // 장면 키 'G'
  constructor() {
    super('G');
  }
  // 장면 시작: 지난 판의 객체 정리, 구역 생성, 텍스처·입력·HUD 준비, 저장 이어하기
  create() {
    for (const k in this) {
      const v = this[k];
      if (
        v &&
        typeof v == 'object' &&
        ((v instanceof Phaser.GameObjects.GameObject && !v.scene) ||
          (Array.isArray(v) && v.length && v[0] instanceof Phaser.GameObjects.GameObject && !v[0].scene))
      )
        this[k] = null;
    }
    this.cameras.main.setZoom(VZ).centerOn(C.W / 2, C.H / 2);
    if (!this.textures.exists('walk')) {
      makeAll(this);
      v116Tex(this);
      v123Tex(this);
      v124Tex(this);
      v125Tex(this);
      v126Tex(this);
      v127Tex(this);
      v128Tex(this);
      v131Tex(this);
      v135Tex(this);
      v136Tex(this);
      v137Tex(this);
      v139Tex(this);
      artTex(this);
      v117Worm(this, ['wh', 'ws1', 'ws2', 'ws3', 'ws4']);
      for (let d = 0; d < 4; d++) {
        this.anims.create({
          key: 'w' + d,
          frames: [0, 1, 2, 3, 4, 5].map(f => ({ key: 'walk', frame: d + '_' + f })),
          frameRate: C.WF,
          repeat: -1
        });
        this.anims.create({
          key: 'i' + d,
          frames: [0, 1, 2, 3].map(f => ({ key: 'idle', frame: d + '_' + f })),
          frameRate: C.IF,
          repeat: -1
        });
      }
    }
    this.hvT = null;
    this.seenP = {};
    this.seenM = {};
    this.mcard = null;
    this.mxS = 0;
    {
      const mq = window.matchMedia('(orientation: portrait)'),
        ap = () => {
          if (!this.paused && !this.over && !this.molt && !this.tr) this.pz();
        },
        oh = () => {
          if (mq.matches) ap();
        };
      mq.addEventListener('change', oh);
      this.game.events.on('hidden', ap);
      this.game.events.on('blur', ap);
      this.events.once('shutdown', () => {
        mq.removeEventListener('change', oh);
        this.game.events.off('hidden', ap);
        this.game.events.off('blur', ap);
      });
    }
    this.paused = false;
    this.pzo = null;
    this.treeO = null;
    this.rgT = null;
    this.gQ = null;
    this.lqT = null;
    this.telG = null;
    this.dshG = null;
    this.dshTx = null;
    this.skG = null;
    this.skT = null;
    this.mqT = null;
    this.lqH = 0;
    this.mo = null;
    this.moG = null;
    this.moEat = null;
    this.lgT = 0;
    this.lgX = 0;
    this.lgY = 0;
    this.brFx = null;
    this.brG = null;
    this.xpT = null;
    this.xpL = null;
    this.cine = null;
    this.mq = null;
    this.mbOn = null;
    this.tel = [];
    this.mbb = [];
    this.skl = null;
    this.skCd = 0;
    this.dsh = null;
    this.wallT = 0;
    this.emb = [];
    this.emPull = null;
    this.emMir = 0;
    this.rfl = null;
    this.rgL = null;
    this.rwNm = null;
    this.sil = 0;
    this.boss = false;
    this.rwo = [];
    this.swOn = null;
    this.swNm = null;
    this.rec = { m: [], mb: null, food: 0, swT: null };
    this.recSaved = 0;
    this.codeR = 0;
    this.cdO = null;
    this.input.keyboard.off('keydown-T');
    this.input.keyboard.on('keydown-T', () => {
      if (this.treeO) this.treeClose();
      else this.treeOpen();
    });
    this.input.keyboard.off('keydown-ENTER');
    this.input.keyboard.on('keydown-ENTER', () => {
      if (this.bsO) {
        this.bsGo(1);
        return;
      }
      if (this.treeO) this.treeClose();
    });
    this.input.keyboard.off('keydown-P');
    this.input.keyboard.off('keydown-ESC');
    this.input.keyboard.on('keydown-P', () => this.pz());
    this.input.keyboard.on('keydown-ESC', () => {
      // 확인 창이 떠 있으면 Esc는 확인 창만 닫음(닫기는 확인 창이 직접 처리)
      if (this.askO || Date.now() - (this.askT || 0) < 50) return;
      if (!this.molt) this.pz();
    });
    this.vig = null;
    this.loW = 0;
    this.qtx = null;
    this.eye = null;
    this.inBp = false;
    this.bl = [];
    this.bsp = [];
    this.bol = null;
    this.exTx = null;
    this.exR = 0;
    this.exT = 0;
    this.lastHit = null;
    this.kc = 0;
    this.t0 = this.time.now;
    this.plv = 1;
    this.xp = 0;
    this.st4 = [5, 5, 5, 5];
    this.lin = { p: 0, c: 0, v: 0 };
    this.spO = 0;
    this.spM = 0;
    this.spV = 0;
    this.ve = 0;
    this.feast = 0;
    this.cry = 0;
    this.fam = [];
    this.pprj = [];
    this.hasteT = 0;
    this.spitCd = 0;
    this.cryS = null;
    this.lim = 20;
    this.molts = 0;
    this.shell = 0;
    this.mb = 0;
    this.mnb = 0;
    this.molt = null;
    this.recalc();
    this.fade = null;
    this.tr = null;
    this.hlk = null;
    this.vp = null;
    this.prj = [];
    this.lsm = null;
    this.over = false;
    this.en = C.EN;
    this.org = 0;
    this.mn = 0;
    this.dir = 0;
    this.joy = null;
    this.eat = null;
    this.vx = 0;
    this.vy = 0;
    this.req = 0;
    this.bcd = 0;
    this.inv = 0;
    this.jx = 0;
    this.jy = 0;
    this.dk = null;
    this.zi = 1;
    this.zt0 = this.time.now;
    this.eprj = [];
    this.lit = 0;
    this.litW = 0;
    this.bmD = null;
    this.bmG = null;
    this.litTx = null;
    this.lv = gen(1);
    this.fl = this.add.tileSprite(400, 180, 800, 360, 'floor').setDepth(0);
    this.walls = this.physics.add.staticGroup();
    this.dec = [];
    this.sh = this.add.image(400, 180, 'shadow').setDepth(8);
    this.pl = this.physics.add.sprite(400, 180, 'idle', '0_0').setVisible(false);
    this.ang = 0;
    this.ph = 0;
    this.zk = 0;
    this.sp = [1, 2, 3, 4].map(i => ({ x: 400 - 7 * i, y: 184 }));
    this.sg = [4, 3, 2, 1].map(i => this.add.image(0, 0, 'ws' + i).setDepth(9)).reverse();
    this.hd = this.add.image(400, 184, 'wh').setDepth(10);
    this.bd = [this.hd, ...this.sg];
    this.pl.body.setSize(24, 24).setOffset(12, 16);
    this.physics.add.collider(this.pl, this.walls);
    this.pnL = this.add.graphics().fillStyle(0x0d0818, 0.5).fillRoundedRect(8, 6, 220, 20, 6).setDepth(49);
    this.pnR = this.add.graphics().fillStyle(0x0d0818, 0.6).fillRoundedRect(640, 6, 154, 124, 8).setDepth(49);
    this.gfx = this.add.graphics().setDepth(50);
    this.gL = this.add.graphics().setDepth(50);
    this.gR = this.add.graphics().setDepth(50);
    this.hA = { L: 1, R: 1 };
    this.rlb = null;
    this.t1 = this.add
      .text(15, 16, '', ST({ fontSize: '12px', fontStyle: 'bold' }))
      .setOrigin(0, 0.5)
      .setDepth(60);
    this.tHp = this.add
      .text(146, 16, '', ST({ fontSize: '12px' }))
      .setOrigin(0, 0.5)
      .setDepth(60);
    this.t2 = this.add
      .text(784, 10, '', ST({ fontSize: '13px', align: 'right' }))
      .setOrigin(1, 0)
      .setDepth(60);
    this.atx = this.add
      .text(752, 226, '공격', ST({ fontSize: '13px', color: '#ffffff', fontStyle: 'bold' }))
      .setOrigin(0.5)
      .setDepth(61);
    this.etx = this.add
      .text(752, 310, '섭취', ST({ fontSize: '12px', color: '#ffffff', fontStyle: 'bold' }))
      .setOrigin(0.5)
      .setDepth(61);
    this.mtx = this.add
      .text(636, 296, '탈피', ST({ fontSize: '14px', color: '#12091f', fontStyle: 'bold' }))
      .setOrigin(0.5)
      .setDepth(61)
      .setVisible(false);
    this.hint = this.add
      .text(
        400,
        100,
        {
          touch:
            '왼쪽 조이스틱: 이동 (반만 밀면 살금살금)\n오른쪽 위 버튼: 공격 · 아래 버튼: 먹이 곁에서 누르고 있으면 섭취 · 작은 버튼: 대시(회피)',
          pad: '스틱: 이동  ·  LB: 살금살금  ·  A: 공격  ·  X: 섭취(먹이 곁에서 누르고 있기)\nY: 특수 스킬  ·  B: 대시(회피)  ·  RB: 탈피(주변에 적이 없을 때)',
          kb: '방향키: 이동  ·  Shift: 살금살금  ·  Q: 공격  ·  W: 섭취(먹이 곁에서 누르고 있기)\nE: 특수 스킬  ·  R: 대시(회피)  ·  F: 탈피(주변에 적이 없을 때)'
        }[this.inMode()],
        ST({ fontSize: '13px', backgroundColor: '#241c38', padding: { x: 10, y: 6 } })
      )
      .setOrigin(0.5)
      .setDepth(60);
    this.time.delayedCall(8000, () => this.hint && this.hint.destroy());
    if (window.__vpCodeQ) {
      const q = window.__vpCodeQ;
      window.__vpCodeQ = null;
      this.time.delayedCall(30, () => this.codeRun(q));
    } else if (!window.__vpNoTree)
      this.time.delayedCall(30, () => {
        if (window.__vpNoTitle) {
          const sv = this.loadSave();
          if (sv) this.resumeAsk(sv);
          else this.bsOpen(1);
          return;
        }
        if (!window.__vpTitled) {
          window.__vpTitled = 1;
          this.ttlOpen();
          return;
        }
        const sv = this.loadSave();
        if (sv) this.resumeAsk(sv);
        else if (!vpSeen()) this.bsOpen(1);
      });
    this.glWatch();
    this.input.addPointer(2);
    this.input.on('pointerdown', P => {
      const p = { x: P.x / VZ, y: P.y / VZ };
      if (this.over || this.rsO) return;
      if (this.cine) {
        if (this.cine.t > 0.6) this.cine.t = this.cine.dur;
        return;
      }
      if (this.bsO) {
        this.bsTap(p.x, p.y);
        return;
      }
      if (this.treeO) {
        this.treeTap(p.x, p.y);
        return;
      }
      if (this.paused) return;
      if (!this.molt && this.lqTap(p.x, p.y)) return;
      if (!this.molt && Phaser.Math.Distance.Between(p.x, p.y, 215, 16) < 20) {
        this.pz();
        return;
      }
      if (this.molt) {
        this.moltTap(p.x, p.y);
        return;
      }
      if (
        this.cur &&
        this.moltSafe() &&
        (this.cur.tr == 'haven' || this.moltPts() >= 3) &&
        Phaser.Math.Distance.Between(p.x, p.y, 636, 296) < 34
      ) {
        this.moltOpen();
        return;
      }
      if (this.skl && Phaser.Math.Distance.Between(p.x, p.y, 676, 228) < 28) {
        this.skUse();
        return;
      }
      if (Phaser.Math.Distance.Between(p.x, p.y, 690, 318) < 25) {
        this.dshReq = 1;
        return;
      }
      if (Phaser.Math.Distance.Between(p.x, p.y, 752, 226) < 42) {
        this.atk = P;
        this.req = 1;
      } else if (Phaser.Math.Distance.Between(p.x, p.y, 752, 310) < 36) {
        this.eat = P;
      } else if (p.x < 420 && (!this.joy || !this.joy.isDown)) {
        this.joy = P;
        this.jo = { x: Phaser.Math.Clamp(p.x, 61, 400), y: Phaser.Math.Clamp(p.y, 61, 299) };
        window.__vpJoyUsed = 1;
      }
    });
    this.input.on('pointerup', p => {
      if (this.bsO) this.bsUp(p);
      if (this.joy === p) this.joy = null;
      if (this.eat === p) this.eat = null;
      if (this.atk === p) this.atk = null;
    });
    this.k = this.input.keyboard.addKeys(
      'W,A,S,D,UP,DOWN,LEFT,RIGHT,SPACE,F,E,ONE,TWO,THREE,FOUR,ENTER,ESC,SHIFT,Q,C,R'
    );
    this.enter(this.lv.start);
  }
  // 방 들어가기: 현재 방 교체, 장애물·먹이·몬스터·장식 다시 그리기
  enter(a) {
    this.cur = a;
    a.seen = 1;
    (this.eprj || []).forEach(q => q.o.destroy());
    this.eprj = [];
    this.bmD = this.bmG = null;
    this.lit = 0;
    if (this.litTx) this.litTx.setVisible(false);
    if (a.cor) {
      const now = this.time.now;
      a.cor = a.cor.filter(o => !(o.tmp && (!o.on || o.tmp < now)));
      for (const e of a.en)
        if (e.k == 'spn' && e.home && !(e.home.on && a.cor.includes(e.home))) e.home = null;
    }
    (this.pprj || []).forEach(q => q.o.destroy());
    this.pprj = [];
    (this.fam || []).forEach(f => (f.snap = 1));
    this.fl
      .setTexture(this.v117Bg() ? this.v117Floor() : this.zi > 1 ? 'floor2' : 'floor')
      .setTint(a.tr ? TR[a.tr][1] : 0xffffff);
    if (this.dk) {
      this.dk.destroy();
      this.dk = null;
    }
    if (a.tr == 'dark') this.dk = this.add.renderTexture(0, 0, 800, 360).setOrigin(0).setDepth(40);
    if (this.rlb) {
      this.tweens.killTweensOf(this.rlb);
      this.rlb.destroy();
      this.rlb = null;
    }
    if (a.tr || a === this.lv.exit) {
      const lb = (this.rlb = this.add
        .text(
          400,
          22,
          a.tr ? TR[a.tr][0] : '공허의 틈 — 다음 구역으로 가는 출구',
          ST({ fontSize: '15px', fontStyle: 'bold', backgroundColor: '#241c38', padding: { x: 10, y: 5 } })
        )
        .setOrigin(0.5)
        .setDepth(60));
      this.tweens.add({ targets: lb, alpha: 0, delay: 1800, duration: 600, onComplete: () => lb.destroy() });
    }
    this.walls.clear(true, true);
    if (this.prj) {
      this.prj.forEach(q => q.o.destroy());
      this.prj = [];
    }
    if (this.vp) {
      this.vp.forEach(q => q.o.destroy());
      this.vp = null;
    }
    this.dec.forEach(o => {
      this.tweens.killTweensOf(o);
      o.destroy();
    });
    this.dec = [];
    this.lv.rooms.forEach(m => {
      m.food.forEach(f => {
        if (f.spr) {
          f.spr.destroy();
          f.spr = null;
        }
      });
      m.en.forEach(e => {
        if (e.sg) {
          e.sg.forEach(o => o.destroy());
          e.sg = null;
        }
        if (e.spr) {
          e.spr.destroy();
          e.spr = null;
        }
        if (e.lvT) {
          e.lvT.destroy();
          e.lvT = null;
        }
        if (e.ring) {
          e.ring.destroy();
          e.ring = null;
        }
        if (e.aim) {
          e.aim.forEach(r => r.destroy());
          e.aim = null;
        }
        if (e.mk) {
          e.mk.destroy();
          e.mk = null;
        }
        if (e.lsh) {
          e.lsh.destroy();
          e.lsh = null;
        }
        e.oy = 0;
      });
    });
    this.gb = [];
    this.gts = [];
    this.rfs = [];
    const T = C.T,
      P = (c, r) => [(c + 0.5) * T, (r + 0.5) * T];
    for (let r = 0; r < 9; r++)
      for (let c = 0; c < 20; c++) {
        if (!(r == 0 || r == 8 || c == 0 || c == 19)) continue;
        const tb = c >= 8 && c <= 11,
          lr = r >= 3 && r <= 5,
          cv = k => a.d[k] && (a.ct[k] == 'cave' || a.ct[k] == 'gate'),
          door =
            (r == 0 && tb && cv('N')) ||
            (r == 8 && tb && cv('S')) ||
            (c == 0 && lr && cv('W')) ||
            (c == 19 && lr && cv('E')),
          [x, y] = P(c, r),
          kd = r == 0 ? 'N' : r == 8 ? 'S' : c == 0 ? 'W' : 'E';
        if (!door)
          this.walls
            .create(x, y, 'wall')
            .setDepth(2)
            .setTint(this.zi > 1 ? 0xa494d8 : 0xffffff)
            .setVisible(!this.v117Bg());
        else if (a.ct[kd] == 'gate') {
          const gb = this.walls.create(x, y, 'blk').setVisible(false);
          gb.body.enable = false;
          this.gb.push(gb);
        }
      }
    for (const k in a.ct) {
      if (!a.d[k]) continue;
      const ty = a.ct[k];
      if (ty == 'cave' || ty == 'gate') {
        const im =
          k == 'N'
            ? this.add.image(400, 20, 'caveH')
            : k == 'S'
              ? this.add.image(400, 340, 'caveH').setFlipY(true)
              : k == 'W'
                ? this.add.image(20, 180, 'caveV')
                : this.add.image(780, 180, 'caveV').setFlipX(true);
        this.dec.push(im.setDepth(1));
        if (ty == 'gate') {
          im.setTint(0xff8a9a);
          const [gx, gy, ux, uy, Lh] = {
              N: [400, 20, 1, 0, 80],
              S: [400, 340, 1, 0, 80],
              W: [20, 180, 0, 1, 60],
              E: [780, 180, 0, 1, 60]
            }[k],
            th = Math.atan2(uy, ux);
          const L = this.add
              .image(gx - ux * Lh, gy - uy * Lh, 'fleshM')
              .setOrigin(0, 0.5)
              .setRotation(th)
              .setDepth(2.5),
            R = this.add
              .image(gx + ux * Lh, gy + uy * Lh, 'fleshM')
              .setOrigin(0, 0.5)
              .setRotation(th + Math.PI)
              .setDepth(2.5);
          const l1 = this.add
              .image(gx - ux * Lh, gy - uy * Lh, 'lip')
              .setRotation(th)
              .setDepth(2.6),
            l2 = this.add
              .image(gx + ux * Lh, gy + uy * Lh, 'lip')
              .setRotation(th + Math.PI)
              .setDepth(2.6);
          this.dec.push(L, R, l1, l2);
          this.gts.push({ L, R, s: Lh / 80, k });
        }
      } else {
        const [hc, hr] = a.hp[k],
          x = (hc + 0.5) * T,
          y = (hr + 0.5) * T;
        if (ty == 'hole') {
          const im = this.add.image(x, y, 'hole').setDepth(0.7);
          this.dec.push(im);
          this.tweens.add({
            targets: im,
            scaleX: 1.04,
            scaleY: 0.97,
            duration: 900,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.inOut'
          });
        } else if (ty == 'vort') {
          if (!(a.vt && a.vk == k)) this.vtxOut(x, y);
        } else {
          const g = this.add.image(x, y, 'wglow').setDepth(0.8).setTint(0xb070ff).setAlpha(0.6).setScale(0.5),
            im = this.add.image(x, y, 'rift').setDepth(5.5);
          this.dec.push(g, im);
          this.tweens.add({
            targets: im,
            scaleX: { from: 0.85, to: 1.15 },
            duration: 600,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.inOut'
          });
          this.rfs.push([x, y]);
        }
      }
    }
    this.minPts = [];
    this.v117Frame(a);
    this.ecoBg(a);
    this.ecoRecap(a);
    this.v134Room(a);
    (a.gm || []).forEach(([x, y, v]) => {
      const im = this.add.image(x, y, v ? 'mush' : 'moss').setDepth(45);
      this.dec.push(im);
      this.tweens.add({
        targets: im,
        alpha: { from: 0.75, to: 1 },
        duration: 900 + Math.random() * 600,
        yoyo: true,
        repeat: -1
      });
    });
    const grp = new Map();
    a.obs.forEach(o => {
      if (o[2] == 2) {
        if (o[0] == o[5] && o[1] == o[6]) {
          const f = v141Foot(o),
            w = this.walls.create(f[0], f[1], 'blk').setVisible(false);
          w.setDisplaySize(f[2] * 2, f[3] * 2);
          w.refreshBody();
        }
      } else this.walls.create(...P(o[0], o[1]), 'blk').setVisible(false);
      if (!grp.has(o[3])) grp.set(o[3], []);
      grp.get(o[3]).push(o);
    });
    grp.forEach((cs, g) => {
      const [, , w, , si, ac, ar] = cs[0];
      if (w == 2) this.minBig((ac + 1) * T, (ar + 2) * T - 2, g);
      else if (w == 1) cs.forEach(([c, r], i) => this.minSmall((c + 0.5) * T, (r + 1) * T - 2, g, i, r));
      else if (w == 3) {
        this.dec.push(this.add.image((ac + 0.5) * T, (ar + 0.5) * T + 4, 'lamp').setDepth(9.5));
      } else {
        const key = 'rkc' + g;
        if (!this.textures.exists(key))
          rockTex(
            this,
            key,
            cs.map(o => [o[0] - ac, o[1] - ar]),
            g % 2
          );
        this.dec.push(
          this.add
            .image(ac * T, ar * T, key)
            .setOrigin(0)
            .setDepth(2)
            .setTint([0xffffff, 0xf0eeff, 0xe6f0ff, 0xfff2f8, 0xeef8ff][g % 5])
        );
      }
    });
    (a.pb || []).forEach(([x, y, v]) => this.dec.push(this.add.image(x, y, 'peb' + v).setDepth(0.7)));
    this.bushMk(a);
    (a.cor || []).forEach(o => {
      if (o.on) this.corMk(o);
      else if (!o.tmp)
        this.dec.push(this.add.image((o.c + 0.5) * C.T, (o.r + 0.5) * C.T + 10, 'corS').setDepth(0.75));
    });
    if (a.tw || a.en.some(e => e.on && e.k == 'wd')) {
      this.bmD = this.add.graphics().setDepth(39);
      this.bmG = this.add.graphics().setDepth(39.5).setBlendMode(Phaser.BlendModes.ADD);
      this.dec.push(this.bmD, this.bmG);
    }
    (a.pl || []).forEach(q => {
      const k = 'pl' + q.id,
        b = pbox(q.lb);
      if (!this.textures.exists(k)) poolTex(this, k, q.lb, b);
      this.dec.push(this.add.image(b.x, b.y, k).setOrigin(0).setDepth(0.6));
    });
    a.food.forEach(f => {
      if (f.on) {
        if (f.x === undefined) {
          f.x = P(f.c, f.r)[0];
          f.y = P(f.c, f.r)[1];
        }
        f.spr = this.add.image(f.x, f.y, this.fTex(f)).setDepth(5);
        if (f.t == 'h')
          f.spr
            .setTint(0x8a809a)
            .setRotation(f.rot || 0)
            .setScale(f.sx || 1, f.sy || 1);
      }
    });
    a.en.forEach(e => {
      if (e.on) this.mkSpr(e);
    });
    if (a === this.lv.exit) {
      const pt = this.add.image(400, 180, 'portal').setDepth(3),
        gw = this.add.image(400, 180, 'wglow').setDepth(2.9).setTint(0xe0a84a).setAlpha(0.32),
        lt = this.add
          .text(400, 222, '중앙에 1초 머물기', ST({ fontSize: '13px', color: '#ffd27a', fontStyle: 'bold' }))
          .setOrigin(0.5)
          .setDepth(45);
      this.artExit(pt);
      this.dec.push(pt, gw, lt);
      this.tweens.add({
        targets: pt,
        scale: { from: 0.9, to: 1.15 },
        duration: 700,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.inOut'
      });
      this.tweens.add({
        targets: gw,
        alpha: { from: 0.15, to: 0.38 },
        scale: { from: 0.8, to: 1.1 },
        duration: 900,
        yoyo: true,
        repeat: -1
      });
      this.tweens.add({ targets: lt, alpha: { from: 0.5, to: 1 }, duration: 700, yoyo: true, repeat: -1 });
    }
    this.v118Amb(a);
    this.mqRift(a);
    if (a.vt) this.vtxMk(a);
  }
  // 좌표의 지형 종류(0 바닥 · 2 포자 풀숲 · 3 웅덩이)
  zone(x, y) {
    if ((this.cur.pl || []).some(q => q.lb.some(l => inL(l, x, y)))) return 3;
    const c = (x / C.T) | 0,
      r = (y / C.T) | 0;
    if (!this.cur.zn.some(o => o[0] == c && o[1] == r && o[2] == 2)) return 0;
    const K = this.bcvx;
    if (K && K.rm === this.cur)
      for (const [cx, cy, sx, sy] of K.a) {
        const ox = cx - sx * 10,
          oy = cy - sy * 10;
        if ((x - ox) * sx > 0 && (y - oy) * sy > 0 && Math.hypot(x - ox, y - oy) > 10) return 0;
      }
    return 2;
  }
  // 반경 안에서 가장 가까운 위협(플레이어 또는 다른 몬스터)
  threat(x, y, r, self, nr) {
    let b = null,
      bd = r;
    const p = this.pl,
      dp = Math.hypot(p.x - x, p.y - y);
    if (dp < bd) {
      bd = dp;
      b = p;
    }
    for (const m of this.cur.en)
      if (
        m.on &&
        m !== self &&
        m.k != 'gna' &&
        !(nr && m.k == 'rek') &&
        !(m.k == 'spn' && m.st == 'hide' && !(this.time.now < m.sv))
      ) {
        const q = Math.hypot(m.x - x, m.y - y);
        if (q < bd) {
          bd = q;
          b = m;
        }
      }
    return b;
  }
  // 두 점 사이 시야가 트였는지(풀숲·장애물에 가리면 false)
  los(x1, y1, x2, y2) {
    if (this.zone(x2, y2 + 4) == 2) return false;
    const n = Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 16);
    for (let i = 1; i < n; i++)
      if (this.blk(x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n, 22)) return false;
    return true;
  }
  // 좌표가 장애물(바위·광물·산호)에 막혔는지
  blk(x, y, m, nc) {
    return (
      this.cur.obs.some(o => {
        if (o[2] == 2) {
          if (o[0] != o[5] || o[1] != o[6]) return false;
          const f = v141Foot(o);
          return Math.abs(x - f[0]) < m - 20 + f[2] && Math.abs(y - f[1]) < m - 20 + f[3];
        }
        return Math.abs(x - (o[0] + 0.5) * C.T) < m && Math.abs(y - (o[1] + 0.5) * C.T) < m;
      }) ||
      (!nc && this.cur.cor
        ? this.cur.cor.some(
            o => o.on && Math.abs(x - (o.c + 0.5) * C.T) < m && Math.abs(y - (o.r + 0.5) * C.T) < m
          )
        : false)
    );
  }
  // 장애물을 피해 객체를 옮김(막히면 축별로 미끄러짐)
  mv(o, mx, my, m, nc) {
    const x = Phaser.Math.Clamp(o.x + mx, 60, 740),
      y = Phaser.Math.Clamp(o.y + my, 60, 300);
    // 이미 장애물과 겹쳐 있으면(산호가 다시 자란 경우 등) 빠져나올 수 있게 그대로 움직인다
    if (this.blk(o.x, o.y, m, nc)) {
      o.x = x;
      o.y = y;
      return;
    }
    if (!this.blk(x, y, m, nc)) {
      o.x = x;
      o.y = y;
    } else if (!this.blk(x, o.y, m, nc)) o.x = x;
    else if (!this.blk(o.x, y, m, nc)) o.y = y;
  }
  // 가려는 방향이 막혔으면 비켜 갈 방향을 고름
  pickDir(o, a, look, m = 30) {
    const az = o.avz && this.zone(o.x, o.y) != 3,
      ok = b => {
        for (const f of [0.5, 1]) {
          const px = o.x + Math.cos(b) * look * f,
            py = o.y + Math.sin(b) * look * f;
          if (
            px < 58 ||
            px > 742 ||
            py < 58 ||
            py > 302 ||
            this.blk(px, py, m + 1) ||
            (az && this.zone(px, py) == 3)
          )
            return false;
        }
        return true;
      };
    if (ok(a)) {
      if (o.svt > 0) o.svt -= 1 / 60;
      else o.sv = 0;
      return a;
    }
    const sd = o.sv || (Math.random() < 0.5 ? 1 : -1);
    for (const z of [sd, -sd])
      for (let k = 1; k <= 6; k++) {
        const b = a + z * k * 0.42;
        if (ok(b)) {
          o.sv = z;
          o.svt = 0.8;
          return b;
        }
      }
    return a + Math.PI;
  }
  // 방향을 골라 속도만큼 이동, 끼면 비켜 가기 값(stk)을 바꿈
  steer(o, a, v, dt, m = 30) {
    const b = this.pickDir(o, a + (o.stk || 0), Math.max(30, v * 0.35), m),
      x0 = o.x,
      y0 = o.y;
    this.mv(o, Math.cos(b) * v * dt, Math.sin(b) * v * dt, m);
    if (v > 5 && Math.hypot(o.x - x0, o.y - y0) < v * dt * 0.2)
      o.stk = ((o.stk || 0) + (o.sv || 1) * 0.5) % 6.283;
    else if (o.stk) o.stk *= 0.9;
    o.sa = b;
    return b;
  }
  // 가까운 엄폐물(바위·광물) 찾기
  nearCover(o, th, w) {
    let b = null,
      bs = 0;
    for (const c of this.cur.obs) {
      if (w == 1 ? c[2] < 1 : c[2] != 0) continue;
      const cx = (c[0] + 0.5) * C.T,
        cy = (c[1] + 0.5) * C.T,
        dm = Math.hypot(cx - o.x, cy - o.y);
      if (dm > 200) continue;
      const sc = Math.hypot(cx - th.x, cy - th.y) - dm;
      if (sc > bs) {
        bs = sc;
        b = [cx, cy];
      }
    }
    return b;
  }
  // 가까운 웅덩이 찾기
  nearPool(o, th) {
    let b = null,
      bs = 0;
    for (const q of this.cur.pl || []) {
      const l = q.lb[0],
        dm = Math.hypot(l.x - o.x, l.y - o.y);
      if (dm > 230) continue;
      const sc = Math.hypot(l.x - th.x, l.y - th.y) - dm;
      if (sc > bs) {
        bs = sc;
        b = [l.x, l.y];
      }
    }
    return b;
  }
  // ===== 2구역 =====
  nextZone() {
    this.lv.rooms.forEach(m => {
      m.food.forEach(f => {
        if (f.spr) {
          f.spr.destroy();
          f.spr = null;
        }
      });
      m.en.forEach(e => {
        for (const k of ['spr', 'lvT', 'ring', 'mk', 'lsh'])
          if (e[k]) {
            e[k].destroy();
            e[k] = null;
          }
        if (e.aim) {
          e.aim.forEach(r => r.destroy());
          e.aim = null;
        }
      });
    });
    (this.prj || []).forEach(q => q.o.destroy());
    this.prj = [];
    const oldLv = this.lv,
      oldZ = this.zi || 1;
    this.zi++;
    this.lv = gen(this.zi);
    if (this.mq && this.mq.st == 'open') {
      this.mq.room = this.lv.start;
      this.mq.x = null;
    }
    this.zt0 = this.time.now;
    this.exR = 0;
    this.exT = 0;
    this.seenP = {};
    if (this.exTx) this.exTx.setVisible(false);
    const p = this.pl;
    p.setPosition(400, 180);
    p.setVelocity(0, 0);
    this.vx = this.vy = this.jx = this.jy = 0;
    this.sp.forEach((q, i) => {
      q.x = 400 - 7 * (i + 1);
      q.y = 184;
    });
    this.en = Math.min(this.emax, this.en + 30);
    this.inv = 1.5;
    this.enter(this.lv.start);
    this.freeTex(oldLv, oldZ);
    this.saveG();
    const ov = this.add.rectangle(400, 180, 800, 360, 0x05030a, 1).setDepth(150);
    this.tweens.add({ targets: ov, alpha: 0, duration: 1000, onComplete: () => ov.destroy() });
    // 구역 소개: 화면 위쪽 띠(y 102~173, 가운데 플레이어를 가리지 않음)에 2.4초. 떠 있는 동안 생태 관찰 줄·시작 안내는 숨기고 새 관찰은 미룸
    if (this.hint) {
      this.hint.destroy();
      this.hint = null;
    }
    if (this.bHint) {
      this.tweens.killTweensOf(this.bHint);
      this.bHint.destroy();
      this.bHint = null;
    }
    this.znT = this.time.now + 2400;
    const t1 = this.add
        .text(400, 118, this.zi + '구역 — 심연 산호초', ST({ fontSize: '18px', fontStyle: 'bold', color: '#e8d0ff' }))
        .setOrigin(0.5)
        .setDepth(151),
      t2 = this.add
        .text(
          400,
          133,
          '공허 산호 숲과 심연의 감시탑 · 몬스터가 한층 강하다 · 체력 +30' +
            (this.zi == 2 ? '\n변이 한계가 3번 → 5번으로 늘었다' : ''),
          ST({ fontSize: '12px', color: '#d9cff0', align: 'center', lineSpacing: 2 })
        )
        .setOrigin(0.5, 0)
        .setDepth(151);
    const bd = this.add
      .rectangle(400, 102, Math.max(t1.width, t2.width) + 32, t2.y + t2.height + 6 - 102, 0x05030a, 0.72)
      .setOrigin(0.5, 0)
      .setDepth(150.5);
    this.tweens.add({
      targets: [bd, t1, t2],
      alpha: 0,
      delay: 1800,
      duration: 600,
      onComplete: () => {
        bd.destroy();
        t1.destroy();
        t2.destroy();
      }
    });
  }
  // 몬스터 스프라이트·레벨 글자 만들기
  mkSpr(e) {
    this.lvl(e);
    e.lvT = this.add
      .text(e.x, e.y, 'Lv.' + e.lv, ST({ fontSize: '12px', fontStyle: 'bold' }))
      .setOrigin(1, 0.5)
      .setDepth(60);
    e.lvc = null;
    if (e.k == 'rek') {
      if (e.st != 'up') e.st = 'under';
      e.tm = 0;
      e.trk = 0;
      e.spr = this.add
        .image(e.x, e.y, e.st == 'up' ? this.skin(e, 'rek') : this.skin(e, 'mound'))
        .setDepth(e.st == 'up' ? 9 : 1.6)
        .setTint(e.st != 'up' && (this.zi || 1) >= 2 ? 0xa098b8 : 0xffffff);
    } else if (e.k == 'gna') {
      e.st = 'idle';
      e.spr = this.add.image(e.x, e.y, this.skin(e, 'gna')).setDepth(6);
    } else if (e.k == 'lmp') {
      this.vtxTex();
      e.st = 'swim';
      e.wx = null;
      e.spr = this.add.image(e.x, e.y, 'lmpH').setDepth(12);
      e.sg = [];
      for (let i = 0; i < 6; i++)
        e.sg.push(
          this.add
            .image(e.x, e.y + 7 + 5.5 * i, 'lmpS')
            .setDepth(11.9 - i * 0.01)
            .setScale(1 - i * 0.1)
        );
      if (e.to == null) e.to = Math.random() * 5.2;
    } else if (e.k == 'vdl') {
      e.st = 'orbit';
      e.oa = null;
      e.spr = this.add.image(e.x, e.y, 'vdl').setDepth(12);
    } else if (e.k == 'spn') {
      e.st = e.home && e.home.on ? 'hide' : 'out';
      e.wu = 0;
      e.bn = 0;
      e.cd = Math.max(e.cd || 0, 0.8);
      e.spr = this.add.image(e.x, e.y, 'spn').setDepth(8.7);
    } else if (e.k == 'lsp') {
      e.wu = 0;
      e.cd = Math.max(e.cd || 0, 1);
      e.spr = this.add.image(e.x, e.y, 'lsp').setDepth(41).setScale(1.3);
    } else if (e.k == 'qn') {
      e.st = e.st == 'idle' ? 'idle' : 'fight';
      e.spr = this.add.image(e.x, e.y, 'qn').setDepth(9);
    } else if (e.mb) {
      const tk = { hcr: 'hcrH', atl: 'atlM', obs: 'obsE', gdk: 'gdkA0' }[e.k];
      e.spr = this.add
        .image(e.x, e.y, tk || (e.k == 'rkb' && e.st == 'under' ? 'rkbm' : e.k))
        .setDepth({ hcr: 1.2, obs: 3.05 }[e.k] || 9);
      e.lvT.setVisible(false);
    } else if (e.k == 'sw') {
      e.spr = this.add.image(e.x, e.y, 'swQ').setDepth(9).setScale(1.2);
      e.lvT.setVisible(false);
    } else if (e.k == 'em') {
      e.spr = this.add.image(e.x, e.y, 'emS').setDepth(1.3).setAlpha(0.85);
      e.lvT.setVisible(false);
    } else if (e.k == 'rw') {
      e.spr = this.add.image(e.x, e.y, 'rw').setDepth(9).setAlpha(0).setScale(1.2);
      e.lvT.setVisible(false);
    } else if (e.k == 'wd') {
      e.st = e.st == 'idle' ? 'idle' : 'track';
      e.fa = e.fa || 0;
      e.spr = this.add.image(e.x, e.y, 'wd').setDepth(9).setRotation(e.fa);
    } else {
      e.st = 'idle';
      e.t = 0;
      e.spr = this.add.image(e.x, e.y, this.skin(e, 'kha')).setDepth(9);
    }
  }
  // HUD 전체 보이기/숨기기(연출 중)
  hudVis(v) {
    [
      this.gfx,
      this.gL,
      this.gR,
      this.pnL,
      this.pnR,
      this.t1,
      this.tHp,
      this.t2,
      this.etx,
      this.atx,
      this.dshG,
      this.dshTx,
      this.gQ,
      this.xpT,
      this.xpL
    ]
      .concat(Object.values(this.lqT || {}))
      .concat(this.rgT || [], [this.rgL, this.rwNm, this.swNm, this.skG, this.skT, this.mqT])
      .forEach(o => {
        if (o) o.setVisible(v);
      });
    if (this.mtx && !v) this.mtx.setVisible(false);
  }
  // 연출 시작: 조작 멈추고 HUD 숨김, 끝나면 콜백
  cineStart(dur, fn, end) {
    this.cine = { t: 0, dur, fn, end, skip: 1 };
    this.pl.setVelocity(0, 0);
    this.vx = this.vy = this.jx = this.jy = 0;
    this.joy = null;
    this.eat = null;
    this.hudVis(false);
    if (this.hint) {
      this.hint.destroy();
      this.hint = null;
    }
  }
  // 연출 진행(스페이스·엔터로 건너뛰기)
  cineU(dt) {
    const c = this.cine;
    this.pl.setVelocity(0, 0);
    const k = this.k;
    if (Phaser.Input.Keyboard.JustDown(k.SPACE) || Phaser.Input.Keyboard.JustDown(k.ENTER)) c.t = c.dur;
    c.t = Math.min(c.dur, c.t + dt);
    c.fn(c.t, dt);
    this.worm(dt, this.time.now, 0, 1);
    if (c.t >= c.dur) {
      this.cine = null;
      this.hudVis(true);
      c.end();
    }
  }
  // 갑각 3단계 부활: 껍질을 벗고 체력 일부로 다시 일어남
  revive() {
    this.rvU = 1;
    const p = this.pl,
      R = 120,
      x = p.x,
      y = p.y;
    this.en = this.emax * 0.35;
    this.inv = 2;
    this.cry = CRM;
    this.slow = 0;
    this.emPull = null;
    // 벗은 껍질: 몸 모양 그대로 하얗게 남았다가 사라진다
    for (const o of [this.hd, ...this.sg]) {
      const h = this.add
        .image(o.x, o.y, o.texture.key)
        .setRotation(o.rotation)
        .setScale(o.scaleX * 1.15, o.scaleY * 1.15)
        .setDepth(8.8)
        .setTintFill(0xe8e0f8)
        .setAlpha(0.8);
      this.tweens.add({ targets: h, alpha: 0, duration: 1600, delay: 300, onComplete: () => h.destroy() });
    }
    // 충격파 + 껍질 조각
    for (let k = 0; k < 3; k++) {
      const r = this.add
        .ellipse(x, y, 40, 26)
        .setStrokeStyle(3 - k, 0xe8d8ff, 0.9)
        .setDepth(12);
      this.tweens.add({
        targets: r,
        scaleX: 6 - k,
        scaleY: 6 - k,
        alpha: 0,
        delay: k * 90,
        duration: 520,
        onComplete: () => r.destroy()
      });
    }
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * 6.283 + Math.random() * 0.2,
        b = this.add
          .rectangle(x, y, 6, 4, [0xb0a6c8, 0xece6f8, 0x6e6484][i % 3])
          .setRotation(a)
          .setDepth(12);
      this.tweens.add({
        targets: b,
        x: x + Math.cos(a) * (R * 0.7 + Math.random() * 50),
        y: y + Math.sin(a) * (R * 0.45 + Math.random() * 30),
        angle: Math.random() * 360,
        alpha: 0,
        duration: 700,
        ease: 'Quad.out',
        onComplete: () => b.destroy()
      });
    }
    const f = this.add.rectangle(400, 180, 800, 360, 0xd8f0ff, 0.6).setDepth(140);
    this.tweens.add({ targets: f, alpha: 0, duration: 450, onComplete: () => f.destroy() });
    this.cameras.main.shake(350, 0.012);
    for (const m of this.cur.en)
      if (m.on) {
        const dx = m.x - x,
          dy = m.y - y,
          d = Math.hypot(dx, dy) || 1;
        if (d < R + (m.br || 0)) {
          this.dmgM(m, this.emax * 0.3);
          if (m.on && !m.mb && !{ spn: 1, qn: 1, wd: 1, rw: 1, em: 1, sw: 1 }[m.k])
            this.mv(m, (dx / d) * 70, (dy / d) * 70, 30);
        }
      }
    for (const L of [this.eprj, this.emb, this.mbb, this.prj])
      if (L)
        for (const q of L)
          if (Math.hypot(q.x - x, q.y - y) < R) {
            q.t = 0;
            if (q.o) q.o.setVisible(false);
          }
    this.bd.forEach(o => {
      o.setTintFill(0xbfeaff);
      this.time.delayedCall(220, () => o.clearTint());
    });
    const t = this.add
      .text(
        x,
        y - 34,
        '갑각 폭발 탈피! — 껍질을 벗고 되살아났다',
        ST({ fontSize: '14px', fontStyle: 'bold', color: '#bfeaff' })
      )
      .setOrigin(0.5)
      .setDepth(70);
    this.tweens.add({
      targets: t,
      y: y - 64,
      alpha: 0,
      delay: 900,
      duration: 800,
      onComplete: () => t.destroy()
    });
  }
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

  // Phaser 매 프레임 진입점: upd()를 오류 보호 안에서 부름
  update(t, ms) {
    try {
      this.upd(t, ms);
    } catch (e) {
      this.errN = (this.errN || 0) + 1;
      vpErr(e, 'update');
    }
  }
  // 매 프레임 본체: 입력·이동·전투·몬스터·생태·HUD 갱신
  upd(t, ms) {
    if (this.over || this.paused) return;
    if (this.slowMo > 0) this.slowMo -= ms / 1000;
    const dt = Math.min(ms / 1000, 0.05) * (this.slowMo > 0 ? 0.35 : 1),
      p = this.pl,
      a = this.cur,
      k = this.k,
      L = this.lv;
    this.fxLow = this.children.list.length > 520;
    this.hkT = (this.hkT || 0) - dt;
    if (this.hkT <= 0) {
      this.hkT = 5;
      this.dec = this.dec.filter(o => o && o.scene);
      this.svN = (this.svN || 0) + 1;
      if (this.svN % 3 == 0) this.saveG();
    }
    if (this.cine) {
      this.cineU(dt);
      return;
    }
    if (this.tr) {
      this.tunnel(dt);
      return;
    }
    if (this.molt) {
      this.moltU(t);
      return;
    }
    if (Phaser.Input.Keyboard.JustDown(k.F)) {
      if (this.moltSafe()) this.moltOpen();
      else if (!(this.msT > this.time.now)) {
        this.msT = this.time.now + 1200;
        this.pop('주변에 적이 있어 탈피할 수 없다', this.pl.x, this.pl.y);
      }
    }
    let ix = 0,
      iy = 0,
      fr = 0;
    const J0 = this.joy,
      J = J0 && { x: J0.x / VZ, y: J0.y / VZ, isDown: J0.isDown };
    if (J && J.isDown) {
      const o = this.jo || (this.jo = { x: J.x, y: J.y });
      let vx = J.x - o.x,
        vy = J.y - o.y,
        l = Math.hypot(vx, vy);
      if (l > 58) {
        const k = (l - 58) / l;
        o.x += vx * k;
        o.y += vy * k;
        vx = J.x - o.x;
        vy = J.y - o.y;
        l = 58;
      }
      fr = Math.min(1, Math.max(0, (l - 6) / 40));
      if (l > 0) {
        ix = vx / l;
        iy = vy / l;
      }
    }
    const kx = k.RIGHT.isDown - k.LEFT.isDown,
      ky = k.DOWN.isDown - k.UP.isDown;
    if (kx || ky) {
      const l = Math.hypot(kx, ky);
      ix = kx / l;
      iy = ky / l;
      fr = k.SHIFT.isDown ? Math.min(1, 60 / (this.spd * C.T)) : 1;
    }
    // 가속/감속
    this.slow = (this.slow || 0) - dt;
    if (this.slow > 0 && Math.random() < 0.2) {
      const b = this.add.circle(p.x + (Math.random() - 0.5) * 20, p.y, 1.8, 0xc070ff, 0.7).setDepth(12);
      this.tweens.add({ targets: b, y: p.y + 14, alpha: 0, duration: 400, onComplete: () => b.destroy() });
    }
    const sp =
      this.spd *
      C.T *
      (this.slow > 0 ? 0.6 : 1) *
      (this.hasteT > 0 ? 1.3 : 1) *
      (this.chg ? 1 - (0.55 * this.chg.t) / 1.2 : 1);
    {
      const bx = p.body.velocity.x,
        by = p.body.velocity.y,
        lx = this.lgX || 0,
        ly = this.lgY || 0;
      this.vx = lx && Math.abs(bx) < Math.abs(lx) * 0.99 && Math.sign(bx) !== Math.sign(lx) ? 0 : bx - lx;
      this.vy = ly && Math.abs(by) < Math.abs(ly) * 0.99 && Math.sign(by) !== Math.sign(ly) ? 0 : by - ly;
      if (lx && Math.sign(bx) !== Math.sign(lx) && Math.abs(bx) < 1) this.vx = 0;
      if (ly && Math.sign(by) !== Math.sign(ly) && Math.abs(by) < 1) this.vy = 0;
    }
    const kk = Math.min(1, dt * 22);
    this.jx += (ix * fr - this.jx) * kk;
    this.jy += (iy * fr - this.jy) * kk;
    const fw = this.vtG > this.time.now ? [0, 0] : this.flowAt(p.x, p.y),
      tx = this.jx * sp + fw[0],
      ty = this.jy * sp + fw[1],
      dx = tx - this.vx,
      dy = ty - this.vy,
      l2 = Math.hypot(dx, dy),
      m = (sp / C.ACC) * dt;
    if (l2 <= m) {
      this.vx = tx;
      this.vy = ty;
    } else {
      this.vx += (dx / l2) * m;
      this.vy += (dy / l2) * m;
    }
    if (this.dshT > 0) {
      this.dshT -= dt;
      const c = Math.cos(this.dshA),
        sn = Math.sin(this.dshA),
        v = this.dshT > 0 ? 490 : sp;
      p.setVelocity(c * v, sn * v);
      this.lgX = this.lgY = 0;
      if (this.dshT <= 0) {
        this.vx = c * sp;
        this.vy = sn * sp;
      }
    } else if (this.lgT > 0) {
      this.lgT -= dt;
      this.lgX = Math.cos(this.lgA) * 110;
      this.lgY = Math.sin(this.lgA) * 110;
      p.setVelocity(this.vx + this.lgX, this.vy + this.lgY);
    } else {
      this.lgX = this.lgY = 0;
      p.setVelocity(this.vx, this.vy);
    }
    // 모서리 미끄러짐: 한 축으로 밀다 바위 모서리에 살짝 걸리면 옆으로 비켜 지나감
    {
      const B = p.body,
        bl = B.blocked,
        hx = Math.abs(this.jx) > Math.abs(this.jy) * 1.4,
        hy = Math.abs(this.jy) > Math.abs(this.jx) * 1.4;
      if (
        fr > 0.3 &&
        ((hx && (this.jx > 0 ? bl.right : bl.left)) || (hy && (this.jy > 0 ? bl.down : bl.up)))
      ) {
        const sx = hx ? Math.sign(this.jx) : 0,
          sy = hy ? Math.sign(this.jy) : 0;
        let sd = 0;
        for (let k = 2; k <= 14 && !sd; k += 2)
          for (const s of [1, -1]) {
            const ox = hy ? s * k : sx * 3,
              oy = hx ? s * k : sy * 3;
            if (!this.physics.overlapRect(B.x + ox, B.y + oy, B.width, B.height, false, true).length) {
              sd = s;
              break;
            }
          }
        if (sd) {
          const v = sp * 0.9;
          if (hx) p.setVelocity(sx * sp * 0.4, sd * v);
          else p.setVelocity(sd * v, sy * sp * 0.4);
        }
      }
    }
    // 방향 (경계 10도 떨림 방지)
    if (fr > 0.05) {
      const ang = ((Math.atan2(iy, ix) * 180) / Math.PI + 360) % 360,
        cu = (90 + 90 * this.dir) % 360,
        df = Math.abs(((ang - cu + 540) % 360) - 180);
      if (df > 57) this.dir = Math.round(((ang - 90 + 360) % 360) / 90) % 4;
    }
    const spd = Math.hypot(this.vx, this.vy);

    {
      const rk = a.en.some(m => m.on && m.k == 'rek'),
        qt = rk && fr > 0.05 && spd > 8 && spd <= 70;
      if (rk && !this.qtx)
        this.qtx = this.add.text(16, 64, '', ST({ fontSize: '12px', fontStyle: 'bold' })).setDepth(61);
      if (this.qtx) {
        this.qtx.setVisible(rk);
        if (rk)
          this.qtx.setPosition(
            16,
            this.boss ? 54 : 54 + (this.lqH || 70) + (this.time.now - this.t0 < 25000 ? 16 : 6)
          );
        if (rk)
          this.qtx
            .setText(
              qt
                ? '● 조용히 이동 중 — 땅울음이 못 느낀다'
                : spd > 70
                  ? '○ 발소리가 땅을 울린다 (천천히: 조이스틱 반만 / Shift)'
                  : ''
            )
            .setColor(qt ? '#7be0a8' : '#ff9ac0');
      }
    }
    this.worm(dt, t, spd, sp);
    this.moApply(dt);
    this.brDraw(dt);
    const zk = this.zone(p.x, p.y + 4);
    if (zk !== this.zk) {
      this.zk = zk;
      this.pt = 0;
      this.bd.forEach(o => {
        o.setAlpha(zk == 2 ? 0.3 : 1);
        if (zk == 3) o.setTint(0x9ee0a0);
        else o.clearTint();
      });
    }
    this.bushU(dt, zk == 2);
    if (zk == 3) {
      this.lpz = this.time.now;
      this.en -= 1.5 * dt;
      this.pt = (this.pt || 0) - dt;
      if (this.pt <= 0) this.tox(p);
    }
    if (this.zi > 1) {
      this.mt = (this.mt || 0) - dt;
      if (this.mt <= 0) {
        this.mt = 0.28;
        const x = 40 + Math.random() * 720,
          y = 70 + Math.random() * 260,
          b = this.add
            .circle(x, y, 0.8 + Math.random() * 1.2, Math.random() < 0.5 ? 0x7a8aff : 0xc080ff, 0.55)
            .setDepth(13);
        this.tweens.add({
          targets: b,
          y: y - 26 - Math.random() * 30,
          x: x + (Math.random() - 0.5) * 20,
          alpha: 0,
          duration: 2600,
          onComplete: () => b.destroy()
        });
      }
    }
    this.bt = (this.bt || 0) - dt;
    if (this.bt <= 0 && a.pl && a.pl.length) {
      this.bt = 0.22;
      const l = pick(pick(a.pl).lb),
        an = Math.random() * 6.283,
        rr = Math.random() * 0.7,
        b = this.add
          .circle(
            l.x + Math.cos(an) * l.rx * rr,
            l.y + Math.sin(an) * l.ry * rr,
            1.5 + Math.random() * 2,
            0xb6ff7a,
            0.8
          )
          .setDepth(0.65);
      this.tweens.add({ targets: b, scale: 1.8, alpha: 0, duration: 700, onComplete: () => b.destroy() });
    }
    // 땅굴 진입
    if (this.hlk && Math.hypot(p.x - this.hlk[0], p.y - this.hlk[1]) > 40) this.hlk = null;
    for (const kk in a.hp || {}) {
      if (!a.d[kk] || (a.ct[kk] != 'hole' && a.ct[kk] != 'rift' && a.ct[kk] != 'vort')) continue;
      const [hc, hr] = a.hp[kk],
        hx = (hc + 0.5) * C.T,
        hy = (hr + 0.5) * C.T;
      if (!this.seenP[a.ct[kk]] && Math.hypot(p.x - hx, p.y - hy) < 120) {
        this.seenP[a.ct[kk]] = 1;
        const tx = this.add
          .text(
            Phaser.Math.Clamp(hx, 110, 690),
            Math.max(52, hy - 30),
            a.ct[kk] == 'hole' ? '땅울음 굴' : a.ct[kk] == 'vort' ? '소용돌이' : '공허 균열',
            ST({
              fontSize: '12px',
              fontStyle: 'bold',
              align: 'center',
              backgroundColor: '#241c38',
              padding: { x: 8, y: 4 }
            })
          )
          .setOrigin(0.5, 1)
          .setDepth(62);
        this.tweens.add({
          targets: tx,
          alpha: 0,
          delay: 2500,
          duration: 600,
          onComplete: () => tx.destroy()
        });
      }
      if (!this.hlk && Math.hypot(p.x - hx, p.y - hy) < 15) {
        const DD = { N: [-1, 0, 'S'], S: [1, 0, 'N'], W: [0, -1, 'E'], E: [0, 1, 'W'] }[kk],
          b = L.at(a.r + DD[0], a.c + DD[1]);
        if (b) {
          this.tr = { t: 0, hx, hy, b, o: DD[2], x0: p.x, y0: p.y, kind: a.ct[kk] };
          p.setVelocity(0, 0);
          return;
        }
      }
    }
    // 방 이동
    let nr = null,
      nx = p.x,
      ny = p.y;
    if (p.x < 6) {
      nr = L.at(a.r, a.c - 1);
      nx = 748;
    } else if (p.x > C.W - 6) {
      nr = L.at(a.r, a.c + 1);
      nx = 52;
    } else if (p.y < 6) {
      nr = L.at(a.r - 1, a.c);
      ny = 300;
    } else if (p.y > C.H - 6) {
      nr = L.at(a.r + 1, a.c);
      ny = 60;
    }
    if (nr) {
      p.setPosition(nx, ny);
      this.sp.forEach((q, i) => {
        q.x = nx - Math.cos(this.ang) * 7 * (i + 1);
        q.y = ny + 4 - Math.sin(this.ang) * 7 * (i + 1);
      });
      this.enter(nr);
    }
    // 섭취
    const hold = (this.eat && this.eat.isDown) || k.W.isDown;
    let tg = null,
      bd = 34;
    this.moEat = null;
    for (const f of this.cur.food)
      if (f.on) {
        const d = Math.hypot(f.spr.x - p.x, f.spr.y - p.y);
        if (d < bd) {
          bd = d;
          tg = f;
        }
      }
    for (const f of this.cur.food)
      if (f.on) {
        if (f.t == 'h') {
          this.ecoFu(f, t);
          if (f.die < t) {
            this.ecoRot(f);
            continue;
          }
        }
        if (f.hm && f.spr) {
          f.spr.setScale(1 + 0.08 * Math.sin(t / 70), 1 - 0.06 * Math.sin(t / 70));
        } else if (f.t != 'c' && f.t != 'h' && !(hold && f === tg)) {
          this.flee(f, dt, p);
        }
        if (hold && f === tg && !(f.ready > t) && !(this.sil > 0)) {
          f.p += dt / C.F[f.t].t;
          this.moEat = f;
        } else f.p = Math.max(0, f.p - dt * 2);
        if (f.p >= 1) this.consume(f);
      }
    this.bcd -= dt;
    this.inv -= dt;
    this.sil = Math.max(0, (this.sil || 0) - dt);
    if (a.vt) this.swirl(dt);
    this.regen(dt);
    this.ecoU(dt);
    this.v131U(dt);
    this.v134U(dt);
    this.v136U(dt);
    this.v139U();
    this.v141U(dt);
    this.gateU(t, p);
    if (this.rfs && this.rfs.length && Math.random() < 0.3) {
      const [x, y] = pick(this.rfs),
        an = Math.random() * 6.283,
        b = this.add.circle(x + Math.cos(an) * 22, y + Math.sin(an) * 28, 1.5, 0xe0a0ff, 0.9).setDepth(12);
      this.tweens.add({ targets: b, x, y, alpha: 0, duration: 500, onComplete: () => b.destroy() });
    }
    if (this.dk) {
      this.dk
        .clear()
        .fill(0x05030a, 0.94)
        .erase('lit', p.x - 110, p.y - 106);
      if (a.gm) {
        if (!this.lsm) this.lsm = this.make.image({ key: 'lit', add: false });
        for (const [x, y] of a.gm) {
          this.lsm.setScale(0.48 + Math.sin(t / 400 + x) * 0.04).setPosition(x, y);
          this.dk.erase(this.lsm);
        }
      }
    }
    if (a.wtc) {
      this.pt2 = (this.pt2 || 0) - dt;
      if (this.pt2 <= 0) {
        this.pt2 = 0.18;
        const cx = (a.wtc[0] + 1) * C.T,
          cy = (a.wtc[1] + 0.2) * C.T,
          b = this.add
            .circle(
              cx + (Math.random() - 0.5) * 110,
              cy + (Math.random() - 0.5) * 60,
              1.5,
              Math.random() < 0.5 ? 0xffe080 : 0xb0ffc0,
              0.9
            )
            .setDepth(12);
        this.tweens.add({
          targets: b,
          y: b.y + 30 + Math.random() * 30,
          x: b.x + (Math.random() - 0.5) * 30,
          alpha: 0,
          duration: 1800,
          onComplete: () => b.destroy()
        });
      }
    }
    this.atkU(dt, k);
    this.req = 0;
    this.linPre();
    if (this.bmD) this.beamU(dt);
    else this.lit = 0;
    this.foe(dt, p);
    this.linPost(dt);
    this.prjU(dt, p);
    this.eprjU(dt, p);
    this.mbU(dt, p);
    if (this.cine) return;
    if (this.cur.cor) this.corU();
    this.pprjU(dt);
    this.famU(dt);
    // 에너지/종료

    if (this.en <= 0 && this.lin.c >= 3 && !this.rvU) this.revive();
    if (this.en <= 0) {
      this.en = 0;
      this.hud();
      const n = L.rooms.filter(r => r.seen).length,
        lh = this.lastHit,
        byHit = lh && this.time.now - lh.t < 1500,
        pz = !byHit && this.time.now - (this.lpz ?? -9e9) < 1500,
        tm = Math.round((this.time.now - this.t0) / 1000);
      return this.end(
        byHit ? lh.src + '에 쓰러졌다' : pz ? '독 웅덩이에 쓰러졌다' : '힘이 다해 쓰러졌다',
        (this.zi > 1 ? this.zi + '구역  ·  ' : '') +
          '생존 ' +
          Math.floor(tm / 60) +
          ':' +
          String(tm % 60).padStart(2, '0') +
          '  ·  Lv.' +
          this.plv +
          '  ·  탈피 ' +
          this.molts +
          '회  ·  처치 ' +
          (this.kc || 0) +
          '  ·  방 ' +
          n +
          ' / 16',
        '다시 시작',
        byHit
          ? {
              '낫그늘의 할퀴기':
                '붉은 부채꼴이 보이면 뒤로 빠질 것 · 바위나 나무 곁에서 싸우면 고립 추가 피해가 없다',
              '낫그늘의 도약': '바닥에 발톱 자국이 뜨면 그 자리를 벗어날 것',
              '낫그늘의 공허 가시': '보랏빛 조준선이 보이면 옆으로 비킬 것 · 바위 뒤에 숨으면 가시가 막힌다',
              '땅울음의 솟구치기':
                '붉은 원이 퍼지면 원 밖으로 · 천천히 움직이면(조이스틱 반만 / Shift) 땅울음이 못 느낀다',
              '땅울음의 물기': '솟아오른 땅울음은 느리다 — 체력이 적으면 거리를 벌릴 것',
              '보이드링 무리': '소용돌이의 보이드링은 수가 정해져 있다 — 방 가장자리에서 하나씩 상대할 것',
              '가시 산호충의 가시':
                '노란 조준선이 보이면 옆으로 비킬 것 · 산호를 물어 부수면 산호충이 끌려 나온다',
              '빛 포자의 빛 화살': '빛 포자는 빛줄기에 닿아 있을 때만 쏜다 — 기둥 그림자나 덤불로 숨을 것',
              '산호 여왕의 물기': '붉은 부채꼴이 보이면 옆으로 비킬 것 · 분홍 원이 보이면 원 밖으로 빠질 것',
              '감시자의 광선': '빛이 붉게 좁아지면 빛줄기 밖으로 · 뒤로 돌아가 등의 발광 기관을 물 것',
              '여제의 돌진': '붉은 띠가 깔리면 띠 밖으로 — 꺼진 불빛 쪽으로는 다시 돌진하지 않는다',
              '여제의 꼬리': '붉은 선이 그어지면 선에서 옆으로 비킬 것',
              '산호 가시': '발밑에 붉은 원이 생기면 계속 움직일 것 — 멈추면 연달아 맞는다',
              '수면의 파문': '여제가 다시 잠길 때 머리 근처의 물결이 터진다 — 물고 나서 바로 빠질 것',
              '가면의 합창': '가면에서 부채꼴로 쏟아진다 — 나와 거울 속의 나 둘 다 탄을 피해야 한다',
              '틈의 이빨': '들숨 동안 여제 곁(나 또는 거울 속의 나)에 있으면 이빨에 베인다',
              '여제의 들숨 — 삼켜짐': '붉은 점이 모이면 들숨 — 여제 반대쪽 끝으로 헤엄칠 것',
              '떨어지는 가면': '붉은 원은 나와 거울 속의 나 양쪽에 생긴다 — 둘 다 원 밖으로',
              '거울 뒤집기': '거울이 하얗게 번쩍이면 곧 자리가 바뀐다 — 바뀐 뒤 바로 들숨이나 합창이 온다',
              '여제의 날개': '여제 몸 근처에 머물면 날개에 베인다 — 반대편에서 거울로 공격할 것',
              '낫그늘의 매복': '낫그늘이 덤불 속에서 사라지면 곧 덮친다 — 붉은 선이 깔리면 옆으로 비킬 것',
              '땅울음의 굴 줄기': '붉은 원이 줄지어 생기면 줄에서 옆으로 비킬 것',
              '각성한 땅울음의 솟구치기': '발밑에 큰 붉은 원이 생기면 원 밖으로 — 둔덕이 다가오는 쪽을 볼 것',
              '각성한 땅울음의 물기': '솟아오른 땅울음 앞의 붉은 부채꼴을 피할 것',
              '여왕의 산호 가시': '날아오는 가시를 마주 보고 물면 되받아친다 — 결정 갑옷을 깨는 유일한 방법',
              '산호 감옥': '산호 고리가 생기면 가시가 없는 틈으로 빠져나갈 것',
              '산호 감옥의 가시': '고리의 가시를 그냥 넘으면 긁힌다 — 틈으로 나갈 것',
              '여왕의 촉수': '여왕 앞에 긴 붉은 부채꼴이 깔리면 옆으로',
              '결정 비': '붉은 원 밖으로 — 계속 움직일 것',
              '각성한 감시자의 광선': '광선 여러 줄이 방을 쓴다 — 등불 기둥 뒤에 숨거나 광선 사이로 빠질 것',
              '각성한 감시자의 집중 광선': '붉은 선이 깜빡이면 옆으로 비킬 것',
              '감시자의 갑주 가시':
                '감시자 곁에 오래 붙어 있으면 갑주 가시가 솟는다 — 큰 붉은 원이 보이면 물러날 것',
              '눈부신 섬광': '화면이 밝아지면 등불 기둥 뒤 어두운 그림자로 숨을 것',
              '허기의 턱': '떠다니는 턱에 닿으면 물린다 — 붉은 선이 깔리면 그 줄에서 비킬 것',
              '허기의 턱 — 내리꽂기':
                '붉은 원이 나를 따라 찍힌다 — 멈추지 말고 계속 움직일 것 · 그동안 가운데 구멍을 물 수 있다',
              '허기의 턱 — 맞물림': '두 턱 사이에 붉은 줄이 생기면 줄 밖으로',
              '허기의 들숨': '붉은 점이 모이면 들숨 — 구멍 반대쪽으로 헤엄치고, 유충을 먼저 먹어 둘 것',
              '정동 집게왕의 돌진':
                '넓은 붉은 띠가 깔리면 옆으로 — 등에 수정이 있으면 돌진을 막아 기절시킬 수 있다(부서진 기둥의 파편을 먹을 것)',
              '수정 집게 내리찍기': '집게가 들리면 원 밖으로 — 이어서 앞쪽으로 수정 가시가 줄지어 솟는다',
              '수정 가시': '내리찍기 뒤 앞쪽으로 솟는 가시 줄에서 옆으로 비킬 것',
              '정동 파편': '정동이 빛나면 발밑의 보라 원들을 피할 것',
              '작은 집게': '집게왕에게 바짝 붙어 있으면 작은 집게가 부채꼴로 휩쓴다',
              '집게왕의 씹기': '집게왕이 입을 크게 벌리면 곧 콱 문다 — 앞쪽 붉은 부채꼴 밖으로',
              '큰 집게 휘두르기': '집게를 높이 들면 넓은 붉은 부채꼴 — 멀리 물러나거나 집게왕 등 뒤로',
              '거품 분사':
                '거품은 천천히 밀려온다 — 사이 빈틈으로 빠지거나 물어서 터뜨려 길을 낼 것 · 수정 기둥 뒤에 숨으면 거품이 기둥에 터진다',
              '수정 새끼 게':
                '수정 알은 깨어나기 전에 물거나 쏴서 깨면 무기물 — 새끼 게가 달라붙으면 공격 버튼으로 하나씩 떼거나 대시로 한 번에 털어낼 것',
              '달라붙은 새끼 게': '달라붙은 새끼 게는 공격 버튼으로 하나씩 떼거나 대시로 한 번에 털어낼 것',
              '떨어지는 종유석':
                '집게왕이 천장에 매달리면 바닥의 붉은 그림자 원을 피할 것 — 떨어진 종유석은 잠시 기둥이 된다',
              '떨어지는 집게왕':
                '종유석이 그치면 집게왕이 내 위로 떨어진다 — 큰 그림자 밖으로, 착지 직후가 빈틈',
              '구르는 정동':
                '굴러오는 돌알 앞의 점선 방향을 보고 옆으로 비킬 것 — 불러들여 던질 때는 붉은 띠를 피할 것',
              '정동 지뢰':
                '봉오리가 반짝이면 곧 십자로 터진다 — 붉은 십자 줄 밖으로 · 봉오리 뒤에 서서 돌진을 유도하면 집게왕이 밟는다',
              '환초의 숨': '고리가 부풀 때는 점선 밖으로 멀리 가거나 고리 안으로 들어갈 것',
              '묶인 산호충': '산호충이 붉은 선을 그으면 옆으로 — 물어서 끊으면 고리가 무너진다',
              '가면의 눈빛': '고리 안에서는 가면이 두 줄의 눈빛을 쏜다 — 붉은 선 사이로 비킬 것',
              '석호의 물방울': '고리 안에서는 발밑에 물방울 원이 떨어진다 — 붉은 원 밖으로',
              '가면의 들숨': '들숨이 끝날 때 가면 곁에 있으면 물린다 — 고리 밖으로 빠질 것',
              '나선 구체': '껍데기 입구에서 검은 구체가 나선으로 퍼진다 — 구체 사이 빈틈으로 비킬 것',
              '촉수 내려찍기':
                '끊지 못한 촉수가 남아 위에서 내려찍는다 — 붉은 원 밖으로 · 내려찍은 뒤 누워 있을 때 물거나 쏘면 끊긴다',
              '공허 촉수':
                '붉은 줄 세 개가 깔리면 줄 밖으로 — 뻗은 촉수는 물어서 끊을 수 있고, 셋 다 끊으면 기절한다',
              '껍데기 속 공허': '껍데기에 숨으면 입구가 끌어당긴다 — 입구에서 멀리 헤엄칠 것',
              '앵무조개의 눈빛': '눈빛이 방을 쓸 때는 떠 있는 갑주 조각 뒤로',
              '먹물 파동':
                '앵무조개에게 바짝 붙으면 먹물 파동으로 밀쳐낸다 — 2페이즈는 멀리서 구체로 눈을 노릴 것',
              '튕겨 나온 구체': '껍데기에 숨은 동안 쏜 구체는 튕겨서 돌아온다 — 숨었을 땐 쏘지 말고 피할 것',
              '관찰자의 응시': '시선 안에 있으면 응시(점 5개)가 찬다 — 떠 있는 갑주 조각 그림자에 숨을 것',
              '관찰자의 광선': '광선이 방을 쓸 때는 갑주 조각 뒤에 숨을 것',
              '가장자리 눈의 빛살': '뜬 눈은 빛살을 쏜다 — 다가가 물어서 감길 것',
              '공허를 걷는 자의 칼날':
                '바닥에 틈과 붉은 원이 열리면 그 자리를 벗어날 것 — 잠시 뒤 그곳에 나타나 벤다',
              '어긋난 몸 사이의 선':
                '몸이 둘로 갈라지면 한가운데 초록 원(틈)으로 갈 것 — 가운데만 선이 끊겨 있다',
              '메아리': '보스 곁에서 물거나 침을 쏠수록 메아리가 찬다(점 5개) — 다 차면 멀리 떨어질 것',
              '떨어진 칼날': '붉은 점선을 따라 칼날이 날아갔다 돌아온다 — 점선 밖으로 비킬 것',
              '무의 구체': '검은 구체는 몸에 닿으면 침묵, 물면 삼킨다 — 마주 보고 물 것',
              '감시자의 꼬리': '감시자 등 뒤에 오래 머물면 꼬리치기가 온다 — 붉은 부채꼴이 보이면 물러날 것'
            }[lh.src] || null
          : pz
            ? '독 웅덩이 위에서는 체력이 초당 1.5씩 빠진다 — 오래 머물지 말 것'
            : '체력은 먹이를 섭취하거나 탈피하면 회복된다'
      );
    }
    if (this.cur === L.exit && Math.hypot(p.x - 400, p.y - 180) < 30) {
      this.exT = (this.exT || 0) + dt;
      this.artExitProg(this.exT);
      if (this.exT >= 1) {
        if (this.zi < 2) return this.nextZone();
        return this.bossStart();
      }
    } else {
      this.exT = 0;
      this.artExitProg(0);
    }
    if (!this.boss && !this.exR && this.time.now - this.zt0 > (this.zi > 1 ? 240000 : 300000)) {
      this.exR = 1;
      this.pop('출구의 기척이 느껴진다 — 지도를 확인할 것', 400, 140);
    }
    this.hud();
    this.skHud();
  }
  // 공허 보스전(틈 너머의 관찰자 · 공허 앵무조개): 화면 흔들림을 세기 35% · 길이 60%로
  vShk() {
    const c = this.cameras.main;
    if (c.__vs) return;
    const o = c.shake.bind(c);
    c.shake = (d, i, ...r) =>
      this.mbOn == 'v' || this.mbOn == 'c'
        ? o((d || 100) * 0.6, (i == null ? 0.005 : i) * 0.35, ...r)
        : o(d, i, ...r);
    c.__vs = 1;
  }
  // 먹이 텍스처 키(모양 변형 중 하나를 골라 고정)
  fTex(f) {
    if (f.tex) return f.tex;
    if (f.t == 's' && this.textures.exists('f_s3')) {
      const n = Math.floor(Math.random() * 3);
      return (f.tex = n ? 'f_s' + (n + 1) : 'f_s');
    }
    if (f.t == 'l' && this.textures.exists('fl1'))
      return (f.tex = 'fl' + (1 + Math.floor(Math.random() * 3)));
    return 'f_' + f.t;
  }
  // 몬스터 그림 변형 고르기(개체마다 고정)
  skin(o, b) {
    const N = { kha: 3, gna: 2, gnac: 2, rek: 2, mound: 2 }[b];
    if (!N) return b;
    if (o.skn == null) o.skn = Math.random();
    const i = Math.floor(o.skn * N),
      k = i ? b + (i + 1) : b;
    return this.textures.exists(k) ? k : b;
  }
