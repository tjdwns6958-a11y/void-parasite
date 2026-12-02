// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 핵심: 생성·방 입장·구역
  // 장면 키 'G'
  constructor() {
    super('G');
  }
  // 장면 시작: 지난 판의 객체 정리, 구역 생성, 텍스처·입력·HUD 준비, 저장 이어하기
  create() {
    const cx = {};
    if (this.create_reset(cx)) return;
    if (this.create_fields(cx)) return;
    if (this.create_keys(cx)) return;
    if (this.create_stats(cx)) return;
    if (this.create_world(cx)) return;
    if (this.create_ui(cx)) return;
    if (this.create_input(cx)) return;
  }
  // 씬 생성 — reset(create에서 나눔)
  create_reset(cx) {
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
  }
  // 씬 생성 — fields(create에서 나눔)
  create_fields(cx) {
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
    this.rfl = null;
    this.rgL = null;
    this.sil = 0;
    this.boss = false;
    this.swOn = null;
    this.swNm = null;
    this.rec = { m: [], mb: null, food: 0, swT: null };
    this.recSaved = 0;
    this.codeR = 0;
    this.cdO = null;
  }
  // 씬 생성 — keys(create에서 나눔)
  create_keys(cx) {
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
  }
  // 씬 생성 — stats(create에서 나눔)
  create_stats(cx) {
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
  }
  // 씬 생성 — world(create에서 나눔)
  create_world(cx) {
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
  }
  // 씬 생성 — ui(create에서 나눔)
  create_ui(cx) {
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
  }
  // 씬 생성 — input(create에서 나눔)
  create_input(cx) {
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
    const cx = {};
    if (this.enter_reset(a, cx)) return;
    if (this.enter_clear(a, cx)) return;
    if (this.enter_build(a, cx)) return;
    if (this.enter_finish(a, cx)) return;
  }
  // 방 입장 — reset(enter에서 나눔)
  enter_reset(a, cx) {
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
  }
  // 방 입장 — clear(enter에서 나눔)
  enter_clear(a, cx) {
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
  }
  // 방 입장 — build(enter에서 나눔)
  enter_build(a, cx) {
    this.gb = [];
    this.gts = [];
    this.rfs = [];
    cx.T = C.T;
    cx.P = (c, r) => [(c + 0.5) * cx.T, (r + 0.5) * cx.T];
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
          [x, y] = cx.P(c, r),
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
          x = (hc + 0.5) * cx.T,
          y = (hr + 0.5) * cx.T;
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
  }
  // 방 입장 — finish(enter에서 나눔)
  enter_finish(a, cx) {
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
      } else this.walls.create(...cx.P(o[0], o[1]), 'blk').setVisible(false);
      if (!grp.has(o[3])) grp.set(o[3], []);
      grp.get(o[3]).push(o);
    });
    grp.forEach((cs, g) => {
      const [, , w, , si, ac, ar] = cs[0];
      if (w == 2) this.minBig((ac + 1) * cx.T, (ar + 2) * cx.T - 2, g);
      else if (w == 1) cs.forEach(([c, r], i) => this.minSmall((c + 0.5) * cx.T, (r + 1) * cx.T - 2, g, i, r));
      else if (w == 3) {
        this.dec.push(this.add.image((ac + 0.5) * cx.T, (ar + 0.5) * cx.T + 4, 'lamp').setDepth(9.5));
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
            .image(ac * cx.T, ar * cx.T, key)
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
          f.x = cx.P(f.c, f.r)[0];
          f.y = cx.P(f.c, f.r)[1];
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
