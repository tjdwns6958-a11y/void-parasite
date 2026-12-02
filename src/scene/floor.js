// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 바닥·소용돌이·해류
  // 포자 풀숲 잎 흔들림·숨음 표시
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
  // 방 사이 이동(굴·균열·소용돌이) 연출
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
  // 흙 알갱이 튀는 연출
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
  // 출구 문 깜박임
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
      .image(x, (o.r + 1) * T + 3, this.artCorKey(o))
      .setOrigin(0.5, 1)
      .setDepth(8.5 + o.r * 0.01)
      .setFlipX((o.c + o.r) % 2 == 1));
    this.dec.push(im);
    // [아트팀] 막힌 칸이 눈에 띄도록 밑동 그림자를 깐다
    if (!o.tmp && this.textures.exists('cvC1')) o.sh = this.add.image(x, y + 10, 'corS').setDepth(0.76).setAlpha(0.9);
    if (o.sh) this.dec.push(o.sh);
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
  // 산호에 피해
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
  // 산호 부서짐(시간 지나 다시 자람)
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
    if (o.sh) {
      o.sh.destroy();
      o.sh = null;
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
  // 산호 다시 자라기·임시 산호 정리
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
  // 소용돌이 중심
  vtxC(a) {
    return a && a.vx != null ? [a.vx, a.vy] : [400, 180];
  }
  // 소용돌이로 모이는 해류 길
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
  // 소용돌이 텍스처 만들기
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
  // 소용돌이 방 만들기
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
  // 좌표의 물살 방향(소용돌이·끌어당김)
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
