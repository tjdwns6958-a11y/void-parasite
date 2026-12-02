// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 생태 특성·광물·진드기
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

