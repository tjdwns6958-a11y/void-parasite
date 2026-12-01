// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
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
    tx.x = Phaser.Math.Clamp(x, 8 + tx.width / 2, 792 - tx.width / 2);
    this.flBusy(900, x, y);
    this.tweens.add({ targets: tx, y: y - 40, alpha: 0, duration: 900, onComplete: () => tx.destroy() });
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
        if (m.k == 'em' && m.ph == 2) this.dmgM(m, d * 0.8, 1);
        else this.dmgM(m, d);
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
        kd = m.k == 'em' && m.ph == 2 ? this.dmgM(m, rd * 0.8, 1) : this.dmgM(m, rd);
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
    if (m.k == 'em') return this.emDie(m);
    if (m.k == 'sw') return this.swDie(m);
    if (m.k == 'rw') return this.rwDie(m);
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
    tx.x = Phaser.Math.Clamp(x, 8 + tx.width / 2, 792 - tx.width / 2);
    this.flBusy(900, x, y);
    this.tweens.add({ targets: tx, y: y - 40, alpha: 0, duration: 900, onComplete: () => tx.destroy() });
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
    this.rwNoise();
    for (const q of this.rwo || [])
      if (q.on) {
        const dx = q.x - p.x,
          dy = q.y - p.y,
          d = Math.hypot(dx, dy);
        if (d < C.BITE.range && (dx * fx + dy * fy) / (d || 1) > 0.2) {
          q.on = 0;
          q.o.destroy();
          this.en = Math.min(this.emax, this.en + 6);
          this.dtx(q.x, q.y - 14, '무(無)를 삼켰다 · 체력 +6', '#c8b8ff');
          hit = 1;
        }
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
            m.mb ? m.br || 0 : m.k == 'rw' || m.k == 'em' ? 40 : m.k == 'sw' ? 18 : 0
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
                      : m.k == 'rw' || m.k == 'em' || m.mb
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
    if (this.emMir && this.emMirBite(fx, fy)) hit = 1;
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
    o.x = Phaser.Math.Clamp(x, 8 + o.width / 2, 792 - o.width / 2);
    this.flBusy(1100, x, y - 30);
    this.tweens.add({ targets: o, y: y - 60, alpha: 0, duration: 1100, onComplete: () => o.destroy() });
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
    tx.x = Phaser.Math.Clamp(x, 8 + tx.width / 2, 792 - tx.width / 2);
    this.flBusy(700, x, y);
    this.tweens.add({ targets: tx, y: y - 24, alpha: 0, duration: 700, onComplete: () => tx.destroy() });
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
    this.rwNoise();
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
    if (!b) {
      if (this.emMir) this.emMirSpit();
      return;
    }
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
                ? q.dmg * (m.mb || m.k == 'sw' || m.k == 'em' || m.k == 'rw' ? 0.5 : 1)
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
    if (m.k == 'em') return m.gone ? 0 : m.st == 'breach' ? 1.2 : 1;
    if (m.k == 'rw') {
      if (m.gone) return 0;
      return m.st == 'tired' ? 1.6 : 1;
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
  // ===== v61: 공격 버튼과 섭취 버튼 분리 · 갑각 차지 박치기 =====
  // 공격: 터치 = 오른쪽 위 '공격'(752,226) · 키보드 = Space / 섭취: 터치 = 그 아래 '섭취'(752,310)를 누르고 있기 · 키보드 = F 누르고 있기
  // 갑각(가장 높은 계통): 기본 박치기가 느리지만(재사용 0.9초) 피해 ×1.3. 누르고 있으면 차지(최대 1.2초) — 차지할수록 이동이 느려지고(최대 −55%) 떼면 피해 최대 ×2.8 · 더 멀리 들이받음 · 파편 더 많이
  atkU(dt, k) {
    this.dshU(dt, k);
    const dn = (this.atk && this.atk.isDown) || k.Q.isDown,
      jd = this.req || Phaser.Input.Keyboard.JustDown(k.Q);
    if (this.domK() != 'c') {
      this.chg = null;
      if (jd && this.bcd <= 0) this.cryAtk(0);
      return;
    }
    this.chg = null;
    if (jd && this.bcd <= 0) this.cryAtk(1);
  }
  // ===== v85: 기본 대시 (처음부터) — C 키 / 터치 '대시' 버튼(690,318) =====
  // 앞으로 78px(0.16초) · 0.3초 무적 → 공격 1회를 피함 · 재사용 2.5초
  // 완벽 회피: 공격이 닿기 직전(대시 시작 0.2초 안)에 피하면 '완벽 회피!' — 0.25초 느려지는 연출 + 재사용 절반 즉시 회복
  dshU(dt, k) {
    this.dshCd = Math.max(0, (this.dshCd || 0) - dt);
    if (this.dshI > 0) this.dshI -= dt;
    const jd = this.dshReq || Phaser.Input.Keyboard.JustDown(k.R);
    this.dshReq = 0;
    if (jd && this.dshCd <= 0 && !this.molt && !this.tr && !this.cine && !this.over) {
      const p = this.pl;
      let a = this.ang;
      if (Math.hypot(this.jx || 0, this.jy || 0) > 0.2) a = Math.atan2(this.jy, this.jx);
      this.dshA = a;
      this.dshT = 0.16;
      this.dshI = 0.3;
      this.dshT0 = this.time.now;
      this.dshP = 0;
      this.dshCd = DSHCD;
      this.ang = a;
      this.dshFx(p.x, p.y, a);
    }
    this.dshBtn();
  }
  // 대시 잔상 연출
  dshFx(x, y, a) {
    const parts = [this.hd, ...this.sg].filter(o => o && o.visible);
    for (let i = 0; i < 3; i++)
      this.time.delayedCall(i * 45, () => {
        for (const o of parts) {
          const g = this.add
            .image(o.x, o.y, o.texture.key)
            .setRotation(o.rotation)
            .setScale(o.scaleX, o.scaleY)
            .setDepth(8.7)
            .setTintFill(0xc8a8ff)
            .setAlpha(0.45 - 0.1 * i);
          this.tweens.add({ targets: g, alpha: 0, duration: 260, onComplete: () => g.destroy() });
        }
      });
    for (let i = 0; i < 5; i++) {
      const s = this.add
        .rectangle(
          x - Math.cos(a) * (6 + i * 5) + (Math.random() - 0.5) * 10,
          y - Math.sin(a) * (6 + i * 5) + (Math.random() - 0.5) * 10,
          10 + Math.random() * 8,
          1.6,
          0xffffff,
          0.7
        )
        .setRotation(a)
        .setDepth(12);
      this.tweens.add({
        targets: s,
        x: s.x - Math.cos(a) * 24,
        y: s.y - Math.sin(a) * 24,
        alpha: 0,
        duration: 240,
        onComplete: () => s.destroy()
      });
    }
  }
  // 대시 버튼(쿨타임 원) 그리기
  dshBtn() {
    const g = this.dshG || (this.dshG = this.add.graphics().setDepth(60));
    g.clear();
    if (!this.dshTx)
      this.dshTx = this.add
        .text(690, 318, '', ST({ fontSize: '10px', fontStyle: 'bold', color: '#ffffff', align: 'center' }))
        .setOrigin(0.5)
        .setDepth(61);
    const vis = !this.cine && !this.molt && !this.over && !!(this.atx && this.atx.visible);
    this.dshTx.setVisible(vis);
    if (!vis) return;
    const x = 690,
      y = 318,
      r = 22,
      cd = this.dshCd || 0,
      rd = cd <= 0;
    g.fillStyle(rd ? 0x7a5ad0 : 0x241c38, rd ? 0.75 : 0.55).fillCircle(x, y, r);
    g.lineStyle(1.5, rd ? 0xe0c8ff : 0x5a4a7a, 0.9).strokeCircle(x, y, r);
    if (!rd)
      g.lineStyle(3, 0x9ff0ff, 0.9)
        .beginPath()
        .arc(x, y, r - 2, -Math.PI / 2, -Math.PI / 2 + 6.283 * (1 - cd / DSHCD), false)
        .strokePath();
    const t = this.sys.game.device.input.touch ? '대시' : '대시\nR';
    if (this.dshTx.text !== t) this.dshTx.setText(t);
    this.dshTx.setAlpha(rd ? 1 : 0.55);
  }
  // ===== v86: 갑각 — 수정(무기물)은 막기가 아니라 공격에 싣는다 =====
  // 수정이 있으면 기본 공격(박치기/물기)이 '수정 박치기': 피해 ×1.7(갑각 3단계 ×1.9) · 재사용 +0.5초(느리지만 강함) · 맞히면 수정 1개 소모 + 수정 파편이 튀는 충돌 연출
  cryAtk(sl) {
    this.lgT = 0;
    if (sl) this.slamF(0);
    else this.bite();
  }
  // 갑각 박치기: 세게 물기 + 기절
  slamF(f) {
    const b0 = this.bdmg;
    this.bdmg = b0 * (1.3 + 1.5 * f);
    this.slamS = f;
    this.bite();
    this.bdmg = b0;
    this.slamS = 0;
    this.bcd = this.lin.c >= 3 ? C3CD : C.BITE.cd;
    if (this.mo && this.mo.k == 'bite') this.mo.sf = f;
    if (this.brFx) this.brFx.sf = f;
  }
  // 차지 그림: 머리 둘레 수정 고리가 커지고 수정 셋이 빨라짐, 다 차면 하얗게 깜빡
  chgDraw(g) {
    const C2 = this.chg,
      hd = this.hd;
    if (!C2 || !hd || !hd.visible) return;
    const f = C2.t / 1.2,
      S = this.bsc || 1,
      a = this.ang,
      fx = Math.cos(a),
      fy = Math.sin(a),
      now = this.time.now / 1000;
    hd.setPosition(hd.x - fx * 3 * f * S, hd.y - fy * 3 * f * S);
    const R = (9 + 5 * f) * S,
      full = f >= 1;
    g.lineStyle(
      (1.4 + 1.6 * f) * S,
      full && Math.sin(now * 30) > 0 ? 0xffffff : 0xbfeaff,
      0.35 + 0.5 * f
    ).strokeCircle(hd.x, hd.y, R);
    for (let i = 0; i < 3; i++) {
      const an = now * (3 + 9 * f) + i * 2.094,
        x = hd.x + Math.cos(an) * R,
        y = hd.y + Math.sin(an) * R,
        r = (2 + 1.4 * f) * S;
      g.fillStyle(0x24304a, 1).fillTriangle(x, y - r - 1, x + r * 0.8, y, x, y + r + 1);
      g.fillTriangle(x, y - r - 1, x - r * 0.8, y, x, y + r + 1);
      g.fillStyle(full ? 0xffffff : 0xbfeaff, 1).fillTriangle(x, y - r, x + r * 0.6, y, x, y + r);
      g.fillTriangle(x, y - r, x - r * 0.6, y, x, y + r);
    }
  }
  // ----- 특수 스킬 -----
  skUse() {
    const k = this.skl;
    if (!k || this.skCd > 0 || this.cine || this.over) return;
    const p = this.pl,
      a = this.ang,
      fx = Math.cos(a),
      fy = Math.sin(a);
    if (k == 'p') {
      this.dvUse();
    } else if (k == 'c') {
      this.skCd = 7;
      this.cdsh = { t: 0.2, vx: fx * 560, vy: fy * 560 };
      this.inv = Math.max(this.inv, 0.25);
    } else {
      this.skCd = 7;
      let L = 140;
      for (; L > 20; L -= 10) {
        const x = p.x + fx * L,
          y = p.y + fy * L;
        if (x > 50 && x < 750 && y > 50 && y < 310 && !this.blk(x, y, 22)) break;
      }
      const ox = p.x,
        oy = p.y,
        nx = p.x + fx * L,
        ny = p.y + fy * L;
      const r1 = this.add.image(ox, oy, 'rift').setDepth(5.5).setTint(0xc98bff);
      this.tweens.add({ targets: r1, scale: 0, alpha: 0, duration: 400, onComplete: () => r1.destroy() });
      p.body.reset(nx, ny);
      this.sp.forEach((q, i) => {
        q.x = nx - fx * 7 * (i + 1);
        q.y = ny - fy * 7 * (i + 1);
      });
      this.inv = Math.max(this.inv, 0.3);
      const r2 = this.add.circle(nx, ny, 64, 0xc98bff, 0.35).setDepth(12).setScale(0.2);
      this.tweens.add({ targets: r2, scale: 1, alpha: 0, duration: 350, onComplete: () => r2.destroy() });
      this.cameras.main.shake(150, 0.006);
      for (const m of this.cur.en)
        if (m.on && Math.hypot(m.x - nx, m.y - ny) < 64 + (m.mb ? 24 : 0)) {
          this.dmgM(m, 22 * (1 + 0.04 * this.plv));
          m.slw = 1.5;
        }
    }
  }
  // 특수 스킬 진행(돌진·소용돌이 등)과 쿨타임
  skU(dt) {
    if (this.skCd > 0) this.skCd -= dt;
    const p = this.pl;
    this.cdU(dt);
    this.dvU(dt);
    if (this.dsh) {
      const D = this.dsh;
      D.t -= dt;
      p.setVelocity(D.vx, D.vy);
      if (!this.fxLow && Math.random() < 0.8) {
        const b = this.add.circle(p.x, p.y, 5, 0xff7a9a, 0.5).setDepth(9);
        this.tweens.add({ targets: b, scale: 0.2, alpha: 0, duration: 260, onComplete: () => b.destroy() });
      }
      for (const m of this.cur.en)
        if (m.on && !D.hit.has(m) && !m.gone && Math.hypot(m.x - p.x, m.y - p.y) < 44 + (m.br || 0)) {
          D.hit.add(m);
          m.bl = 3;
          const k = this.dmgM(m, this.bdmg * 1.6);
          this.dtx(m.x, m.y - 20, '물어뜯기', '#ff9ad0');
          if (k) this.en = Math.min(this.emax, this.en + 12);
        }
      if (D.t <= 0) this.dsh = null;
    }
    if (this.wallT > 0) {
      this.wallT -= dt;
      const g = this.wallO;
      g.clear();
      const pu = 0.5 + 0.5 * Math.sin(this.time.now / 70);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * 6.283 + this.time.now / 400,
          x = p.x + Math.cos(a) * 22,
          y = p.y + Math.sin(a) * 16;
        g.fillStyle(0x8ad8ff, 0.8).fillTriangle(x, y - 6, x - 4, y + 3, x + 4, y + 3);
      }
      g.lineStyle(2, 0x9fd8ff, 0.5 + 0.4 * pu).strokeEllipse(p.x, p.y, 52, 40);
      if (this.wallT <= 0) {
        g.destroy();
        this.wallO = null;
      }
    }
  }
  // 특수 스킬 버튼·쿨타임 표시
  skHud() {
    const on = !!this.skl && !this.cine && !this.treeO;
    if (!this.skG) {
      this.skG = this.add.graphics().setDepth(50);
      this.skT = this.add
        .text(676, 228, '', ST({ fontSize: '11px', fontStyle: 'bold', color: '#12091f', align: 'center' }))
        .setOrigin(0.5)
        .setDepth(61);
    }
    const g = this.skG;
    g.clear();
    this.skT.setVisible(on);
    if (this.mqT)
      this.mqT.setVisible(!!this.mq && this.mq.st == 'open' && !this.cine && !this.treeO && !this.mbOn);
    if (this.mq && this.mq.st == 'open') {
      if (!this.mqT)
        this.mqT = this.add
          .text(712, 184, '', ST({ fontSize: '10px', fontStyle: 'bold', color: '#ffe9a8' }))
          .setOrigin(0.5)
          .setDepth(61);
      this.mqT.setText('★ 특수 퀘스트: 둥지의 균열').setAlpha(0.6 + 0.4 * Math.sin(this.time.now / 300));
    }
    if (!on) return;
    const k = this.skl,
      cd = Math.max(0, this.skCd),
      mx = { p: 6, c: 14, v: 7 }[k],
      rd = cd <= 0;
    g.fillStyle(rd ? LCN[k] : 0x3a2f57, rd ? 0.95 : 0.85).fillCircle(676, 228, 22);
    if (!rd) {
      g.fillStyle(LCN[k], 0.9)
        .slice(676, 228, 22, -Math.PI / 2, -Math.PI / 2 + 6.283 * (1 - cd / mx), false)
        .fillPath();
      g.fillStyle(0x241c38, 1).fillCircle(676, 228, 15);
    }
    g.lineStyle(2, 0xffffff, rd ? 0.8 : 0.3).strokeCircle(676, 228, 22);
    this.skT
      .setText(rd ? MBQ[k].s.replace(' ', '\n') : Math.ceil(cd) + '')
      .setColor(rd ? '#12091f' : '#ece6f7')
      .setFontSize(rd ? '12px' : '14px');
  }
  // ===== v87: 회피는 회색 작은 'miss'만 (완벽 회피 대사·번쩍임·느려짐 없음, 재사용 절반 회복만 조용히 남김) =====
  dshDodge(src) {
    const now = this.time.now,
      p = this.pl;
    if (!(this.dshDt > now)) {
      this.dshDt = now + 250;
      const t = this.add
        .text(p.x, p.y - 18, '회피', ST({ fontSize: '9px', color: '#9a92a8' }))
        .setOrigin(0.5)
        .setDepth(70);
      this.tweens.add({ targets: t, y: p.y - 32, alpha: 0, duration: 600, onComplete: () => t.destroy() });
    }
    if (!this.dshP && now - (this.dshT0 || 0) <= 200) {
      this.dshP = 1;
      this.dshCd = Math.max(0, this.dshCd - 1.25);
    }
  }
  // ===== v49: 물기 범위 = R1 둥근 부채꼴 확정, 각도 좁힘 (반지름 58 · 기본 ±40°, 테스트용 window.__vpBRA = 각도) + 턱 다무는 모션 =====
  brDeg() {
    return +(window.__vpBRA || 45);
  }
  // 조준 보정 (v50): 앞쪽 ±60°·거리 84 안의 가장 가까운 일반 몬스터 쪽으로 머리를 돌림. 테스트에서 끄기: window.__vpNoAim=1
  aimAssist() {
    if (window.__vpNoAim || this.sil > 0) return;
    const p = this.pl,
      a = this.ang;
    let best = null,
      bd = 1e9;
    for (const m of this.cur.en) {
      if (
        !m.on ||
        m.gone ||
        !m.spr ||
        !m.spr.visible ||
        m.mb ||
        m.k == 'sw' ||
        m.k == 'rw' ||
        m.k == 'em' ||
        (m.k == 'rek' && (m.st == 'under' || m.st == 'warn'))
      )
        continue;
      const dx = m.x - p.x,
        dy = m.y - p.y,
        d = Math.hypot(dx, dy);
      if (d > 84 || d < 1) continue;
      const da = Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(dy, dx) - a));
      if (da > Math.PI / 3) continue;
      const sc = d + da * 20;
      if (sc < bd) {
        bd = sc;
        best = m;
      }
    }
    if (best) {
      this.ang = Math.atan2(best.y - p.y, best.x - p.x);
      if (this.hd) this.hd.setRotation(this.ang);
      this.aimT = best;
    } else this.aimT = null;
  }
  // 물기 범위 다각형(계통·단계별, 캐시)
  brPoly() {
    const D = this.brDeg();
    this._bp = this._bp || {};
    if (this._bp[D]) return this._bp[D];
    const ch = (P, n) => {
      for (let k = 0; k < n; k++) {
        const Q = [];
        for (let i = 0; i < P.length; i++) {
          const a = P[i],
            b = P[(i + 1) % P.length];
          Q.push(
            { x: a.x * 0.75 + b.x * 0.25, y: a.y * 0.75 + b.y * 0.25 },
            { x: a.x * 0.25 + b.x * 0.75, y: a.y * 0.25 + b.y * 0.75 }
          );
        }
        P = Q;
      }
      return P;
    };
    const L = (P, a, b, n) => {
      for (let i = 0; i < n; i++) {
        const t = i / n;
        P.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      }
    };
    const r = 58,
      h = (D * Math.PI) / 180;
    let P = [];
    L(P, { x: 6, y: 8 }, { x: 6, y: -8 }, 3);
    L(P, { x: 6, y: -8 }, { x: Math.cos(h) * r, y: -Math.sin(h) * r }, 6);
    for (let i = 0; i <= 12; i++) {
      const t = -h + (2 * h * i) / 12;
      P.push({ x: Math.cos(t) * r, y: Math.sin(t) * r });
    }
    L(P, { x: Math.cos(h) * r, y: Math.sin(h) * r }, { x: 6, y: 8 }, 6);
    return (this._bp[D] = ch(P, 3));
  }
  // 판정 = 부채꼴 안 또는 테두리 6px 이내 (보스 추가 사거리 ex는 (64+ex)/64배로 키움)
  inBite(dx, dy, fx, fy, ex) {
    const f = (C.BITE.range + (ex || 0)) / C.BITE.range,
      x = (dx * fx + dy * fy) / f,
      y = (dy * fx - dx * fy) / f,
      P = this.brPoly();
    let c = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const a = P[i],
        b = P[j];
      if (a.y > y != b.y > y && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) c = !c;
    }
    if (c) return true;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const a = P[j],
        b = P[i],
        ux = b.x - a.x,
        uy = b.y - a.y,
        t = Math.max(0, Math.min(1, ((x - a.x) * ux + (y - a.y) * uy) / (ux * ux + uy * uy || 1)));
      if (Math.hypot(a.x + ux * t - x, a.y + uy * t - y) <= 6) return true;
    }
    return false;
  }
  // ===== v56: 물기 효과 = S3 이빨 자국 (개발자 선택 2026-11-21, 시안 docs/v56/bite_options.png) =====
  // 허공: 송곳니만 벌렸다가 다묾 + 머리 4px 콕 (0.24초). 맞으면 몬스터 몸의 물린 쪽에 좌우 이빨 자국 3개씩이 0.07초 뒤 나타나 0.5초에 사라짐(몬스터를 따라감).
  // v55까지의 흰 부채꼴 · 물결 호 두 겹 · 잔상 · 할퀴기 호 · 몸 S자 돌진은 삭제. 판정(brPoly/inBite) · 피해 · 넉백 · 맞았을 때 전진(v51)은 그대로.
  // ===== v59: 계통별 기본 공격 — 가장 높은 계통(domK, 몸 색깔과 같은 기준)에 따라 =====
  //  n(진화 전) 송곳니 물기 · p 포식 턱(v58 pjU) · c 갑각 몸통 박치기(부딪히면 충격 고리 + 수정 파편) · v 공허 검은 구체 뱉기(orbShoot, 원거리)
  //  판정·피해는 물기 그대로(바로 앞 적은 물기로 맞음 → 보스·특수 장치도 그대로). 공허는 빗나가면 구체가 날아감.
  domK() {
    const L = this.lin || { p: 0, c: 0, v: 0 };
    return L.p > 0 && L.p >= L.c && L.p >= L.v ? 'p' : L.c > 0 && L.c >= L.v ? 'c' : L.v > 0 ? 'v' : 'n';
  }
  // 물린 자국 표시 추가
  bmAdd(m, an) {
    const L = this.bmk || (this.bmk = []);
    if (L.length > 10) L.shift();
    L.push({
      m,
      an,
      t: 0,
      sf: this.slamS || 0,
      kd: this.domK(),
      r: m.mb ? Math.min(30, (m.br || 0) * 0.5 + 8) : 8,
      rm: this.cur,
      x: m.x,
      y: m.y,
      sd: Math.random() * 6.283
    });
  }
  // 구체가 터진 자리 표시
  orbPop(x, y) {
    const L = this.bmk || (this.bmk = []);
    if (L.length > 10) L.shift();
    L.push({ m: {}, an: 0, t: 0, kd: 'o', r: 0, rm: this.cur, x, y, sd: Math.random() * 6.283 });
  }
  // 공허 구체: 공허 1단계 = 곧게 날아감 · 2단계부터 앞쪽 ±40° 적을 따라가고 맞으면 둔화. 큰 보스에게는 절반.
  orbShoot(hit) {
    if (hit || this.sil > 0) return;
    const p = this.pl,
      a = this.ang,
      L = this.lin,
      h = this.hd,
      x = (h ? h.x : p.x) + Math.cos(a) * 10,
      y = (h ? h.y : p.y) + Math.sin(a) * 10;
    let tg = null;
    if (L.v >= 2) {
      let bd = 230;
      for (const m of this.cur.en)
        if (m.on && m.spr && m.spr.visible !== false && !m.gone && !(m.k == 'rek' && m.st != 'up')) {
          const dx = m.x - x,
            dy = m.y - y,
            d = Math.hypot(dx, dy);
          if (
            d < bd &&
            Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(dy, dx) - a)) < 0.7 &&
            this.los(x, y, m.x, m.y)
          ) {
            bd = d;
            tg = m;
          }
        }
    }
    const o = this.add.circle(x, y, 5, 0x0a0412, 1).setStrokeStyle(1.8, 0xc070ff).setDepth(11);
    this.pprj.push({
      o,
      x,
      y,
      a,
      v: 320,
      t: 0.68,
      tg,
      dmg: this.bdmg * 0.6,
      ns: L.v < 2,
      tc: 0x3a1060,
      bc: 0x1a0628,
      dk: 1
    });
  }
  // 물린 자국·물기 범위 그리기
  brDraw(dt) {
    const g = this.brG || (this.brG = this.add.graphics().setDepth(12));
    g.clear();
    if (this.over) {
      this.bmk = null;
      this.brFx = null;
      return;
    }
    if (this.bmk)
      this.bmk = this.bmk.filter(k => {
        k.t += dt;
        const T = k.t;
        if (T > 0.5 || k.rm !== this.cur) return false;
        const m = k.m;
        if (m.on && m.spr && m.spr.active) {
          k.x = m.spr.x;
          k.y = m.spr.y;
        }
        const c = Math.cos(k.an),
          s = Math.sin(k.an),
          px = -s,
          py = c,
          bx = k.x - c * k.r,
          by = k.y - s * k.r;
        if (k.kd == 'c') {
          if (T > 0.42) return false;
          const sf = k.sf || 0,
            n = 6 + Math.round(6 * sf);
          if (T < 0.16) {
            g.lineStyle(2.2 + 2 * sf, 0xdff4ff, (1 - T / 0.16) * 0.9).strokeCircle(
              bx,
              by,
              3 + T * 55 * (1 + sf)
            );
          }
          const al = T < 0.2 ? 1 : 1 - (T - 0.2) / 0.22,
            e = 1 - (1 - Math.min(1, T / 0.3)) ** 2;
          for (let i = 0; i < n; i++) {
            const an =
                k.an +
                Math.PI +
                (i - (n - 1) / 2) * (3.6 / n) * (1 + 0.4 * sf) +
                Math.sin(k.sd + i * 2) * 0.25,
              d = 4 + (26 + 8 * Math.sin(k.sd * 3 + i)) * e * (1 + 0.7 * sf),
              x = bx + Math.cos(an) * d,
              y = by + Math.sin(an) * d + 22 * T * T,
              r = i % 3 ? 2.2 : 2.8;
            g.fillStyle(0x3a4a7a, al).fillTriangle(x, y - r - 0.8, x + r * 0.8, y, x, y + r + 0.8);
            g.fillTriangle(x, y - r - 0.8, x - r * 0.8, y, x, y + r + 0.8);
            g.fillStyle(i % 2 ? 0xbfeaff : 0xffffff, al).fillTriangle(x, y - r, x + r * 0.6, y, x, y + r);
            g.fillTriangle(x, y - r, x - r * 0.6, y, x, y + r);
          }
          return true;
        }
        if (k.kd == 'v' || k.kd == 'o') {
          if (T > 0.36) return false;
          const x = k.kd == 'v' ? bx : k.x,
            y = k.kd == 'v' ? by : k.y,
            al = 1 - T / 0.36;
          g.fillStyle(0x0a0412, al * 0.9).fillCircle(x, y, 3 + 9 * Math.min(1, T / 0.12) * (1 - T / 0.36));
          g.lineStyle(1.6, 0xc070ff, al).strokeCircle(x, y, 4 + (16 * T) / 0.36);
          for (let i = 0; i < 5; i++) {
            const an = k.sd + i * 1.257,
              d = 4 + (20 * T) / 0.36;
            g.fillStyle(0xc070ff, al).fillCircle(x + Math.cos(an) * d, y + Math.sin(an) * d, 1.3);
          }
          return true;
        }
        if (T > 0.55) return false;
        const mx = k.x,
          my = k.y;
        if (T < 0.2) g.lineStyle(2, 0xff3a5a, (1 - T / 0.2) * 0.85).strokeCircle(mx, my, 7 + T * 45);
        for (let j = 0; j < 3; j++) {
          const t = T - j * 0.07;
          if (t < 0) continue;
          const al = t < 0.3 ? 1 : Math.max(0, 1 - (t - 0.3) / 0.18),
            x = mx + (j - 1) * 4 + Math.sin(k.sd + j) * 1.5,
            y = my + 3 + 8 * t + 46 * t * t;
          g.fillStyle(0xc0203a, al).fillCircle(x, y, 1.7);
          g.fillStyle(0xc0203a, al * 0.6).fillRect(x - 0.6, y - 4 - 6 * t, 1.2, 4 + 6 * t);
        }
        return true;
      });
    this.chgDraw(g);
    const E = this.brFx;
    if (!E) return;
    E.t += dt;
    const q = E.t / 0.24;
    if (q >= 1) {
      this.brFx = null;
      return;
    }
    const hd = this.hd;
    if (!hd || !hd.visible) return;
    const S = this.bsc || 1,
      a = this.ang,
      fx = Math.cos(a),
      fy = Math.sin(a);
    if (E.k == 'c') {
      if (q > 0.38 && q < 0.8) {
        g.lineStyle(2.4 * S, 0xbfeaff, 1 - (q - 0.38) / 0.42)
          .beginPath()
          .arc(hd.x + fx * 3 * S, hd.y + fy * 3 * S, 7.5 * S, a - 1.1, a + 1.1, false)
          .strokePath();
      }
    } else if (E.k == 'v') {
      const x = hd.x + fx * 10 * S,
        y = hd.y + fy * 10 * S;
      g.lineStyle(1.4 * S, 0xc070ff, (1 - q) * 0.9).strokeCircle(x, y, (2 + 7 * q) * S);
      if (q < 0.3) {
        g.fillStyle(0x0a0412, 1).fillCircle(x, y, (1.5 + (2.5 * q) / 0.3) * S);
      }
    } else if (E.k != 'p') this.jawDraw(g, q, 1);
  }
  // ===== v58: 포식 턱이 실제로 다문다 =====
  // 포식 1단계부터 머리 그림(whj_)에는 갈고리 턱·큰 입을 그리지 않고, 여기서 매 프레임 직접 그림 (진화 창 미리보기 wh_는 예전 그대로).
  // 평소 살짝 벌림(.25) → 물기: 크게 벌렸다(0~.35) → '딱' 다묾(.35~.52) → 천천히 평소로. 포식이면 공통 송곳니(jawDraw)는 안 그림.
  // 1단계 갈고리 한 쌍 · 2단계 갈고리 1.3배 · 3단계 갈고리 + 큰 입(검은 쐐기·흰 이빨)이 같이 벌어졌다 닫힘.
  // ===== v69: 포식 턱 = 낫 모양 칼날(톱니) + 평소에도 씹는 움직임 · 갑각 특수 스킬 = 수정 돌진 =====
  // 칼날 턱 한쪽(머리 기준 좌표, sg=±1 위/아래): 밑동이 두껍고 바깥으로 휘었다가 끝이 날카롭게 안쪽으로 — 안쪽 날에 톱니 둘
  pjBlade(sg, r) {
    return [
      [r - 1.5, 4],
      [r + 0.8, 4.6],
      [r + 3, 4.1],
      [r + 5.4, 1.4],
      [r + 4.5, 2.3],
      [r + 3.9, 1.7],
      [r + 3.4, 2.6],
      [r + 2.8, 2],
      [r + 2.2, 2.9],
      [r + 1.6, 2.3],
      [r + 1, 3.1],
      [r + 0.4, 2.5],
      [r - 0.3, 3.2],
      [r - 1.3, 3.1]
    ].map(([x, y]) => [x, sg * y]);
  }
  // 픽셀 칼날 (v75): 머리 기준 좌표의 다각형 Q를 1칸 격자로 채움 — 정지 그림 skBlade와 같은 규칙(흰 날 wf · 둘레 어두운 테두리). toW = 칸 좌표 → 화면 좌표
  pjPix(g, Q, wf, toW, al) {
    const xs = Q.map(p => p[0]),
      ys = Q.map(p => p[1]),
      x0 = Math.floor(Math.min(...xs)) - 1,
      x1 = Math.ceil(Math.max(...xs)) + 1,
      y0 = Math.floor(Math.min(...ys)) - 1,
      y1 = Math.ceil(Math.max(...ys)) + 1;
    const ins = (X, Y) => {
      let k = false;
      for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) {
        const [a1, b1] = Q[i],
          [a2, b2] = Q[j];
        if (b1 > Y != b2 > Y && X < ((a2 - a1) * (Y - b1)) / (b2 - b1) + a1) k = !k;
      }
      return k;
    };
    const quad = (X, Y, col) => {
      g.fillStyle(col, al).fillPoints([toW(X, Y), toW(X + 1, Y), toW(X + 1, Y + 1), toW(X, Y + 1)], true);
    };
    for (let X = x0; X <= x1; X++)
      for (let Y = y0; Y <= y1; Y++) {
        if (ins(X + 0.5, Y + 0.5)) quad(X, Y, wf(X, Y) ? 0xffffff : 0xf0c8d8);
        else if (
          ins(X + 1.5, Y + 0.5) ||
          ins(X - 0.5, Y + 0.5) ||
          ins(X + 0.5, Y + 1.5) ||
          ins(X + 0.5, Y - 0.5)
        )
          quad(X, Y, 0x3d1b6b);
      }
  }
  // 포식 계통 턱 그리기(매 프레임 후)
  pjU() {
    const g = this.pjG;
    if (!g || !g.scene) return;
    g.clear();
    const L = this.lin,
      hd = this.hd;
    if (!L || L.p < 1 || !hd || !hd.visible || !hd.scene) return;
    const E = this.brFx && this.brFx.k == 'p' ? this.brFx : null,
      q = E ? Math.min(1, E.t / 0.24) : -1,
      T = this.time.now / 1000,
      ph = T % 3.2;
    // 평소: 천천히 씹음(±.1) + 3.2초마다 '딱딱' 두 번 / 물 때: 크게 벌렸다(0~.35) 딱 다묾(.35~.52)
    const idle =
        ph < 0.36 ? 0.18 + 0.4 * Math.abs(Math.sin((ph / 0.18) * Math.PI)) : 0.22 + 0.1 * Math.sin(T * 4.5),
      op =
        q < 0
          ? idle
          : q < 0.35
            ? idle + ((1 - idle) * q) / 0.35
            : q < 0.52
              ? 1 - (q - 0.35) / 0.17
              : idle * Math.min(1, (q - 0.52) / 0.48);
    const a = hd.rotation,
      fx = Math.cos(a),
      fy = Math.sin(a),
      u = hd.displayWidth / 24,
      al = hd.alpha,
      r = 4.9 * (1 + (L.p >= 3 ? 0.16 : L.p >= 2 ? 0.06 : 0) + (L.c >= 3 ? 0.08 : 0));
    const W = (x, y) => ({ x: hd.x + (fx * x - fy * y) * u, y: hd.y + (fy * x + fx * y) * u });
    const big =
        q >= 0 && L.p >= 2
          ? (q < 0.52
              ? Math.max(0, op - idle) / Math.max(0.1, 1 - idle)
              : Math.max(0, 1 - (q - 0.52) / 0.3)) * (L.p >= 3 ? 1 : 0.55)
          : 0,
      S = (L.p >= 3 ? 1.15 : L.p >= 2 ? 0.92 : 0.72) * (1 + 0.35 * big);
    for (const sg of [-1, 1]) {
      const bx = r - 1,
        by = sg * 3,
        an = sg * (op * (0.6 + 0.18 * big) - 0.06),
        c = Math.cos(an),
        s = Math.sin(an);
      const Q = this.pjBlade(sg, r).map(([x, y]) => {
        const dx = (x - bx) * S * 0.86,
          dy = (y - by) * S;
        return [bx + dx * c - dy * s, by + dx * s + dy * c];
      });
      this.pjPix(
        g,
        Q,
        (X, Y) => Math.abs(Y + 0.5) < 2.6 && X > r,
        (X, Y) => W(X, Y),
        al
      );
    }
    if (q >= 0.5 && q < 0.66) {
      const t = W(r + 5.5 * S, 0);
      g.fillStyle(0xffffff, (1 - Math.abs(q - 0.58) / 0.08) * al).fillCircle(t.x, t.y, 1.1 * u);
    }
  }
  // ===== v70: 포식 특수 스킬 = 통째 삼키기 (포식 돌진 대체) =====
  // 앞 ±55°·80px 안 적 하나 → 큰 칼날 턱 둘이 위아래에서 감쌌다(0~0.14초) 콱 닫힘(0.14~0.24초).
  // 닫히는 순간: 체력 30% 이하 일반 몬스터 = 통째로 삼킴(gulp) + 체력 25% 회복 / 그 밖 = 물기 ×3 피해 + 출혈 + 체력 6. 재사용 6초(빗나가면 2.5초)
  dvUse() {
    const p = this.pl,
      a = this.ang;
    let best = null,
      bd = 1e9;
    for (const m of this.cur.en) {
      if (
        !m.on ||
        m.gone ||
        !m.spr ||
        m.spr.visible === false ||
        (m.k == 'rek' && (m.st == 'under' || m.st == 'warn'))
      )
        continue;
      const dx = m.x - p.x,
        dy = m.y - p.y,
        d = Math.hypot(dx, dy) - (m.br || 0);
      if (d > 80) continue;
      const da = Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(dy, dx) - a));
      if (da > 0.95) continue;
      const sc = d + da * 30;
      if (sc < bd) {
        bd = sc;
        best = m;
      }
    }
    const tx = best ? best.x : p.x + Math.cos(a) * 50,
      ty = best ? best.y : p.y + Math.sin(a) * 50;
    if (best) {
      this.ang = Math.atan2(ty - p.y, tx - p.x);
      if (this.hd) this.hd.setRotation(this.ang);
    }
    this.dvr = { t: 0, m: best, x: tx, y: ty, an: this.ang, done: 0, rm: this.cur };
    this.skCd = best ? 6 : 2.5;
    this.inv = Math.max(this.inv, 0.3);
    this.moStart('bite');
    this.mo.bk = 'p';
    this.brFx = { t: 0, x: p.x, y: p.y, an: this.ang, k: 'p' };
  }
  // 삼키기(삼키는 중인 적) 연출 갱신
  dvU(dt) {
    const D = this.dvr,
      g = this.dvG || (this.dvG = this.add.graphics().setDepth(12.5));
    g.clear();
    if (!D) return;
    if (this.over || D.rm !== this.cur) {
      this.dvr = null;
      return;
    }
    D.t += dt;
    const m = D.m;
    if (m && m.on && m.spr) {
      D.x = m.x;
      D.y = m.y;
    }
    const T = D.t,
      op = T < 0.14 ? T / 0.14 : T < 0.24 ? 1 - (T - 0.14) / 0.1 : 0,
      K = 3.8 * (m && m.mb ? 1.5 : 1) * (1 + 0.2 * Math.min(1, T / 0.14)),
      al = T < 0.3 ? 1 : Math.max(0, 1 - (T - 0.3) / 0.15),
      c = Math.cos(D.an),
      s = Math.sin(D.an);
    if (al > 0)
      for (const sg of [-1, 1]) {
        const rot = sg * (op * 0.75 - 0.08),
          rc = Math.cos(rot),
          rs = Math.sin(rot),
          bx = D.x - c * K * 2.2,
          by = D.y - s * K * 2.2;
        const Q = this.pjBlade(sg, 0).map(([x, y]) => {
          const lx = x + 1,
            ly = y - sg * 1.8;
          return [lx * rc - ly * rs, lx * rs + ly * rc];
        });
        this.pjPix(
          g,
          Q,
          (X, Y) => Math.abs(Y + 0.5) < 1.3 && X > 1,
          (X, Y) => ({ x: bx + (X * c - Y * s) * K, y: by + (X * s + Y * c) * K }),
          al
        );
      }
    if (T >= 0.22 && !D.done) {
      D.done = 1;
      g.fillStyle(0xffffff, 0.9).fillCircle(D.x, D.y, 6);
      if (m && m.on) {
        const mh = m.mh || MON(m.k).hp,
          boss = m.mb || { sw: 1, em: 1, rw: 1, qn: 1, wd: 1 }[m.k];
        if (!boss && m.hp <= mh * 0.3) {
          this.gulp(m);
          this.en = Math.min(this.emax, this.en + this.emax * 0.25);
        } else {
          this.dmgM(m, this.bdmg * 3);
          if (m.on) {
            m.bl = 3;
            if (m.spr) {
              m.spr.setTintFill(0xffffff);
              this.time.delayedCall(90, () => {
                if (m.spr) m.spr.clearTint();
              });
            }
            this.bmAdd(m, D.an);
          }
          this.en = Math.min(this.emax, this.en + 6);
          this.dtx(D.x, D.y - 24, '물어뜯기!', '#ff9ad0');
        }
      }
    }
    if (T > 0.45) this.dvr = null;
  }
  // 갑각 수정 돌진: 짧게(약 110px) 돌진, 처음 부딪힌 적에게 큰 피해 + 멀리 밀쳐 냄 + 충격 고리·수정 파편, 부딪히면 그 자리에서 멈춤
  cdU(dt) {
    const p = this.pl,
      D = this.cdsh;
    if (D) {
      D.t -= dt;
      p.setVelocity(D.vx, D.vy);
      if (!this.fxLow && Math.random() < 0.9) {
        const b = this.add
          .rectangle(
            p.x + (Math.random() - 0.5) * 8,
            p.y + (Math.random() - 0.5) * 8,
            3,
            3,
            Math.random() < 0.5 ? 0xbfeaff : 0xffffff,
            0.8
          )
          .setAngle(45)
          .setDepth(9);
        this.tweens.add({ targets: b, scale: 0.2, alpha: 0, duration: 280, onComplete: () => b.destroy() });
      }
      for (const m of this.cur.en)
        if (
          m.on &&
          !m.gone &&
          !(m.k == 'rek' && (m.st == 'under' || m.st == 'warn')) &&
          Math.hypot(m.x - p.x, m.y - p.y) < 30 + (m.br || 0)
        ) {
          const l = Math.hypot(D.vx, D.vy) || 1,
            ux = D.vx / l,
            uy = D.vy / l,
            an = Math.atan2(uy, ux);
          const k = this.dmgM(m, this.bdmg * 2.6 + 8);
          if (m.spr) {
            m.spr.setTintFill(0xffffff);
            this.time.delayedCall(110, () => {
              if (m.spr) m.spr.clearTint();
            });
          }
          this.dtx(m.x, m.y - 22, '수정 돌진!', '#9fd8ff');
          if (!k && !m.mb && !{ spn: 1, qn: 1, wd: 1, rw: 1, em: 1, sw: 1 }[m.k])
            (this.kbL = this.kbL || []).push({ m, vx: ux * 500, vy: uy * 500, t: 0.22 });
          this.slamS = 1;
          this.bmAdd(m, an);
          this.slamS = 0;
          p.setVelocity(-ux * 90, -uy * 90);
          this.cdsh = null;
          this.inv = Math.max(this.inv, 0.3);
          break;
        }
      if (this.cdsh && D.t <= 0) this.cdsh = null;
    }
    if (this.kbL && this.kbL.length)
      this.kbL = this.kbL.filter(o => {
        o.t -= dt;
        if (!o.m.on || o.t <= 0) return false;
        const f = o.t / 0.22;
        this.mv(o.m, o.vx * dt * f, o.vy * dt * f, 30);
        if (o.m.spr) o.m.spr.setPosition(o.m.x, o.m.y);
        return true;
      });
  }
  // 포식 턱 그리기 켜기
  pjOn() {
    if (this.pjG && this.pjG.scene) return;
    this.pjG = this.add.graphics().setDepth(10.05);
    this.events.off('postupdate', this.pjU, this);
    this.events.on('postupdate', this.pjU, this);
  }
  // ===== v53: 송곳니 한 쌍 — 서로 절대 교차하지 않게 다시 그림 =====
  // 각 송곳니 = 머리 앞의 2차 곡선(밑동 → 바깥쪽으로 볼록 → 끝). 가운데 선에서 잰 옆 거리가 모든 점에서 ≥ 2.4px(다물었을 때 끝) → 중심선 사이 ≥ 4.8px.
  // 테두리도 끝으로 갈수록 가늘게(3.2→1.0) → 테두리까지 포함해 눈에 보이는 틈 ≥ 약 3.8px.
  fangPts(sg, op) {
    const L = 8,
      b = 3.5,
      P = [],
      B = { x: 0, y: b },
      Cc = { x: L * 0.6, y: b + 1.5 + op * 5 },
      T = { x: L * 0.95, y: 2.4 + op * 4.6 };
    for (let i = 0; i <= 8; i++) {
      const t = i / 8,
        u = 1 - t;
      P.push({
        x: u * u * B.x + 2 * u * t * Cc.x + t * t * T.x,
        y: sg * (u * u * B.y + 2 * u * t * Cc.y + t * t * T.y)
      });
    }
    return P;
  }
  // 턱 모양 그리기(열림 정도)
  jawDraw(g, q, al) {
    const hd = this.hd,
      S = this.bsc || 1,
      a = this.ang,
      fx = Math.cos(a),
      fy = Math.sin(a),
      px = -fy,
      py = fx;
    if (!hd || !hd.visible) return;
    const op = q < 0.35 ? q / 0.35 : q < 0.52 ? 1 - (q - 0.35) / 0.17 : 0,
      snap = q >= 0.5 && q < 0.66 ? 1 - Math.abs(q - 0.58) / 0.08 : 0,
      hx = hd.x + fx * 7 * S,
      hy = hd.y + fy * 7 * S;
    for (const sg of [-1, 1]) {
      const P = this.fangPts(sg, op).map(p => ({
        x: hx + (fx * p.x + px * p.y) * S,
        y: hy + (fy * p.x + py * p.y) * S
      }));
      for (let i = 1; i < P.length; i++) {
        g.lineStyle((3.2 - (2.2 * i) / P.length) * S, 0x3d1b6b, 1).lineBetween(
          P[i - 1].x,
          P[i - 1].y,
          P[i].x,
          P[i].y
        );
      }
      for (let i = 1; i < P.length; i++) {
        g.lineStyle((2.2 - (1.8 * i) / P.length) * S, 0xfff0f8, 1).lineBetween(
          P[i - 1].x,
          P[i - 1].y,
          P[i].x,
          P[i].y
        );
      }
    }
    if (snap > 0) g.fillStyle(0xffffff, snap).fillCircle(hd.x + fx * 17 * S, hd.y + fy * 17 * S, 2.2 * S);
  }
  // 땅울음 솟구치기 (v51): 화면 흔들림은 가까울 때만 약하게, 대신 솟은 자리에 땅 갈라짐 + 흙 튐
  rkBurst(m) {
    const p = this.pl,
      d = Math.hypot(m.x - p.x, m.y - p.y);
    if (d < 170) this.cameras.main.shake(90, 0.0022 * (1 - d / 170) + 0.0006);
    const g = this.add.graphics().setDepth(1.6);
    let sd = (m.x * 7 + m.y * 13) | 0;
    const R = () => {
      sd = (sd * 16807 + 11) % 2147483647;
      return (sd % 1000) / 1000;
    };
    g.lineStyle(2.2, 0x2a1a3a, 0.95);
    for (let i = 0; i < 7; i++) {
      let a = (i / 7) * 6.283 + R() * 0.6,
        x = m.x,
        y = m.y + 6;
      g.beginPath().moveTo(x, y);
      for (let j = 0; j < 3; j++) {
        a += (R() - 0.5) * 0.8;
        const L = 8 + R() * 10;
        x += Math.cos(a) * L;
        y += Math.sin(a) * L * 0.6;
        g.lineTo(x, y);
      }
      g.strokePath();
    }
    g.fillStyle(0x1a1024, 0.55).fillEllipse(m.x, m.y + 6, 46, 22);
    this.tweens.add({ targets: g, alpha: 0, delay: 350, duration: 700, onComplete: () => g.destroy() });
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * 6.283,
        b = this.add.rectangle(m.x, m.y + 4, 3 + R() * 2, 3, i % 2 ? 0x8a7aa0 : 0x5a4a70).setDepth(12);
      this.tweens.add({
        targets: b,
        x: m.x + Math.cos(a) * (26 + R() * 18),
        y: m.y + Math.sin(a) * (14 + R() * 10) - 10,
        alpha: 0,
        angle: R() * 180,
        duration: 420,
        ease: 'Quad.out',
        onComplete: () => b.destroy()
      });
    }
  }
  // 몸 위 작은 체력: 최근 2.5초 안에 맞았거나 체력 35% 미만일 때만
  bodyHp(g) {
    if (this.over || this.cine || this.molt || !this.pl) return;
    const now = this.time.now,
      r = Math.max(0, this.en / this.emax),
      lh = this.lastHit && !this.lastHit.blk ? now - this.lastHit.t : 1e9,
      low = r < 0.35;
    let a = low ? 0.9 : lh < 2000 ? 1 : lh < 2500 ? (2500 - lh) / 500 : 0;
    if (a <= 0.01) return;
    const p = this.pl,
      w = 38,
      x = Math.round(p.x - w / 2),
      y = Math.round(p.y - 30),
      gr = Math.min(1, (this.enG ?? this.en) / this.emax);
    g.fillStyle(0x07040e, 0.75 * a).fillRoundedRect(x - 2, y - 2, w + 4, 8, 3);
    if (gr > r) g.fillStyle(0xffffff, 0.55 * a).fillRect(x, y, w * gr, 4);
    const pu = 0.5 + 0.5 * Math.sin(now / 150);
    g.fillStyle(r < 0.25 ? (pu > 0.5 ? 0xff3a5a : 0xd94f8c) : 0xd94f8c, a).fillRect(x, y, w * r, 4);
  }
  // ===== v108 갑각 수정 = 1회 방어 =====
  // 갑각 2단계부터 결정을 먹으면 등에 수정 1개(최대 3). 맞으면 수정 1개가 깨지며 그 공격을 통째로 막고(피해 0 · 0.5초 무적), 막은 피해의 일부를 공격자에게 반사.
  // 반사 비율 CRR(테스트로 정함). window.__vpCR로 바꿔 볼 수 있음.
  cryBlock(d, src, m) {
    const L = this.lin,
      R = window.__vpCR ?? CRR,
      p = this.pl,
      h = this.hd || p,
      x = h.x,
      y = h.y;
    this.cry--;
    this.inv = 0.5;
    this.lastHit = { src: src || '공격', t: this.time.now, blk: 1 };
    const g = this.add.circle(x, y, 20, 0x9fd8ff, 0.35).setStrokeStyle(3, 0xdff4ff, 0.95).setDepth(12);
    this.tweens.add({ targets: g, scale: 1.8, alpha: 0, duration: 280, onComplete: () => g.destroy() });
    for (let i = 0; i < 10; i++) {
      const an = Math.random() * 6.283,
        dd = 22 + Math.random() * 26,
        s = this.add
          .triangle(x, y, 0, -5, 3, 0, 0, 5, [0x9fd8ff, 0xdff4ff, 0xb07aff][i % 3])
          .setDepth(12)
          .setRotation(an);
      this.tweens.add({
        targets: s,
        x: x + Math.cos(an) * dd,
        y: y + Math.sin(an) * dd * 0.8,
        angle: Math.random() * 360,
        alpha: 0,
        duration: 380 + Math.random() * 160,
        ease: 'Quad.out',
        onComplete: () => s.destroy()
      });
    }
    this.bd.forEach(o => o.setTintFill(0xdff4ff));
    this.time.delayedCall(90, () => this.bd.forEach(o => o.clearTint()));
    this.blkN = (this.blkN || 0) + 1;
    const phy = m && !NPHY.has(src) && Math.hypot(p.x - m.x, p.y - m.y) <= (m.br || 40) + 100;
    this.pblkN = (this.pblkN || 0) + (phy ? 1 : 0);
    const CP = window.__vpCP ?? (L.c >= 3 ? C3P : CRP);
    if (m && m.on && d > 0 && CP > 0 && phy && this.dmul(m) > 0) {
      const rd = (m.mh || MON(m.k).hp || 40) * CP,
        h0 = m.hp;
      const kd = this.dmgM(m, rd, 1);
      const real = Math.max(0, h0 - Math.max(0, m.hp));
      this.rflD = (this.rflD || 0) + real;
      const ln = this.add.graphics().setDepth(12);
      ln.lineStyle(2, 0xbfeaff, 0.9).lineBetween(x, y, m.x, m.y);
      this.tweens.add({ targets: ln, alpha: 0, duration: 220, onComplete: () => ln.destroy() });
      if (real >= 0.5) this.dtx(m.x, m.y - 18, '반사 ' + Math.round(real), '#9fd8ff');
      if (kd && L.c >= 3 && this.cry < CRM) this.cry++;
    }
    if (phy && m && m.on && m.k == 'gdk') this.gdkStunB(m);
  }
  // 등의 수정: 더 크고 진한 테두리(옅은 갑각 몸 위에서도 보이게) · 살짝 반짝임
  cryBTex() {
    if (this.textures.exists('cryB')) return;
    tex(this, 'cryB', 9, 12, 2, x => {
      const P = [
        [4, 0],
        [7, 4],
        [6, 10],
        [4, 11],
        [2, 10],
        [1, 4]
      ];
      x.fillStyle = '#14203a';
      x.beginPath();
      x.moveTo(P[0][0] + 0.5, P[0][1]);
      P.forEach(q => x.lineTo(q[0] + 0.5, q[1] + 0.5));
      x.closePath();
      x.fill();
      x.fillStyle = '#2f86d0';
      x.fillRect(2, 4, 5, 6);
      x.fillRect(3, 2, 3, 9);
      x.fillStyle = '#6fc8ff';
      x.fillRect(3, 3, 2, 7);
      x.fillStyle = '#dff6ff';
      x.fillRect(3, 3, 1, 4);
      x.fillStyle = '#ffffff';
      x.fillRect(4, 1, 1, 2);
    });
  }
  // 갑각 계통 등 수정 장식
  wormDeco() {
    const L = this.lin;
    if (L.c < 2) {
      if (this.cryS) this.cryS.forEach(o => o.setVisible(false));
      return;
    }
    this.cryBTex();
    if (!this.cryS || !this.cryS[0].scene)
      this.cryS = [0, 1, 2].map(() => this.add.image(0, 0, 'cryB').setDepth(9.6));
    const now = this.time.now;
    this.cryS.forEach((o, i) => {
      const sg = this.sg[i];
      o.setVisible(i < this.cry)
        .setPosition(sg.x, sg.y - 8 * this.bsc)
        .setScale(this.bsc * (1 + 0.07 * Math.sin(now / 260 + i * 1.3)));
    });
  }
  // 먹이 섭취: 결정이면 보상 선택 처리
  consume(f) {
    const cr = f.t == 's' && f.cr,
      x = f.spr ? f.spr.x : f.x,
      y = f.spr ? f.spr.y : f.y;
    f.eatenByPl = 1;
    this.v136Consume0(f);
    if (!cr) return;
    const B = {
      cry: [
        '무기 +2',
        () => {
          this.mn += 2;
        }
      ],
      res: [
        '공허 정수 +1',
        () => {
          this.ess(1);
        }
      ],
      moss: [
        '유기 +2',
        () => {
          this.org += 2;
        }
      ],
      mush: [
        '체력 +4',
        () => {
          this.en = Math.min(this.emax, this.en + 4);
        }
      ],
      peb: ['등에 진 건 돌멩이였다', () => {}]
    }[cr];
    B[1]();
    const t = this.add
      .text(x, y - 24, B[0], ST({ fontSize: '11px', color: cr == 'peb' ? '#a89fc0' : '#bfeaff' }))
      .setOrigin(0.5)
      .setDepth(70);
    this.tweens.add({ targets: t, y: y - 48, alpha: 0, duration: 1000, onComplete: () => t.destroy() });
  }
