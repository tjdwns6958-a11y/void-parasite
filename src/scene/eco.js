// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // 땅울음 먹기 기본 처리
  ecoRekEat0(m, q) {
    q.on = 0;
    if (q.spr) {
      q.spr.destroy();
      q.spr = null;
    }
    if (q.lvT) {
      q.lvT.destroy();
      q.lvT = null;
    }
    m.hg = Math.min(100, (m.hg || 0) + (q.k == 'gna' ? 45 : q.t == 'l' ? 55 : 35));
    m.prey = null;
    m.rest = 1;
    m.tm = C.R.up + 0.6;
    for (let i = 0; i < 8; i++) {
      const b = this.add
        .circle(
          q.x + (Math.random() - 0.5) * 20,
          q.y + (Math.random() - 0.5) * 20,
          2.2,
          q.k == 'gna' ? 0x9fd8ff : 0x7be0a8
        )
        .setDepth(12);
      this.tweens.add({
        targets: b,
        alpha: 0,
        scale: 0.2,
        y: b.y - 14,
        duration: 500,
        onComplete: () => b.destroy()
      });
    }
  }
  // 낫그늘이 먹이를 먹음(배고픔 회복)
  ecoDevour0(m, f) {
    f.on = 0;
    f.spr.destroy();
    f.spr = null;
    m.st = 'eat';
    m.tm = 1.4;
    m.prey = null;
    m.hg = Math.min(100, (m.hg || 0) + (f.t == 'l' ? 55 : f.t == 'h' ? 45 : 35));
    for (let i = 0; i < 5; i++) {
      const b = this.add
        .circle(f.x + (Math.random() - 0.5) * 16, f.y + (Math.random() - 0.5) * 16, 2, 0x7be0a8)
        .setDepth(12);
      this.tweens.add({
        targets: b,
        alpha: 0,
        scale: 0.2,
        y: b.y - 10,
        duration: 450,
        onComplete: () => b.destroy()
      });
    }
  }
  // ===== v126 모션: 먹이 움직임(flee) — 작은 먹이(s)는 애벌레처럼 접었다 펴며 전진, 큰 먹이(l, 개구리)는 앉았다 웅크려 뜀 =====
  flee(f, dt, p) {
    const th = this.threat(f.x, f.y, 200) || p,
      dx = f.x - th.x,
      dy = f.y - th.y,
      d = Math.hypot(dx, dy) || 1,
      s = f.spr;
    let sx = 1,
      sy = 1,
      oy = 0,
      ox = 0;
    f.tm = (f.tm || 0) - dt;
    if (f.t == 's') {
      // 소 유충: 애벌레처럼 몸을 접었다 펴며 전진
      const nr = d < 140;
      if (nr) {
        f.hd = Math.atan2(dy, dx);
        const cv = this.nearCover(f, th, 1);
        if (cv) f.hd = Math.atan2(cv[1] - f.y, cv[0] - f.x);
      } else if (f.tm <= 0) {
        f.go = Math.random() < 0.65;
        f.tm = f.go ? 1.2 + Math.random() * 2.2 : 0.8 + Math.random() * 1.6;
        if (f.go) {
          f.hd = (f.hd ?? Math.random() * 6.283) + (Math.random() - 0.5) * 1.4;
          const fu = Math.random() < 0.6 && this.ecoFuNear(f);
          if (fu) f.hd = Math.atan2(fu.y - f.y, fu.x - f.x);
        }
      }
      f.mv = 0;
      if (nr || f.go) {
        f.mv = 1;
        f.ph = (f.ph || 0) + dt * (nr ? 26 : 14);
        const k = Math.sin(f.ph),
          v = (nr ? 78 : 30) * (0.8 + 0.2 * Math.abs(k)),
          x0 = f.x,
          y0 = f.y;
        const sa = this.steer(f, f.hd, v, dt);
        if (!nr && v > 1) f.hd = sa;
        oy = -Math.abs(k) * 1.1;
        sx = 1;
        sy = 1 + 0.03 * Math.abs(k);
      }
      {
        const b0 = f.tex || 'f_s',
          fr = f.mv ? (Math.sin(f.ph) > 0 ? '_a' : '_b') : '';
        if (this.textures.exists(b0 + '_a') && s.texture.key !== b0 + fr) s.setTexture(b0 + fr);
      }
      if (f.hd !== undefined) {
        f.rot = f.rot ?? f.hd;
        f.rot += Phaser.Math.Angle.Wrap((f.sa ?? f.hd) - f.rot) * Math.min(1, dt * 6);
        s.setRotation(f.rot + Math.PI / 2 + (f.mv ? Math.sin(f.ph) * 0.07 : 0)).setFlipY(false);
      }
    } else {
      // 대 유충: 개구리처럼 앉아 있다가 웅크려 뛴다 (v126: 앉음·웅크림·공중·착지 그림 + 뛸 방향으로 몸 돌림 + 그림자)
      const fk = f.tex && /^fl\d$/.test(f.tex) ? f.tex[2] : null,
        ft = k => {
          if (fk && s.texture.key !== k + fk) s.setTexture(k + fk);
        };
      if (fk) s.setFlipX(false).setRotation(f.rot || 0);
      const nr = d < 170,
        jk = d < 75 ? 3 : d < 170 ? 2 : d < 250 ? 1 : 0;
      if (!f.st || f.st == 'rest' || f.st == 'charge' || f.st == 'dash') f.st = 'sit';
      if (f.st == 'sit') {
        ft('fl');
        const b = Math.sin(this.time.now / 170 + f.x);
        sy = 1 + b * 0.05;
        sx = 1 - b * 0.03;
        if (jk) f.tm = Math.min(f.tm, jk == 1 ? 0.5 : 0.25);
        if (f.tm <= 0) {
          f.jk = jk;
          f.big = jk == 3;
          f.st = 'crouch';
          f.tm = f.cd0 = [0.22, 0.18, 0.25, 0.4][jk];
          let g = jk
            ? Math.atan2(dy, dx) + (Math.random() - 0.5) * (jk == 1 ? 1.4 : 0.9)
            : (f.mt = this.ecoMite(f, 95))
              ? Math.atan2(f.mt.y - f.y, f.mt.x - f.x)
              : this.frogHome(f);
          if (jk >= 2) {
            const pp = this.nearPool(f, th);
            if (pp) g = Math.atan2(pp[1] - f.y, pp[0] - f.x);
          }
          const g2 = this.pickDir(f, g, jk ? 80 : 45);
          f.ux = Math.cos(g2);
          f.uy = Math.sin(g2);
          if (fk) {
            f.rot = g2 + Math.PI / 2;
            s.setRotation(f.rot);
          } else s.setFlipX(f.ux < 0);
        }
      } else if (f.st == 'crouch') {
        ft('flj');
        const q = 1 - Math.max(f.tm, 0) / f.cd0;
        sx = 1 + 0.28 * q;
        sy = 1 - 0.32 * q;
        if (f.big) ox = (Math.random() - 0.5) * 2.5 * q;
        if (f.tm <= 0) {
          f.st = 'air';
          f.tm = f.dur = [0.3, 0.28, 0.3, 0.4][f.jk || 0] * (0.85 + Math.random() * 0.3);
          if (fk) {
            const sh = this.add.ellipse(f.x, f.y + 7, 18, 7, 0x000000, 0.32).setDepth(4.9);
            this.dec.push(sh);
            f.sh = sh;
            this.time.delayedCall(f.dur * 1000 + 80, () => {
              if (sh.scene) sh.destroy();
            });
          }
        }
      } else if (f.st == 'air') {
        ft('fla');
        const q = 1 - Math.max(f.tm, 0) / f.dur,
          J = f.jk || 0,
          v = [120, 110, 230, 285][J];
        this.mv(f, f.ux * v * dt, f.uy * v * dt, 30);
        oy = -Math.sin(Math.PI * q) * [11, 9, 15, 24][J];
        sx = fk ? 0.94 : 0.82;
        sy = fk ? 1.1 : 1.28;
        if (f.sh && f.sh.scene)
          f.sh
            .setPosition(f.x, f.y + 7)
            .setScale(1 - 0.45 * Math.sin(Math.PI * q))
            .setAlpha(0.32 - 0.14 * Math.sin(Math.PI * q));
        if (f.tm <= 0) {
          f.st = 'land';
          f.tm = 0.12;
          if ((f.jk || 0) >= 2) this.esfx('plop', f.x, f.y, 0.45); // 크게 뛴 착지만
        }
      } else if (f.st == 'land') {
        ft('flj');
        if (f.mt) {
          const q = f.mt;
          f.mt = null;
          if (q.on && q.spr && Math.hypot(q.x - f.x, q.y - f.y) < 24) this.ecoEatFood(f, q, 'fl');
        }
        if (f.sh && f.sh.scene) {
          f.sh.destroy();
          f.sh = null;
        }
        sx = fk ? 1.18 : 1.32;
        sy = fk ? 0.84 : 0.72;
        if (f.tm <= 0) {
          f.st = 'sit';
          f.tm = jk >= 2 ? 0.25 : jk == 1 ? 0.45 : 1.1 + Math.random() * 2.4;
        }
      }
    }
    if (this.cur.vt) {
      const w = this.flowAt(f.x, f.y);
      this.mv(f, w[0] * dt * 0.6, w[1] * dt * 0.6, 30);
    }
    s.setPosition(f.x + ox, f.y + oy).setScale(sx, sy);
  }
  // ===================== v130 방 이름에 맞는 바닥 장식 =====================
  // 방 종류마다 바닥 위에 한 겹(깊이 0.3, 바위·연못 아래) — 둥지 이끼 · 번식지 알 · 광맥 결정 줄기 · 독 늪 진흙 · 소용돌이 물살 · 포식자 둥지 뼈와 발톱 자국 · 암흑 발광 균 · 산호 숲 모래와 산호 조각 · 감시탑 무너진 돌바닥
  ecoBg(a) {
    const t = a.tr;
    if (!t || !ECOBG[t]) return;
    const z = Math.min(2, this.zi || 1),
      v = ((a.r || 0) * 4 + (a.c || 0)) % 3,
      key = 'ebg_' + z + '_' + t + '_' + v;
    if (!this.textures.exists(key)) {
      const W = 400,
        H = 180,
        cv = document.createElement('canvas');
      cv.width = W;
      cv.height = H;
      const x = cv.getContext('2d');
      let sd = (z * 977 + v * 131 + t.length * 31) >>> 0;
      const R = () => {
        sd = (sd * 1664525 + 1013904223) >>> 0;
        return sd / 4294967296;
      };
      x.imageSmoothingEnabled = false;
      ECOBG[t](x, R, W, H, z);
      const tx = this.textures.addCanvas(key, cv);
      tx.setFilter(Phaser.Textures.FilterMode.NEAREST);
    }
    const im = this.add.image(0, 0, key).setOrigin(0).setScale(2).setDepth(0.3);
    this.dec.push(im);
    return im;
  }
  // ===================== v130 공허 생태계 =====================
  // 먹고 먹히는 관계는 ECO 표(위)에 있다. 화면 안: 몬스터 AI가 직접 사냥·분해 / 화면 밖(다른 방): 3초마다 ecoSimRoom이 같은 관계로 돌아간다.
  ecoU(dt) {
    this.ecoT = (this.ecoT ?? 3) - dt;
    this.ecoC = (this.ecoC ?? 0.5) - dt;
    if (this.ecoC <= 0) {
      this.ecoC = 0.5;
      for (const f of this.cur.food)
        if (f.fuS && (!f.on || !f.spr || !f.fuS.scene)) {
          if (f.fuS.scene) f.fuS.destroy();
          f.fuS = null;
        }
    }
    if (this.ecoT > 0 || this.boss || this.mbOn || this.over || !this.lv || !this.lv.rooms) return;
    this.ecoT = 3;
    for (const a of this.lv.rooms) if (a !== this.cur) this.ecoSimRoom(a, 3);
    this.ecoLive(this.cur);
  }
  // 가까운 먹이(종류 지정) 찾기
  ecoNear(x, y, ts, r) {
    let b = null,
      bd = r;
    for (const f of this.cur.food)
      if (f.on && f.spr && ts.includes(f.t) && !f.hm) {
        const d = Math.hypot(f.x - x, f.y - y);
        if (d < bd) {
          bd = d;
          b = f;
        }
      }
    return b;
  }
  // 가까운 진드기 찾기
  ecoMite(f, r) {
    let b = null,
      bd = r;
    for (const q of this.cur.food)
      if (q !== f && q.on && q.spr && q.t == 's' && !q.hm) {
        const d = Math.hypot(q.x - f.x, q.y - f.y);
        if (d < bd) {
          bd = d;
          b = q;
        }
      }
    return b;
  }
  // 개체의 생태 키(kha·fl·fs·fc·h·몬스터 k)
  ecoKey(f) {
    return f.k
      ? f.k
      : f.t == null && f.hp != null
        ? 'kha'
        : f.t == 'l'
          ? 'fl'
          : f.t == 'h'
            ? 'h'
            : f.t == 'c'
              ? 'fc'
              : 'fs';
  }
  // 화면 안에서 누가 먹이를 먹음 (먹이는 사라지고 먹은 쪽으로 빨려 듦)
  ecoEatFood(m, f, pk) {
    if (!f || !f.on) return;
    f.on = 0;
    const s = f.spr;
    f.spr = null;
    if (f.fuS) {
      if (f.fuS.scene) f.fuS.destroy();
      f.fuS = null;
    }
    if (s && s.scene)
      this.tweens.add({
        targets: s,
        x: m.x,
        y: m.y,
        scale: 0.2,
        alpha: 0,
        duration: 220,
        ease: 'Quad.in',
        onComplete: () => s.destroy()
      });
    for (let i = 0; i < 4; i++) {
      const b = this.add
        .circle(f.x + (Math.random() - 0.5) * 10, f.y + (Math.random() - 0.5) * 8, 1.6, 0x9fe8c0)
        .setDepth(12);
      this.tweens.add({ targets: b, alpha: 0, y: b.y - 10, duration: 380, onComplete: () => b.destroy() });
    }
    this.ecoNote(pk, this.ecoKey(f), f.x, f.y);
  }
  // 몬스터가 몬스터를 잡아먹음 (경험치 없음, 그림·마디 정리)
  ecoKill(q) {
    q.on = 0;
    q.hp = 0;
    for (const k of ['spr', 'lvT', 'ring', 'mk', 'lsh'])
      if (q[k]) {
        const o = q[k];
        q[k] = null;
        if (o.scene) {
          if (k == 'spr')
            this.tweens.add({
              targets: o,
              alpha: 0,
              scale: 0.3,
              duration: 250,
              onComplete: () => o.destroy()
            });
          else o.destroy();
        }
      }
    if (q.sg) {
      q.sg.forEach(o => o.scene && o.destroy());
      q.sg = null;
    }
    if (q.aim) {
      q.aim.forEach(o => o.scene && o.destroy());
      q.aim = null;
    }
  }
  // 먹고 남은 찌꺼기(사체): 개구리·칠성장어·유생을 먹으면 35% 확률로 남음 → 균사가 분해 → 진드기
  ecoRemTex(q) {
    return q.k == 'lmp'
      ? 'lmpH'
      : q.k == 'gna'
        ? this.skin(q, 'gnac')
        : !q.k && q.t == null
          ? this.skin(q, 'kha')
          : q.tex || 'fl1';
  }
  // 죽은 개체가 사체(h)로 남을지 정하고 남기기
  ecoRemain(a, q, onS) {
    const kq = !q.k && q.t == null && q.hp != null;
    if (!(q.t == 'l' || q.k == 'lmp' || q.k == 'gna' || kq) || Math.random() >= (kq ? 1 : 0.35)) return;
    const now = this.time.now,
      f = {
        t: 'h',
        x: q.x + (Math.random() - 0.5) * 6,
        y: q.y + (Math.random() - 0.5) * 6,
        p: 0,
        on: 1,
        c: -1,
        r: -1,
        tex: this.ecoRemTex(q),
        rot: Math.random() * 6.283,
        sx: 0.75,
        sy: 0.6,
        hv: { e: 4, o: 2, m: 0 },
        ready: now + 700,
        die: now + 45000,
        eco: 1
      };
    if (onS) {
      f.spr = this.add
        .image(f.x, f.y, f.tex)
        .setDepth(5)
        .setTint(0x8a809a)
        .setRotation(f.rot)
        .setScale(f.sx, f.sy)
        .setAlpha(0);
      this.tweens.add({ targets: f.spr, alpha: 1, duration: 400 });
    }
    a.food.push(f);
  }
  // 사냥 성공: 먹이/몬스터를 먹고 기록
  devour(m, f) {
    if (f && f.k) {
      this.ecoKill(f);
      m.st = 'eat';
      m.tm = 1.4;
      m.prey = null;
      m.hg = Math.min(100, (m.hg || 0) + 50);
      this.ecoNote('kha', f.k, f.x, f.y);
      this.ecoRemain(this.cur, f, 1);
      return;
    }
    const k = f ? this.ecoKey(f) : null;
    this.ecoDevour0(m, f);
    if (k) {
      this.ecoNote('kha', k, f.x, f.y);
      this.ecoRemain(this.cur, f, 1);
    }
  }
  // 땅울음이 먹이를 먹음
  rekEat(m, q) {
    const k = this.ecoKey(q);
    if (q.k == 'lmp') {
      if (q.sg) {
        q.sg.forEach(o => o.scene && o.destroy());
        q.sg = null;
      }
    }
    this.ecoRekEat0(m, q);
    if (q.k == 'lmp') {
      q.on = 0;
      q.hp = 0;
    }
    this.ecoNote('rek', k, q.x, q.y);
    this.ecoRemain(this.cur, q, 1);
  }
  // 사체: 6초 뒤부터 공허 균사가 자라 덮고(버섯), 45초가 되면 분해되어 진드기가 생긴다
  ecoFu(f, t) {
    if (!f.spr || !f.ready) return;
    const k = Phaser.Math.Clamp((t - (f.ready + 6000)) / 24000, 0, 1);
    if (k <= 0) return;
    if (!f.fuS || !f.fuS.scene) {
      f.fuS = this.add.image(f.x + 3, f.y - 2, 'mush').setDepth(5.2);
      this.dec.push(f.fuS);
    }
    f.fuS
      .setPosition(f.spr.x + 3, f.spr.y - 2)
      .setScale(0.25 + 0.4 * k)
      .setAlpha(0.35 + 0.65 * k);
    if (k > 0.3) f.spr.setAlpha(1 - 0.45 * (k - 0.3));
    if (k > 0.2 && Math.random() < 0.02) {
      const b = this.add.circle(f.x + (Math.random() - 0.5) * 14, f.y - 4, 1.2, 0x8fe0ff, 0.8).setDepth(12);
      this.tweens.add({ targets: b, y: b.y - 16, alpha: 0, duration: 900, onComplete: () => b.destroy() });
    }
  }
  // 사체가 썩어 사라짐(균사 성장)
  ecoRot(f) {
    f.on = 0;
    const hs = f.spr;
    f.spr = null;
    if (hs) this.tweens.add({ targets: hs, alpha: 0, duration: 600, onComplete: () => hs.destroy() });
    if (f.fuS) {
      const o = f.fuS;
      f.fuS = null;
      if (o.scene) this.tweens.add({ targets: o, alpha: 0, duration: 900, onComplete: () => o.destroy() });
    }
    const a = this.cur,
      ns = a.food.filter(q => q.on && q.t == 's').length,
      n = ns < (a.s0 ?? 4) + 4 ? 1 + (Math.random() < 0.5 ? 1 : 0) : 0;
    for (let i = 0; i < n; i++) {
      const q = {
        t: 's',
        x: f.x + (Math.random() - 0.5) * 22,
        y: f.y + (Math.random() - 0.5) * 14,
        p: 0,
        on: 1,
        c: -1,
        r: -1,
        fu: 1
      };
      q.spr = this.add.image(q.x, q.y, this.fTex(q)).setDepth(5).setAlpha(0);
      this.tweens.add({ targets: q.spr, alpha: 1, duration: 600 });
      a.food.push(q);
    }
    this.ecoNote('fu', 'h', f.x, f.y);
    if (n) this.time.delayedCall(900, () => this.ecoNote('fs', 'fu', f.x, f.y));
    if ((this.zi || 1) >= 2 && Math.random() < 0.5) {
      const e = {
        k: 'lsp',
        x: f.x,
        y: f.y - 6,
        hp: C.LS.hp,
        st: 'idle',
        t: 0,
        cd: 2,
        hit: 0,
        on: 1,
        avz: 1,
        nx: 1
      };
      a.en.push(e);
      this.mkSpr(e);
      if (e.spr) {
        e.spr.setAlpha(0);
        this.tweens.add({ targets: e.spr, alpha: 1, duration: 900 });
      }
      this.time.delayedCall(1500, () => this.ecoNote('lsp', 'fu', f.x, f.y));
    }
  }
  // 이 방(화면 안): 결정이 다시 자라고, 소용돌이에서 칠성장어가, 바위틈에서 유생이 다시 나온다
  ecoLive(a) {
    this.ecoBase(a);
    const T = C.T;
    if (
      a.ls0 &&
      a.en.filter(e => e.on && e.k == 'lsp').length < a.ls0 &&
      (a.lsR || 0) < 4 &&
      Math.random() < 0.06 &&
      !this.over
    ) {
      const lt = this.v153Glow({}) || [80 + Math.random() * 640, 70 + Math.random() * 220];
      if (Math.hypot(lt[0] - this.pl.x, lt[1] - this.pl.y) > 140) {
        a.lsR = (a.lsR || 0) + 1;
        const e = {
          k: 'lsp',
          x: lt[0],
          y: lt[1],
          hp: C.LS.hp,
          st: 'idle',
          t: 0,
          cd: 2,
          hit: 0,
          on: 1,
          avz: 1,
          nx: 1
        };
        a.en.push(e);
        this.mkSpr(e);
        if (e.spr) {
          e.spr.setAlpha(0);
          this.tweens.add({ targets: e.spr, alpha: 1, duration: 1200 });
        }
      }
    }
    {
      const ns = a.food.filter(f => f.on && f.t == 's').length;
      if (ns < (a.s0 ?? 4) && Math.random() < 0.5 && !this.over) {
        const tr = a.obs.filter(o => o[2] >= 1);
        let x, y;
        for (let j = 0; j < 6; j++) {
          if (tr.length) {
            const o = pick(tr);
            x = (o[0] + 0.5) * T + (Math.random() - 0.5) * 40;
            y = (o[1] + 1.3) * T;
          } else {
            x = 80 + Math.random() * 640;
            y = 80 + Math.random() * 200;
          }
          if (
            x > 60 &&
            x < 740 &&
            y > 60 &&
            y < 300 &&
            !this.blk(x, y, 14) &&
            Math.hypot(x - this.pl.x, y - this.pl.y) > 90
          )
            break;
          x = null;
        }
        if (x != null) {
          const q = { t: 's', x, y, p: 0, on: 1, c: -1, r: -1 };
          q.spr = this.add
            .image(x, y - 8, this.fTex(q))
            .setDepth(5)
            .setAlpha(0)
            .setScale(0.5);
          this.tweens.add({ targets: q.spr, alpha: 1, scale: 1, y, duration: 900, ease: 'Quad.out' });
          a.food.push(q);
        }
      }
    }
    const nc = a.food.filter(f => f.on && f.t == 'c').length;
    if (nc < a.c0 && Math.random() < 0.2) {
      const rk = a.obs.filter(o => o[2] == 0);
      if (rk.length) {
        const o = pick(rk),
          x = (o[0] + 0.5) * T + (Math.random() - 0.5) * 44,
          y = (o[1] + 0.5) * T + (Math.random() < 0.5 ? -1 : 1) * 26;
        if (x > 60 && x < 740 && y > 60 && y < 300 && !this.blk(x, y, 14)) {
          const f = { t: 'c', x, y, p: 0, on: 1, c: -1, r: -1 };
          f.spr = this.add.image(x, y, this.fTex(f)).setDepth(5).setAlpha(0).setScale(0.4);
          this.tweens.add({ targets: f.spr, alpha: 1, scale: 1, duration: 900 });
          a.food.push(f);
        }
      }
    }
    const nl = a.en.filter(e => e.on && e.k == 'lmp').length;
    if (a.vt && nl < a.lm0 && Math.random() < 0.06 && !this.over) {
      const [vx, vy] = this.vtxC(a),
        e = { st: 'swim', t: 0, cd: 2, hit: 0, on: 1, avz: 1, k: 'lmp', x: vx, y: vy, hp: C.LM.hp };
      a.en.push(e);
      this.mkSpr(e);
      this.ecoBorn(vx, vy, '칠성장어가 소용돌이에서 나왔다');
    }
    const ng = a.en.filter(e => e.on && e.k == 'gna').length;
    if (ng < a.gn0 && Math.random() < 0.04 && !this.over) {
      const rk = a.obs.filter(o => o[2] == 0);
      if (rk.length) {
        const o = pick(rk),
          x = (o[0] + 0.5) * T,
          y = (o[1] + 0.5) * T + 28;
        if (
          x > 60 &&
          x < 740 &&
          y > 60 &&
          y < 300 &&
          !this.blk(x, y, 14) &&
          Math.hypot(x - this.pl.x, y - this.pl.y) > 140
        ) {
          const e = { st: 'idle', t: 0, cd: 0, hit: 0, on: 1, avz: 1, k: 'gna', x, y, hp: C.G.hp, sz: 0.8 };
          a.en.push(e);
          this.mkSpr(e);
          this.ecoBorn(x, y, '바위틈에서 유생이 깨어났다');
        }
      }
    }
  }
  // 새 개체가 태어나는 연출
  ecoBorn(x, y, t) {
    for (let i = 0; i < 6; i++) {
      const b = this.add
        .circle(x + (Math.random() - 0.5) * 16, y + (Math.random() - 0.5) * 10, 1.8, 0x9fe8c0)
        .setDepth(12);
      this.tweens.add({ targets: b, alpha: 0, scale: 0.3, duration: 600, onComplete: () => b.destroy() });
    }
    if (!this.ecoBornT || this.time.now > this.ecoBornT) {
      this.ecoBornT = this.time.now + 20000;
      this.dtx(x, y - 16, t, '#9fe8c0');
    }
  }
  // 방의 처음 개체 수 기억
  ecoBase(a) {
    if (a.s0 == null) {
      a.s0 = a.food.filter(f => f.on && f.t == 's').length;
      a.l0 = a.food.filter(f => f.on && f.t == 'l').length;
    }
    if (a.c0 == null) a.c0 = a.food.filter(f => f.on && f.t == 'c').length;
    if (a.lm0 == null) a.lm0 = a.en.filter(e => e.k == 'lmp').length;
    if (a.ls0 == null) a.ls0 = a.en.filter(e => e.k == 'lsp').length;
    if (a.gn0 == null) a.gn0 = a.en.filter(e => e.k == 'gna').length;
  }
  // 다른 방(화면 밖): 같은 먹이 관계를 3초마다 확률로 계산. 그 방에 들어가면 결과(줄어든 개구리, 배부른 낫그늘, 분해된 사체, 새 진드기)가 보인다
  ecoSimRoom(a, dt) {
    this.ecoBase(a);
    const F = a.food,
      E = a.en,
      now = this.time.now,
      T = C.T,
      ST = this.ecoSt || (this.ecoSt = {});
    const live = t => F.filter(f => f.on && f.t == t),
      take = arr => (arr.length ? arr[Math.floor(Math.random() * arr.length)] : null),
      ev = (p, q) => {
        const k = p + '>' + q;
        ST[k] = (ST[k] || 0) + 1;
        const eh = a.eh || (a.eh = {});
        eh[k] = (eh[k] || 0) + 1;
      };
    const spot = () => {
      for (let j = 0; j < 12; j++) {
        const x = 80 + Math.random() * 640,
          y = 70 + Math.random() * 220,
          c = Math.floor(x / T),
          r = Math.floor(y / T);
        if (!a.obs.some(o => Math.abs(o[0] - c) <= 0 && Math.abs(o[1] - r) <= 0)) return [x, y];
      }
      return [400, 180];
    };
    const addF = (t, x, y) =>
      F.push({
        t,
        x: Phaser.Math.Clamp(x, 60, 740),
        y: Phaser.Math.Clamp(y, 60, 300),
        p: 0,
        on: 1,
        c: -1,
        r: -1
      });
    // 포식자
    for (const m of E) {
      if (!m.on) continue;
      if (!m.k) {
        m.hg = Math.max(0, (m.hg ?? 70) - C.E.hd * dt);
        if (m.hg < 55 && Math.random() < 0.35) {
          const lm = E.filter(g => g.on && g.k == 'lmp'),
            pool = [...live('l'), ...live('l'), ...live('s'), ...live('h'), ...lm];
          const q = take(pool);
          if (q) {
            q.on = 0;
            if (q.k) q.hp = 0;
            m.hg = Math.min(100, m.hg + (q.t == 's' ? 30 : 50));
            ev('kha', this.ecoKey(q));
            this.ecoRemain(a, q, 0);
          }
        }
      } else if (m.k == 'rek') {
        m.hg = Math.max(0, (m.hg ?? 70) - C.R.hd * dt);
        if (m.hg < 45 && Math.random() < 0.3) {
          const pool = [...live('s'), ...live('l')].concat(
            m.hg < 20 ? E.filter(g => g.on && (g.k == 'gna' || g.k == 'lmp')) : []
          );
          const q = take(pool);
          if (q) {
            q.on = 0;
            if (q.k) q.hp = 0;
            m.hg = Math.min(100, m.hg + (q.k == 'gna' ? 45 : q.t == 'l' ? 55 : 35));
            ev('rek', this.ecoKey(q));
            this.ecoRemain(a, q, 0);
          }
        }
      } else if (m.k == 'lmp') {
        if (Math.random() < 0.05) {
          const q = take([...live('s'), ...live('s'), ...live('l')]);
          if (q) {
            q.on = 0;
            ev('lmp', this.ecoKey(q));
          }
        }
      } else if (m.k == 'gna') {
        if (Math.random() < 0.035) {
          const q = take(live('c'));
          if (q) {
            q.on = 0;
            m.sz = Math.min(1.5, (m.sz || 1) + 0.15);
            ev('gna', 'fc');
          }
        }
      } else if (m.k == 'spn') {
        m.sf = (m.sf || 0) - dt;
        if (m.sf <= 0 && Math.random() < 0.06) {
          const q = take([...live('s'), ...E.filter(e => e.on && e.k == 'lsp')]);
          if (q) {
            q.on = 0;
            if (q.k) q.hp = 0;
            m.sf = 20;
            ev('spn', this.ecoKey(q));
          }
        }
      } else if (m.k == 'wd') {
        const ks = E.filter(e => e.on && !e.k);
        if (ks.length > 1 && Math.random() < 0.005) {
          const q = take(ks);
          this.ecoRemain(a, q, 0);
          q.on = 0;
          q.hp = 0;
          ev('wd', 'kha');
        } else if (Math.random() < 0.02) {
          const q = take(live('l'));
          if (q) {
            this.ecoRemain(a, q, 0);
            q.on = 0;
            ev('wd', 'fl');
          }
        }
      } else if (m.k == 'qn') {
        if (Math.random() < 0.04) {
          const q = take(live('s'));
          if (q) {
            q.on = 0;
            ev('qn', 'fs');
          }
        } else if (Math.random() < 0.03) {
          const q = take(live('c'));
          if (q) {
            q.on = 0;
            ev('qn', 'fc');
          }
        }
      }
    }
    // 개구리는 진드기를 잡아먹는다
    const L = live('l'),
      S = live('s');
    for (const f of L)
      if (S.length > L.length && Math.random() < 0.06) {
        const q = take(live('s'));
        if (q) {
          q.on = 0;
          ev('fl', 'fs');
        }
      }
    // 사체 → 균사 → 분해 → 진드기
    for (const f of live('h'))
      if (f.die && f.die < now) {
        f.on = 0;
        ev('fu', 'h');
        if (live('s').length < a.s0 + 4) {
          addF('s', f.x + (Math.random() - 0.5) * 20, f.y + (Math.random() - 0.5) * 14);
          ev('fs', 'fu');
        }
        if ((this.zi || 1) >= 2 && Math.random() < 0.5) {
          E.push({
            k: 'lsp',
            x: f.x,
            y: f.y,
            hp: C.LS.hp,
            st: 'idle',
            t: 0,
            cd: 2,
            hit: 0,
            on: 1,
            avz: 1,
            nx: 1
          });
          ev('lsp', 'fu');
        }
      }
    {
      const ls = () => E.filter(e => e.on && e.k == 'lsp');
      for (const f of live('l'))
        if (ls().length > live('l').length && Math.random() < 0.04) {
          const q = take(ls());
          if (q) {
            q.on = 0;
            q.hp = 0;
            ev('fl', 'lsp');
          }
        }
      if (a.ls0 && ls().length < a.ls0 && Math.random() < 0.3) {
        const [x, y] = spot();
        E.push({ k: 'lsp', x, y, hp: C.LS.hp, st: 'idle', t: 0, cd: 2, hit: 0, on: 1, avz: 1, nx: 1 });
        ev('glow', 'lsp');
      }
    }
    // 다시 자람: 진드기(나무 밑), 개구리(연못), 결정(바위 옆), 칠성장어(소용돌이), 유생(바위틈)
    if (live('s').length < a.s0 && Math.random() < 0.5) {
      const tr = a.obs.filter(o => o[2] >= 1);
      if (tr.length) {
        const o = take(tr);
        addF('s', (o[0] + 0.5) * T + (Math.random() - 0.5) * 50, (o[1] + 1.4) * T);
      } else {
        const [x, y] = spot();
        addF('s', x, y);
      }
    }
    if (live('l').length < a.l0 && !(a.pl && a.pl.length) && Math.random() < 0.25) {
      const [x, y] = spot();
      addF('l', x, y);
    }
    if (live('l').length < a.l0 && Math.random() < 0.5 && a.pl && a.pl.length) {
      const lb = take(take(a.pl).lb);
      addF('l', lb.x + (Math.random() - 0.5) * lb.rx, lb.y + (Math.random() - 0.5) * lb.ry);
    }
    if (live('c').length < a.c0 && Math.random() < 0.25) {
      const rk = a.obs.filter(o => o[2] == 0);
      if (rk.length) {
        const o = take(rk);
        addF(
          'c',
          (o[0] + 0.5) * T + (Math.random() - 0.5) * 44,
          (o[1] + 0.5) * T + (Math.random() < 0.5 ? -1 : 1) * 26
        );
      }
    }
    if (a.vt && E.filter(e => e.on && e.k == 'lmp').length < a.lm0 && Math.random() < 0.06) {
      const vx = a.vx ?? 400,
        vy = a.vy ?? 180;
      E.push({
        st: 'swim',
        t: 0,
        cd: 2,
        hit: 0,
        on: 1,
        avz: 1,
        k: 'lmp',
        x: vx + (Math.random() - 0.5) * 60,
        y: vy + (Math.random() - 0.5) * 40,
        hp: C.LM.hp
      });
      ev('vtx', 'lmp');
    }
    if (E.filter(e => e.on && e.k == 'gna').length < a.gn0 && Math.random() < 0.04) {
      const rk = a.obs.filter(o => o[2] == 0);
      if (rk.length) {
        const o = take(rk);
        E.push({
          st: 'idle',
          t: 0,
          cd: 0,
          hit: 0,
          on: 1,
          avz: 1,
          k: 'gna',
          x: (o[0] + 0.5) * T,
          y: (o[1] + 0.5) * T + 28,
          hp: C.G.hp,
          sz: 0.8
        });
        ev('rock', 'gna');
      }
    }
    // 너무 많이 쌓이지 않게: 꺼진 먹이·몬스터는 정리
    if (F.length > 60) a.food = F.filter(f => f.on);
    if (E.length > 30) a.en = E.filter(e => e.on);
  }
  // 관찰 기록: 화면 안에서 처음 본 먹이 관계마다 한 번 알려 줌 (생태 관찰 n/N)
  ecoNote(p, q, x, y) {
    if (!ECO[p] || !ECO[q]) return;
    const k = p + '>' + q;
    this.ecoN = (this.ecoN || 0) + 1;
    this.ecoSeen = this.ecoSeen || {};
    if (this.ecoSeen[k]) return;
    this.ecoSeen[k] = 1;
    const txt = ECO[p].n + ' → ' + ECO[q].n;
    // v155(ART-R20): 가운데 알림은 도감에 처음 남는 관계일 때만(판을 넘어 한 번). 이미 아는 관계는 그 자리에 작은 글씨만
    const bn = !this.boss && !this.mbOn && this.__ecoNew;
    if (x != null && !bn) this.dtx(x, y - 16, txt, '#9fe8c0');
    if (bn) {
      const n = ECOW.filter(([a, b]) => VPDEX.d.eco[a + '>' + b]).length;
      this.dtx(400, 64, '새 생태 관찰 — ' + txt + (ECO[q].v ? ' (' + ECO[q].v + ')' : '') + '  ·  도감 ' + n + '/' + ECON, '#9fe8c0');
    }
  }

  // 다시 들어온 방: 자리를 비운 사이 그 방에서 일어난 일(화면 밖 생태) 한 줄 요약
  ecoRecap(a) {
    const e = a.eh,
      first = !a.ecoV;
    a.eh = null;
    a.ecoV = 1;
    if (!e || first || this.boss || this.mbOn) return;
    const V = {
      'spn>fs': ['산호충이 진드기를', '번 잡음'],
      'spn>lsp': ['산호충이 빛 포자를', '번 떨어뜨림'],
      'fl>lsp': ['개구리가 빛 포자를', '번 삼킴'],
      'lsp>fu': ['균사에서 빛 포자가', '개 피어오름'],
      'wd>kha': ['감시자가 낫그늘을', '번 사냥'],
      'wd>fl': ['감시자가 개구리를', '번 사냥'],
      'qn>fs': ['산호 여왕이 진드기를', '번 먹음'],
      'qn>fc': ['산호 여왕이 결정을', '번 갉음'],
      'glow>lsp': ['빛 포자가', '개 새로 떠오름'],
      'kha>fl': ['낫그늘이 청개구리를', '번 먹음'],
      'kha>fs': ['낫그늘이 진드기를', '번 먹음'],
      'kha>lmp': ['낫그늘이 칠성장어를', '번 사냥'],
      'kha>h': ['낫그늘이 사체를', '번 먹음'],
      'rek>fs': ['땅울음이 진드기를', '번 먹음'],
      'rek>fl': ['땅울음이 청개구리를', '번 먹음'],
      'rek>gna': ['땅울음이 유생을', '번 사냥'],
      'rek>lmp': ['땅울음이 칠성장어를', '번 사냥'],
      'lmp>fs': ['칠성장어가 진드기를', '번 먹음'],
      'lmp>fl': ['칠성장어가 청개구리를', '번 먹음'],
      'fl>fs': ['청개구리가 진드기를', '번 먹음'],
      'gna>fc': ['유생이 결정을', '번 갉음'],
      'fu>h': ['균사가 사체를', '번 분해'],
      'fs>fu': ['균사 자리에서 진드기가', '마리 생겨남'],
      'vtx>lmp': ['소용돌이에서 칠성장어가', '마리 나옴'],
      'rock>gna': ['바위틈에서 유생이', '마리 깨어남']
    };
    const parts = Object.entries(e)
      .filter(([k]) => V[k])
      .sort((x, y) => y[1] - x[1])
      .slice(0, 3)
      .map(([k, n]) => V[k][0] + ' ' + n + V[k][1]);
    if (!parts.length) return;
    const t = this.add
      .text(
        400,
        104,
        '자리를 비운 사이 — ' + parts.join(' · '),
        ST({ fontSize: '11px', color: '#a8f0c8', backgroundColor: '#0b0814ee', padding: { x: 7, y: 4 } })
      )
      .setOrigin(0.5)
      .setDepth(96)
      .setAlpha(0);
    this.dec.push(t);
    this.tweens.add({
      targets: t,
      alpha: 1,
      duration: 400,
      hold: 4200,
      yoyo: true,
      onComplete: () => t.destroy()
    });
  }
  // ===================== v131 생태 특성 (매 프레임) =====================
  v131U(dt) {
    if (this.boss || this.mbOn || !this.cur) return;
    const now = this.time.now,
      a = this.cur;
    // 광물에서 빛 알갱이
    this.mnT = (this.mnT || 0) - dt;
    if (this.mnT <= 0 && this.minPts && this.minPts.length) {
      this.mnT = 0.35 + Math.random() * 0.4;
      const [x, y] = pick(this.minPts),
        b = this.add
          .rectangle(x + (Math.random() - 0.5) * 14, y + (Math.random() - 0.5) * 10, 2, 2, 0x9fefff)
          .setDepth(12)
          .setAlpha(0.9);
      this.tweens.add({
        targets: b,
        y: b.y - 14 - Math.random() * 10,
        alpha: 0,
        duration: 900 + Math.random() * 500,
        onComplete: () => b.destroy()
      });
    }
    this.trT = (this.trT || 0) - dt;
    if (this.trT > 0) return;
    this.trT = 1.1;
    for (const m of a.en) {
      if (!m.on || !m.spr) continue;
      // 배부른 포식자: 쉬며 소화(거품) — 이때는 플레이어를 잘 쫓지 않는다
      if (
        (!m.k || m.k == 'rek') &&
        !m.hid &&
        (m.hg ?? 70) >= 85 &&
        (m.k != 'rek' || (m.st == 'up' && m.rest)) &&
        (m.k || ['idle', 'rest', 'eat', 'hide'].includes(m.st))
      ) {
        const b = this.add
          .circle(m.spr.x + (Math.random() - 0.5) * 10, m.spr.y - 10, 2, 0xc8b8ff, 0.7)
          .setDepth(12);
        this.tweens.add({
          targets: b,
          y: b.y - 14,
          alpha: 0,
          scale: 1.6,
          duration: 900,
          onComplete: () => b.destroy()
        });
        if (!this.trSeen) {
          this.trSeen = 1;
          this.dtx(
            m.spr.x,
            m.spr.y - 46,
            (m.k ? '땅울음' : '낫그늘') + '은 배불러 쉬는 중 — 지금은 덜 공격한다',
            '#c8b8ff'
          );
        }
      }
    }
    // 개구리 울음주머니: 가끔 목이 부풀며 둥근 파문
    const fr = a.food.filter(f => f.on && f.spr && f.t == 'l' && f.st == 'sit');
    if (fr.length && Math.random() < 0.45) {
      const f = pick(fr),
        r = this.add
          .circle(f.spr.x, f.spr.y - 6, 4, 0x9fe8c0, 0)
          .setStrokeStyle(1, 0x9fe8c0, 0.6)
          .setDepth(6);
      this.tweens.add({ targets: r, scale: 3.2, alpha: 0, duration: 700, onComplete: () => r.destroy() });
      this.tweens.add({ targets: f.spr, scaleX: 1.12, duration: 140, yoyo: true });
    }
  }
  // 칠성장어의 집 = 소용돌이 쪽 각도
  lmpHome(m) {
    const a = this.cur;
    if (!a.vt) return Math.random() * 6.283;
    const [vx, vy] = this.vtxC(a);
    return Math.atan2(vy - m.y, vx - m.x);
  }
  // 개구리: 먹을 진드기가 없으면 연못 쪽으로 돌아간다(멀리 있을 때)
  frogHome(f) {
    const a = this.cur;
    if (a.pl && a.pl.length) {
      let b = null,
        bd = 1e9;
      for (const q of a.pl)
        for (const l of q.lb) {
          const d = Math.hypot(l.x - f.x, l.y - f.y);
          if (d < bd) {
            bd = d;
            b = l;
          }
        }
      if (b && bd > 70) return Math.atan2(b.y - f.y, b.x - f.x) + (Math.random() - 0.5) * 0.6;
    }
    return Math.random() * 6.283;
  }
  // 진드기: 균사가 덮은 사체 쪽으로 모여 갉는다
  ecoFuNear(f) {
    let b = null,
      bd = 150;
    for (const q of this.cur.food)
      if (q.on && q.t == 'h' && q.fuS) {
        const d = Math.hypot(q.x - f.x, q.y - f.y);
        if (d < bd && d > 10) {
          bd = d;
          b = q;
        }
      }
    return b;
  }
  // 작은 광물 그리기
  minSmall(x, y, g, i, r) {
    const k = 'tree' + ((g * 3 + i * 7) % 4),
      sc = 0.9 + ((g * 5 + i * 3) % 5) * 0.05,
      im = this.add
        .image(x, y + 2, k)
        .setOrigin(0.5, 1)
        .setDepth(11 + r * 0.01)
        .setFlipX((g * 7 + i) % 2 == 1)
        .setScale(sc);
    this.dec.push(im);
    this.minBase(x, y - 1, 30 * sc, g * 17 + i);
    const gl = this.add
      .image(x, y - 12, 'wglow')
      .setDepth(0.8)
      .setTint(0x5ad8ff)
      .setAlpha(0.12)
      .setScale(0.5);
    this.dec.push(gl);
    this.tweens.add({
      targets: gl,
      alpha: { from: 0.06, to: 0.22 },
      duration: 1800 + ((g * 13 + i * 7) % 900),
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut'
    });
    this.minVein(x, y - 2, 3 + ((g + i) % 3), 26, g * 17 + i);
    (this.minPts || (this.minPts = [])).push([x, y - 16]);
  }
  // 큰 광물(2×2) 그리기
  minBig(x, y, g) {
    const im = this.add
      .image(x, y + 3, g % 2 ? 'wtree2' : 'wtree')
      .setOrigin(0.5, 1)
      .setDepth(11.5)
      .setFlipX(g % 3 == 1)
      .setScale(1.2);
    this.dec.push(im);
    this.minBase(x, y - 2, 78, g * 31 + 5);
    const gl = this.add
      .image(x, y - 22, 'wglow')
      .setDepth(0.8)
      .setTint(0x5ad8ff)
      .setAlpha(0.3)
      .setScale(1.4);
    this.dec.push(gl);
    this.tweens.add({
      targets: gl,
      alpha: { from: 0.18, to: 0.42 },
      scale: { from: 1.3, to: 1.5 },
      duration: 2600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut'
    });
    this.minVein(x, y - 3, 7, 70, g * 31 + 5);
    (this.minPts || (this.minPts = [])).push([x, y - 40], [x - 14, y - 24], [x + 12, y - 30]);
  }

  // ===================== v133 광물 밑부분 다양화 =====================
  // 광물마다 seed로 정해짐: 그림자 모양(비뚤게 겹친 타원) · 균열 종류 4가지(사방/한 줄로 길게/거미줄/짧게 몇 개) · 맥 색(청록/연보라)·밝기·굵기 · 부스러기·흙 얼룩
  minBase(x, y, s, sd) {
    let a = (sd * 7919 + 13) % 233280;
    const R = () => (a = (a * 9301 + 49297) % 233280) / 233280,
      g = this.add.graphics().setDepth(0.56);
    this.dec.push(g);
    // 그림자: 중심을 조금씩 비튼 타원 2~3개
    const nb = 2 + ((R() * 2) | 0);
    for (let b = 0; b < nb; b++) {
      const ox = (R() - 0.5) * s * 0.35,
        oy = (R() - 0.5) * s * 0.12,
        sx = 0.8 + R() * 0.5,
        sy = 0.8 + R() * 0.45;
      for (let k = 4; k >= 1; k--)
        g.fillStyle(0x000000, 0.06).fillEllipse(
          x + ox,
          y + oy,
          ((s * 1.3 * k) / 4 + 5) * sx,
          ((s * 0.5 * k) / 4 + 3) * sy
        );
    }
    // 흙 얼룩·부스러기
    for (let k = 0; k < 4 + ((R() * 5) | 0); k++) {
      const an = R() * 6.283,
        d = s * (0.45 + R() * 0.5),
        px = x + Math.cos(an) * d,
        py = y + Math.sin(an) * d * 0.45;
      g.fillStyle(0x000000, 0.18 + R() * 0.15).fillRect(px | 0, py | 0, 1 + ((R() * 2) | 0), 1);
    }
    const vc = R() < 0.3 ? 0xb8a0ff : 0x7fe6ff,
      va = 0.22 + R() * 0.3,
      ty = sd % 4,
      line = (pts, w, c, al) => {
        g.lineStyle(w, c, al);
        g.beginPath();
        g.moveTo(pts[0][0], pts[0][1]);
        for (const p of pts) g.lineTo(p[0], p[1]);
        g.strokePath();
      };
    const crack = (sx, sy, an, L, wob, w) => {
      const pts = [[sx, sy]];
      let px = sx,
        py = sy;
      for (let d = 0; d < L; d += 5) {
        an += (R() - 0.5) * wob;
        px += Math.cos(an) * 5;
        py += Math.sin(an) * 5 * 0.5;
        pts.push([px, py]);
      }
      line(pts, w + 1.5, 0x000000, 0.34);
      if (R() < 0.7) line(pts, 1, vc, va);
      return pts;
    };
    if (ty == 1) {
      const an = R() * 6.283,
        L = Math.min(80, s * 1.4 + R() * s * 0.8);
      const p1 = crack(x, y, an, L, 0.5, 1.2),
        p2 = crack(x, y, an + Math.PI, L * 0.7, 0.5, 1.2);
      for (const P of [p1, p2])
        for (let k = 0; k < 2; k++) {
          const q = P[(P.length * (0.4 + R() * 0.5)) | 0];
          crack(q[0], q[1], an + (R() < 0.5 ? 1 : -1) * (0.8 + R() * 0.6), s * 0.3 + R() * s * 0.3, 0.7, 0.6);
        }
    } else if (ty == 2) {
      const n = 5 + ((R() * 3) | 0);
      for (let k = 0; k < n; k++)
        crack(x, y, (k / n) * 6.283 + R() * 0.4, Math.min(60, s * 0.6 + R() * s * 0.5), 0.25, 0.8);
      for (let r = 1; r <= 2; r++) {
        const rr = s * 0.38 * r;
        g.lineStyle(1.2, 0x000000, 0.28);
        g.beginPath();
        const a0 = R() * 6.283,
          a1 = a0 + 1.5 + R() * 2.5;
        for (let t = a0; t <= a1; t += 0.2) {
          const px = x + Math.cos(t) * rr * (1 + (R() - 0.5) * 0.15),
            py = y + Math.sin(t) * rr * 0.45;
          t == a0 ? g.moveTo(px, py) : g.lineTo(px, py);
        }
        g.strokePath();
      }
    } else if (ty == 3) {
      for (let k = 0; k < 3 + ((R() * 3) | 0); k++) {
        const an = R() * 6.283,
          d = s * (0.3 + R() * 0.3);
        crack(
          x + Math.cos(an) * d,
          y + Math.sin(an) * d * 0.45,
          an + (R() - 0.5),
          s * 0.25 + R() * s * 0.25,
          0.9,
          0.6
        );
      }
    }
    // (ty==0: 기존처럼 minVein의 사방 균열만)
  }
  // 광맥 줄무늬 그리기
  minVein(x, y, n, len, sd) {
    let a = (sd * 9301 + 49297) % 233280;
    const R = () => (a = (a * 9301 + 49297) % 233280) / 233280,
      g = this.add.graphics().setDepth(0.55);
    this.dec.push(g);
    const vc = R() < 0.3 ? 0xb8a0ff : 0x7fe6ff,
      va = 0.25 + R() * 0.3,
      wd = R() < 0.3 ? 1.6 : 1,
      glow = R() < 0.5;
    for (let k = 0; k < n; k++) {
      let px = x,
        py = y,
        an = (k / n) * 6.283 + R() * 0.8;
      const L = len * (0.5 + R() * 0.8),
        st = 6,
        pts = [[px, py]];
      for (let d = 0; d < L; d += st) {
        an += (R() - 0.5) * 0.8;
        px += Math.cos(an) * st;
        py += Math.sin(an) * st * 0.55;
        pts.push([px, py]);
      }
      g.lineStyle(2.5 * wd, 0x000000, 0.32);
      g.beginPath();
      g.moveTo(pts[0][0], pts[0][1] + 1);
      pts.forEach(p => g.lineTo(p[0], p[1] + 1));
      g.strokePath();
      if (glow) {
        g.lineStyle(3, vc, 0.08);
        g.beginPath();
        g.moveTo(pts[0][0], pts[0][1]);
        pts.forEach(p => g.lineTo(p[0], p[1]));
        g.strokePath();
      }
      if (R() < 0.85) {
        g.lineStyle(wd, vc, va);
        g.beginPath();
        g.moveTo(pts[0][0], pts[0][1]);
        pts.forEach(p => g.lineTo(p[0], p[1]));
        g.strokePath();
      }
      if (R() < 0.6) {
        const q = pts[(pts.length * 0.6) | 0];
        g.lineStyle(1, vc, va * 0.7);
        g.beginPath();
        g.moveTo(q[0], q[1]);
        g.lineTo(q[0] + Math.cos(an + 1) * 10, q[1] + Math.sin(an + 1) * 5);
        g.strokePath();
      }
    }
    this.tweens.add({
      targets: g,
      alpha: { from: 0.5 + R() * 0.2, to: 1 },
      duration: 1800 + (sd % 9) * 300,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut'
    });
  }
  // ===================== v135: 작은 먹이 새 그림(응애형 결정 진드기 3색) · 유생 숨기 =====================

  // ===================== v136 진드기 등짐: 주변에서 주운 물건을 등에 지고 다닌다 =====================
  // 결정 조각(무기물) · 공명 조각(공허 정수) · 이끼 덩이(유기물) · 균사 버섯(체력) · 돌멩이(아무것도 아님). 먹으면 그만큼 더 얻는다
  v136Pick(f) {
    const a = this.cur,
      t = a.tr,
      R = Math.random();
    if (f.fu) {
      f.cr = 'mush';
      return;
    }
    if (R < 0.42) {
      f.cr = 0;
      return;
    }
    const r = Math.random();
    f.cr =
      t == 'mine'
        ? r < 0.45
          ? 'cry'
          : r < 0.7
            ? 'res'
            : 'peb'
        : t == 'swamp' || t == 'haven'
          ? r < 0.5
            ? 'moss'
            : r < 0.7
              ? 'mush'
              : 'peb'
          : t == 'lair'
            ? r < 0.5
              ? 'peb'
              : r < 0.8
                ? 'mush'
                : 'cry'
            : r < 0.3
              ? 'cry'
              : r < 0.55
                ? 'moss'
                : r < 0.75
                  ? 'peb'
                  : r < 0.88
                    ? 'res'
                    : 'mush';
  }
  // 진드기 그림자·등짐(광물 조각) 줍기·떨어뜨리기
  v136U(dt) {
    if (!this.cur || this.boss || this.mbOn) return;
    const now = this.time.now,
      MP = this.minPts || [];
    for (const f of this.cur.food) {
      if (f.t != 's') continue;
      if (f.on && f.spr) {
        if (!f.shS || !f.shS.scene) {
          f.shS = this.add.ellipse(f.x, f.y, 13, 5, 0x000000, 0.28).setDepth(4.9);
          this.dec.push(f.shS);
        }
        f.shS.setPosition(f.x, f.y + 4).setAlpha(0.28 * f.spr.alpha);
      } else if (f.shS) {
        if (f.shS.scene) f.shS.destroy();
        f.shS = null;
      }
      if (!f.on || !f.spr) {
        if (f.crS) {
          const o = f.crS;
          f.crS = null;
          if (o.scene) {
            if (f.cr && f.cr != 'peb' && !f.eatenByPl)
              this.tweens.add({
                targets: o,
                y: o.y + 6,
                alpha: 0,
                duration: 700,
                onComplete: () => o.destroy()
              });
            else o.destroy();
          }
        }
        continue;
      }
      if (f.cr === undefined) this.v136Pick(f);
      // 짐 없는 진드기가 광물·결정 곁을 지나면 줍는다
      if (!f.cr && Math.random() < dt * 0.5) {
        for (const [x, y] of MP)
          if (Math.hypot(x - f.spr.x, y - f.spr.y) < 34) {
            f.cr = 'res';
            this.v136Got(f, '공명 조각');
            break;
          }
        if (!f.cr)
          for (const q of this.cur.food)
            if (q.on && q.t == 'c' && q.spr && Math.hypot(q.x - f.x, q.y - f.y) < 26) {
              f.cr = 'cry';
              this.v136Got(f, '결정 조각');
              break;
            }
      }
      if (!f.cr) continue;
      if (!f.crS || !f.crS.scene) {
        f.crS = this.add.image(f.spr.x, f.spr.y, 'mc_' + f.cr).setDepth(5.1);
        this.dec.push(f.crS);
      }
      const s = f.spr;
      f.crS
        .setOrigin(0.5, 0.78)
        .setPosition(s.x, s.y + 2)
        .setRotation(0)
        .setAlpha(s.alpha)
        .setScale(0.8);
    }
  }
  // 진드기가 조각을 주웠을 때 연출
  v136Got(f, nm) {
    const b = this.add
      .circle(f.spr.x, f.spr.y - 4, 5, 0xbfeaff, 0)
      .setStrokeStyle(1, 0xbfeaff, 0.8)
      .setDepth(12);
    this.tweens.add({ targets: b, scale: 2.2, alpha: 0, duration: 500, onComplete: () => b.destroy() });
    if (!this.v136GotT) {
      this.v136GotT = 1;
      this.dtx(f.spr.x, f.spr.y - 18, '진드기가 ' + nm + '을 주워 등에 붙였다', '#bfeaff');
    }
  }
