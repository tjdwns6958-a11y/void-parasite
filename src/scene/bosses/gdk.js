// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 정동 집게왕 본체·벽 타기·알
  // ===== v86: 정동 집게왕 — 수정 기둥에서 무기물이 떨어져 나온다 =====
  gdkShardFly(x0, y0, n) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283,
        d = 34 + Math.random() * 30,
        tx = Phaser.Math.Clamp(x0 + Math.cos(a) * d, 64, 736),
        ty = Phaser.Math.Clamp(y0 + 20 + Math.sin(a) * d * 0.6, 70, 298);
      const o = this.add
        .image(x0, y0 - 30, 'f_c')
        .setDepth(9.5)
        .setScale(1.2);
      const st = { t: 0 };
      this.tweens.add({
        targets: st,
        t: 1,
        duration: 520 + i * 60,
        ease: 'Sine.out',
        onUpdate: () => {
          const k = st.t;
          o.setPosition(
            x0 + (tx - x0) * k,
            y0 - 30 + (ty - (y0 - 30)) * k - Math.sin(k * Math.PI) * 34
          ).setRotation(k * 7);
        },
        onComplete: () => {
          o.destroy();
          const a2 = this.cur;
          if (!this.mbOn || a2.food.filter(f => f.on).length >= 12) return;
          const f = { t: 'c', x: tx, y: ty, c: -1, r: -1, p: 0, on: 1 };
          f.spr = this.add.image(tx, ty, 'f_c').setDepth(5);
          a2.food.push(f);
          this.gdkDust(tx, ty, 4);
          this.tweens.add({ targets: f.spr, y: ty - 6, duration: 110, yoyo: true });
        }
      });
    }
  }
  // ===== v81: 갑각 중간 보스 「정동 집게왕」 (수정 동굴의 거대 갑각류) =====
  // 1페이즈: 등의 정동이 갑주 — 물기 ×0.2. 돌진을 수정 기둥에 박게 하면 기절(×1.6)
  // 2페이즈(체력 50%): 정동을 뜯어 굴린다 — 돌알이 벽·기둥에 튕기며 굴러다니고, 가끔 불러들여 던진다. 몸은 맨살(×1.05), 돌진 2연속
  gdkTex() {
    for (const k of ['A0', 'A1', 'A2', 'A3', 'Ar', 'B0', 'B1', 'B2', 'B3', 'Br', 'G', 'P']) {
      const key = 'gdk' + k;
      if (this.textures.exists(key)) continue;
      const im = window.__gdkIm && __gdkIm[k];
      if (im && im.complete && im.naturalWidth) {
        const t = this.textures.addImage(key, im);
        t.setFilter(Phaser.Textures.FilterMode.NEAREST);
      }
    }
  }
  // 정동 집게왕: 플레이어 밀려남
  gdkKb(vx, vy, t) {
    if (this.dshI > 0) return;
    this.gkb = { vx, vy, t };
  }
  // 정동 집게왕 AI(돌진·내려치기·등반·알·거품, m.st)
  gdkAI(m, dt, p) {
    this.vShk();
    const now = this.time.now,
      D = v => Math.round(v * m.df * GDK_DMGM),
      P2 = m.ph == 2,
      en = m.hp < m.mh * 0.25 ? 0.85 : 1;
    if (!m.g) m.g = this.add.graphics().setDepth(1.5);
    const g = m.g;
    g.clear();
    if (!m.pt) {
      m.ph = 1;
      m.br = 54;
      m.gone = 0;
      m.pt = [
        [185, 140],
        [615, 140],
        [255, 248],
        [545, 248]
      ].map(([x, y], i) => ({
        x,
        y,
        hp: 2,
        on: 1,
        rt: 0,
        o: this.add
          .image(x, y + 14, this.artPillarKey(i))
          .setOrigin(0.5, 0.86)
          .setDepth(8.4)
      }));
    }
    // 수정 기둥: 다시 자람 · 금 · 플레이어 밀어내기
    for (const q of m.pt)
      if (q.tmp && !q.dead && q.on) {
        q.life -= dt;
        if (q.life <= 0) {
          q.dead = 1;
          q.on = 0;
          const o = q.o;
          this.tweens.add({
            targets: o,
            alpha: 0,
            scaleY: 0.15,
            duration: 300,
            onComplete: () => o.destroy()
          });
        }
      }
    if (m.pt.some(q => q.dead)) m.pt = m.pt.filter(q => !q.dead);
    for (const q of m.pt) {
      if (!q.on) {
        q.rt -= dt;
        if (q.rt <= 0 && Math.hypot(p.x - q.x, p.y - q.y) < 48) q.rt = 0.5;
        if (q.rt <= 0) {
          q.on = 1;
          q.hp = 2;
          q.o.setVisible(true).setAlpha(0).setScale(0.4).clearTint();
          this.tweens.add({ targets: q.o, alpha: 1, scale: 1, duration: 500 });
        }
        continue;
      }
      const dx = p.x - q.x,
        dy = p.y - q.y,
        d = Math.hypot(dx, dy);
      if (d < 30) {
        const nx = d > 0.01 ? dx / d : 0,
          ny = d > 0.01 ? dy / d : 1,
          pen = 30 - d,
          B = p.body,
          vn = B.velocity.x * nx + B.velocity.y * ny;
        p.x += nx * pen;
        p.y += ny * pen;
        if (vn < 0) {
          B.velocity.x -= vn * nx;
          B.velocity.y -= vn * ny;
          this.vx -= vn * nx;
          this.vy -= vn * ny;
        }
        if (this.gkb && this.gkb.t > 0 && this.gkb.vx * nx + this.gkb.vy * ny < 0) this.gkb.t = 0;
      }
    }
    if (this.gkb && this.gkb.t > 0) {
      this.gkb.t -= dt;
      p.x = Phaser.Math.Clamp(p.x + this.gkb.vx * dt, 60, 740);
      p.y = Phaser.Math.Clamp(p.y + this.gkb.vy * dt, 62, 300);
    }
    const S = m.spr;
    if (m.st == 'intro') {
      S.setPosition(m.x, m.y);
      return;
    }
    if (!m.eggs) {
      m.eggs = [];
      m.kids = [];
      m.lt = [];
      m.latch = 0;
      m.bub = [];
    }
    this.gdkKidsU(m, dt, p, D);
    if (!m.on) return;
    this.gdkBubU(m, dt, p, D);
    if (!m.on) return;
    m.cd -= dt;
    m.tm -= dt;
    const dx = p.x - m.x,
      dy = p.y - m.y,
      d = Math.hypot(dx, dy) || 1,
      busy = m.st != 'idle';
    let sx = 0,
      sy = 0;
    // 2페이즈로
    if (!P2 && m.hp <= m.mh * 0.5 && m.st == 'idle') {
      m.st = 'rip';
      m.tm = 1.4;
      this.tel = this.tel.filter(q => q.m !== m);
      this.dtx(m.x, m.y - 70, '등의 정동이 깨진다!', '#ff9ac0');
      this.cameras.main.shake(500, 0.004);
    }
    const c = { now, D, P2, en, g, dx, dy, d, sx, sy };
    if (this.gdkClimbU(m, dt, p, D)) {
    } else
      switch (m.st) {
      case 'idle':
        if (this.gdkAI_idle(m, dt, p, c)) return;
        break;
      case 'bubW':
        if (this.gdkAI_bubW(m, dt, p, c)) return;
        break;
      case 'bub':
        if (this.gdkAI_bub(m, dt, p, c)) return;
        break;
      case 'egg':
        if (this.gdkAI_egg(m, dt, p, c)) return;
        break;
      case 'chW':
        if (this.gdkAI_chW(m, dt, p, c)) return;
        break;
      case 'ch':
        if (this.gdkAI_ch(m, dt, p, c)) return;
        break;
      case 'stag':
        if (this.gdkAI_stag(m, dt, p, c)) return;
        break;
      case 'stun':
        if (this.gdkAI_stun(m, dt, p, c)) return;
        break;
      case 'slW':
        if (this.gdkAI_slW(m, dt, p, c)) return;
        break;
      case 'sl':
        if (this.gdkAI_sl(m, dt, p, c)) return;
        break;
      case 'plW':
        if (this.gdkAI_plW(m, dt, p, c)) return;
        break;
      case 'rain':
        if (this.gdkAI_rain(m, dt, p, c)) return;
        break;
      case 'snap':
        if (this.gdkAI_snap(m, dt, p, c)) return;
        break;
      case 'swW':
        if (this.gdkAI_swW(m, dt, p, c)) return;
        break;
      case 'swp':
        if (this.gdkAI_swp(m, dt, p, c)) return;
        break;
      case 'rip':
        if (this.gdkAI_rip(m, dt, p, c)) return;
        break;
      case 'call':
        if (this.gdkAI_call(m, dt, p, c)) return;
        break;
      case 'thW':
        if (this.gdkAI_thW(m, dt, p, c)) return;
        break;
    }
    this.gdkBudU(m, dt, D);
    if (!m.on) return;
    // 굴러다니는 정동
    const b = m.ball;
    if (b) {
      const R = 26;
      if (b.st == 'roll') {
        const base = Math.min(330, 240 + ((now - (b.t0 || (b.t0 = now))) / 1000) * 4);
        b.spd += (base - b.spd) * Math.min(1, dt * (b.spd > base ? 1.2 : 0.5));
        b.x += b.vx * b.spd * dt;
        b.y += b.vy * b.spd * dt;
        let bn = 0;
        if (b.x < 70 || b.x > 730) {
          b.vx *= -1;
          b.x = Phaser.Math.Clamp(b.x, 70, 730);
          bn = 1;
        }
        if (b.y < 78 || b.y > 298) {
          b.vy *= -1;
          b.y = Phaser.Math.Clamp(b.y, 78, 298);
          bn = 1;
        }
        for (const q of m.pt)
          if (q.on) {
            const qx = b.x - q.x,
              qy = b.y - q.y,
              qd = Math.hypot(qx, qy);
            if (qd < R + 18 && qd > 0) {
              const nx = qx / qd,
                ny = qy / qd,
                dp = b.vx * nx + b.vy * ny;
              if (dp < 0) {
                b.vx -= 2 * dp * nx;
                b.vy -= 2 * dp * ny;
                bn = 1;
              }
              b.x = q.x + nx * (R + 18);
              b.y = q.y + ny * (R + 18);
            }
          }
        if (bn) {
          this.cameras.main.shake(50, 0.0012);
          this.gdkDust(b.x, b.y, 4);
          if (Math.random() < 0.3) this.gdkShard(b.x, b.y);
        }
        const L = 70;
        for (let i = 1; i <= 6; i++) {
          const t = i / 6;
          g.fillStyle(0xffd080, 0.65 - 0.08 * i).fillCircle(
            b.x + b.vx * (R + L * t),
            b.y + b.vy * (R + L * t),
            2
          );
        }
        if (Math.hypot(p.x - b.x, p.y - b.y) < R + 9 && !(b.hc > now)) {
          b.hc = now + 900;
          this.hurt(D(b.spd > 380 ? 26 : 20), '구르는 정동', m);
          if (!m.on) return;
          this.gdkKb(b.vx * 260, b.vy * 260, 0.2);
        }
      } else if (b.st == 'ret') {
        const qx = m.x - b.x,
          qy = m.y - 40 - b.y,
          qd = Math.hypot(qx, qy) || 1;
        if (qd < 12) {
          b.st = 'held';
        } else {
          const v = Math.min(qd, 460 * dt);
          b.x += (qx / qd) * v;
          b.y += (qy / qd) * v;
        }
      } else if (b.st == 'held') {
        b.x = m.x;
        b.y = m.y - 40;
      }
      b.o
        .setPosition(b.x, b.y)
        .setRotation(b.o.rotation + (b.st == 'held' ? 0 : ((b.spd * dt) / R) * Math.sign(b.vx || 1)));
    }
    {
      const mv = Math.hypot(m.x - (m.lx ?? m.x), m.y - (m.ly ?? m.y));
      m.lx = m.x;
      m.ly = m.y;
      m.wd = (m.wd || 0) + mv;
      const up =
          m.st == 'slW' ||
          (m.st == 'sl' && m.tm > 0.3) ||
          m.st == 'thW' ||
          m.st == 'call' ||
          m.st == 'plW' ||
          m.st == 'swW',
        key = (P2 ? 'gdkB' : 'gdkA') + (up ? 'r' : String(Math.floor(m.wd / 9) % 4));
      if (S.texture.key !== key && this.textures.exists(key)) S.setTexture(key);
      if (mv > 0.4 && Math.random() < Math.min(0.6, mv * 0.06))
        this.gdkDust(m.x + (Math.random() - 0.5) * 150, m.y + 48, 1);
      const GS = 0.92;
      let scx = GS,
        scy = GS,
        rot = 0;
      if (m.st == 'chW') {
        scx *= 1.05;
        scy *= 0.92;
      } else if (m.st == 'ch') {
        rot = Phaser.Math.Clamp(m.cdx * 0.1, -0.1, 0.1);
        scy *= 0.97;
      } else if (m.st == 'sl' && m.tm <= 0.3) {
        scy *= 0.9;
        scx *= 1.06;
      } else if (m.st == 'stun') {
        rot = Math.sin(now / 90) * 0.04;
      } else if (mv < 0.2) scy *= 1 + 0.018 * Math.sin(now / 320);
      S.setScale(scx, scy).setRotation(rot);
    }
    S.setPosition(m.x + c.sx, m.y + c.sy + Math.sin(now / 420) * 1.2);
    if (m.st != 'stun') S.clearTint();
    else S.setTint(now % 300 < 150 ? 0xfff0c0 : 0xffffff);
    this.gdkClimbFx(m, S, g, now);
  }
  // 정동 집게왕 AI — 'idle' 상태(gdkAI에서 나눔)
  gdkAI_idle(m, dt, p, c) {
    const { now, D, P2, en, dx, dy, d } = c;
{
          const sp = P2 ? 70 : 46,
            far = P2 ? 165 : 210,
            near = P2 ? 105 : 125;
          if (d > far) {
            m.x += (dx / d) * sp * dt;
            m.y += (dy / d) * sp * dt * 0.7;
          } else if (d < near) {
            m.x -= (dx / d) * 34 * dt;
            m.y -= (dy / d) * 24 * dt;
          }
          m.x = Phaser.Math.Clamp(m.x, 110, 690);
          m.y = Phaser.Math.Clamp(m.y, 96, 250);
          if (m.cd <= 0) {
            const r = Math.random();
            if (d < 88 && r < 0.3 && !(m.snc > now)) {
              m.snc = now + 2600;
              this.gdkSnap(m, D);
            } else {
              const CY0 = P2 ? ['egg', 'bubble', 'climb', 'sweep'] : ['climb', 'egg', 'bubble'],
                CY = (m.cyN || 0) % 2 ? CY0.map(x => (x == 'climb' ? 'charge2' : x)) : CY0,
                step = (m.ci || 0) < CY.length ? CY[m.ci || 0] : 'charge';
              if (step == 'charge') {
                const inLine = m.pt.some(q => {
                  if (!q.on) return false;
                  const ux = p.x - m.x,
                    uy = p.y - m.y,
                    L2 = ux * ux + uy * uy || 1,
                    t = ((q.x - m.x) * ux + (q.y - m.y) * uy) / L2;
                  return t > 0 && t < 1.3 && Math.hypot(q.x - m.x - ux * t, q.y - m.y - uy * t) < 40;
                });
                m.ci = 0;
                m.cyN = (m.cyN || 0) + 1;
                this.gdkCharge(m, en, 3);
              } else {
                m.ci = (m.ci || 0) + 1;
                if (step == 'climb') this.gdkClimb(m);
                else if (step == 'charge2') this.gdkCharge(m, en, 3);
                else if (step == 'egg') this.gdkEgg(m);
                else if (step == 'bubble') this.gdkBubble(m);
                else if (step == 'sweep') this.gdkSweep(m, D, en);
                else if (step == 'throw' && m.ball && m.ball.st == 'roll') {
                  m.st = 'call';
                  m.tm = 2.5;
                  m.ball.st = 'ret';
                  this.dtx(m.x, m.y - 60, '돌알을 불러들인다', '#ffd0a0');
                } else if (d < 130) this.gdkSlam(m, D, en);
                else this.gdkWave(m, D, en);
              }
            }
          }
        }
  }
  // 정동 집게왕 AI — 'bubW' 상태(gdkAI에서 나눔)
  gdkAI_bubW(m, dt, p, c) {
    const { now } = c;
c.sy = Math.sin(now / 50) * 1;
        if (Math.random() < 0.5) {
          const b = this.add
            .circle(m.x + (Math.random() - 0.5) * 36, m.y + 30, 1.5 + Math.random() * 2.5, 0xffffff, 0.8)
            .setDepth(12);
          this.tweens.add({
            targets: b,
            y: b.y - 8,
            alpha: 0,
            duration: 350,
            onComplete: () => b.destroy()
          });
        }
        if (m.tm <= 0) {
          m.st = 'bub';
          m.tm = 2.6;
          m.bt = 0;
        }
  }
  // 정동 집게왕 AI — 'bub' 상태(gdkAI에서 나눔)
  gdkAI_bub(m, dt, p, c) {
    const { en } = c;
m.bt -= dt;
        if (m.bt <= 0) {
          m.bt = 0.42;
          this.gdkBubFire(m);
        }
        if (m.tm <= 0) {
          m.st = 'idle';
          m.cd = 0.8 * en;
        }
  }
  // 정동 집게왕 AI — 'egg' 상태(gdkAI에서 나눔)
  gdkAI_egg(m, dt, p, c) {
    const { now, en } = c;
c.sy = Math.sin(now / 60) * 1.5;
        if (!m.lay && m.tm <= 0.5) {
          m.lay = 1;
          this.gdkLay(m);
        }
        if (m.tm <= 0) {
          m.st = 'idle';
          m.cd = 0.7 * en;
        }
  }
  // 정동 집게왕 AI — 'chW' 상태(gdkAI에서 나눔)
  gdkAI_chW(m, dt, p, c) {
c.sx = (Math.random() - 0.5) * 3;
        if (m.tm <= 0) {
          m.st = 'ch';
          m.cl = 560;
          m.hp0 = 0;
        }
  }
  // 정동 집게왕 AI — 'ch' 상태(gdkAI에서 나눔)
  gdkAI_ch(m, dt, p, c) {
    const { now, D, P2, en, dx, dy } = c;
{
          const v = (P2 ? 660 : 600) * dt;
          m.x += m.cdx * v;
          m.y += m.cdy * v;
          m.cl -= v;
          if (!(m.chH > now) && Math.hypot(p.x - m.x, p.y - m.y) < 62) {
            m.chH = now + 800;
            this.hurt(D(P2 ? 27 : 24), '정동 집게왕의 돌진', m);
            if (!m.on) return 1;
            if (m.st != 'ch') return;
            const sd = Math.sign(m.cdx * dy - m.cdy * dx) || 1;
            this.gdkKb((m.cdx - m.cdy * sd * 0.8) * 320, (m.cdy + m.cdx * sd * 0.8) * 320, 0.22);
          }
          for (const q of m.pt) if (q.on && Math.hypot(q.x - m.x, q.y - m.y) < 70) this.gdkSmash(m, q);
          if (m.x < 100 || m.x > 700 || m.y < 92 || m.y > 262) {
            m.x = Phaser.Math.Clamp(m.x, 100, 700);
            m.y = Phaser.Math.Clamp(m.y, 92, 262);
            m.st = 'stag';
            m.tm = 0.55;
            this.cameras.main.shake(120, 0.0025);
            this.gdkDust(m.x, m.y + 30, 6);
            return;
          }
          if (m.cl <= 0) {
            if (m.rep > 0) {
              m.rep--;
              this.gdkCharge(m, en, 0, 0.45);
            } else {
              m.st = 'idle';
              m.cd = 0.8 * en;
            }
          }
        }
  }
  // 정동 집게왕 AI — 'stag' 상태(gdkAI에서 나눔)
  gdkAI_stag(m, dt, p, c) {
    const { en } = c;
c.sx = (Math.random() - 0.5) * 2;
        if (m.tm <= 0) {
          if (m.rep > 0) {
            m.rep--;
            this.gdkCharge(m, en, 0, 0.45);
          } else {
            m.st = 'idle';
            m.cd = 0.7 * en;
          }
        }
  }
  // 정동 집게왕 AI — 'stun' 상태(gdkAI에서 나눔)
  gdkAI_stun(m, dt, p, c) {
    const { now, g } = c;
{
          c.sx = Math.sin(now / 40) * 1.5;
          const k = m.tm;
          for (let i = 0; i < 4; i++) {
            const a = now / 260 + i * 1.571;
            g.fillStyle(0xffe066, 0.9).fillCircle(m.x + Math.cos(a) * 34, m.y - 56 + Math.sin(a) * 8, 2.6);
          }
          g.lineStyle(2, 0xffe066, 0.5 + 0.4 * Math.sin(now / 90)).strokeEllipse(m.x, m.y, 140, 98);
          if (m.tm <= 0) {
            m.st = 'idle';
            m.cd = 0.5;
          }
        }
  }
  // 정동 집게왕 AI — 'slW' 상태(gdkAI에서 나눔)
  gdkAI_slW(m, dt, p, c) {
    const { D } = c;
c.sy = -Math.min(3, (1 - m.tm) * 4);
        if (m.tm <= 0) {
          m.st = 'sl';
          m.tm = 0.5;
          this.cameras.main.shake(180, 0.008);
          this.gdkDust(m.slx, m.sly, 10);
          for (let i = 1; i <= 5; i++) {
            const x = m.slx + m.sdx * i * 38,
              y = m.sly + m.sdy * i * 30;
            if (x < 60 || x > 740 || y < 60 || y > 305) break;
            this.telAdd({
              k: 'c',
              x,
              y,
              r: 20,
              sy: 0.8,
              t: 0.2 + i * 0.08,
              dmg: D(14),
              src: '수정 가시',
              m
            });
          }
        }
  }
  // 정동 집게왕 AI — 'sl' 상태(gdkAI에서 나눔)
  gdkAI_sl(m, dt, p, c) {
    const { en } = c;
if (m.tm <= 0) {
          m.st = 'idle';
          m.cd = 0.9 * en;
        }
  }
  // 정동 집게왕 AI — 'plW' 상태(gdkAI에서 나눔)
  gdkAI_plW(m, dt, p, c) {
    const { D } = c;
c.sy = -Math.min(3, (0.55 - m.tm) * 6);
        if (m.tm <= 0) {
          this.gdkPlantGo(m, D);
          m.st = 'idle';
          m.cd = 0.5;
        }
  }
  // 정동 집게왕 AI — 'rain' 상태(gdkAI에서 나눔)
  gdkAI_rain(m, dt, p, c) {
    const { now, en } = c;
c.sy = Math.sin(now / 50) * 1.2;
        if (m.tm <= 0) {
          m.st = 'idle';
          m.cd = 0.8 * en;
        }
  }
  // 정동 집게왕 AI — 'snap' 상태(gdkAI에서 나눔)
  gdkAI_snap(m, dt, p, c) {
    const { en } = c;
if (m.tm <= 0) {
          m.st = 'idle';
          m.cd = 0.55 * en;
        }
  }
  // 정동 집게왕 AI — 'swW' 상태(gdkAI에서 나눔)
  gdkAI_swW(m, dt, p, c) {
c.sy = -Math.min(4, (0.85 - m.tm) * 6);
        if (m.tm <= 0) {
          m.st = 'swp';
          m.tm = 0.35;
        }
  }
  // 정동 집게왕 AI — 'swp' 상태(gdkAI에서 나눔)
  gdkAI_swp(m, dt, p, c) {
    const { en } = c;
if (m.tm <= 0) {
          m.st = 'idle';
          m.cd = 0.9 * en;
        }
  }
  // 정동 집게왕 AI — 'rip' 상태(gdkAI에서 나눔)
  gdkAI_rip(m, dt, p, c) {
    const { now } = c;
c.sx = (Math.random() - 0.5) * 4;
        if (m.tm <= 0) {
          m.ph = 2;
          this.gdkGeoBreak(m);
          for (let i = 0; i < 2; i++) this.gdkShard(m.x + (i ? 50 : -50), m.y + 40);
          m.st = 'idle';
          m.cd = 1.2;
          m.thc = now + 6000;
        }
  }
  // 정동 집게왕 AI — 'call' 상태(gdkAI에서 나눔)
  gdkAI_call(m, dt, p, c) {
    const { en } = c;
if (m.ball && m.ball.st == 'held') {
          m.st = 'thW';
          m.tm = 0.7 * en;
          const a = Math.atan2(p.y - m.y, p.x - m.x);
          m.tdx = Math.cos(a);
          m.tdy = Math.sin(a);
          this.telAdd({
            k: 'l',
            x: m.x,
            y: m.y - 24,
            x2: m.x + m.tdx * 620,
            y2: m.y - 24 + m.tdy * 620,
            w: 56,
            t: m.tm,
            src: '',
            fx: 0,
            m,
            ch: 1
          });
        } else if (m.tm <= 0) {
          if (m.ball) m.ball.st = 'roll';
          m.st = 'idle';
          m.cd = 0.6;
        }
  }
  // 정동 집게왕 AI — 'thW' 상태(gdkAI에서 나눔)
  gdkAI_thW(m, dt, p, c) {
    const { en } = c;
if (m.tm <= 0 && m.ball) {
          const b = m.ball;
          b.st = 'roll';
          b.vx = m.tdx;
          b.vy = m.tdy;
          b.spd = 540;
          b.x = m.x + m.tdx * 40;
          b.y = m.y - 20 + m.tdy * 30;
          m.st = 'idle';
          m.cd = 0.9 * en;
          this.cameras.main.shake(100, 0.0025);
        }
  }
  // 정동 집게왕: 돌진
  gdkCharge(m, en, rep, t) {
    const p = this.pl,
      vx = p.body.velocity.x,
      vy = p.body.velocity.y,
      tx = p.x + vx * 0.15,
      ty = p.y + vy * 0.15,
      a = Math.atan2(ty - m.y, tx - m.x);
    m.cdx = Math.cos(a);
    m.cdy = Math.sin(a);
    m.st = 'chW';
    m.tm = (t || (m.ph == 2 ? 0.58 : 0.68)) * en;
    if (rep) m.rep = rep;
    this.telAdd({
      k: 'l',
      x: m.x,
      y: m.y,
      x2: m.x + m.cdx * 560,
      y2: m.y + m.cdy * 560,
      w: 76,
      t: m.tm,
      src: '',
      fx: 0,
      m,
      ch: 1
    });
  }
  // 정동 집게왕: 내려치기
  gdkSlam(m, D, en) {
    const p = this.pl,
      a = Math.atan2(p.y - m.y, p.x - m.x);
    m.sdx = Math.cos(a);
    m.sdy = Math.sin(a);
    m.slx = m.x + m.sdx * 70;
    m.sly = m.y + m.sdy * 54;
    m.st = 'slW';
    m.tm = 0.7 * en;
    this.telAdd({
      k: 'c',
      x: m.slx,
      y: m.sly,
      r: 56,
      sy: 0.8,
      t: m.tm,
      dmg: D(28),
      src: '수정 집게 내리찍기',
      m
    });
  }
  // 수정 가시 파도: 바닥을 내리쳐 플레이어 쪽으로 가시가 줄지어 솟는다 (멀리서도)
  gdkWave(m, D, en) {
    const p = this.pl,
      tx = p.x + p.body.velocity.x * 0.25,
      ty = p.y + p.body.velocity.y * 0.25,
      a = Math.atan2(ty - m.y, tx - m.x),
      cx = Math.cos(a),
      cy = Math.sin(a);
    m.st = 'sl';
    m.tm = 1.1;
    this.cameras.main.shake(140, 0.006);
    this.gdkDust(m.x, m.y + 30, 8);
    for (let i = 1; i <= 11; i++) {
      const x = m.x + cx * (38 + i * 34),
        y = m.y + cy * (30 + i * 28);
      if (x < 60 || x > 740 || y < 60 || y > 305) break;
      this.telAdd({
        k: 'c',
        x,
        y,
        r: 22,
        sy: 0.8,
        t: (0.5 + i * 0.06) * en,
        dmg: D(19),
        src: '수정 가시',
        m
      });
    }
  }
  // 정동 집게왕: 파편 먹이 떨어뜨림
  gdkShard(x, y) {
    const a = this.cur;
    if (a.food.filter(f => f.on).length >= 7) return;
    x = Phaser.Math.Clamp(x, 60, 740);
    y = Phaser.Math.Clamp(y, 64, 300);
    const f = { t: 'c', x, y, c: -1, r: -1, p: 0, on: 1 };
    f.spr = this.add.image(x, y, 'f_c').setDepth(5);
    a.food.push(f);
  }
  // 정동 집게왕: 먼지
  gdkDust(x, y, n) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283,
        o = this.add.circle(x, y, 2 + Math.random() * 2, 0x8a80a8, 0.7).setDepth(8.6);
      this.tweens.add({
        targets: o,
        x: x + Math.cos(a) * (20 + Math.random() * 24),
        y: y + Math.sin(a) * (10 + Math.random() * 12),
        alpha: 0,
        duration: 420,
        onComplete: () => o.destroy()
      });
    }
  }
  // ===== v91: 정동 집게왕 — 벽을 기어올라 천장에서 종유석을 쏟아붓고, 플레이어 위로 떨어진다 =====
  // clW(벽 앞으로) → cl(기어오름 0.9초) → ceil(천장 3.4초: 종유석 12개, 그림자 0.9초 예고, 떨어진 자리는 9초 동안 임시 기둥 최대 4개) → dropW(플레이어 위 그림자 1초) → land(착지 1.1초 빈틈)
  // 벽·천장에 있는 동안(m.air)은 공격이 닿지 않음
  gdkClimb(m) {
    m.st = 'clW';
    m.tm = 2.2;
    m.clc = this.time.now + 16000;
    this.tel = this.tel.filter(q => q.m !== m);
    this.dtx(m.x, m.y - 70, '벽을 기어오른다', '#c8b0ff');
  }
  // 정동 집게왕: 벽 등반·천장·낙하
  gdkClimbU(m, dt, p, D) {
    const now = this.time.now;
    switch (m.st) {
      case 'clW':
        {
          const ty = 90,
            dy = ty - m.y;
          if (Math.abs(dy) > 3) m.y += Math.sign(dy) * Math.min(Math.abs(dy), 130 * dt);
          if (Math.abs(dy) <= 3 || m.tm <= 0) {
            m.st = 'cl';
            m.tm = 0.9;
            m.air = 1;
            m.cyo = 0;
          }
        }
        return 1;
      case 'cl':
        {
          const k = 1 - Math.max(0, m.tm) / 0.9;
          m.cyo = k * k * 80;
          m.ca = 1 - k;
          m.wd = (m.wd || 0) + dt * 60;
          if (Math.random() < 0.4) this.gdkDust(m.x + (Math.random() - 0.5) * 80, m.y - 10 - m.cyo, 1);
          if (m.tm <= 0) {
            m.st = 'ceil';
            m.tm = 3.4;
            m.dn = 0;
            m.ca = 0;
            this.dtx(400, 70, '천장이 울린다 — 그림자를 피할 것', '#ffd0a0');
          }
        }
        return 1;
      case 'ceil':
        {
          m.ca = 0;
          m.x += Phaser.Math.Clamp(p.x - m.x, -1, 1) * Math.min(Math.abs(p.x - m.x), 40 * dt);
          const e = 3.4 - m.tm;
          while (m.dn < 12 && e >= 0.2 + m.dn * 0.23) {
            this.gdkDrop(m, D, m.dn);
            m.dn++;
          }
          if (Math.random() < 0.3) {
            const x = 60 + Math.random() * 680,
              b = this.add.circle(x, 40, 1.5, 0x8a80a8, 0.8).setDepth(12);
            this.tweens.add({
              targets: b,
              y: 40 + 60 + Math.random() * 200,
              alpha: 0,
              duration: 600,
              onComplete: () => b.destroy()
            });
          }
          if (m.tm <= 0) {
            m.st = 'dropW';
            m.tm = 1.35;
            m.x = Phaser.Math.Clamp(p.x, 110, 690);
            m.y = Phaser.Math.Clamp(p.y - 10, 96, 262);
            this.telAdd({
              k: 'c',
              x: m.x,
              y: m.y + 10,
              r: 60,
              sy: 0.8,
              t: 1.35,
              dmg: D(16),
              src: '떨어지는 집게왕',
              m
            });
            m.cyo = 320;
            m.ca = 0;
          }
        }
        return 1;
      case 'dropW':
        {
          const k = Math.max(0, m.tm) / 1.35;
          m.ca = k < 0.3 ? 1 : 0;
          m.cyo = k < 0.3 ? 320 * (k / 0.3) ** 2 : 320;
          if (m.tm <= 0) {
            m.st = 'land';
            m.tm = 1.1;
            m.air = 0;
            m.cyo = 0;
            m.ca = 1;
            this.cameras.main.shake(300, 0.007);
            this.gdkDust(m.x, m.y + 40, 16);
            const w = this.add
              .ellipse(m.x, m.y + 34, 60, 30)
              .setStrokeStyle(3, 0xd8d0f0, 0.9)
              .setDepth(9);
            this.tweens.add({
              targets: w,
              scaleX: 3.5,
              scaleY: 3.5,
              alpha: 0,
              duration: 450,
              onComplete: () => w.destroy()
            });
          }
        }
        return 1;
      case 'land':
        m.cyo = 0;
        m.ca = 1;
        if (m.tm <= 0) {
          m.st = 'idle';
          m.cd = 0.8;
        }
        return 1;
    }
    return 0;
  }
  // 정동 집게왕: 등반 그림 보정
  gdkClimbFx(m, S, g, now) {
    S.y -= m.cyo || 0;
    S.setAlpha(m.st == 'cl' || m.st == 'ceil' || m.st == 'dropW' ? (m.ca ?? 1) : 1);
    if (m.st == 'ceil') {
      g.fillStyle(0x000000, 0.25).fillEllipse(m.x, 52, 120, 18);
    }
    if (m.st == 'land' || m.st == 'egg') S.setScale(S.scaleX * 1.05, S.scaleY * 0.92);
  }
  // ===== v92: 정동 집게왕 — 수정 알과 새끼 게 · 공격 사이클(3가지 → 마지막에 돌진) =====
  // 사이클: 1페이즈 벽 오르기·종유석 → 수정 알 → 집게 공격(가까우면 내리찍기, 멀면 가시 파도) → 돌진 / 2페이즈 수정 알 → 돌알 던지기 → 벽 오르기 → 돌진 2연속
  // 수정 알: 웅크렸다 알 3개(2페이즈 4개)를 포물선으로 낳음 → 4초 뒤 새끼 게가 깨어나 쫓아와 달라붙음(느려짐 + 초당 피해) · 알은 물거나 쏴서 깨면 무기물
  //   달라붙은 새끼 게: 공격 버튼 한 번에 하나씩 떼어냄 · 대시로 한 번에 털어냄 · 최대 3마리
  gdkEggTex() {
    if (this.textures.exists('gdkEgg')) return;
    tex(this, 'gdkEgg', 10, 12, 2, x => {
      const g = x.createRadialGradient(4, 4, 1, 5, 6, 6);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.35, '#bff0ff');
      g.addColorStop(0.75, '#5aa8e0');
      g.addColorStop(1, '#2a4a8a');
      x.fillStyle = g;
      x.beginPath();
      x.ellipse(5, 6.5, 4.4, 5.4, 0, 0, 6.283);
      x.fill();
      x.strokeStyle = '#1a2a5a';
      x.lineWidth = 1;
      x.beginPath();
      x.ellipse(5, 6.5, 4.4, 5.4, 0, 0, 6.283);
      x.stroke();
      x.strokeStyle = 'rgba(255,255,255,.7)';
      x.beginPath();
      x.moveTo(5, 2);
      x.lineTo(3, 7);
      x.lineTo(5, 11);
      x.stroke();
      x.fillStyle = '#b07aff';
      x.fillRect(6, 7, 1, 2);
    });
  }
  // 정동 집게왕: 알 낳기 시작
  gdkEgg(m) {
    this.gdkEggTex();
    m.st = 'egg';
    m.tm = 1;
    m.lay = 0;
    this.dtx(m.x, m.y - 70, '수정 알을 낳는다', '#bff0ff');
  }
  // 정동 집게왕: 알·새끼 게 갱신
  gdkKidsU(m, dt, p, D) {
    const now = this.time.now;
    for (const e of m.eggs) {
      if (!e.live || e.dead) continue;
      e.t -= dt;
      const w = e.t < 1.2 ? Math.sin(now / 40) * 0.18 : Math.sin(now / 200) * 0.06;
      e.o.setRotation(w).setScale(1.1 + (e.t < 1.2 ? 0.08 * Math.sin(now / 30) : 0));
      if (e.t < 1.2 && Math.floor(now / 90) % 2) e.o.setTintFill(0xffffff);
      else e.o.clearTint();
      if (e.t <= 0) {
        e.dead = 1;
        e.o.destroy();
        for (let i = 0; i < 6; i++) {
          const a = Math.random() * 6.283,
            b = this.add.rectangle(e.x, e.y, 2, 4, 0xbff0ff).setRotation(a).setDepth(12);
          this.tweens.add({
            targets: b,
            x: e.x + Math.cos(a) * 14,
            y: e.y + Math.sin(a) * 10,
            alpha: 0,
            duration: 300,
            onComplete: () => b.destroy()
          });
        }
        m.kids.push({
          x: e.x,
          y: e.y,
          life: 9,
          wd: 0,
          hp: 1,
          o: this.add.image(e.x, e.y, 'gdkB0').setScale(0.2).setDepth(9.2).setTint(0xbfe8ff)
        });
      }
    }
    m.eggs = m.eggs.filter(e => !e.dead);
    const sp = m.ph == 2 ? 110 : 95;
    for (const k of m.kids) {
      if (k.dead) continue;
      k.life -= dt;
      const dx = p.x - k.x,
        dy = p.y - k.y,
        d = Math.hypot(dx, dy) || 1;
      const v = sp * dt;
      this.gdkKidStep(m, k, p, v);
      k.wd += v;
      if (m.st == 'ch' && Math.hypot(k.x - m.x, k.y - m.y) < 66) {
        this.gdkKidDie(k);
        continue;
      }
      k.o
        .setPosition(k.x, k.y)
        .setFlipX(dx < 0)
        .setTexture('gdkB' + (Math.floor(k.wd / 5) % 4));
      if (d < 14) {
        k.dead = 1;
        k.o.destroy();
        if (this.dshI > 0) {
          this.dshDodge('새끼 게');
          continue;
        }
        if ((m.latch || 0) < 3) {
          m.latch = (m.latch || 0) + 1;
          this.hurt(D(4), '수정 새끼 게', m);
          m.lt.push({
            o: this.add.image(p.x, p.y, 'gdkB0').setScale(0.16).setDepth(12).setTint(0xbfe8ff),
            a: Math.random() * 6.283
          });
        }
      } else if (k.life <= 0) {
        k.dead = 1;
        this.tweens.add({
          targets: k.o,
          alpha: 0,
          scale: 0.05,
          duration: 300,
          onComplete: () => k.o.destroy()
        });
      }
    }
    m.kids = m.kids.filter(k => !k.dead);
    // 구체로 알·새끼 깨기
    if (this.pprj)
      for (const q of this.pprj) {
        if (q.t <= 0) continue;
        for (const e of m.eggs)
          if (e.live && !e.dead && Math.hypot(e.x - q.x, e.y - q.y) < 12) {
            q.t = 0;
            this.gdkEggHit(m, e);
          }
        for (const k of m.kids)
          if (!k.dead && Math.hypot(k.x - q.x, k.y - q.y) < 12) {
            q.t = 0;
            this.gdkKidHit(k);
          }
      }
    m.kids = m.kids.filter(k => !k.dead);
    m.eggs = m.eggs.filter(e => !e.dead);
    // 달라붙은 새끼 게: 느려짐 + 초당 피해 · 대시로 털어냄
    if (m.latch > 0) {
      this.slow = Math.max(this.slow || 0, 0.12);
      m.ltT = (m.ltT ?? 1) - dt;
      if (m.ltT <= 0) {
        m.ltT = 1;
        if (!(this.dshI > 0)) {
          const n = D(2) * m.latch;
          this.en -= n * (this.dmt || 1);
          this.lastHit = { src: '달라붙은 새끼 게', t: now };
          this.dtx(p.x, p.y - 20, '-' + Math.round(n), '#bfe8ff');
        }
      }
      m.lt.forEach((l, i) => {
        l.a += dt * 2;
        l.o
          .setPosition(p.x + Math.cos(l.a + i * 2.1) * 9, p.y + Math.sin(l.a + i * 2.1) * 6 - 2)
          .setFlipX(Math.cos(l.a + i * 2.1) > 0);
      });
      if (this.dshT > 0) {
        this.gdkShake(m, m.latch);
        this.dtx(p.x, p.y - 26, '털어냈다', '#bfe8ff');
      }
    }
  }
  // 정동 집게왕: 달라붙은 새끼 떨어내기
  gdkShake(m, n) {
    const p = this.pl;
    for (let i = 0; i < n && m.lt.length; i++) {
      const l = m.lt.pop(),
        o = l.o,
        a = Math.random() * 6.283;
      this.tweens.add({
        targets: o,
        x: p.x + Math.cos(a) * 40,
        y: p.y + Math.sin(a) * 28,
        alpha: 0,
        angle: 360,
        duration: 380,
        onComplete: () => o.destroy()
      });
    }
    m.latch = m.lt.length;
  }
  // 정동 집게왕: 알 깨짐(보상)
  gdkEggBreak(m, e) {
    e.dead = 1;
    e.o.destroy();
    const L = this.lin;
    if (L.c >= 2 && this.cry < CRM) this.cry++;
    this.en = Math.min(this.emax, this.en + 4);
    this.dtx(e.x, e.y - 14, '알을 깼다 — 무기물', '#9fd8ff');
    for (let i = 0; i < 8; i++) {
      const a = Math.random() * 6.283,
        b = this.add.triangle(e.x, e.y, 0, -3, 2, 0, 0, 3, 0x9fd8ff).setRotation(a).setDepth(12);
      this.tweens.add({
        targets: b,
        x: e.x + Math.cos(a) * 18,
        y: e.y + Math.sin(a) * 12,
        alpha: 0,
        duration: 320,
        onComplete: () => b.destroy()
      });
    }
  }
  // 정동 집게왕: 새끼 게 죽음
  gdkKidKill(k) {
    k.dead = 1;
    const o = k.o;
    o.setTintFill(0xffffff);
    this.tweens.add({ targets: o, alpha: 0, scale: 0.3, duration: 200, onComplete: () => o.destroy() });
  }
  // 정동 집게왕 방 물기 판정
  gdkBite(m, fx, fy) {
    const p = this.pl,
      R = C.BITE.range + 12;
    if (m.latch > 0) {
      this.gdkShake(m, 1);
      this.dtx(p.x, p.y - 24, '떼어냈다', '#bfe8ff');
      return 1;
    }
    let hit = 0;
    for (const e of m.eggs) {
      if (!e.live || e.dead) continue;
      const dx = e.x - p.x,
        dy = e.y - p.y,
        d = Math.hypot(dx, dy);
      if (d < R && (dx * fx + dy * fy) / (d || 1) > 0.1) {
        this.gdkEggHit(m, e);
        hit = 1;
      }
    }
    for (const k of m.kids) {
      if (k.dead) continue;
      const dx = k.x - p.x,
        dy = k.y - p.y,
        d = Math.hypot(dx, dy);
      if (d < R && (dx * fx + dy * fy) / (d || 1) > 0.1) {
        this.gdkKidHit(k);
        hit = 1;
      }
    }
    m.eggs = m.eggs.filter(e => !e.dead);
    m.kids = m.kids.filter(k => !k.dead);
    return hit;
  }
