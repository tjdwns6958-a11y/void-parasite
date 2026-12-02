// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 매 프레임 갱신·그림 조회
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
    const ctx = {};
    if (this.upd_pre(t, ms, ctx)) return;
    if (this.upd_input(t, ms, ctx)) return;
    if (this.upd_move(t, ms, ctx)) return;
    if (this.upd_world(t, ms, ctx)) return;
    if (this.upd_room(t, ms, ctx)) return;
    if (this.upd_eat(t, ms, ctx)) return;
    if (this.upd_systems(t, ms, ctx)) return;
    if (this.upd_death(t, ms, ctx)) return;
    if (this.upd_finish(t, ms, ctx)) return;
  }
  // 매 프레임 갱신 — pre(upd에서 나눔)
  upd_pre(t, ms, ctx) {
    if (this.over || this.paused) return 1;
    if (this.slowMo > 0) this.slowMo -= ms / 1000;
    ctx.dt = Math.min(ms / 1000, 0.05) * (this.slowMo > 0 ? 0.35 : 1);
    ctx.p = this.pl;
    ctx.a = this.cur;
    ctx.k = this.k;
    ctx.L = this.lv;
    this.fxLow = this.children.list.length > 520;
    this.hkT = (this.hkT || 0) - ctx.dt;
    if (this.hkT <= 0) {
      this.hkT = 5;
      this.dec = this.dec.filter(o => o && o.scene);
      this.svN = (this.svN || 0) + 1;
      if (this.svN % 3 == 0) this.saveG();
    }
    if (this.cine) {
      this.cineU(ctx.dt);
      return 1;
    }
    if (this.tr) {
      this.tunnel(ctx.dt);
      return 1;
    }
    if (this.molt) {
      this.moltU(t);
      return 1;
    }
    if (Phaser.Input.Keyboard.JustDown(ctx.k.F)) {
      if (this.moltSafe()) this.moltOpen();
      else if (!(this.msT > this.time.now)) {
        this.msT = this.time.now + 1200;
        this.pop('주변에 적이 있어 탈피할 수 없다', this.pl.x, this.pl.y);
      }
    }
  }
  // 매 프레임 갱신 — input(upd에서 나눔)
  upd_input(t, ms, ctx) {
    ctx.ix = 0;
    ctx.iy = 0;
    ctx.fr = 0;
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
      ctx.fr = Math.min(1, Math.max(0, (l - 6) / 40));
      if (l > 0) {
        ctx.ix = vx / l;
        ctx.iy = vy / l;
      }
    }
    const kx = ctx.k.RIGHT.isDown - ctx.k.LEFT.isDown,
      ky = ctx.k.DOWN.isDown - ctx.k.UP.isDown;
    if (kx || ky) {
      const l = Math.hypot(kx, ky);
      ctx.ix = kx / l;
      ctx.iy = ky / l;
      ctx.fr = ctx.k.SHIFT.isDown ? Math.min(1, 60 / (this.spd * C.T)) : 1;
    }
    // 가속/감속
    this.slow = (this.slow || 0) - ctx.dt;
    if (this.slow > 0 && Math.random() < 0.2) {
      const b = this.add.circle(ctx.p.x + (Math.random() - 0.5) * 20, ctx.p.y, 1.8, 0xc070ff, 0.7).setDepth(12);
      this.tweens.add({ targets: b, y: ctx.p.y + 14, alpha: 0, duration: 400, onComplete: () => b.destroy() });
    }
    ctx.sp = this.spd *
      C.T *
      (this.slow > 0 ? 0.6 : 1) *
      (this.hasteT > 0 ? 1.3 : 1) *
      (this.chg ? 1 - (0.55 * this.chg.t) / 1.2 : 1);
    {
      const bx = ctx.p.body.velocity.x,
        by = ctx.p.body.velocity.y,
        lx = this.lgX || 0,
        ly = this.lgY || 0;
      this.vx = lx && Math.abs(bx) < Math.abs(lx) * 0.99 && Math.sign(bx) !== Math.sign(lx) ? 0 : bx - lx;
      this.vy = ly && Math.abs(by) < Math.abs(ly) * 0.99 && Math.sign(by) !== Math.sign(ly) ? 0 : by - ly;
      if (lx && Math.sign(bx) !== Math.sign(lx) && Math.abs(bx) < 1) this.vx = 0;
      if (ly && Math.sign(by) !== Math.sign(ly) && Math.abs(by) < 1) this.vy = 0;
    }
  }
  // 매 프레임 갱신 — move(upd에서 나눔)
  upd_move(t, ms, ctx) {
    const kk = Math.min(1, ctx.dt * 22);
    this.jx += (ctx.ix * ctx.fr - this.jx) * kk;
    this.jy += (ctx.iy * ctx.fr - this.jy) * kk;
    const fw = this.vtG > this.time.now ? [0, 0] : this.flowAt(ctx.p.x, ctx.p.y),
      tx = this.jx * ctx.sp + fw[0],
      ty = this.jy * ctx.sp + fw[1],
      dx = tx - this.vx,
      dy = ty - this.vy,
      l2 = Math.hypot(dx, dy),
      m = (ctx.sp / C.ACC) * ctx.dt;
    if (l2 <= m) {
      this.vx = tx;
      this.vy = ty;
    } else {
      this.vx += (dx / l2) * m;
      this.vy += (dy / l2) * m;
    }
    if (this.dshT > 0) {
      this.dshT -= ctx.dt;
      const c = Math.cos(this.dshA),
        sn = Math.sin(this.dshA),
        v = this.dshT > 0 ? 490 : ctx.sp;
      ctx.p.setVelocity(c * v, sn * v);
      this.lgX = this.lgY = 0;
      if (this.dshT <= 0) {
        this.vx = c * ctx.sp;
        this.vy = sn * ctx.sp;
      }
    } else if (this.lgT > 0) {
      this.lgT -= ctx.dt;
      this.lgX = Math.cos(this.lgA) * 110;
      this.lgY = Math.sin(this.lgA) * 110;
      ctx.p.setVelocity(this.vx + this.lgX, this.vy + this.lgY);
    } else {
      this.lgX = this.lgY = 0;
      ctx.p.setVelocity(this.vx, this.vy);
    }
    // 모서리 미끄러짐: 한 축으로 밀다 바위 모서리에 살짝 걸리면 옆으로 비켜 지나감
    {
      const B = ctx.p.body,
        bl = B.blocked,
        hx = Math.abs(this.jx) > Math.abs(this.jy) * 1.4,
        hy = Math.abs(this.jy) > Math.abs(this.jx) * 1.4;
      if (
        ctx.fr > 0.3 &&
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
          const v = ctx.sp * 0.9;
          if (hx) ctx.p.setVelocity(sx * ctx.sp * 0.4, sd * v);
          else ctx.p.setVelocity(sd * v, sy * ctx.sp * 0.4);
        }
      }
    }
    // 방향 (경계 10도 떨림 방지)
    if (ctx.fr > 0.05) {
      const ang = ((Math.atan2(ctx.iy, ctx.ix) * 180) / Math.PI + 360) % 360,
        cu = (90 + 90 * this.dir) % 360,
        df = Math.abs(((ang - cu + 540) % 360) - 180);
      if (df > 57) this.dir = Math.round(((ang - 90 + 360) % 360) / 90) % 4;
    }
    ctx.spd = Math.hypot(this.vx, this.vy);

    {
      const rk = ctx.a.en.some(m => m.on && m.k == 'rek'),
        qt = rk && ctx.fr > 0.05 && ctx.spd > 8 && ctx.spd <= 70;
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
                : ctx.spd > 70
                  ? '○ 발소리가 땅을 울린다 (천천히: 조이스틱 반만 / Shift)'
                  : ''
            )
            .setColor(qt ? '#7be0a8' : '#ff9ac0');
      }
    }
  }
  // 매 프레임 갱신 — world(upd에서 나눔)
  upd_world(t, ms, ctx) {
    this.worm(ctx.dt, t, ctx.spd, ctx.sp);
    this.moApply(ctx.dt);
    this.brDraw(ctx.dt);
    const zk = this.zone(ctx.p.x, ctx.p.y + 4);
    if (zk !== this.zk) {
      this.zk = zk;
      this.pt = 0;
      this.bd.forEach(o => {
        o.setAlpha(zk == 2 ? 0.3 : 1);
        if (zk == 3) o.setTint(0x9ee0a0);
        else o.clearTint();
      });
    }
    this.bushU(ctx.dt, zk == 2);
    if (zk == 3) {
      this.lpz = this.time.now;
      this.en -= 1.5 * ctx.dt;
      this.pt = (this.pt || 0) - ctx.dt;
      if (this.pt <= 0) this.tox(ctx.p);
    }
    if (this.zi > 1) {
      this.mt = (this.mt || 0) - ctx.dt;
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
    this.bt = (this.bt || 0) - ctx.dt;
    if (this.bt <= 0 && ctx.a.pl && ctx.a.pl.length) {
      this.bt = 0.22;
      const l = pick(pick(ctx.a.pl).lb),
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
  }
  // 매 프레임 갱신 — room(upd에서 나눔)
  upd_room(t, ms, ctx) {
    // 땅굴 진입
    if (this.hlk && Math.hypot(ctx.p.x - this.hlk[0], ctx.p.y - this.hlk[1]) > 40) this.hlk = null;
    for (const kk in ctx.a.hp || {}) {
      if (!ctx.a.d[kk] || (ctx.a.ct[kk] != 'hole' && ctx.a.ct[kk] != 'rift' && ctx.a.ct[kk] != 'vort')) continue;
      const [hc, hr] = ctx.a.hp[kk],
        hx = (hc + 0.5) * C.T,
        hy = (hr + 0.5) * C.T;
      if (!this.seenP[ctx.a.ct[kk]] && Math.hypot(ctx.p.x - hx, ctx.p.y - hy) < 120) {
        this.seenP[ctx.a.ct[kk]] = 1;
        const tx = this.add
          .text(
            Phaser.Math.Clamp(hx, 110, 690),
            Math.max(52, hy - 30),
            ctx.a.ct[kk] == 'hole' ? '땅울음 굴' : ctx.a.ct[kk] == 'vort' ? '소용돌이' : '공허 균열',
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
      if (!this.hlk && Math.hypot(ctx.p.x - hx, ctx.p.y - hy) < 15) {
        const DD = { N: [-1, 0, 'S'], S: [1, 0, 'N'], W: [0, -1, 'E'], E: [0, 1, 'W'] }[kk],
          b = ctx.L.at(ctx.a.r + DD[0], ctx.a.c + DD[1]);
        if (b) {
          this.tr = { t: 0, hx, hy, b, o: DD[2], x0: ctx.p.x, y0: ctx.p.y, kind: ctx.a.ct[kk] };
          ctx.p.setVelocity(0, 0);
          return 1;
        }
      }
    }
    // 방 이동
    let nr = null,
      nx = ctx.p.x,
      ny = ctx.p.y;
    if (ctx.p.x < 6) {
      nr = ctx.L.at(ctx.a.r, ctx.a.c - 1);
      nx = 748;
    } else if (ctx.p.x > C.W - 6) {
      nr = ctx.L.at(ctx.a.r, ctx.a.c + 1);
      nx = 52;
    } else if (ctx.p.y < 6) {
      nr = ctx.L.at(ctx.a.r - 1, ctx.a.c);
      ny = 300;
    } else if (ctx.p.y > C.H - 6) {
      nr = ctx.L.at(ctx.a.r + 1, ctx.a.c);
      ny = 60;
    }
    if (nr) {
      ctx.p.setPosition(nx, ny);
      this.sp.forEach((q, i) => {
        q.x = nx - Math.cos(this.ang) * 7 * (i + 1);
        q.y = ny + 4 - Math.sin(this.ang) * 7 * (i + 1);
      });
      this.enter(nr);
    }
  }
  // 매 프레임 갱신 — eat(upd에서 나눔)
  upd_eat(t, ms, ctx) {
    // 섭취
    const hold = (this.eat && this.eat.isDown) || ctx.k.W.isDown;
    let tg = null,
      bd = 34;
    this.moEat = null;
    for (const f of this.cur.food)
      if (f.on) {
        const d = Math.hypot(f.spr.x - ctx.p.x, f.spr.y - ctx.p.y);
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
          this.flee(f, ctx.dt, ctx.p);
        }
        if (hold && f === tg && !(f.ready > t) && !(this.sil > 0)) {
          f.p += ctx.dt / C.F[f.t].t;
          this.moEat = f;
        } else f.p = Math.max(0, f.p - ctx.dt * 2);
        if (f.p >= 1) this.consume(f);
      }
  }
  // 매 프레임 갱신 — systems(upd에서 나눔)
  upd_systems(t, ms, ctx) {
    this.bcd -= ctx.dt;
    this.inv -= ctx.dt;
    this.sil = Math.max(0, (this.sil || 0) - ctx.dt);
    if (ctx.a.vt) this.swirl(ctx.dt);
    this.regen(ctx.dt);
    this.ecoU(ctx.dt);
    this.v131U(ctx.dt);
    this.v134U(ctx.dt);
    this.v136U(ctx.dt);
    this.v139U();
    this.v141U(ctx.dt);
    this.gateU(t, ctx.p);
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
        .erase('lit', ctx.p.x - 110, ctx.p.y - 106);
      if (ctx.a.gm) {
        if (!this.lsm) this.lsm = this.make.image({ key: 'lit', add: false });
        for (const [x, y] of ctx.a.gm) {
          this.lsm.setScale(0.48 + Math.sin(t / 400 + x) * 0.04).setPosition(x, y);
          this.dk.erase(this.lsm);
        }
      }
    }
    if (ctx.a.wtc) {
      this.pt2 = (this.pt2 || 0) - ctx.dt;
      if (this.pt2 <= 0) {
        this.pt2 = 0.18;
        const cx = (ctx.a.wtc[0] + 1) * C.T,
          cy = (ctx.a.wtc[1] + 0.2) * C.T,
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
    this.atkU(ctx.dt, ctx.k);
    this.req = 0;
    this.linPre();
    if (this.bmD) this.beamU(ctx.dt);
    else this.lit = 0;
    this.foe(ctx.dt, ctx.p);
    this.linPost(ctx.dt);
    this.prjU(ctx.dt, ctx.p);
    this.eprjU(ctx.dt, ctx.p);
    this.mbU(ctx.dt, ctx.p);
    if (this.cine) return 1;
    if (this.cur.cor) this.corU();
    this.pprjU(ctx.dt);
    this.famU(ctx.dt);
    // 에너지/종료
  }
  // 매 프레임 갱신 — death(upd에서 나눔)
  upd_death(t, ms, ctx) {
    if (this.en <= 0 && this.lin.c >= 3 && !this.rvU) this.revive();
    if (this.en <= 0) {
      this.en = 0;
      this.hud();
      const n = ctx.L.rooms.filter(r => r.seen).length,
        lh = this.lastHit,
        byHit = lh && this.time.now - lh.t < 1500,
        pz = !byHit && this.time.now - (this.lpz ?? -9e9) < 1500,
        tm = Math.round((this.time.now - this.t0) / 1000);
      { this.end(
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
      ); return 1; }
    }
  }
  // 매 프레임 갱신 — finish(upd에서 나눔)
  upd_finish(t, ms, ctx) {
    if (this.cur === ctx.L.exit && Math.hypot(ctx.p.x - 400, ctx.p.y - 180) < 30) {
      this.exT = (this.exT || 0) + ctx.dt;
      this.artExitProg(this.exT);
      if (this.exT >= 1) {
        if (this.zi < 2) { this.nextZone(); return 1; }
        { this.bossStart(); return 1; }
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

