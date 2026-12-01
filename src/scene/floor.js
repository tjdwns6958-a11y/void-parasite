// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  bushU(dt, inB) {
    if (!this.bl || !this.bl.length) return;
    const t = this.time.now / 1000,
      p = this.pl;
    for (const B of this.bl) {
      const d = Math.hypot(p.x - B.bx, p.y + 4 - B.by);
      if (d < 34) B.bend += ((1 - d / 34) * 36 * Math.sign(B.bx - p.x || 1) - B.bend) * Math.min(1, dt * 15);
      else B.bend *= Math.max(0, 1 - dt * 6);
      B.im.setAngle(Math.sin(t * 2.2 - B.bx * 0.025) * B.amp * 0.8 + Math.sin(t * 5 + B.ph) * 2 + B.bend);
    }
    for (const q of this.bsp) q.o.setAlpha(0.3 + 0.6 * Math.abs(Math.sin(t * 1.5 + q.ph)));
    if (this.bol) this.bol.setAlpha(inB ? 1 : 0.6 + 0.1 * Math.sin(t * 2.6));
    if (this.bfx) {
      this.bfa = (this.bfa || 0) + ((inB ? 0.2 : 0) - (this.bfa || 0)) * Math.min(1, dt * 7);
      this.bfx.setAlpha(this.bfa);
    }
    if (!this.eye) this.eye = this.add.circle(0, 0, 1.8, 0xffffff, 1).setDepth(12).setVisible(false);
    this.eye.setVisible(inB);
    if (inB) this.eye.setPosition(this.hd.x + 3, this.hd.y - 1).setAlpha(0.6 + 0.4 * Math.sin(t * 6));
    if (inB && !this.inBp) {
      for (let i = 0; i < 10; i++) {
        const o = this.add.circle(p.x, p.y, 1.6, 0xe0a0ff, 0.9).setDepth(12),
          an = Math.random() * 6.283;
        this.tweens.add({
          targets: o,
          x: p.x + Math.cos(an) * 26,
          y: p.y + Math.sin(an) * 18 - 10,
          alpha: 0,
          duration: 700,
          onComplete: () => o.destroy()
        });
      }
    }
    this.inBp = inB;
  }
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
      o.push(this.add.rectangle(400, 180, 800, 360, 0x0d0818, 0.78).setDepth(300).setInteractive());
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
          240,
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
      const b2 = this.add
        .text(
          400,
          140,
          '처음부터',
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
        .on('pointerdown', () => {
          this.paused = false;
          this.time.paused = false;
          this.scene.restart();
        });
      const b3 = this.add
        .text(
          560,
          140,
          '게임 설명 ?',
          ST({
            fontSize: '17px',
            color: '#12091f',
            fontStyle: 'bold',
            backgroundColor: '#7be0a8',
            padding: { x: 22, y: 11 }
          })
        )
        .setOrigin(0.5)
        .setDepth(301)
        .setInteractive()
        .on('pointerdown', () => this.helpOpen());
      const b4 = this.add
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
      o.push(b1, b2, b3, b4, this.fsBtn(782, 14, 301), this.setBtn(782, 52, 301));
      {
        const g = this.add.graphics().setDepth(301);
        o.push(g);
        const row = (y, items) => {
          let x = 400 - items.reduce((a, it) => a + it[2], 0) / 2;
          for (const [c, lb, w, sz] of items) {
            g.fillStyle(c, 1).fillRect(x, y - (sz || 12) / 2, sz || 12, sz || 12);
            o.push(
              this.add
                .text(x + (sz || 12) + 5, y, lb, ST({ fontSize: '11px', color: '#c9c0de' }))
                .setOrigin(0, 0.5)
                .setDepth(301)
            );
            x += w;
          }
        };
        o.push(
          this.add
            .text(400, 190, '지도 보는 법', ST({ fontSize: '12px', color: '#8f86a8', fontStyle: 'bold' }))
            .setOrigin(0.5)
            .setDepth(301)
        );
        row(214, [
          [0xece6f7, '지금 있는 방', 100],
          [0xa65cff, '가 본 방', 82],
          [0x3a2f57, '안 가 본 방', 94],
          [0xe0457b, '출구', 58]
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
            400,
            322,
            this.sys.game.device.input.touch
              ? '조이스틱: 이동 (반만 밀면 살금살금)  ·  위 버튼 = 공격, 아래 버튼 누르고 있기 = 섭취'
              : '방향키: 이동  ·  Shift: 살금살금  ·  Q: 공격  ·  W: 섭취  ·  E: 특수 스킬  ·  R: 대시  ·  F: 탈피  ·  P·Esc: 일시정지',
            ST({ fontSize: '12px', color: '#8f86a8' })
          )
          .setOrigin(0.5)
          .setDepth(301)
      );
      this.pzo = o;
    } else {
      this.physics.resume();
      this.tweens.resumeAll();
      this.time.paused = false;
      (this.pzo || []).forEach(x => x.destroy());
      this.pzo = null;
      this.hpO = null;
      this.cdO = null;
    }
  }
  tunnel(dt) {
    const T = this.tr,
      p = this.pl,
      rf = T.kind == 'rift' || T.kind == 'vort',
      col = rf ? 0xd090ff : 0x6a5a7a;
    T.t += dt;
    p.setVelocity(0, 0);
    if (!this.fade) this.fade = this.add.rectangle(400, 180, 800, 360, 0x000000, 1).setDepth(300).setAlpha(0);
    this.fade.setFillStyle(rf ? 0x2a0a48 : 0x000000, 1);
    if (rf) this.ang += dt * 16;
    if (T.t < 0.35) {
      const q = T.t / 0.35;
      p.x = T.x0 + (T.hx - T.x0) * q;
      p.y = T.y0 + (T.hy - T.y0) * q;
      this.worm(dt, this.time.now, 0, 1);
      this.bd.forEach(o => o.setScale(1 - q * 0.9));
      if (Math.random() < 0.5) this.dirt(T.hx, T.hy, col);
    } else if (T.t < 0.6) {
      this.fade.setAlpha((T.t - 0.35) / 0.25);
      if (rf && !T.fl) {
        T.fl = 1;
        this.cameras.main.flash(140, 190, 130, 255);
      }
    } else if (!T.done) {
      T.done = 1;
      this.enter(T.b);
      const [hc, hr] = T.b.hp[T.o];
      let x = (hc + 0.5) * C.T,
        y = (hr + 0.5) * C.T;
      const h0 = [x, y];
      if (T.kind == 'vort') {
        const dx = 400 - x,
          dy = 180 - y,
          l = Math.hypot(dx, dy) || 1,
          o = T.b.vt && T.b.vk == T.o ? 112 : 46;
        x += (dx / l) * o;
        y += (dy / l) * o;
        this.vtG = this.time.now + 2500;
      }
      p.setPosition(x, y);
      this.hlk = h0;
      this.sp.forEach(q => {
        q.x = x;
        q.y = y + 4;
      });
      this.bd.forEach(o => o.setScale(0.1));
    } else if (T.t < 1) {
      const q = (T.t - 0.6) / 0.4;
      this.fade.setAlpha(1 - q);
      this.worm(dt, this.time.now, 0, 1);
      this.bd.forEach(o => o.setScale(0.1 + 0.9 * q));
      if (Math.random() < 0.5) this.dirt(p.x, p.y, col);
    } else {
      this.fade.setAlpha(0);
      this.bd.forEach(o => o.setScale(1));
      this.tr = null;
    }
    this.hud();
  }
  dirt(x, y, c = 0x6a5a7a) {
    const b = this.add.circle(x + (Math.random() - 0.5) * 20, y, 2 + Math.random() * 2, c, 0.9).setDepth(12);
    this.tweens.add({
      targets: b,
      y: y - 12 - Math.random() * 10,
      x: b.x + (Math.random() - 0.5) * 16,
      alpha: 0,
      duration: 400,
      onComplete: () => b.destroy()
    });
  }
  gateU(t, p) {
    if (!this.gts || !this.gts.length) return;
    const ph = (t / 1000) % 4.8;
    let c = ph < 2.4 ? 0 : ph < 2.8 ? (ph - 2.4) / 0.4 : ph < 4.4 ? 1 : 1 - (ph - 4.4) / 0.4;
    if (ph > 1.9 && ph < 2.4) c = 0.07 + 0.05 * Math.sin(t / 35);
    for (const G of this.gts) {
      const w = Math.max(0.04, c) * G.s;
      G.L.setScale(w, 1 + 0.06 * Math.sin(t / 120));
      G.R.setScale(w, 1 + 0.06 * Math.sin(t / 120 + 1));
    }
    const cl = c > 0.55;
    for (const b of this.gb) b.body.enable = cl;
    if (cl)
      for (const G of this.gts) {
        const k = G.k;
        if (k == 'N' && p.y < 46 && Math.abs(p.x - 400) < 85) p.y = 62;
        if (k == 'S' && p.y > 314 && Math.abs(p.x - 400) < 85) p.y = 298;
        if (k == 'W' && p.x < 46 && Math.abs(p.y - 180) < 65) p.x = 62;
        if (k == 'E' && p.x > 754 && Math.abs(p.y - 180) < 65) p.x = 738;
      }
  }
  // 산호: 물어서 부수고(3번), 부서지면 25초 뒤 다시 자람 · 처음 부술 때만 가끔 공허 정수
  corMk(o, grow) {
    const T = C.T,
      x = (o.c + 0.5) * T,
      y = (o.r + 0.5) * T;
    o.b = this.walls.create(x, y, 'blk').setVisible(false);
    const im = (o.im = this.add
      .image(x, (o.r + 1) * T + 3, 'cor')
      .setOrigin(0.5, 1)
      .setDepth(8.5 + o.r * 0.01)
      .setFlipX((o.c + o.r) % 2 == 1));
    this.dec.push(im);
    if (o.tmp) im.setTint(0xff90c8);
    else if (o.hp < 3) im.setTint(o.hp == 2 ? 0xd8b0f0 : 0xa880c8);
    if (grow) {
      im.setScale(0.15);
      this.tweens.add({ targets: im, scale: 1, duration: 380, ease: 'Back.out' });
    }
    this.tweens.add({
      targets: im,
      angle: { from: -2.5, to: 2.5 },
      duration: 1300 + ((o.c * 7 + o.r * 13) % 700),
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut'
    });
  }
  corHit(o, n) {
    if (!o.on) return;
    o.hp -= n;
    const x = (o.c + 0.5) * C.T,
      y = (o.r + 0.5) * C.T;
    if (o.im) {
      o.im.setTint(o.tmp ? 0xff80c0 : o.hp >= 2 ? 0xd8b0f0 : 0xa880c8);
      this.tweens.add({ targets: o.im, scaleX: 1.12, scaleY: 0.9, duration: 60, yoyo: true });
    }
    for (let i = 0; i < 5; i++) {
      const an = Math.random() * 6.283,
        b = this.add.rectangle(x, y - 6, 3, 3, i % 2 ? 0xe0a0ff : 0x7a38b0).setDepth(12);
      this.tweens.add({
        targets: b,
        x: x + Math.cos(an) * 20,
        y: y - 6 + Math.sin(an) * 20,
        alpha: 0,
        duration: 280,
        onComplete: () => b.destroy()
      });
    }
    if (o.hp <= 0) this.corBrk(o);
  }
  corBrk(o, q) {
    o.on = 0;
    o.hp = 0;
    o.t = this.time.now;
    const x = (o.c + 0.5) * C.T,
      y = (o.r + 0.5) * C.T;
    if (o.b) {
      this.walls.remove(o.b, true, true);
      o.b = null;
    }
    if (o.im) {
      const im = o.im;
      o.im = null;
      this.tweens.killTweensOf(im);
      this.tweens.add({
        targets: im,
        scaleY: 0.05,
        alpha: 0,
        duration: q ? 500 : 220,
        onComplete: () => im.destroy()
      });
    }
    if (!o.tmp) this.dec.push(this.add.image(x, y + 10, 'corS').setDepth(0.75));
    if (!q) {
      for (let i = 0; i < 9; i++) {
        const an = Math.random() * 6.283,
          b = this.add.rectangle(x, y, 3, 3, [0xe0a0ff, 0x9a48d0, 0xfff0ff][i % 3]).setDepth(12);
        this.tweens.add({
          targets: b,
          x: x + Math.cos(an) * 30,
          y: y + Math.sin(an) * 30,
          alpha: 0,
          duration: 380,
          onComplete: () => b.destroy()
        });
      }
      if (o.ess) {
        o.ess = 0;
        if (Math.random() < 0.45) this.ess(1, x, y - 24);
      }
    }
    for (const m of this.cur.en)
      if (m.on && m.k == 'spn' && m.home === o) {
        m.home = null;
        m.st = 'stun';
        m.tm = 2;
        m.wu = 0;
        m.bn = 0;
        if (m.aim) {
          m.aim.forEach(r => r.destroy());
          m.aim = null;
        }
        if (m.spr) m.spr.setScale(1);
        this.dtx(m.x, m.y - 20, '끌려 나왔다!', '#ffd0a0');
      }
  }
  corU() {
    const a = this.cur,
      now = this.time.now,
      p = this.pl;
    let rm = 0;
    for (const o of a.cor) {
      if (o.on) {
        if (o.tmp && now > o.tmp) {
          this.corBrk(o, 1);
          rm = 1;
        }
        continue;
      }
      if (o.tmp) {
        rm = 1;
        continue;
      }
      if (now - o.t > 25000) {
        const x = (o.c + 0.5) * C.T,
          y = (o.r + 0.5) * C.T;
        if (Math.abs(p.x - x) < 46 && Math.abs(p.y - y) < 46) continue;
        if (a.en.some(m => m.on && m.k != 'spn' && m.k != 'lsp' && Math.hypot(m.x - x, m.y - y) < 34))
          continue;
        if (a.food.some(f => f.on && f.x != null && Math.hypot(f.x - x, f.y - y) < 26)) continue;
        o.on = 1;
        o.hp = 3;
        this.corMk(o, true);
        for (const m of a.en)
          if (m.on && m.k == 'spn' && !m.home && m.st == 'out' && Math.hypot(m.x - x, m.y - y) < 30) {
            m.home = o;
            m.st = 'hide';
            m.x = x;
            m.y = y;
          }
      }
    }
    if (rm) a.cor = a.cor.filter(o => o.on || !o.tmp);
  }
  // ===== v101 공허의 소용돌이: 이웃 방으로 잇는 살아 있는 소용돌이 · 맥박 해류(핏줄) · 공허 칠성장어 =====
  // 두근-두근 맥박 (1.5초마다 두 번). 해류 위의 점은 소용돌이까지 남은 길이만큼 늦게 → 맥박이 바깥에서 안으로 흐른다
  vtxBeat(t) {
    const ph = (((t % 1500) + 1500) % 1500) / 1000;
    return Math.exp(-(((ph - 0.1) / 0.07) ** 2)) + 0.6 * Math.exp(-(((ph - 0.36) / 0.07) ** 2));
  }
  vtxC(a) {
    return a && a.vx != null ? [a.vx, a.vy] : [400, 180];
  }
  vtxLanes(a) {
    if (a.ln) return a.ln;
    const [vx, vy] = this.vtxC(a),
      L = [],
      n = 5,
      a0 = Math.random() * 6.283;
    const path = (sx, sy, ex, ey, sd) => {
      const P = [[sx, sy]];
      let x = sx,
        y = sy;
      for (let k = 1; k < 70; k++) {
        const dx = ex - x,
          dy = ey - y,
          d = Math.hypot(dx, dy);
        if (d < 18) {
          P.push([ex, ey]);
          break;
        }
        const an = Math.atan2(dy, dx) + Math.sin(k * 0.5 + sd) * 0.5 * Math.min(1, d / 140);
        x = Phaser.Math.Clamp(x + Math.cos(an) * 18, 50, 750);
        y = Phaser.Math.Clamp(y + Math.sin(an) * 18, 50, 310);
        P.push([x, y]);
      }
      return P;
    };
    const edge = an => {
      let x = vx,
        y = vy;
      for (let r = 0; r < 900; r += 8) {
        const nx = vx + Math.cos(an) * r,
          ny = vy + Math.sin(an) * r;
        if (nx < 56 || nx > 744 || ny < 56 || ny > 304) break;
        x = nx;
        y = ny;
      }
      return [x, y];
    };
    for (let i = 0; i < n * 3 && L.length < n; i++) {
      const an = a0 + (i / n) * 6.283 + (Math.random() - 0.5) * 0.4,
        [sx, sy] = edge(an);
      if (Math.hypot(sx - vx, sy - vy) < 170) continue;
      L.push(path(sx, sy, vx, vy, Math.random() * 6));
    }
    for (let i = 0; i < 3 && L.length; i++) {
      const M = L[i % L.length],
        j = Math.floor(M.length * (0.3 + Math.random() * 0.3)),
        [ex, ey] = M[j],
        an = Math.random() * 6.283,
        sx = Phaser.Math.Clamp(ex + Math.cos(an) * 170, 56, 744),
        sy = Phaser.Math.Clamp(ey + Math.sin(an) * 110, 56, 304);
      if (Math.hypot(sx - vx, sy - vy) < Math.hypot(ex - vx, ey - vy) + 50) continue;
      L.push(path(sx, sy, ex, ey, Math.random() * 6).concat(M.slice(j + 1)));
    }
    a.ln = L.map(P => {
      const s = new Array(P.length).fill(0);
      for (let i = P.length - 2; i >= 0; i--)
        s[i] = s[i + 1] + Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]);
      return { P, s };
    });
    return a.ln;
  }
  // 소용돌이 그림: 가장자리 밝은 보라 → 안쪽으로 갈수록 어둡게, 나선 팔, 가운데 까만 구멍 + 청록 테두리
  vtxTex() {
    if (this.textures.exists('vtx')) return;
    this.vtxTex0();
    v116Tex(this);
  }
  vtxTex0() {
    tex(this, 'vtx', 64, 64, 2, x => {
      for (let v = 0; v < 64; v++)
        for (let u = 0; u < 64; u++) {
          const dx = u - 31.5,
            dy = v - 31.5,
            r = Math.hypot(dx, dy);
          if (r > 31.5) continue;
          const t = r / 31.5,
            th = Math.atan2(dy, dx),
            arm = Math.cos(3 * (th - Math.log(r + 1) * 1.9)),
            bd = Math.floor(r / 3.2) % 2;
          let c;
          if (r < 5) c = '#000000';
          else if (r < 6.4) c = '#7ff0ff';
          else if (arm > 0.5 && t > 0.17)
            c = t > 0.66 ? (bd ? '#8a5ad0' : '#7a4ac0') : t > 0.4 ? '#5a2f9a' : '#36186a';
          else
            c =
              t > 0.86
                ? '#3e2c6c'
                : t > 0.62
                  ? bd
                    ? '#2c1a56'
                    : '#26164c'
                  : t > 0.38
                    ? bd
                      ? '#1c0c3a'
                      : '#180a32'
                    : t > 0.2
                      ? '#0e0522'
                      : '#05020a';
          x.globalAlpha = Math.min(1, (31.5 - r) / 3.5);
          x.fillStyle = c;
          x.fillRect(u, v, 1, 1);
        }
      x.globalAlpha = 1;
    });
    tex(this, 'lmpH', 12, 14, 2, x => {
      disc(x, 6, 8, 5.2, '#1a0c2e');
      disc(x, 6, 8, 4.3, '#3a1c70');
      x.fillStyle = '#4a2a90';
      x.fillRect(4, 8, 4, 4);
      disc(x, 6, 4, 3.6, '#1a0c2e');
      disc(x, 6, 4, 3, '#ffe0ff');
      disc(x, 6, 4, 1.8, '#05020c');
      x.fillStyle = '#ffffff';
      x.fillRect(5, 2, 1, 1);
      x.fillRect(7, 2, 1, 1);
      x.fillRect(4, 4, 1, 1);
      x.fillRect(8, 4, 1, 1);
      x.fillStyle = '#7ff0ff';
      x.fillRect(1, 9, 1, 1);
      x.fillRect(10, 9, 1, 1);
    });
    tex(this, 'lmpS', 10, 10, 2, x => {
      disc(x, 5, 5, 4.4, '#1a0c2e');
      disc(x, 5, 5, 3.6, '#4a2a90');
      x.fillStyle = '#3a1c70';
      x.fillRect(2, 4, 6, 2);
      x.fillStyle = '#7ff0ff';
      x.fillRect(1, 5, 1, 1);
      x.fillRect(8, 5, 1, 1);
    });
  }
  vtxMk(a) {
    this.vtxTex();
    this.vtxLanes(a);
    const [vx, vy] = this.vtxC(a),
      V = (this.vtx = { a, x: vx, y: vy, gulp: 0, eye: this.time.now + 6000 + Math.random() * 8000 });
    const gs = this.add.graphics().setDepth(0.62);
    this.dec.push(gs);
    for (const l of a.ln) {
      const P = l.P;
      for (const [w, c, al] of [
        [11, 0x12061f, 0.5],
        [5, 0x4a1a78, 0.9],
        [2, 0x6a2aa0, 0.8]
      ]) {
        gs.lineStyle(w, c, al).beginPath();
        gs.moveTo(P[0][0], P[0][1]);
        for (const q of P) gs.lineTo(q[0], q[1]);
        gs.strokePath();
      }
      for (let i = 2; i < P.length - 2; i += 4) gs.fillStyle(0x2a0c48, 0.8).fillCircle(P[i][0], P[i][1], 3.5);
    }
    V.sh = this.add.ellipse(vx, vy + 5, 150, 128, 0x000000, 0.4).setDepth(0.63);
    V.im = this.add.image(vx, vy, 'vtx').setDepth(0.66);
    V.g = this.add.graphics().setDepth(0.67);
    V.gp = this.add.graphics().setDepth(0.64);
    this.dec.push(V.sh, V.im, V.g, V.gp);
    V.p = [];
    for (let i = 0; i < 34; i++) {
      const l = a.ln[i % a.ln.length],
        o = this.add.circle(0, 0, 1.2 + Math.random(), 0xe8b0ff, 0.9).setDepth(0.65);
      this.dec.push(o);
      V.p.push({ l, i: Math.floor(Math.random() * (l.P.length - 1)), f: Math.random(), o });
    }
  }
  // 이웃 방 쪽 출구: 작은 소용돌이
  vtxOut(x, y) {
    this.vtxTex();
    const g = this.add.image(x, y, 'wglow').setDepth(0.8).setTint(0x9a70ff).setAlpha(0.5).setScale(0.55),
      im = this.add.image(x, y, 'vtx').setDepth(0.9).setScale(0.42);
    this.dec.push(g, im);
    this.tweens.add({ targets: im, angle: 360, duration: 2600, repeat: -1 });
    this.tweens.add({
      targets: im,
      scale: { from: 0.38, to: 0.46 },
      duration: 750,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut'
    });
  }
  flowAt(x, y) {
    const a = this.cur;
    if (this.emPull) {
      const P = this.emPull,
        dx = P.x - x,
        dy = P.y - y,
        d = Math.hypot(dx, dy) || 1;
      return [(dx / d) * P.v, (dy / d) * P.v];
    }
    if (!a || !a.vt) return [0, 0];
    const now = this.time.now,
      [vx, vy] = this.vtxC(a);
    let fx = 0,
      fy = 0;
    if (a.ln) {
      let bd = 26,
        bt = null,
        bs = 0;
      for (const l of a.ln) {
        const P = l.P;
        for (let i = 0; i < P.length - 1; i++) {
          const x1 = P[i][0],
            y1 = P[i][1],
            ex = P[i + 1][0] - x1,
            ey = P[i + 1][1] - y1,
            ll = ex * ex + ey * ey || 1;
          if (Math.abs(x - x1) > 44 && Math.abs(x - x1 - ex) > 44) continue;
          let t = ((x - x1) * ex + (y - y1) * ey) / ll;
          t = t < 0 ? 0 : t > 1 ? 1 : t;
          const d = Math.hypot(x1 + ex * t - x, y1 + ey * t - y);
          if (d < bd) {
            bd = d;
            const n = Math.sqrt(ll);
            bt = [ex / n, ey / n];
            bs = l.s[i] - t * n;
          }
        }
      }
      if (bt) {
        const b = this.vtxBeat(now + bs * 3.85),
          k = 1 - bd / 26,
          v = (30 + 150 * b) * k;
        fx += bt[0] * v;
        fy += bt[1] * v;
      }
    }
    const dx = vx - x,
      dy = vy - y,
      d = Math.hypot(dx, dy) || 1;
    if (d < 100) {
      const q = 1 - d / 100,
        b = this.vtxBeat(now),
        v = (25 + 85 * q * q) * (1 + 0.4 * b) * (a.vk ? 1 : 0.5),
        sv = (a.vd || 1) * 45 * q;
      fx += (dx / d) * v - (dy / d) * sv;
      fy += (dy / d) * v + (dx / d) * sv;
    }
    return [fx, fy];
  }
  // 매 프레임 (소용돌이 방에서만): 맥박 · 섬모 · 가끔 뜨는 눈 · 빛 알갱이 · 먹이 삼키기 · 칠성장어가 기어 나옴
  swirl(dt) {
    const a = this.cur,
      V = this.vtx;
    if (!V || V.a !== a || !V.im || !V.im.scene) return;
    const now = this.time.now,
      b = this.vtxBeat(now),
      gl = Math.max(0, V.gulp - now) / 400,
      p = this.pl;
    V.im.rotation += dt * 1.7 * (a.vd || 1);
    const sc = 1 + 0.06 * b - 0.12 * gl;
    V.im.setScale(sc);
    V.sh.setScale(sc);
    const g = V.g,
      gp = V.gp;
    g.clear();
    gp.clear();
    // 핏줄 맥박: 빛이 바깥에서 소용돌이로
    for (const l of a.ln) {
      const P = l.P;
      for (let i = 0; i < P.length - 1; i++) {
        const bb = this.vtxBeat(now + l.s[i] * 3.85);
        if (bb < 0.12) continue;
        gp.lineStyle(7, 0xa040e0, 0.22 * bb).lineBetween(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1]);
        gp.lineStyle(3, 0xe090ff, 0.85 * Math.min(1, bb)).lineBetween(
          P[i][0],
          P[i][1],
          P[i + 1][0],
          P[i + 1][1]
        );
      }
    }
    // 빛 알갱이: 해류를 타고 안으로 (맥박 때 빨라짐)
    for (const q of V.p) {
      const P = q.l.P,
        s = q.l.s;
      if (q.i >= P.length - 1) {
        q.i = 0;
        q.f = 0;
      }
      const sl = s[q.i] - s[q.i + 1] || 1,
        bb = this.vtxBeat(now + s[q.i] * 3.85);
      q.f += ((35 + 220 * bb) * dt) / sl;
      while (q.f >= 1 && q.i < P.length - 1) {
        q.f -= 1;
        q.i++;
      }
      if (q.i >= P.length - 1) {
        q.i = 0;
        q.f = 0;
      }
      const A = P[q.i],
        B = P[q.i + 1];
      q.o.setPosition(A[0] + (B[0] - A[0]) * q.f, A[1] + (B[1] - A[1]) * q.f).setAlpha(0.45 + 0.5 * bb);
    }
    // 섬모 입술: 가장자리에서 안쪽으로 쓸어 넣듯 물결
    const R = 58 * sc;
    for (let i = 0; i < 44; i++) {
      const an = (i / 44) * 6.283,
        w = Math.sin(now / 210 + i * 0.75) * 0.5,
        L = (9 + 3 * Math.sin(now / 330 + i * 1.3)) * (1 - 0.5 * gl),
        bx = V.x + Math.cos(an) * R,
        by = V.y + Math.sin(an) * R;
      g.lineStyle(2, 0xb07aff, 0.75).lineBetween(
        bx,
        by,
        bx - Math.cos(an + w) * L,
        by - Math.sin(an + w) * L
      );
      g.fillStyle(0xe8c8ff, 0.8).fillRect(bx - Math.cos(an + w) * L - 1, by - Math.sin(an + w) * L - 1, 2, 2);
    }
    g.lineStyle(2, 0xe6d7ff, 0.35 + 0.3 * b).beginPath();
    g.arc(V.x, V.y, R + 2, Math.PI * 1.1, Math.PI * 1.9);
    g.strokePath();
    // 가끔 깊은 곳에서 눈이 뜬다 (2.4초, 중간에 한 번 깜빡) — 플레이어 쪽을 본다
    const et = now - V.eye;
    if (et > 0) {
      if (et > 2400) {
        V.eye = now + 12000 + Math.random() * 10000;
      } else {
        let o = Math.min(1, et / 300, (2400 - et) / 300);
        if (et > 1100 && et < 1260) o *= 0.12;
        const an = Math.atan2(p.y - V.y, p.x - V.x),
          ex = V.x + Math.cos(an) * 5,
          ey = V.y + Math.sin(an) * 3;
        g.fillStyle(0x05020a, 1).fillEllipse(V.x, V.y, 34, 22 * o + 1);
        g.fillStyle(0x3a1468, 1).fillEllipse(V.x, V.y, 28, 17 * o + 0.5);
        g.fillStyle(0x8a4ae0, 1).fillEllipse(V.x, V.y, 18, 13 * o + 0.5);
        g.fillStyle(0x000000, 1).fillEllipse(ex, ey, 4, 11 * o + 0.5);
        if (o > 0.5) g.fillStyle(0xa0faff, 0.9).fillRect(ex + 1, ey - 3, 1.5, 2);
      }
    }
    // 먹이가 가운데 닿으면 꿀꺽
    if (a.vk)
      for (const f of a.food)
        if (f.on && f.spr && Math.hypot(f.spr.x - V.x, f.spr.y - V.y) < 20) {
          f.on = 0;
          const s = f.spr;
          f.spr = null;
          this.tweens.add({
            targets: s,
            scale: 0,
            alpha: 0,
            angle: 200,
            duration: 300,
            onComplete: () => s.destroy()
          });
          V.gulp = now + 400;
        }
    // 칠성장어: 9초마다, 4마리보다 적으면 소용돌이 가장자리에서 기어 나옴 (방마다 4번까지)
    if (a.vq == null) a.vq = 4;
    a.vs = (a.vs ?? 9) - dt;
    if (a.vs <= 0) {
      a.vs = 9;
      if (a.vq > 0 && a.en.filter(e => e.on && e.k == 'lmp').length < 4) {
        a.vq--;
        const an = Math.atan2(180 - V.y, 400 - V.x) + (Math.random() - 0.5) * 1.6,
          e = { k: 'lmp', x: V.x + Math.cos(an) * 50, y: V.y + Math.sin(an) * 50, hp: C.LM.hp, on: 1 };
        this.mkSpr(e);
        e.st = 'flee';
        e.tm = 1;
        e.fa = an;
        a.en.push(e);
        [e.spr, ...e.sg].forEach(o => {
          o.setAlpha(0);
          this.tweens.add({ targets: o, alpha: 1, duration: 500 });
        });
        V.gulp = now + 300;
      }
    }
  }
  // ===== v117 배경: 방 한 장짜리 바닥 + 울퉁불퉁한 동굴 벽 (3안) =====
  v117Bg() {
    return window.__vpBg != null ? window.__vpBg : V117B;
  }
  v117Frame(a) {
    const st = this.v117Bg();
    if (!st) return;
    const z = Math.min(3, this.zi || 1),
      key = 'fr117' + st + z + '_' + this.lv.rooms.indexOf(a) + '_' + a.r + '_' + a.c + (a.tr || '');
    if (!this.textures.exists(key)) {
      const W = 800,
        H = 360,
        cv = document.createElement('canvas');
      cv.width = W;
      cv.height = H;
      const x = cv.getContext('2d'),
        im = x.createImageData(W, H),
        d = im.data,
        S = (a.r * 7 + a.c * 13 + 1) * 3 + st.charCodeAt(0);
      const cvk = k => a.d[k] && (a.ct[k] == 'cave' || a.ct[k] == 'gate'),
        gN = cvk('N'),
        gS = cvk('S'),
        gW = cvk('W'),
        gE = cvk('E'),
        JT = [];
      for (let k = 1; k <= 8; k++) {
        const a = new Float32Array(802);
        for (let t = 0; t < 802; t++)
          a[t] = (v117f(t / 46, k, S) * 2 - 1) * 8 + (v117n(t / 9, k + 3, S) - 0.5) * 3;
        JT[k] = a;
      }
      const J = (t, k) => JT[k][Math.max(0, Math.min(801, t | 0))];
      const dep = (px, py) => {
        let m = -99;
        const top = 40 + J(px, 1) - py,
          bot = py - (320 - J(px, 2)),
          lef = 40 + J(py, 3) - px,
          rig = px - (760 - J(py, 4));
        const gx = px < 320 ? 320 - px : px > 480 ? px - 480 : -Math.min(px - 320, 480 - px),
          gy = py < 120 ? 120 - py : py > 240 ? py - 240 : -Math.min(py - 120, 240 - py);
        m = Math.max(
          gN ? Math.min(top, gx + J(px, 5) * 0.5) : top,
          gS ? Math.min(bot, gx + J(px, 6) * 0.5) : bot,
          gW ? Math.min(lef, gy + J(py, 7) * 0.5) : lef,
          gE ? Math.min(rig, gy + J(py, 8) * 0.5) : rig
        );
        return m;
      };
      const pal =
        st == 'A'
          ? z == 1
            ? [
                [36, 32, 46],
                [64, 58, 78],
                [94, 86, 112],
                [156, 146, 178]
              ]
            : z == 2
              ? [
                  [16, 11, 28],
                  [32, 22, 52],
                  [52, 36, 82],
                  [104, 74, 164]
                ]
              : [
                  [10, 6, 18],
                  [22, 12, 36],
                  [40, 22, 64],
                  [88, 50, 144]
                ]
          : st == 'B'
            ? z == 1
              ? [
                  [26, 12, 32],
                  [40, 18, 48],
                  [56, 26, 66],
                  [110, 54, 120]
                ]
              : [
                  [18, 14, 36],
                  [30, 22, 56],
                  [44, 32, 80],
                  [90, 66, 140]
                ]
            : z == 1
              ? [
                  [16, 12, 22],
                  [34, 26, 42],
                  [56, 44, 66],
                  [92, 76, 104]
                ]
              : [
                  [12, 14, 24],
                  [28, 30, 48],
                  [46, 50, 76],
                  [80, 86, 120]
                ];
      for (let py = 0; py < H; py++)
        for (let px = 0; px < W; px++) {
          if (px > 70 && px < 730 && py > 70 && py < 290) continue;
          const o = (py * W + px) * 4,
            m = dep(px, py);
          if (m <= 0) {
            if (m > -7) {
              const sh = dep(px - 3, py - 4) > 0 ? 0.45 : 0;
              if (sh) {
                d[o + 3] = sh * 255 * (1 + m / 7);
              }
            }
            continue;
          }
          const n = v117n(px / 9, py / 9, S + 11) * 0.7 + v117h(px >> 1, py >> 1, S) * 0.3,
            by = V117BAY[(py & 3) * 4 + (px & 3)];
          let c;
          if (st == 'A') {
            const lv = m < 2.5 ? 3 : m < 6 ? 2 : (n + by * 0.25 > 0.55 ? 1 : 0) + (m > 22 ? -1 : 0);
            c = pal[Math.max(0, lv)];
            const lit = dep(px - 2, py - 2) <= 0 && m < 5;
            if (lit) c = pal[3];
          } else if (st == 'B') {
            const rid = Math.sin(m * 0.3 + n * 4);
            let lv = m < 2 ? 3 : rid > 0.75 ? 2 : rid > -0.5 ? 1 : 0;
            if (v117n(px / 7, py / 7, S + 5) > 0.86 && m > 6) lv = 3;
            c = pal[lv];
          } else {
            const band = Math.floor((py * 0.8 + px * 0.25 + n * 14) / 7) % 3;
            let lv = m < 2.5 ? 3 : band == 0 ? 2 : band == 1 ? 1 : 0;
            if (m > 26) lv = Math.min(lv, 1);
            c = pal[lv];
          }
          d[o] = c[0];
          d[o + 1] = c[1];
          d[o + 2] = c[2];
          d[o + 3] = 255;
        }
      x.putImageData(im, 0, 0);
      if (st == 'A') {
        const sh = (bx, by, ang, L, w, c1, c2) => {
          const ca = Math.cos(ang),
            sa = Math.sin(ang);
          x.fillStyle = c1;
          x.beginPath();
          x.moveTo(bx - sa * w, by + ca * w);
          x.lineTo(bx + ca * L, by + sa * L);
          x.lineTo(bx + sa * w, by - ca * w);
          x.closePath();
          x.fill();
          x.fillStyle = c2;
          x.beginPath();
          x.moveTo(bx, by);
          x.lineTo(bx + ca * L, by + sa * L);
          x.lineTo(bx + sa * w, by - ca * w);
          x.closePath();
          x.fill();
        };
        let n = 0;
        for (let t = 0; t < 2400 && n < 14; t += 37) {
          const r = v117h(t, n, S);
          if (r > 0.16) continue;
          const side = t % 4,
            u = v117h(t, 1, S + 1);
          let px, py, ang;
          if (side == 0) {
            px = 60 + u * 680;
            py = 40 + J(px, 1) - 1;
            ang = Math.PI / 2;
          } else if (side == 1) {
            px = 60 + u * 680;
            py = 320 - J(px, 2) + 1;
            ang = -Math.PI / 2;
          } else if (side == 2) {
            py = 60 + u * 240;
            px = 40 + J(py, 3) - 1;
            ang = 0;
          } else {
            py = 60 + u * 240;
            px = 760 - J(py, 4) + 1;
            ang = Math.PI;
          }
          if (dep(px, py) < -1 || dep(px, py) > 4) continue;
          n++;
          const tl = v117h(t, 2, S) < 0.5,
            c1 = tl ? '#22446e' : '#3c2478',
            c2 = tl ? '#5a8cb8' : '#8466c8';
          for (let k = 0; k < 3; k++)
            sh(
              px + (k - 1) * 5 * Math.abs(Math.sin(ang)) + (k - 1) * 5 * Math.abs(Math.cos(ang)) * 0,
              py + (k - 1) * 5 * Math.abs(Math.cos(ang)),
              ang + (k - 1) * 0.45,
              9 + v117h(t, k + 3, S) * 9 - (k != 1 ? 4 : 0),
              2.6,
              c1,
              c2
            );
        }
      }
      this.textures.addCanvas(key, cv).setFilter(Phaser.Textures.FilterMode.NEAREST);
    }
    this.dec.push(this.add.image(400, 180, key).setDepth(2.05));
  }
  // ===== v118 구역별 분위기: 1구역 밝은 수정 동굴(빛줄기·먼지) / 2구역 공허가 스며듦(보라 티끌·짙은 어둠) / 3구역 공허 =====
  v118Amb(a) {
    if (this.mbOn || a.tr == 'void') return;
    const z = Math.min(3, this.zi || 1),
      dark = a.tr == 'dark';
    if (!this.textures.exists('v116vig')) {
      const cv = document.createElement('canvas');
      cv.width = 400;
      cv.height = 180;
      const x = cv.getContext('2d'),
        g = x.createRadialGradient(200, 90, 40, 200, 90, 230);
      g.addColorStop(0, 'rgba(6,3,14,0)');
      g.addColorStop(0.55, 'rgba(6,3,14,.18)');
      g.addColorStop(1, 'rgba(4,2,10,.78)');
      x.fillStyle = g;
      x.fillRect(0, 0, 400, 180);
      this.textures.addCanvas('v116vig', cv);
    }
    if (!this.textures.exists('v116mote')) {
      const cv = document.createElement('canvas');
      cv.width = cv.height = 16;
      const x = cv.getContext('2d'),
        g = x.createRadialGradient(8, 8, 0, 8, 8, 8);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.25, 'rgba(255,255,255,.55)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, 16, 16);
      this.textures.addCanvas('v116mote', cv);
    }
    if (!this.textures.exists('v118ray')) {
      const cv = document.createElement('canvas');
      cv.width = 64;
      cv.height = 256;
      const x = cv.getContext('2d');
      for (let i = 0; i < 64; i++) {
        const e = Math.sin((Math.PI * i) / 63) ** 2;
        const g = x.createLinearGradient(0, 0, 0, 256);
        g.addColorStop(0, `rgba(255,255,255,${0.9 * e})`);
        g.addColorStop(0.7, `rgba(255,255,255,${0.35 * e})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g;
        x.fillRect(i, 0, 1, 256);
      }
      this.textures.addCanvas('v118ray', cv);
    }
    this.dec.push(
      this.add
        .image(400, 180, 'v116vig')
        .setDisplaySize(800, 360)
        .setDepth(39.2)
        .setAlpha(dark ? 0 : z == 1 ? 0.38 : 1)
    );
    let sd = ((a.r * 31 + a.c * 17 + 5) * 2654435761) % 2147483647 || 9;
    const R = () => {
      sd = (sd * 16807) % 2147483647;
      return sd / 2147483647;
    };
    if (z == 1 && !dark) {
      const n = 2 + (R() < 0.5 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        const x = 120 + R() * 560,
          o = this.add
            .image(x, -10, 'v118ray')
            .setOrigin(0.5, 0)
            .setDepth(39)
            .setRotation(0.32 + R() * 0.12)
            .setScale(0.9 + R() * 0.9, 1.7)
            .setBlendMode(Phaser.BlendModes.ADD)
            .setTint(R() < 0.5 ? 0xfff0d0 : 0xd8f0ff)
            .setAlpha(0.07);
        this.dec.push(o);
        this.tweens.add({
          targets: o,
          alpha: { from: 0.05, to: 0.12 },
          duration: 2600 + R() * 2200,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.inOut'
        });
      }
    }
    const n = z == 1 ? 10 : a.tr == 'mine' ? 18 : 15,
      cols = z == 1 ? [0xfff0d0, 0xd8f0ff, 0xb8ffe8] : [0x8a6aff, 0x5ab0e8, 0xc0a0ff, 0x7a3aff];
    for (let i = 0; i < n; i++) {
      const x = 40 + R() * 720,
        y = 40 + R() * 280,
        o = this.add
          .image(x, y, 'v116mote')
          .setDepth(3.2)
          .setTint(cols[(R() * cols.length) | 0])
          .setBlendMode(Phaser.BlendModes.ADD)
          .setScale(z == 1 ? 0.18 + R() * 0.22 : 0.25 + R() * 0.4)
          .setAlpha(0);
      this.dec.push(o);
      const T = (z == 1 ? 7000 : 5000) + R() * 5000;
      this.tweens.add({
        targets: o,
        y: y - (z == 1 ? 14 : 30) - R() * 40,
        x: x + (R() - 0.5) * (z == 1 ? 70 : 40),
        duration: T,
        repeat: -1,
        delay: R() * T,
        onRepeat: () => {
          o.setPosition(40 + Math.random() * 720, 60 + Math.random() * 280);
        }
      });
      this.tweens.add({
        targets: o,
        alpha: { from: 0, to: (z == 1 ? 0.25 : 0.35) + R() * 0.4 },
        duration: T / 2,
        yoyo: true,
        repeat: -1,
        delay: R() * T
      });
    }
  }

  // ===================== v134 맵·인터페이스: 처음 봐도 알 수 있게 =====================
  // ① 통로: 바깥을 가리키는 바닥 화살표(맥박) + 그 너머 방 이름(가 본 방=종류, 안 가 본 방=?, 출구=출구)
  // ② 처음 들어간 방: 방 이름 밑에 사는 것 한 줄  ③ 먹이·사체·결정에 처음 다가가면 한 번 설명
  v134Room(a) {
    if (this.boss || this.mbOn || !a || !this.lv || !this.lv.at) return;
    const D = { N: [-1, 0], S: [1, 0], W: [0, -1], E: [0, 1] },
      P = { N: [400, 48, 0, -1], S: [400, 314, 0, 1], W: [48, 180, -1, 0], E: [752, 180, 1, 0] };
    for (const k in D) {
      if (!a.d || !a.d[k] || (a.ct && a.ct[k] && a.ct[k] != 'cave')) continue;
      const b = this.lv.at(a.r + D[k][0], a.c + D[k][1]);
      if (!b) continue;
      const [x, y, dx, dy] = P[k],
        g = this.add.graphics().setDepth(0.9);
      this.dec.push(g);
      for (let i = 0; i < 3; i++) {
        const cx = x + dx * i * 10,
          cy = y + dy * i * 10,
          px = -dy,
          py = dx;
        g.lineStyle(5, 0x0b0814, 0.35);
        g.beginPath();
        g.moveTo(cx - px * 9 - dx * 5, cy - py * 9 - dy * 5);
        g.lineTo(cx, cy);
        g.lineTo(cx + px * 9 - dx * 5, cy + py * 9 - dy * 5);
        g.strokePath();
        g.lineStyle(2.5, 0xe8ecff, 0.85 - i * 0.2);
        g.beginPath();
        g.moveTo(cx - px * 9 - dx * 5, cy - py * 9 - dy * 5);
        g.lineTo(cx, cy);
        g.lineTo(cx + px * 9 - dx * 5, cy + py * 9 - dy * 5);
        g.strokePath();
      }
      this.tweens.add({
        targets: g,
        alpha: { from: 0.35, to: 1 },
        duration: 1100,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.inOut'
      });
      const nm =
          b === this.lv.exit && b.seen ? '출구' : b.seen ? (b.tr && TR[b.tr] ? TR[b.tr][0] : '방') : '?',
        lx = k == 'N' || k == 'S' ? x + 52 : k == 'W' ? x + 16 : x - 16,
        ly = k == 'N' || k == 'S' ? y : y - 34;
      const t = this.add
        .text(
          lx,
          ly,
          nm,
          ST({
            fontSize: '10px',
            color: nm == '?' ? '#a89fd0' : nm == '출구' ? '#ff9ac0' : '#e0d8ff',
            backgroundColor: '#0b0814aa',
            padding: { x: 4, y: 1 }
          })
        )
        .setOrigin(0.5)
        .setDepth(46)
        .setAlpha(0.9);
      this.dec.push(t);
    }
    if (!a.v134) {
      a.v134 = 1;
      const N = {
          kha: '낫그늘',
          rek: '땅울음',
          gna: '유생',
          lmp: '칠성장어',
          spn: '가시 산호충',
          wd: '감시자',
          qn: '산호 여왕',
          vdl: '보이드링',
          lsp: '빛 포자'
        },
        C = {};
      for (const e of a.en)
        if (e.on) {
          const k = e.k || 'kha';
          if (N[k]) C[N[k]] = (C[N[k]] || 0) + 1;
        }
      const F = { l: '개구리', s: '진드기', c: '결정' };
      for (const f of a.food) if (f.on && F[f.t]) C[F[f.t]] = (C[F[f.t]] || 0) + 1;
      const parts = Object.entries(C).map(([n, c]) => n + ' ' + c);
      if (parts.length && a !== this.lv.start) {
        const t = this.add
          .text(
            400,
            48,
            parts.join(' · '),
            ST({ fontSize: '10px', color: '#c8c0e8', backgroundColor: '#0b0814cc', padding: { x: 6, y: 2 } })
          )
          .setOrigin(0.5)
          .setDepth(61)
          .setAlpha(0);
        this.dec.push(t);
        this.tweens.add({
          targets: t,
          alpha: 1,
          duration: 300,
          hold: 2600,
          yoyo: true,
          onComplete: () => t.destroy()
        });
      }
    }
  }
  v134U(dt) {
    if (this.boss || this.mbOn || this.over || this.cine || !this.cur) return;
    this.v134c = (this.v134c || 0) - dt;
    if (this.v134c > 0) return;
    this.v134c = 0.25;
    const T = this.v134T || (this.v134T = {}),
      p = this.pl,
      touch = this.sys.game.device.input.touch;
    const tip = (f, k, txt) => {
      T[k] = 1;
      const t = this.add
        .text(
          f.spr.x,
          f.spr.y - 22,
          txt,
          ST({ fontSize: '10px', color: '#e8e0ff', backgroundColor: '#0b0814dd', padding: { x: 6, y: 3 } })
        )
        .setOrigin(0.5, 1)
        .setDepth(95)
        .setAlpha(0);
      this.dec.push(t);
      this.tweens.add({
        targets: t,
        alpha: 1,
        duration: 250,
        hold: 3200,
        yoyo: true,
        onComplete: () => t.destroy()
      });
    };
    for (const f of this.cur.food) {
      if (!f.on || !f.spr) continue;
      const d = Math.hypot(f.spr.x - p.x, f.spr.y - p.y);
      if (d > 70) continue;
      if ((f.t == 's' || f.t == 'l') && !T.food) {
        tip(f, 'food', touch ? '먹이 — 섭취 버튼을 누르고 있으면 먹는다' : '먹이 — W를 누르고 있으면 먹는다');
        return;
      }
      if (f.t == 'h' && !T.h) {
        tip(f, 'h', '사체 — 먹으면 회복 · 두면 균사가 덮어 분해한다');
        return;
      }
      if (f.t == 'c' && !T.c) {
        tip(f, 'c', '결정 — 무기물(갑각 재료) · 섭취로 먹는다');
        return;
      }
    }
  }
  v139U() {
    if (!this.cur || this.boss || this.mbOn) return;
    for (const m of this.cur.en)
      if (m.shS && (!m.on || !m.spr)) {
        if (m.shS.scene) m.shS.destroy();
        m.shS = null;
      }
    // 등짐 진 진드기에 처음 다가가면 무엇인지 한 번
    const p = this.pl,
      T = this.v139T || (this.v139T = {}),
      N = {
        cry: ['결정 조각', '먹으면 무기 +2'],
        res: ['공명 조각', '먹으면 공허 정수 +1'],
        moss: ['빛이끼', '먹으면 유기 +2'],
        mush: ['균사 버섯', '먹으면 체력 +4'],
        peb: ['돌멩이', '아무 쓸모 없음']
      };
    if (this.v139c > this.time.now) return;
    this.v139c = this.time.now + 250;
    for (const f of this.cur.food) {
      if (!f.on || !f.spr || f.t != 's' || !f.cr || T[f.cr]) continue;
      if (Math.hypot(f.spr.x - p.x, f.spr.y - p.y) > 80) continue;
      T[f.cr] = 1;
      const [n, e] = N[f.cr];
      const t = this.add
        .text(
          f.spr.x,
          f.spr.y - 20,
          '등에 ' + n + ((n.charCodeAt(n.length - 1) - 0xac00) % 28 > 0 ? '을' : '를') + ' 진 진드기 — ' + e,
          ST({ fontSize: '10px', color: '#bfeaff', backgroundColor: '#0b0814dd', padding: { x: 6, y: 3 } })
        )
        .setOrigin(0.5, 1)
        .setDepth(95)
        .setAlpha(0);
      this.dec.push(t);
      this.tweens.add({
        targets: t,
        alpha: 1,
        duration: 250,
        hold: 3200,
        yoyo: true,
        onComplete: () => t.destroy()
      });
      return;
    }
  }

  v117Floor() {
    const FV = window.__flv || FLV2,
      st = this.v117Bg(),
      z = Math.min(3, this.zi || 1),
      key = 'fl135_' + FV + st + z;
    if (this.textures.exists(key)) return key;
    const W = 800,
      H = 360,
      cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const x = cv.getContext('2d'),
      im = x.createImageData(W, H),
      d = im.data,
      S = z * 31 + st.charCodeAt(0),
      base = z == 1 ? [58, 53, 70] : z == 2 ? [22, 17, 36] : [13, 10, 25],
      q = v => Math.max(0, Math.min(255, Math.round(v / 3) * 3));
    const CS = FV == 2 || FV == 4 ? 72 : FV == 1 ? 88 : 58,
      seed = [];
    if (st == 'A' && FV != 3)
      for (let j = -1; j <= Math.ceil(H / CS) + 1; j++)
        for (let i = -1; i <= Math.ceil(W / CS) + 1; i++)
          seed.push([
            i,
            j,
            (i + 0.15 + 0.7 * v117h(i, j, S)) * CS,
            (j + 0.15 + 0.7 * v117h(i, j, S + 5)) * CS
          ]);
    for (let py = 0; py < H; py++)
      for (let px = 0; px < W; px++) {
        const o = (py * W + px) * 4,
          n = v117f(px / 34, py / 34, S),
          fine = v117h(px, py, S + 9);
        let k = 0.82 + 0.36 * n + (fine - 0.5) * 0.1,
          add = [0, 0, 0];
        if (st == 'A' && FV == 3) {
          const mt = v117f(px / 120, py / 120, S + 21),
            ri = 1 - Math.abs(2 * v117f(px / 64, py / 64, S + 12) - 1);
          k *= 0.9 + 0.2 * mt + (v117h(px, py, S + 30) - 0.5) * 0.04;
          if (ri > 0.985 && v117f(px / 40, py / 40, S + 13) > 0.55) k *= 0.86;
          if (fine > 0.996) add = [30, 40, 70];
        } else if (st == 'A') {
          const ci = Math.floor(px / CS),
            cj = Math.floor(py / CS);
          let d1 = 1e9,
            d2 = 1e9,
            c1 = null;
          for (let j = cj - 1; j <= cj + 1; j++)
            for (let i = ci - 1; i <= ci + 1; i++) {
              const s = seed[(j + 1) * (Math.ceil(W / CS) + 3) + (i + 1)];
              if (!s) continue;
              const dd = Math.hypot(px - s[2], py - s[3]);
              if (dd < d1) {
                d2 = d1;
                d1 = dd;
                c1 = s;
              } else if (dd < d2) d2 = dd;
            }
          const e = (d2 - d1) / 2,
            brk = v117f(px / 28, py / 28, S + 11),
            w =
              FV == 1
                ? Math.max(0, Math.min(1, (brk - 0.38) / 0.2))
                : FV == 2 || FV == 4
                  ? Math.max(0, Math.min(1, (brk - 0.58) / 0.15))
                  : 1,
            EW = FV == 2 || FV == 4 ? 0.8 : 1.1;
          k *= 0.95 + 0.1 * v117h(c1[0], c1[1], S + 3);
          if (FV) {
            k *= 0.96 + 0.08 * Math.min(1, e / (CS * 0.35));
            k *= 0.94 + 0.12 * v117f(px / 120, py / 120, S + 21);
          }
          if (e < EW) {
            k *= 1 - (FV ? (z == 1 ? 0.18 : 0.26) * w : z == 1 ? 0.24 : 0.34);
            if (v117h(px, py, S + 4) < (z == 1 ? 0.03 : 0.012))
              add = v117h(px, py, S + 6) < (z == 1 ? 0.25 : 0.5) ? [60, 40, 110] : [30, 80, 100];
          }
          if (z >= 2 && e < 2.4) {
            const vv = v117f(px / 110, py / 110, S + 9),
              th = z == 2 ? 0.6 : 0.46;
            if (vv > th) {
              const w = Math.min(1, (vv - th) * 9) * (1 - e / 2.4);
              add = [add[0] + 70 * w, add[1] + 18 * w, add[2] + 130 * w];
            }
          } else if (e < 2.6) k *= FV ? 1 - 0.06 * w : 0.88;
        } else if (st == 'B') {
          const v = 1 - Math.abs(2 * v117f(px / 90, py / 90, S + 2) - 1),
            v2 = 1 - Math.abs(2 * v117f(px / 38, py / 38, S + 7) - 1);
          if (v > 0.975) add = [14 + 30 * (v - 0.975) * 40, 4, 26 + 40 * (v - 0.975) * 40];
          else if (v2 > 0.985) add = [8, 2, 16];
          k *= 0.9 + 0.2 * v117n(px / 12, py / 12, S + 3);
        } else {
          const rp = Math.sin((px * 0.55 + py) * 0.11 + v117f(px / 70, py / 70, S + 3) * 7);
          k *= 0.9 + 0.1 * rp;
          if (fine > 0.993) add = [40, 34, 60];
          else if (fine < 0.004) add = v117h(px, py, S + 8) < 0.5 ? [20, 50, 80] : [50, 26, 80];
        }
        if (FV == 4) {
          const hh = (X, Y) =>
              v117f(X / 40, Y / 40, S + 40) * 0.55 +
              v117f(X / 15, Y / 15, S + 41) * 0.3 +
              (1 - Math.abs(2 * v117f(X / 26, Y / 26, S + 42) - 1)) * 0.15,
            sl = hh(px - 2, py - 2) - hh(px + 2, py + 2);
          k *= 1 + (Math.round(sl * 2.6 * 4) / 4) * 0.55;
          {
            const r2 = 1 - Math.abs(2 * v117f(px / 34, py / 34, S + 48) - 1);
            if (r2 > 0.972) k *= 0.74;
            else if (r2 > 0.955) k *= 0.9;
          }
          const ed = Math.min(px - 34, 766 - px, py - 46, 328 - py) + v117f(px / 30, py / 30, S + 44) * 14;
          if (ed < 70) k *= 0.62 + (0.38 * Math.max(0, ed)) / 70;
          const wet = v117f(px / 90, py / 90, S + 46);
          if (wet > 0.66) {
            const wq = Math.min(1, (wet - 0.66) * 8);
            k *= 1 - 0.1 * wq;
            add = [add[0] - 2 * wq, add[1] + 1 * wq, add[2] + 6 * wq];
            if (v117h(px, py, S + 47) < 0.004 * wq) add = [50, 70, 90];
          }
        }
        d[o] = q(base[0] * k + add[0]);
        d[o + 1] = q(base[1] * k + add[1]);
        d[o + 2] = q(base[2] * k + add[2]);
        d[o + 3] = 255;
      }
    if (FV == 4) {
      let sd = (S * 9973) >>> 0;
      const R = () => {
          sd = (sd * 1664525 + 1013904223) >>> 0;
          return sd / 4294967296;
        },
        put = (X, Y, f, ad) => {
          X |= 0;
          Y |= 0;
          if (X < 0 || Y < 0 || X >= W || Y >= H) return;
          const o = (Y * W + X) * 4;
          d[o] = q(d[o] * f + ad);
          d[o + 1] = q(d[o + 1] * f + ad);
          d[o + 2] = q(d[o + 2] * f + ad * 1.3);
        };
      for (let n = 0; n < 7; n++) {
        let X = 60 + R() * 680,
          Y = 60 + R() * 240,
          a = R() * 6.283;
        const L = 40 + R() * 90;
        for (let s2 = 0; s2 < L; s2++) {
          a += (R() - 0.5) * 0.45;
          X += Math.cos(a);
          Y += Math.sin(a) * 0.7;
          put(X, Y, 0.55, 0);
          put(X + 1, Y - 1, 1.06, 4);
          if (R() < 0.025) {
            let bx = X,
              by = Y,
              ba = a + (R() < 0.5 ? 1 : -1) * (0.8 + R() * 0.6);
            for (let k2 = 0; k2 < 8 + R() * 14; k2++) {
              ba += (R() - 0.5) * 0.5;
              bx += Math.cos(ba);
              by += Math.sin(ba) * 0.7;
              put(bx, by, 0.66, 0);
            }
          }
        }
      }
      for (let n = 0; n < 520; n++) {
        let X = 40 + R() * 720,
          Y = 50 + R() * 270;
        if (n % 2 == 0) {
          const sd2 = Math.floor(R() * 4);
          if (sd2 == 0) Y = 48 + R() * 34;
          else if (sd2 == 1) Y = 296 + R() * 30;
          else if (sd2 == 2) X = 36 + R() * 34;
          else X = 730 + R() * 34;
        }
        const sz = R() < 0.3 ? 2 : 1;
        for (let a2 = 0; a2 <= sz; a2++)
          for (let b2 = 0; b2 <= sz; b2++)
            put(X + a2, Y + b2, a2 + b2 == 0 ? 1.25 : a2 + b2 >= sz * 2 ? 0.6 : 1.05, a2 + b2 == 0 ? 6 : 0);
      }
    }
    x.putImageData(im, 0, 0);
    const t = this.textures.addCanvas(key, cv);
    t.setFilter(Phaser.Textures.FilterMode.NEAREST);
    return key;
  }
  // ===================== v141 동굴 분위기: 천장에서 물방울 =====================
  v141U(dt) {
    if (!this.cur || this.boss || this.mbOn) return;
    for (const m of this.cur.en)
      if (m.eyeG && (!m.on || !m.spr || !m.hid)) {
        if (m.eyeG.scene) m.eyeG.destroy();
        m.eyeG = null;
      }
    this.drT = (this.drT ?? 2) - dt;
    if (this.drT > 0) return;
    this.drT = 1.6 + Math.random() * 3.2;
    let x = 0,
      y = 0;
    for (let j = 0; j < 8; j++) {
      x = 70 + Math.random() * 660;
      y = 70 + Math.random() * 220;
      if (!this.blk(x, y, 22)) break;
    }
    const dr = this.add.rectangle(x, y - 46, 1, 4, 0xbfe8ff, 0.75).setDepth(39);
    this.dec.push(dr);
    this.tweens.add({
      targets: dr,
      y: y,
      duration: 420,
      ease: 'Quad.in',
      onComplete: () => {
        dr.destroy();
        for (const k of [0, 1]) {
          const r = this.add
            .ellipse(x, y, 4, 2)
            .setStrokeStyle(1, 0x9fd8f0, 0.55 - k * 0.2)
            .setDepth(0.62);
          r.isFilled = false;
          this.dec.push(r);
          const o = { t: 0 };
          this.tweens.add({
            targets: o,
            t: 1,
            delay: k * 160,
            duration: 700,
            onUpdate: () => {
              if (r.scene) {
                r.setSize(4 + o.t * (14 + k * 8), 2 + o.t * (7 + k * 4));
                r.setAlpha(1 - o.t);
              }
            },
            onComplete: () => r.destroy()
          });
        }
        for (let i = 0; i < 3; i++) {
          const b = this.add.rectangle(x, y, 1, 1, 0xbfe8ff, 0.8).setDepth(12);
          this.dec.push(b);
          const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
          this.tweens.add({
            targets: b,
            x: x + Math.cos(a) * 6,
            y: y + Math.sin(a) * 5,
            alpha: 0,
            duration: 300,
            onComplete: () => b.destroy()
          });
        }
      }
    });
  }

  // v152: 포자 풀숲 — 네모 점선 대신 불규칙한 포자 테두리, 바깥 모서리 둥글게, 잎 실루엣 들쭉날쭉
  bushMk(a) {
    const T = C.T,
      cells = a.zn.filter(z => z[2] == 2),
      has = (c, r) => cells.some(z => z[0] == c && z[1] == r);
    this.bl = [];
    this.bsp = [];
    this.bol = null;
    this.bfx = null;
    this.bfa = 0;
    this.bcvx = null;
    if (!cells.length) return;
    let sd = ((a.r * 7 + a.c * 13 + 3) * 2654435761) % 2147483647 || 7;
    const R = () => {
      sd = (sd * 16807) % 2147483647;
      return sd / 2147483647;
    };
    // 바깥 모서리(이웃이 두 방향 다 없는 꼭짓점) — 반 해상도 좌표 [x,y,바깥x,바깥y]
    const cvx = [];
    for (const [c, r] of cells)
      for (const [dx, dy] of [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1]
      ]) {
        const sx = dx ? 1 : -1,
          sy = dy ? 1 : -1;
        if (!has(c + sx, r) && !has(c, r + sy) && !has(c + sx, r + sy))
          cvx.push([(c + dx) * 20, (r + dy) * 20, sx, sy]);
      }
    this.bcvx = { rm: a, a: cvx.map(([x, y, sx, sy]) => [x * 2, y * 2, sx, sy]) };
    const cn = (X, Y) => {
        let m = 0;
        for (const [px, py] of cvx) {
          const d = Math.hypot(X - px * 2, Y - py * 2);
          if (d < 14) m = Math.max(m, 1 - d / 14);
        }
        return m;
      },
      eg = (X, Y, c, r) => {
        let d = 99;
        if (!has(c, r - 1)) d = Math.min(d, Y - r * T);
        if (!has(c, r + 1)) d = Math.min(d, (r + 1) * T - Y);
        if (!has(c - 1, r)) d = Math.min(d, X - c * T);
        if (!has(c + 1, r)) d = Math.min(d, (c + 1) * T - X);
        return d;
      };
    const key = 'bm152_' + (this.zi || 1) + '_' + a.r + '_' + a.c;
    if (!this.textures.exists(key)) {
      const W = 400,
        H = 180,
        cv = document.createElement('canvas');
      cv.width = W;
      cv.height = H;
      const x = cv.getContext('2d');
      const dc = (cx, cy, r, col) => {
        x.fillStyle = col;
        for (let yy = -Math.ceil(r); yy <= r; yy++)
          for (let xx = -Math.ceil(r); xx <= r; xx++)
            if (xx * xx + yy * yy <= r * r) x.fillRect(Math.round(cx + xx), Math.round(cy + yy), 1, 1);
      };
      for (const [c, r] of cells)
        for (let i = 0; i < 4; i++)
          dc(c * 20 + 4 + R() * 12, r * 20 + 5 + R() * 10, 6 + R() * 1.5, '#2a1640');
      // 가장자리 들쭉날쭉: 바깥 변을 따라 작은 이끼 덩이를 안팎으로
      for (const [c, r] of cells)
        for (const [dx, dy] of [
          [0, -1],
          [0, 1],
          [-1, 0],
          [1, 0]
        ]) {
          if (has(c + dx, r + dy)) continue;
          for (let i = 0; i < 3; i++) {
            const t = 3 + R() * 14,
              o = (R() - 0.35) * 4,
              ex = dx ? (dx < 0 ? c * 20 : (c + 1) * 20) + dx * o : c * 20 + t,
              ey = dy ? (dy < 0 ? r * 20 : (r + 1) * 20) + dy * o : r * 20 + t;
            dc(ex, ey, 1.5 + R() * 2, R() < 0.5 ? '#2a1640' : '#331a4e');
          }
        }
      // 바깥 모서리 둥글게 깎기
      x.globalCompositeOperation = 'destination-out';
      for (const [px, py, sx, sy] of cvx) {
        const rr = 5 + R() * 2;
        for (let yy = -4; yy <= rr + 2; yy++)
          for (let xx = -4; xx <= rr + 2; xx++) {
            const cx = rr - xx,
              cy = rr - yy;
            if (cx > 0 && cy > 0 && cx * cx + cy * cy > rr * rr)
              x.fillRect(px - sx * xx - (sx > 0 ? 1 : 0), py - sy * yy - (sy > 0 ? 1 : 0), 1, 1);
          }
      }
      x.globalCompositeOperation = 'source-over';
      for (const [c, r] of cells) {
        for (let i = 0; i < 3; i++) dc(c * 20 + 5 + R() * 10, r * 20 + 4 + R() * 9, 3.5, '#4a2470');
        x.fillStyle = '#c98bff';
        for (let i = 0; i < 5; i++)
          x.fillRect(Math.round(c * 20 + 2 + R() * 16), Math.round(r * 20 + 2 + R() * 16), 1, 1);
      }
      const b = document.createElement('canvas');
      b.width = W * 2;
      b.height = H * 2;
      const g = b.getContext('2d');
      g.imageSmoothingEnabled = false;
      g.drawImage(cv, 0, 0, W * 2, H * 2);
      this.textures.addCanvas(key, b).setFilter(Phaser.Textures.FilterMode.NEAREST);
    }
    this.dec.push(this.add.image(400, 180, key).setDepth(0.6));
    // 숨었을 때 이끼가 은은하게 밝아지는 겹 (모양은 이끼 그대로라 네모가 생기지 않음)
    this.bfx = this.add.image(400, 180, key).setDepth(0.61).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);
    this.dec.push(this.bfx);
    // 테두리: 변을 따라 4~7px 간격의 포자 알갱이(2~3px, 어두운 받침), 바깥 모서리 가까이선 안쪽으로 휘어 둥글게
    const ol = this.add.graphics().setDepth(0.66);
    for (const [c, r] of cells)
      for (const [dx, dy] of [
        [0, -1],
        [0, 1],
        [-1, 0],
        [1, 0]
      ]) {
        if (has(c + dx, r + dy)) continue;
        let t = R() * 4;
        while (t < T) {
          const ex = dx ? (dx < 0 ? c * T : (c + 1) * T) : c * T + t,
            ey = dy ? (dy < 0 ? r * T : (r + 1) * T) : r * T + t,
            m = cn(ex, ey),
            ins = 2 + R() * 3 + m * m * 9;
          const X = Math.round(ex - dx * ins),
            Y = Math.round(ey - dy * ins),
            z = R() < 0.25 ? 3 : 2;
          ol.fillStyle(0x1a0d2b, 0.6);
          ol.fillRect(X - 1, Y - 1, z + 2, z + 2);
          ol.fillStyle(R() < 0.4 ? 0xe0b4ff : 0xc98bff, 0.75 + R() * 0.25);
          ol.fillRect(X, Y, z, z);
          t += 4 + R() * 3;
        }
      }
    this.bol = ol;
    this.dec.push(ol);
    const leaf = (bx, by, sc) => {
      const im = this.add
        .image(bx, by, R() < 0.6 ? 'bl0' : 'bl1')
        .setOrigin(0.5, 1)
        .setScale(sc)
        .setDepth(0.75 + by / 10000);
      this.dec.push(im);
      this.bl.push({ im, bx, by, ph: R() * 6.28, amp: 7 + R() * 5, bend: 0 });
    };
    for (const [c, r] of cells) {
      for (let i = 0; i < 9; i++) {
        let bx = c * T + 3 + R() * 34,
          by = r * T + 10 + R() * 30;
        if (!has(c, r - 1) && by < r * T + 18) by = r * T + 18 + R() * 6;
        const m = cn(bx, by),
          e = eg(bx, by, c, r);
        let sc = 0.9 + R() * 0.35;
        if (m > 0.15) {
          if (R() < 0.7) continue;
          sc = 0.65 + R() * 0.15;
        } else if (e < 6) sc *= 0.8;
        leaf(bx, by, sc);
      }
      // 바깥 변이 있는 칸: 잎 1~2개가 바깥으로 살짝 삐져나옴(작게)
      for (const [dx, dy] of [
        [0, 1],
        [-1, 0],
        [1, 0]
      ]) {
        if (has(c + dx, r + dy) || R() < 0.45) continue;
        const t = 8 + R() * 24,
          o = 4 + R() * 4,
          bx = dx ? (dx < 0 ? c * T - o : (c + 1) * T + o) : c * T + t,
          by = dy ? (r + 1) * T + o : r * T + 12 + R() * 24;
        if (cn(bx, by) > 0.1) continue;
        leaf(bx, by, 0.6 + R() * 0.15);
      }
      for (let i = 0; i < 2; i++) {
        const o = this.add
          .circle(c * T + 6 + R() * 28, r * T + 8 + R() * 28, 1.6, 0xe0a0ff, 0.9)
          .setDepth(0.8);
        this.dec.push(o);
        this.bsp.push({ o, ph: R() * 6.28 });
      }
    }
  }
