// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 플레이어: 이동·피해·계통 능력
  // 먹이 섭취 기본 처리(에너지·재료·흩어지는 조각)
  v136Consume0(f) {
    const d = f.hv || C.F[f.t],
      x = f.spr.x,
      y = f.spr.y;
    f.on = 0;
    f.spr.destroy();
    f.spr = null;
    if (this.rec) this.rec.food++;
    this.en = Math.min(this.emax, this.en + d.e);
    this.org += d.o;
    this.mn += d.m;
    if (f.t == 'h') {
      this.ve++;
      if (this.lin.v >= 1) this.en = Math.min(this.emax, this.en + 8);
    }
    if (f.t == 'c' && this.lin.c >= 2 && this.cry < CRM) this.cry++;
    const s = [
      d.e && '체력 +' + d.e,
      d.o && '유기 +' + d.o,
      d.m && '무기 +' + d.m,
      f.t == 'h' && '공허 정수 +1'
    ]
      .filter(Boolean)
      .join(' ');
    const tx = this.add
      .text(x, y - 10, s, ST({ fontSize: '12px', color: '#7be0a8' }))
      .setOrigin(0.5)
      .setDepth(70);
    const dy = this.flPlace(tx);
    this.flBusy(900, x, y);
    this.tweens.add({ targets: tx, y: y - 40 + dy, alpha: 0, duration: 900, onComplete: () => tx.destroy() });
  }
  // 독 웅덩이 피해 연출(몸 붉게·화면 흔들림·-0.6)
  tox(p) {
    this.pt = 0.4;
    this.bd.forEach(o => o.setTint(0xff6a8a));
    this.time.delayedCall(130, () => {
      if (this.zk == 3) this.bd.forEach(o => o.setTint(0x9ee0a0));
    });
    this.cameras.main.shake(90, 0.003);
    const tx = this.add
      .text(p.x, p.y - 24, '-0.6', ST({ fontSize: '13px', color: '#ff6a8a', fontStyle: 'bold' }))
      .setOrigin(0.5)
      .setDepth(70);
    this.tweens.add({ targets: tx, y: p.y - 52, alpha: 0, duration: 600, onComplete: () => tx.destroy() });
    for (let i = 0; i < 4; i++) {
      const b = this.add
        .circle(p.x + (Math.random() - 0.5) * 30, p.y + 8, 2 + Math.random() * 2, 0x9fe870)
        .setDepth(12);
      this.tweens.add({ targets: b, y: b.y - 26, alpha: 0, duration: 500, onComplete: () => b.destroy() });
    }
  }
  // 플레이어 몸(머리·마디) 위치·각도 갱신
  worm(dt, t, spd, sp) {
    const p = this.pl,
      hx = p.x,
      hy = p.y + 4,
      mf = Math.min(1, spd / sp);
    const jm = Math.hypot(this.jx, this.jy);
    if (jm > 0.25)
      this.ang += Phaser.Math.Angle.Wrap(Math.atan2(this.jy, this.jx) - this.ang) * Math.min(1, dt * 14);
    this.ph += dt * (2 + spd * 0.07);
    let px = hx,
      py = hy;
    this.sg.forEach((s, i) => {
      const q = this.sp[i],
        dx = q.x - px,
        dy = q.y - py,
        d = Math.hypot(dx, dy) || 1;
      const sl = 7 * this.bsc * (this.lin.v >= 3 ? 1.3 : 1);
      if (d > sl) {
        q.x = px + (dx / d) * sl;
        q.y = py + (dy / d) * sl;
      }
      const w = (Math.sin(this.ph - (i + 1) * 0.9) * (0.6 + 2.2 * mf) * (i + 1)) / 2.5;
      s.setPosition(q.x - (dy / d) * w, q.y + (dx / d) * w).setScale(this.bsc);
      px = q.x;
      py = q.y;
    });
    this.hd
      .setPosition(hx, hy)
      .setRotation(this.ang)
      .setScale(this.bsc * (1 + Math.sin(t / 260) * 0.03));
    this.sh.setPosition(hx, hy + 12);
    this.wormDeco();
  }
  // 플레이어가 피해를 받음(회피·벽·방패·반사 처리 포함)
  hurt(d, src, m) {
    if (this.dshI > 0) {
      this.dshDodge(src);
      return;
    }
    if (this.wallT > 0) {
      if (m && m.on && !this.wallR) {
        this.wallR = 1;
        this.time.delayedCall(250, () => {
          this.wallR = 0;
        });
        this.dmgM(m, d);
        this.dtx(m.x, m.y - 18, '방벽 반사 ' + Math.round(d), '#9fd8ff');
      }
      return;
    }
    if (this.inv > 0) return;
    if (this.swOn && this.swOn.on) d *= SW_DMGM * Phaser.Math.Clamp(1 + 0.03 * (this.plv - 12), 0.85, 1.25);
    if (this.lin.c >= 2 && this.cry > 0 && d > 0) {
      this.cryBlock(d, src, m);
      return;
    }
    this.inv = 0.5;
    this.lastHit = { src: src || '공격', t: this.time.now };
    const L = this.lin;
    let cb = 1;
    const dd = d * this.dmt * cb;
    this.en -= dd;
    this.bd.forEach(o => o.setTint(0xff6a8a));
    this.time.delayedCall(150, () => this.bd.forEach(o => o.clearTint()));
    this.cameras.main.shake(70, 0.0015);
    if (L.c >= 1 && m && m.on && dd > 0) {
      const rd = (dd / cb) * (L.c >= 3 ? 0.75 : 0.4),
        kd = this.dmgM(m, rd);
      this.dtx(m.x, m.y - 18, '반사 ' + Math.round(rd), '#9fd8ff');
      if (kd && L.c >= 3 && this.cry < CRM) this.cry++;
    }
  }
  // 몬스터 처치: 보스·종류별 처리, 경험치·재료, 사체
  kill(m) {
    if (m.mb) return this.mbDie(m);
    if (m.sg) {
      const S = m.sg;
      m.sg = null;
      S.forEach((o, i) =>
        this.tweens.add({
          targets: o,
          alpha: 0,
          scale: 0.2,
          delay: i * 45,
          duration: 320,
          onComplete: () => o.destroy()
        })
      );
    }
    if (m.k == 'sw') return this.swDie(m);
    m.on = 0;
    this.kc = (this.kc || 0) + 1;
    const x = m.x,
      y = m.y;
    if (m.spr) {
      if (m.k == 'rek') m.spr.setTexture(this.skin(m, 'rek')).setScale(1).setDepth(9);
      m.spr.setAlpha(1);
      m.spr.clearTint();
    }
    const hs = this.deathFx(m);
    if (m.mk) {
      m.mk.destroy();
      m.mk = null;
    }
    if (m.lsh) {
      m.lsh.destroy();
      m.lsh = null;
    }
    if (m.ring) {
      m.ring.destroy();
      m.ring = null;
    }
    if (m.aim) {
      m.aim.forEach(r => r.destroy());
      m.aim = null;
    }
    const R = MON(m.k),
      z = (m.sz || 1) * (1 + 0.1 * ((m.lv || 1) - 1)),
      e = Math.round(R.e * z),
      o = Math.round((R.o || 0) * z),
      mi = Math.round((R.m || 0) * z);
    if (m.lvT) {
      m.lvT.destroy();
      m.lvT = null;
    }
    const L = m.lv || 1,
      xp = Math.round(
        ({ rek: 18, gna: 6, vdl: 4, lmp: 8, spn: 10, lsp: 6, qn: 70, wd: 70 }[m.k] || 12) *
          (1 + 0.15 * (L - 1)) *
          Phaser.Math.Clamp(1 + 0.2 * (L - this.plv), 0.4, 1.6)
      );
    this.gainXp(m.nx ? 0 : xp);
    if (m.k == 'qn' || m.k == 'wd') {
      this.ess(2);
      this.en = Math.min(this.emax, this.en + 20);
      this.dtx(x, y - 40, '정예 처치! 정수 +2 · 체력 +20', '#ffe066');
      if (m.k == 'qn') for (const c of this.cur.cor || []) if (c.on && c.tmp) c.tmp = 1;
    }
    const vd = m.k == 'vdl' || m.k == 'lsp' || m.k == 'lmp',
      vv = m.k == 'vdl' || m.k == 'lmp';
    if (vd) {
      this.en = Math.min(this.emax, this.en + e);
      this.org += o;
      this.mn += mi;
      if (vv) {
        this.ve++;
        if (this.lin.v >= 1) this.en = Math.min(this.emax, this.en + 8);
        if (this.lin.v >= 3 && this.fam.length < 2) this.famAdd(x, y);
      }
    } else {
      const k = m.k,
        sx = hs.scaleX * (k == 'rek' || k == 'gna' ? 1 : 1.12),
        sy = hs.scaleY * (k == 'rek' ? 0.5 : k == 'gna' ? 1 : 0.65);
      this.cur.food.push({
        t: 'h',
        x,
        y,
        p: 0,
        on: 1,
        c: -1,
        r: -1,
        spr: hs,
        tex: this.skin(m, { gna: 'gnac', rek: 'rek', spn: 'spn', qn: 'qn', wd: 'wd' }[k] || 'kha'),
        rot: k == 'gna' ? 0 : hs.rotation,
        sx,
        sy,
        hv: { e, o, m: mi },
        ready: this.time.now + 700,
        die: this.time.now + 45000
      });
    }
    const tx = this.add
      .text(
        x,
        y - 10,
        ['경험치 +' + xp]
          .concat(vd ? [e && '체력 +' + e, o && '유기 +' + o, vv && '정수 +1'] : [])
          .filter(Boolean)
          .join(' '),
        ST({ fontSize: '12px', color: '#7be0a8' })
      )
      .setOrigin(0.5)
      .setDepth(70);
    const dy = this.flPlace(tx);
    this.flBusy(900, x, y);
    this.tweens.add({ targets: tx, y: y - 40 + dy, alpha: 0, duration: 900, onComplete: () => tx.destroy() });
  }
  // 물기 공격(계통별 범위·피해, 몬스터·보스·거품 판정)
  bite() {
    this.aimAssist();
    const p = this.pl,
      an = this.ang,
      fx = Math.cos(an),
      fy = Math.sin(an);
    this.bcd = C.BITE.cd;
    let hit = 0;
    if (this.sil > 0) {
      this.bcd = 0.3;
      this.dtx(p.x, p.y - 24, '침묵 — 물 수 없다', '#b0a0d0');
      return;
    }
    for (const q of this.mbb || [])
      if (!q.ref && q.k == 'spk') {
        const dx = q.x - p.x,
          dy = q.y - p.y,
          d = Math.hypot(dx, dy);
        if (d < C.BITE.range + 14 && (dx * fx + dy * fy) / (d || 1) > -0.1) {
          q.ref = 1;
          q.t = 3;
          q.o.setTint(0x8ad8ff);
          this.dtx(q.x, q.y - 14, '되받아쳤다!', '#8ad8ff');
          hit = 1;
        }
      }
    if (this.mbOn && this.mbBite(fx, fy)) hit = 1;
    if (this.swOn && this.swBite(fx, fy)) hit = 1;
    this.moStart('bite');
    this.brFx = { t: 0, x: p.x, y: p.y, an, k: this.domK() };
    this.mo.bk = this.brFx.k;
    for (const m of this.cur.en)
      if (m.on) {
        const dx = m.x - p.x,
          dy = m.y - p.y,
          d = Math.hypot(dx, dy);
        if (
          this.inBite(
            dx,
            dy,
            fx,
            fy,
            m.mb ? m.br || 0 : m.k == 'sw' ? 18 : 0
          ) &&
          !m.gone &&
          !(m.k == 'rek' && (m.st == 'under' || m.st == 'warn'))
        ) {
          let dg = this.bdmg;
          if (m.k == 'gna') {
            if (m.st == 'curl') dg /= 2;
            m.st = 'curl';
            m.tm = 1.4;
            m.spr.setTexture(this.skin(m, 'gnac')).setRotation(0);
            for (const o of this.cur.en)
              if (
                o.on &&
                o.k == 'gna' &&
                o !== m &&
                o.st != 'curl' &&
                Math.hypot(o.x - m.x, o.y - m.y) < 130
              ) {
                o.st = 'curl';
                o.tm = 1.2;
                o.spr.setTexture(this.skin(o, 'gnac')).setRotation(0);
              }
          }
          hit = 1;
          {
            const L = this.lin,
              mh = m.mh || MON(m.k).hp;
            if (
              L.p >= 3 &&
              m.hp <=
                mh *
                  (m.k == 'qn' || m.k == 'wd'
                    ? 0.12
                    : m.k == 'sw'
                      ? m.ex
                        ? 0.06
                        : -1
                      : m.mb
                        ? 0.06
                        : 0.25)
            ) {
              this.gulp(m);
              continue;
            }
            m.bc = (m.bc || 0) + 1;
            if (L.p >= 1 && m.bc % 2 == 0) {
              m.bl = 3;
              this.dtx(m.x, m.y - 14, '찢기', '#ff7a9a');
            }
          }
          dg *= this.dmul(m, 1);
          m.hp -= dg;
          if (this.lin.p >= 2) this.en = Math.min(this.emax, this.en + dg * 0.15);
          if (this.domK() == 'c') {
            m.spr.setTintFill(0xffffff);
            this.time.delayedCall(80, () => {
              if (m.spr) m.spr.clearTint();
            });
          }
          this.bmAdd(m, an);
          if (d > 0 && !m.mb && !{ spn: 1, qn: 1, wd: 1, rw: 1, em: 1, sw: 1 }[m.k])
            this.mv(m, (dx / d) * 18 * (1 + (this.slamS || 0)), (dy / d) * 18 * (1 + (this.slamS || 0)), 30);
          if (m.hp <= 0) {
            this.kill(m);
            if (this.lin.p >= 2) this.feed();
          }
        }
      }
    {
      let bo = null,
        bq = C.BITE.range;
      for (const o of this.cur.cor || [])
        if (o.on) {
          const dx = (o.c + 0.5) * C.T - p.x,
            dy = (o.r + 0.5) * C.T - p.y,
            d = Math.hypot(dx, dy);
          if (d < bq && (dx * fx + dy * fy) / (d || 1) > 0.3) {
            bq = d;
            bo = o;
          }
        }
      if (bo) {
        this.corHit(bo, 1);
        hit = 1;
      }
    }
    if (hit) {
      this.lgT = 0.06;
      this.lgA = an;
    }
    if (this.brFx && this.brFx.k == 'v') this.orbShoot(hit);
    else if (!hit && this.lin.v >= 2) this.spit();
  }
  // 낫그늘의 베기 공격 연출·판정
  slash(m, dx, dy, d) {
    const a = m.ca ?? Math.atan2(dy, dx),
      deg = (a * 180) / Math.PI;
    this.steer(m, a, 600, 1 / 60);
    const arc = this.add
      .arc(m.x + Math.cos(a) * 16, m.y + Math.sin(a) * 16, 24, deg - 65, deg + 65, false, 0xffd0e0, 0.6)
      .setDepth(12);
    this.tweens.add({ targets: arc, alpha: 0, scale: 1.3, duration: 180, onComplete: () => arc.destroy() });
    if (
      Math.hypot(this.pl.x - m.x, this.pl.y - m.y) < 48 &&
      Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(this.pl.y - m.y, this.pl.x - m.x) - a)) < 0.9
    ) {
      const iso =
        !this.cur.obs.some(
          o => Math.hypot((o[0] + 0.5) * C.T - this.pl.x, (o[1] + 0.5) * C.T - this.pl.y) < 75
        ) && this.zone(this.pl.x, this.pl.y + 4) != 2;
      this.inv = 0;
      this.hurt(Math.round(C.E.claw * (m.df || 1) * (iso ? 1.5 : 1)), '낫그늘의 할퀴기', m);
      m.hg = Math.min(100, (m.hg || 0) + 8);
      if (iso) this.pop('고립! 엄폐물 없음', this.pl.x, this.pl.y);
    }
  }
  // 가시 투사체 쏘기
  fire(x, y, a, m) {
    const tr = m && m.lv >= 13 ? 2 : m && m.lv >= 7 ? 1 : 0,
      o = this.add
        .image(x, y, 'spike')
        .setDepth(11)
        .setRotation(a)
        .setTint([0xffffff, 0xffc0ff, 0xff90d0][tr]);
    (this.prj = this.prj || []).push({
      o,
      x,
      y,
      a,
      mm: m,
      v: [140, 155, 170][tr],
      t: 1.8,
      age: 0,
      vmax: [430, 475, 520][tr],
      acc: [950, 1050, 1150][tr],
      df: m ? m.df : 1
    });
    const f = this.add.circle(x, y, 9, 0xd090ff, 0.7).setDepth(11);
    this.tweens.add({ targets: f, scale: 0.2, alpha: 0, duration: 180, onComplete: () => f.destroy() });
  }
  // 가시 투사체 이동·명중
  prjU(dt, p) {
    if (!this.prj || !this.prj.length) return;
    for (const q of this.prj) {
      q.t -= dt;
      q.age += dt;
      q.v = Math.min(q.vmax || 280, q.v + (q.acc || 380) * dt);
      if (q.age < 0.4) {
        const df = Phaser.Math.Angle.Wrap(Math.atan2(p.y - q.y, p.x - q.x) - q.a);
        q.a += Phaser.Math.Clamp(df, -1.4 * dt, 1.4 * dt);
      }
      q.x += Math.cos(q.a) * q.v * dt;
      q.y += Math.sin(q.a) * q.v * dt;
      q.o
        .setPosition(q.x, q.y)
        .setRotation(q.a)
        .setScale(1 + q.v / 500, 1);
      if (!this.fxLow && Math.random() < 0.6) {
        const b = this.add.circle(q.x, q.y, 1.2 + Math.random() * 1.5, 0xc070ff, 0.6).setDepth(10.5);
        this.tweens.add({ targets: b, alpha: 0, scale: 0.2, duration: 260, onComplete: () => b.destroy() });
      }
      if (
        Math.hypot(q.x - p.x, q.y - p.y) < 14 ||
        this.blk(q.x, q.y, 20) ||
        q.x < 40 ||
        q.x > 760 ||
        q.y < 40 ||
        q.y > 320
      )
        q.t = 0;
      if (q.t <= 0) {
        this.boom(q.x, q.y, p, q.df, q.mm);
        q.o.destroy();
      }
    }
    this.prj = this.prj.filter(q => q.t > 0);
  }
  // 공허 폭발(범위 피해 연출)
  boom(x, y, p, df, bm) {
    const r = this.add
      .circle(x, y, 30, 0xb060ff, 0.25)
      .setStrokeStyle(2, 0xe0b0ff)
      .setDepth(11)
      .setScale(0.2);
    this.tweens.add({ targets: r, scale: 1, alpha: 0, duration: 280, onComplete: () => r.destroy() });
    for (let i = 0; i < 6; i++) {
      const an = Math.random() * 6.283,
        b = this.add.rectangle(x, y, 5, 2, 0xe0b0ff).setRotation(an).setDepth(11);
      this.tweens.add({
        targets: b,
        x: x + Math.cos(an) * 26,
        y: y + Math.sin(an) * 26,
        alpha: 0,
        duration: 300,
        onComplete: () => b.destroy()
      });
    }
    if (Math.hypot(p.x - x, p.y - y) < 32) {
      this.hurt(Math.round(C.E.spd * (df || 1)), '낫그늘의 공허 가시', bm);
      this.slow = 1.2;
    }
  }
  // 머리 위 짧은 알림 글자
  pop(t, x, y) {
    const o = this.add
      .text(x, y - 30, t, ST({ fontSize: '13px', color: '#ffb070', fontStyle: 'bold' }))
      .setOrigin(0.5)
      .setDepth(70);
    const dy = this.flPlace(o);
    this.flBusy(1100, x, y - 30);
    this.tweens.add({ targets: o, y: y - 60 + dy, alpha: 0, duration: 1100, onComplete: () => o.destroy() });
  }
  // 방 안 먹이 다시 자라기
  regen(dt) {
    const a = this.cur;
    if (a.s0 == null) {
      a.s0 = a.food.filter(f => f.on && f.t == 's').length;
      a.l0 = a.food.filter(f => f.on && f.t == 'l').length;
    }
    a.rgt = (a.rgt ?? 6) - dt;
    if (a.rgt > 0) return;
    a.rgt = 5 + Math.random() * 3;
    const ns = a.food.filter(f => f.on && f.t == 's').length,
      nl = a.food.filter(f => f.on && f.t == 'l').length;
    let t = null,
      src = null;
    if (ns < a.s0) {
      t = 's';
      const tr = a.obs.filter(o => o[2] >= 1);
      if (tr.length) {
        const o = pick(tr);
        src = [(o[0] + 0.5) * C.T + (Math.random() - 0.5) * 50, (o[1] + 1.4) * C.T];
      }
    } else if (nl < a.l0) {
      t = 'l';
      if (a.pl && a.pl.length) {
        const l = pick(pick(a.pl).lb);
        src = [l.x + (Math.random() - 0.5) * l.rx, l.y + (Math.random() - 0.5) * l.ry];
      }
    }
    if (!t) return;
    if (!src) src = [80 + Math.random() * 640, 70 + Math.random() * 220];
    const [x, y] = src;
    if (x < 60 || x > 740 || y < 60 || y > 300 || this.blk(x, y, 24)) return;
    const f = { t, x, y, p: 0, on: 1, c: -1, r: -1 };
    f.spr = this.add.image(x, y, this.fTex(f)).setDepth(5).setAlpha(0);
    this.tweens.add({ targets: f.spr, alpha: 1, duration: 500 });
    a.food.push(f);
  }
  // 몬스터가 죽을 때 조각·빛 연출
  deathFx(m) {
    const s = m.spr,
      x = m.x,
      y = m.y,
      k = m.k;
    s.setPosition(x, y);
    m.spr = null;
    this.dec.push(s);
    this.tweens.killTweensOf(s);
    s.setTintFill(0xffffff);
    const sq = (n, cols, r0, r1, inward, dur) => {
      for (let i = 0; i < n; i++) {
        const an = Math.random() * 6.283,
          r = r0 + Math.random() * (r1 - r0),
          ax = x + Math.cos(an) * r,
          ay = y + Math.sin(an) * r,
          b = this.add.rectangle(inward ? ax : x, inward ? ay : y, 3, 3, cols[i % cols.length]).setDepth(13);
        this.dec.push(b);
        this.tweens.add({
          targets: b,
          x: inward ? x : ax,
          y: inward ? y : ay,
          alpha: { from: 0.95, to: 0.15 },
          duration: dur + Math.random() * 150,
          ease: inward ? 'Quad.in' : 'Quad.out',
          onComplete: () => b.destroy()
        });
      }
    };
    const husk = () => {
      if (s.scene) s.setTint(0x8a809a).setDepth(5);
    };
    this.time.delayedCall(70, () => {
      if (!s.scene) return;
      s.clearTint();
      if (k == 'rek') {
        s.setTint(0x6a4a8a);
        this.tweens.add({
          targets: s,
          scaleY: s.scaleY * 0.5,
          y: y + 5,
          duration: 420,
          ease: 'Quad.in',
          onComplete: husk
        });
        for (let i = 0; i < 8; i++) this.time.delayedCall(i * 45, () => this.dirt(x, y + 6));
      } else if (k == 'gna') {
        s.setTexture(this.skin(m, 'gnac')).setRotation(0).setTint(0x8a90a8);
        this.tweens.add({
          targets: s,
          angle: { from: -8, to: 8 },
          duration: 60,
          yoyo: true,
          repeat: 2,
          onComplete: () => {
            if (!s.scene) return;
            s.setAngle(0);
            sq(6, [0x9fd8ff, 0x4b95d0], 4, 22, false, 260);
            husk();
          }
        });
      } else {
        const fast = k == 'vdl' || k == 'lsp' || k == 'lmp';
        s.setTint(0x6a3a9a);
        this.tweens.add({
          targets: s,
          scaleY: s.scaleY * 0.65,
          scaleX: s.scaleX * 1.12,
          angle: s.angle + (Math.random() < 0.5 ? -25 : 25),
          duration: fast ? 120 : 260,
          ease: 'Quad.out',
          onComplete: () => {
            if (!s.scene) return;
            const v = this.add
              .circle(x, y, 3, 0x05020a, 1)
              .setStrokeStyle(1.5, 0xb070ff, 0.9)
              .setDepth(s.depth + 0.1);
            this.dec.push(v);
            this.tweens.add({
              targets: v,
              scale: { from: 0.5, to: fast ? 1.6 : 2.2 },
              duration: fast ? 140 : 220,
              yoyo: true,
              ease: 'Sine.inOut',
              onComplete: () => v.destroy()
            });
            if (fast) {
              this.tweens.add({
                targets: s,
                scaleX: 0,
                scaleY: 0,
                alpha: 0.4,
                duration: 220,
                ease: 'Quad.in',
                onComplete: () => s.destroy()
              });
              sq(5, [0x2a0f40, 0x8a4ad0, 0xe0b0ff], 18, 36, true, 220);
            } else {
              sq(10, [0x2a0f40, 0x8a4ad0, 0xe0b0ff], 18, 36, true, 320);
              this.time.delayedCall(260, husk);
            }
          }
        });
      }
    });
    return s;
  }
  // 계통 단계로 몸 텍스처 키 만들기
  skinKey(L) {
    return 'p' + L.p + 'c' + L.c + 'v' + L.v;
  }
  // 진화 단계에 맞게 몸 텍스처 바꾸기
  wormSkin() {
    const L = this.lin,
      key = this.skinKey(L);
    if (key == 'p0c0v0') {
      this.hd.setTexture('wh');
      this.sg.forEach((o, i) => o.setTexture('ws' + (i + 1)));
      return;
    }
    skinTex(this, key, L);
    this.pjOn();
    this.hd.setTexture((L.p >= 1 ? 'whj_' : 'wh_') + key);
    this.sg.forEach((o, i) => o.setTexture('ws' + (i + 1) + '_' + key));
  }
  // ----- 계통 능력 -----
  dtx(x, y, t, c) {
    if (x == 400 && y < 90) {
      if (this.znT > this.time.now) {
        this.time.delayedCall(this.znT - this.time.now + 100, () => this.dtx(x, y, t, c));
        return;
      }
      if (this.hint) {
        this.tweens.killTweensOf(this.hint);
        this.hint.destroy();
        this.hint = null;
      }
      if (this.bHint) {
        this.tweens.killTweensOf(this.bHint);
        this.bHint.destroy();
      }
      const tx = (this.bHint = this.add
        .text(
          400,
          76,
          t,
          ST({
            fontSize: '13px',
            color: c,
            fontStyle: 'bold',
            backgroundColor: '#0c0816cc',
            padding: { x: 10, y: 5 },
            align: 'center',
            wordWrap: { width: 620 }
          })
        )
        .setOrigin(0.5)
        .setDepth(72)
        .setAlpha(0));
      this.tweens.add({ targets: tx, alpha: 1, duration: 150 });
      this.tweens.add({
        targets: tx,
        alpha: 0,
        delay: 2400,
        duration: 400,
        onComplete: () => {
          if (this.bHint === tx) this.bHint = null;
          tx.destroy();
        }
      });
      return;
    }
    const tx = this.add
      .text(x, y, t, ST({ fontSize: '12px', color: c, fontStyle: 'bold' }))
      .setOrigin(0.5)
      .setDepth(70);
    const dy = this.flPlace(tx);
    this.flBusy(700, x, y);
    this.tweens.add({ targets: tx, y: y - 24 + dy, alpha: 0, duration: 700, onComplete: () => tx.destroy() });
  }
  // 몬스터에게 피해(배율·흰 번쩍임·처치 확인)
  dmgM(m, d, q) {
    if (!m.on) return 0;
    if (!q) d *= this.dmul(m);
    m.hp -= d;
    if (!q && m.spr) {
      m.spr.setTintFill(0xffffff);
      this.time.delayedCall(70, () => {
        if (m.spr) m.spr.clearTint();
      });
    }
    if (m.hp <= 0) {
      this.kill(m);
      return 1;
    }
    return 0;
  }
  // 포식 3단계: 약한 적 통째 삼키기
  gulp(m) {
    const x = m.x,
      y = m.y;
    this.kill(m);
    this.hasteT = 3;
    this.dtx(x, y - 16, '통째 삼키기!', '#ff7a9a');
    for (let i = 0; i < 8; i++) {
      const an = (i / 8) * 6.283,
        b = this.add.circle(x + Math.cos(an) * 22, y + Math.sin(an) * 22, 2.5, 0xff7a9a).setDepth(12);
      this.tweens.add({
        targets: b,
        x: this.pl.x,
        y: this.pl.y,
        alpha: 0,
        duration: 260,
        onComplete: () => b.destroy()
      });
    }
    if (this.lin.p >= 2) this.feed();
  }
  // 포식 성장: 물어서 처치하면 최대 체력·체력 증가
  feed() {
    if (this.feast < 5) {
      this.feast++;
      this.recalc();
    }
    this.en = Math.min(this.emax, this.en + 8);
    this.dtx(this.pl.x, this.pl.y - 26, '포식 +8', '#ff9ac0');
  }
  // 뱉기(구체) 기본 피해
  sdmg() {
    return 8 + 1.2 * (this.plv - 1);
  }
  // 공허 계통 구체 뱉기
  spit() {
    if (this.spitCd > 0 || this.sil > 0) return;
    const p = this.pl;
    let b = null,
      bd = 200;
    for (const m of this.cur.en)
      if (m.on && m.spr && m.spr.visible !== false && !m.gone && !(m.k == 'rek' && m.st != 'up')) {
        const d = Math.hypot(m.x - p.x, m.y - p.y);
        if (
          d >= 36 &&
          d < bd &&
          (m.k == 'spn' && m.st == 'hide' ? this.spnLos(m, p, 1) : this.los(p.x, p.y, m.x, m.y))
        ) {
          bd = d;
          b = m;
        }
      }
    if (!b) return;
    this.spitCd = 1.5;
    const a = Math.atan2(b.y - p.y, b.x - p.x);
    this.ang = a;
    const o = this.add.circle(p.x, p.y, 4, 0xc070ff, 1).setStrokeStyle(1.5, 0xf0c8ff).setDepth(11);
    this.pprj.push({ o, x: p.x, y: p.y, a, v: 310, t: 0.9, tg: b });
  }
  // 플레이어 구체 이동·명중, 대시·가속 시간 감소
  pprjU(dt) {
    this.spitCd = Math.max(0, (this.spitCd || 0) - dt);
    this.hasteT = Math.max(0, (this.hasteT || 0) - dt);
    if (!this.pprj.length) return;
    for (const q of this.pprj) {
      q.t -= dt;
      if (q.tg && q.tg.on) {
        const df = Phaser.Math.Angle.Wrap(Math.atan2(q.tg.y - q.y, q.tg.x - q.x) - q.a);
        q.a += Phaser.Math.Clamp(df, -2.5 * dt, 2.5 * dt);
      }
      q.x += Math.cos(q.a) * q.v * dt;
      q.y += Math.sin(q.a) * q.v * dt;
      q.o.setPosition(q.x, q.y);
      if (!this.fxLow && Math.random() < 0.5) {
        const b = this.add.circle(q.x, q.y, 1.5, q.tc || 0xc070ff, 0.6).setDepth(10.5);
        this.tweens.add({ targets: b, alpha: 0, scale: 0.3, duration: 220, onComplete: () => b.destroy() });
      }
      {
        const co = (this.cur.cor || []).find(
          o => o.on && Math.abs(q.x - (o.c + 0.5) * C.T) < 18 && Math.abs(q.y - (o.r + 0.5) * C.T) < 18
        );
        if (co && q.t > 0) {
          this.corHit(co, 3);
          q.t = 0;
        }
      }
      if (q.t <= 0 || this.blk(q.x, q.y, 18) || q.x < 40 || q.x > 760 || q.y < 40 || q.y > 320) q.t = 0;
      else
        for (const m of this.cur.en)
          if (m.on && m.spr && !(m.k == 'rek' && m.st != 'up') && Math.hypot(m.x - q.x, m.y - q.y) < 16) {
            if (!q.ns) m.slw = 1.5;
            this.dmgM(
              m,
              q.dmg != null
                ? q.dmg * (m.mb || m.k == 'sw' ? 0.5 : 1)
                : (m.k == 'sw' ? (this.lin.v >= 3 ? 1.6 : 1.4) : 1) * this.sdmg(),
              q.mir
            );
            q.t = 0;
            if (q.dk) this.orbPop(q.x, q.y);
            const r = this.add.circle(q.x, q.y, 14, q.bc || 0xc070ff, 0.35).setDepth(11);
            this.tweens.add({
              targets: r,
              scale: 1.6,
              alpha: 0,
              duration: 240,
              onComplete: () => r.destroy()
            });
            break;
          }
      if (q.t <= 0) q.o.destroy();
    }
    this.pprj = this.pprj.filter(q => q.t > 0);
  }
  // 공허 동료(작은 공허체) 추가
  famAdd(x, y) {
    const spr = this.add.image(x, y, 'vdl').setTint(0xd8c8ff).setDepth(12).setScale(0.85),
      au = this.add.circle(x, y, 9, 0x9ff0ff, 0.28).setStrokeStyle(1.5, 0x9ff0ff, 0.8).setDepth(11.9);
    this.fam.push({ spr, au, x, y, a: Math.random() * 6.283, cd: 0 });
    this.dtx(x, y - 18, '공허 권속', '#9ff0ff');
  }
  // 공허 동료 따라오기·공격
  famU(dt) {
    if (!this.fam.length) return;
    const p = this.pl;
    for (const f of this.fam) {
      if (f.snap) {
        f.x = p.x;
        f.y = p.y;
        f.snap = 0;
      }
      f.cd -= dt;
      let tg = null,
        bd = 120;
      for (const m of this.cur.en)
        if (m.on && m.spr && !(m.k == 'rek' && m.st != 'up')) {
          const d = Math.hypot(m.x - p.x, m.y - p.y);
          if (d < bd) {
            bd = d;
            tg = m;
          }
        }
      let gx, gy, v;
      if (tg) {
        gx = tg.x;
        gy = tg.y;
        v = 230;
        if (Math.hypot(tg.x - f.x, tg.y - f.y) < 16 && f.cd <= 0) {
          f.cd = 0.8;
          this.dmgM(tg, (tg.k == 'sw' ? 1.5 : 1) * 4 + 0.5 * (this.plv - 1));
        }
      } else {
        f.a += dt * 2.5;
        gx = p.x + Math.cos(f.a) * 30;
        gy = p.y + Math.sin(f.a) * 22;
        v = 260;
      }
      const dx = gx - f.x,
        dy = gy - f.y,
        d = Math.hypot(dx, dy) || 1,
        st = Math.min(d, v * dt);
      f.x += (dx / d) * st;
      f.y += (dy / d) * st;
      f.spr.setPosition(f.x, f.y).setRotation(Math.atan2(dy, dx) + Math.PI / 2);
      f.au.setPosition(f.x, f.y);
    }
  }
  // 몬스터 머리 위 "!" 표시
  exc(m) {
    const t = this.add
      .text(m.x, m.y - 26, '!', ST({ fontSize: '18px', color: '#ffe066', fontStyle: 'bold' }))
      .setOrigin(0.5)
      .setDepth(70);
    this.tweens.add({ targets: t, y: m.y - 40, alpha: 0, duration: 700, onComplete: () => t.destroy() });
  }
  // 공허 정수 얻기(공허 계통이면 체력 회복)
  ess(n, x, y) {
    this.ve += n;
    if (this.lin.v >= 1) this.en = Math.min(this.emax, this.en + 8 * n);
    if (x != null) this.dtx(x, y, '정수 +' + n, '#c98bff');
  }
  // 받는 피해 배율: 숨은 산호충 ×0.5 · 감시자 등(약점) ×1.6 / 앞껍질 ×0.5
  dmul(m, bt) {
    if (m.mb) return this.mbMul(m, bt);
    if (m.k == 'sw') {
      if (m.st == 'trans' || m.st == 'intro' || m.st == 'dead' || m.gone) return 0;
      if (bt && !m.ex && !(this.swNt > this.time.now)) {
        this.swNt = this.time.now + 2200;
        this.dtx(m.x, m.y - 30, '무리가 여왕을 감싸고 있다 — 흩어질 때 물 것', '#c8b8ff');
      }
      return bt ? (m.ex ? (this.lin.c >= 3 ? 1.6 : 1.25) : 0) : m.ex ? 1.2 : this.lin.c >= 2 ? 1.15 : 0.8;
    }
    if (m.k == 'spn' && m.st == 'hide') return 0.5;
    if (m.k == 'wd') {
      const p = this.pl,
        df = Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(p.y - m.y, p.x - m.x) - m.fa)),
        now = this.time.now;
      if (df > 1.9) {
        if (!(m.wkT > now)) {
          m.wkT = now + 600;
          this.dtx(m.x, m.y - 34, '약점!', '#ffb070');
        }
        return 1.6;
      }
      if (df < 1.1 && bt) {
        if (!(m.wkT > now)) {
          m.wkT = now + 900;
          this.dtx(m.x, m.y - 34, '단단한 앞껍질', '#a0a0b8');
        }
        return 0.5;
      }
    }
    return 1;
  }
