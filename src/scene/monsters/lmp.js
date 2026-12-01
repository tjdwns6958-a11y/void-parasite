// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // 공허 칠성장어: 눈이 없어 좁게만 느낀다 → 다가와 한 입 물고 도망 · 몸이 주기적으로 반투명해짐
  lmpAI(m, dt, p) {
    const Q = C.LM,
      now = this.time.now,
      a = this.cur;
    if (!m.spr) return;
    m.cd = (m.cd || 0) - dt;
    m.tm = (m.tm || 0) - dt;
    if (m.lhp == null) m.lhp = m.hp;
    const dx = p.x - m.x,
      dy = p.y - m.y,
      d = Math.hypot(dx, dy) || 1,
      [vx, vy] = this.vtxC(a),
      ox = m.x,
      oy = m.y;
    if (m.hg == null) {
      m.hg = 25 + Math.random() * 30;
      m.hr = 0.75 + Math.random() * 0.5;
    }
    m.hg = Math.max(0, m.hg - dt * (m.hr || 1));
    const full = m.hg >= 70;
    if (m.hp < m.lhp && m.st != 'flee') {
      m.st = 'flee';
      m.tm = 1.6;
      m.cd = Math.max(m.cd, 2.5);
    }
    m.lhp = m.hp;
    let an = m.ha ?? Math.random() * 6.283,
      v = Q.v * (full && m.st == 'swim' ? 0.55 : 1);
    if (m.st == 'swim') {
      if (m.tm <= 0 || m.wx == null) {
        m.tm = 2 + Math.random() * 2.5;
        for (let j = 0; j < 12; j++) {
          let x, y;
          if (full) {
            const aa = Math.random() * 6.283,
              rr = 60 + Math.random() * 40;
            x = vx + Math.cos(aa) * rr;
            y = vy + Math.sin(aa) * rr * 0.7;
          } else {
            x = 80 + Math.random() * 640;
            y = 80 + Math.random() * 200;
          }
          if (
            (full || Math.hypot(x - vx, y - vy) > 130) &&
            x > 60 &&
            x < 740 &&
            y > 60 &&
            y < 300 &&
            !this.blk(x, y, 10)
          ) {
            m.wx = x;
            m.wy = y;
            break;
          }
        }
      }
      if (m.wx != null) {
        an = Math.atan2(m.wy - m.y, m.wx - m.x);
        if (Math.hypot(m.wx - m.x, m.wy - m.y) < 14) m.tm = 0;
      }
      if (d < Q.det && m.cd <= 0 && !this.over && !this.cine) {
        m.st = 'dart';
        m.tm = 1.3;
        this.exc(m);
      } else if (
        (() => {
          const pr = this.cur.en.find(o => o.on && !o.k && o.spr && Math.hypot(o.x - m.x, o.y - m.y) < 90);
          if (pr) {
            m.st = 'flee';
            m.tm = 1.4;
            m.fa = Math.atan2(m.y - pr.y, m.x - pr.x);
            return 1;
          }
          return 0;
        })()
      ) {
      } else if (m.cd <= 0 && m.hg < 55) {
        m.ecT = (m.ecT || 0) - dt;
        if (m.ecT <= 0) {
          m.ecT = 1.2;
          const q = this.ecoNear(m.x, m.y, ['s', 'l'], 150);
          if (q) {
            m.st = 'prey';
            m.pr = q;
            m.tm = 2.4;
          }
        }
      }
    } else if (m.st == 'prey') {
      const q = m.pr;
      if (!q || !q.on || !q.spr || m.tm <= 0) {
        m.st = 'swim';
        m.wx = null;
        m.pr = null;
      } else {
        an = Math.atan2(q.y - m.y, q.x - m.x);
        v = Q.dart * 0.75;
        if (Math.hypot(q.x - m.x, q.y - m.y) < 16) {
          this.ecoEatFood(m, q, 'lmp');
          m.hg = Math.min(100, m.hg + 40 + Math.random() * 10);
          m.tm = 0;
          m.st = 'flee';
          m.tm = 1.4;
          m.cd = 5;
          m.fa = an + Math.PI;
          m.pr = null;
        }
      }
    } else if (m.st == 'dart') {
      an = Math.atan2(dy, dx);
      v = Q.dart;
      if (d < 20) {
        this.hurt(Math.round(Q.dmg * (m.df || 1)), '공허 칠성장어', m);
        this.lmpBite(m);
        m.st = 'flee';
        m.tm = 2.6 + Math.random() * 0.8;
        m.cd = 5.5;
        m.fa = this.lmpHome(m);
        if (!this.lmpRunSeen) {
          this.lmpRunSeen = 1;
          this.dtx(m.x, m.y - 20, '칠성장어가 한 입 물고 소용돌이로 달아난다', '#c8b8ff');
        }
      } else if (m.tm <= 0) {
        m.st = 'flee';
        m.tm = 1.2;
        m.cd = 2.5;
        m.fa = Math.atan2(-dy, -dx);
      }
    } else {
      an = m.fa ?? Math.atan2(-dy, -dx);
      if (d < 160) an = Math.atan2(Math.sin(an) - dy / d, Math.cos(an) - dx / d);
      v = Q.flee * (0.5 + 0.5 * Math.max(0, Math.min(1, m.tm / 2.4)));
      if (m.tm <= 0) {
        m.st = 'swim';
        m.wx = null;
      }
    }
    const cx = m.x - vx,
      cy = m.y - vy,
      cd = Math.hypot(cx, cy) || 1;
    if (cd < (full && m.st == 'swim' ? 50 : 95) && m.st != 'dart') {
      const k = 1.6 * (1 - cd / 95);
      an = Math.atan2(Math.sin(an) + (cy / cd) * k, Math.cos(an) + (cx / cd) * k);
    }
    m.ha = an;
    const wig = Math.sin(now / 140 + (m.ph ?? (m.ph = Math.random() * 6))) * (m.st == 'dart' ? 0.12 : 0.45);
    if (m.st == 'dart') this.mv(m, Math.cos(an) * v * dt, Math.sin(an) * v * dt, 12);
    else this.steer(m, an + wig, v, dt, 12);
    if (a.vt) {
      const w = this.flowAt(m.x, m.y);
      this.mv(m, w[0] * 0.35 * dt, w[1] * 0.35 * dt, 12);
    }
    const mx = m.x - ox,
      my = m.y - oy;
    if (Math.hypot(mx, my) > 0.2) m.dir = Math.atan2(my, mx);
    if (!m.spr || !m.on) return;
    // 반투명 주기 5.2초: 3초 또렷 → 0.5초 흐려짐 → 1.2초 반투명(완전히 사라지지는 않음) → 0.5초 돌아옴
    const t = (now / 1000 + (m.to || 0)) % 5.2;
    let al =
      t < 3
        ? 1
        : t < 3.5
          ? 1 - ((t - 3) / 0.5) * 0.74
          : t < 4.7
            ? 0.26 + 0.05 * Math.sin(now / 90)
            : 0.26 + ((t - 4.7) / 0.5) * 0.74;
    const sw = Math.sin(now / 90 + (m.ph || 0)) * 0.08;
    m.spr
      .setPosition(m.x, m.y)
      .setRotation((m.dir ?? an) + Math.PI / 2 + sw)
      .setAlpha(al);
    let px = m.x,
      py = m.y;
    if (m.sg)
      m.sg.forEach((s, i) => {
        const sp = i ? 5.5 : 7.5,
          ex = s.x - px,
          ey = s.y - py,
          l = Math.hypot(ex, ey) || 1;
        if (l > sp) {
          s.x = px + (ex / l) * sp;
          s.y = py + (ey / l) * sp;
        }
        s.setRotation(Math.atan2(py - s.y, px - s.x) + Math.PI / 2).setAlpha(al * (1 - i * 0.06));
        px = s.x;
        py = s.y;
      });
  }
  // 칠성장어 물기 연출·피해
  lmpBite(m) {
    const x = this.pl.x,
      y = this.pl.y,
      r = this.add.circle(x, y, 6, 0x000000, 0).setStrokeStyle(2.5, 0xffe0ff, 0.95).setDepth(13);
    this.tweens.add({ targets: r, scale: 2.6, alpha: 0, duration: 260, onComplete: () => r.destroy() });
    for (let i = 0; i < 6; i++) {
      const an = (i / 6) * 6.283,
        b = this.add.rectangle(x, y, 2, 2, 0xffffff).setDepth(13);
      this.tweens.add({
        targets: b,
        x: x + Math.cos(an) * 14,
        y: y + Math.sin(an) * 14,
        alpha: 0,
        duration: 240,
        onComplete: () => b.destroy()
      });
    }
  }
