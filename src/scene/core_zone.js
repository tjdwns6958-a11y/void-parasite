// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 2구역·시네마·부활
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
      const tk = { hcr: 'hcrH', obs: 'obsE', gdk: 'gdkA0' }[e.k];
      e.spr = this.add
        .image(e.x, e.y, tk || e.k)
        .setDepth({ hcr: 1.2, obs: 3.05 }[e.k] || 9);
      e.lvT.setVisible(false);
    } else if (e.k == 'sw') {
      e.spr = this.add.image(e.x, e.y, 'swQ').setDepth(9).setScale(1.2);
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
      .concat(this.rgT || [], [this.rgL, this.swNm, this.skG, this.skT, this.mqT])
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
