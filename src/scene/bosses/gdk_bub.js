// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 거품·알 던지기·종유석·지뢰·씹기
  // ===== v93: 정동 집게왕 — 거품 분사(천천히 밀려오는 거품 탄막) · 사이클: 벽 오르기 → 수정 알 → 거품 분사 → 돌진 =====
  // bubW 0.6초(입가에 거품이 부글) → bub 2.6초: 0.42초마다 플레이어 쪽 부채꼴(±1.05rad)로 거품 11개(2페이즈 13개)를 엇갈리게 뿜음
  // 거품: 55~80px/s로 흔들리며 천천히 다가옴 · 닿으면 톡 터지며 피해 7 + 잠깐 느려짐 · 수정 기둥·벽에 닿으면 터짐 · 물거나 구체로 터뜨릴 수 있음 · 8초 뒤 사라짐
  gdkBubTex() {
    if (this.textures.exists('gdkBub')) return;
    tex(this, 'gdkBub', 12, 12, 2, x => {
      const g = x.createRadialGradient(6, 6, 2, 6, 6, 6);
      g.addColorStop(0, 'rgba(160,220,255,.08)');
      g.addColorStop(0.8, 'rgba(170,220,255,.28)');
      g.addColorStop(1, 'rgba(220,245,255,.9)');
      x.fillStyle = g;
      x.beginPath();
      x.arc(6, 6, 5.6, 0, 6.283);
      x.fill();
      x.strokeStyle = 'rgba(255,255,255,.9)';
      x.lineWidth = 0.8;
      x.beginPath();
      x.arc(6, 6, 5.4, 0, 6.283);
      x.stroke();
      x.fillStyle = '#ffffff';
      x.fillRect(3, 3, 2, 1);
      x.fillRect(3, 4, 1, 1);
      x.fillStyle = 'rgba(200,160,255,.8)';
      x.fillRect(8, 8, 1, 1);
    });
  }
  // 정동 집게왕: 거품 준비
  gdkBubble(m) {
    this.gdkBubTex();
    m.st = 'bubW';
    m.tm = 0.6;
    m.bv = 0;
    this.dtx(m.x, m.y - 70, '거품을 뿜는다', '#bff0ff');
  }
  // 정동 집게왕: 거품 발사
  gdkBubFire(m) {
    const p = this.pl,
      n = m.ph == 2 ? 11 : 9,
      a0 = Math.atan2(p.y - (m.y + 30), p.x - m.x),
      sp = 1.05,
      off = (m.bv % 2) * 0.5;
    m.bv++;
    for (let i = 0; i < n; i++) {
      const a = a0 - sp + ((i + off) / (n - 1)) * sp * 2,
        v = (m.bv % 2 ? 60 : 76) + Math.random() * 6,
        r = 7 + Math.random() * 2.5,
        x = m.x + Math.cos(a) * 40,
        y = m.y + 30 + Math.sin(a) * 24;
      m.bub.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v * 0.85,
        r,
        ph: Math.random() * 6.283,
        t: 8,
        o: this.add
          .image(x, y, 'gdkBub')
          .setDepth(11)
          .setScale(r / 6)
      });
    }
    for (let i = 0; i < 5; i++) {
      const b = this.add
        .circle(m.x + (Math.random() - 0.5) * 30, m.y + 30, 2 + Math.random() * 2, 0xffffff, 0.7)
        .setDepth(12);
      this.tweens.add({ targets: b, y: b.y + 14, alpha: 0, duration: 300, onComplete: () => b.destroy() });
    }
  }
  // 정동 집게왕: 거품 터짐
  gdkBubPop(b, big) {
    b.dead = 1;
    const o = b.o;
    this.tweens.add({
      targets: o,
      scale: o.scale * 1.6,
      alpha: 0,
      duration: 140,
      onComplete: () => o.destroy()
    });
    for (let i = 0; i < (big ? 6 : 4); i++) {
      const a = Math.random() * 6.283,
        s = this.add.circle(b.x, b.y, 1.2, 0xffffff, 0.9).setDepth(12);
      this.tweens.add({
        targets: s,
        x: b.x + Math.cos(a) * (b.r + 8),
        y: b.y + Math.sin(a) * (b.r + 6),
        alpha: 0,
        duration: 220,
        onComplete: () => s.destroy()
      });
    }
  }
  // 정동 집게왕: 거품 이동·명중
  gdkBubU(m, dt, p, D) {
    if (!m.bub || !m.bub.length) return;
    const now = this.time.now;
    for (const b of m.bub) {
      if (b.dead) continue;
      b.t -= dt;
      const l = Math.hypot(b.vx, b.vy) || 1,
        w = Math.sin(now / 260 + b.ph) * 14;
      b.x += (b.vx + (-b.vy / l) * w) * dt;
      b.y += (b.vy + (b.vx / l) * w) * dt;
      b.o.setPosition(b.x, b.y + Math.sin(now / 180 + b.ph) * 1.5);
      if (Math.hypot(p.x - b.x, p.y - b.y) < b.r + 7) {
        this.gdkBubPop(b, 1);
        if (this.dshI > 0) {
          this.dshDodge('거품');
          continue;
        }
        this.hurt(D(7), '거품 분사', m);
        this.slow = Math.max(this.slow || 0, 0.6);
        continue;
      }
      if (
        b.t <= 0 ||
        b.x < 46 ||
        b.x > 754 ||
        b.y < 56 ||
        b.y > 316 ||
        m.pt.some(q => q.on && Math.hypot(q.x - b.x, q.y - b.y) < 22 + b.r)
      ) {
        this.gdkBubPop(b, 0);
        continue;
      }
      if (this.pprj)
        for (const q of this.pprj)
          if (q.t > 0 && Math.hypot(q.x - b.x, q.y - b.y) < b.r + 4) {
            this.gdkBubPop(b, 0);
            break;
          }
    }
    m.bub = m.bub.filter(b => !b.dead);
  }
  // 정동 집게왕: 거품 물어 터뜨리기
  gdkBubBite(m, fx, fy) {
    if (!m.bub) return 0;
    const p = this.pl,
      R = C.BITE.range + 14;
    let hit = 0;
    for (const b of m.bub) {
      if (b.dead) continue;
      const dx = b.x - p.x,
        dy = b.y - p.y,
        d = Math.hypot(dx, dy);
      if (d < R && (dx * fx + dy * fy) / (d || 1) > 0) {
        this.gdkBubPop(b, 0);
        hit = 1;
      }
    }
    m.bub = m.bub.filter(b => !b.dead);
    return hit;
  }
  // 정동 집게왕: 새끼 게 맞음
  gdkKidHit(k) {
    k.hp = (k.hp || 1) - 1;
    if (k.hp <= 0) {
      this.gdkKidKill(k);
      return;
    }
    const p = this.pl,
      a = Math.atan2(k.y - p.y, k.x - p.x);
    k.x += Math.cos(a) * 26;
    k.y += Math.sin(a) * 20;
    k.o.setTintFill(0xffffff);
    this.time.delayedCall(80, () => {
      if (k.o && k.o.active) k.o.setTint(0x8ab0e0);
    });
  }
  // ===== v95: 수정 알 첫 대 — 글자 대신 금 간 알 그림 + 찌그러짐 + 껍질 조각 + 작은 번쩍 =====
  gdkEggCTex() {
    if (this.textures.exists('gdkEggC')) return;
    tex(this, 'gdkEggC', 10, 12, 2, x => {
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
      x.strokeStyle = '#0e1838';
      x.lineWidth = 1;
      x.beginPath();
      x.moveTo(1.5, 5);
      x.lineTo(3.5, 6.5);
      x.lineTo(2.8, 8);
      x.lineTo(5, 9);
      x.lineTo(4.6, 10.5);
      x.moveTo(3.5, 6.5);
      x.lineTo(6, 5.5);
      x.lineTo(7, 7);
      x.lineTo(8.6, 6.2);
      x.stroke();
      x.strokeStyle = 'rgba(255,255,255,.85)';
      x.beginPath();
      x.moveTo(2, 4.4);
      x.lineTo(3.9, 5.9);
      x.lineTo(6.2, 4.9);
      x.stroke();
      x.fillStyle = '#0e1838';
      x.fillRect(6, 2, 1, 1);
    });
  }
  // 정동 집게왕: 알 맞음
  gdkEggHit(m, e) {
    e.hp = (e.hp || 1) - 1;
    if (e.hp <= 0) {
      this.gdkEggBreak(m, e);
      return;
    }
    this.gdkEggCTex();
    const o = e.o;
    o.setTexture('gdkEggC').clearTint();
    this.tweens.add({
      targets: o,
      scaleX: { from: 1.45, to: 1.1 },
      scaleY: { from: 0.8, to: 1.1 },
      duration: 220,
      ease: 'Back.out'
    });
    const f = this.add.circle(e.x, e.y, 9, 0xffffff, 0.8).setDepth(12);
    this.tweens.add({ targets: f, scale: 1.8, alpha: 0, duration: 160, onComplete: () => f.destroy() });
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4,
        c = this.add
          .triangle(e.x, e.y - 4, 0, -2.5, 2, 1.5, -2, 1.5, i % 2 ? 0xbff0ff : 0xffffff)
          .setDepth(12)
          .setRotation(Math.random() * 6);
      this.tweens.add({
        targets: c,
        x: e.x + Math.cos(a) * (10 + Math.random() * 10),
        y: { value: e.y + 8, ease: 'Quad.in' },
        angle: 200,
        alpha: 0,
        duration: 380 + Math.random() * 120,
        onComplete: () => c.destroy()
      });
    }
  }
  // ===== v98: 수정 알을 플레이어 둘레 사방에 고르게 던짐 → 새끼 게가 여러 방향에서 다가옴 =====
  gdkLay(m) {
    const p = this.pl,
      n = m.ph == 2 ? 6 : 5,
      a0 = Math.random() * 6.283;
    for (let i = 0; i < n; i++)
      this.time.delayedCall(i * 110, () => {
        if (!m.on) return;
        let tx,
          ty,
          k = 0;
        do {
          const a = a0 + (i / n) * 6.283 + (Math.random() - 0.5) * 0.5,
            r = 150 + Math.random() * 80;
          tx = Phaser.Math.Clamp(p.x + Math.cos(a) * r, 70, 730);
          ty = Phaser.Math.Clamp(p.y + Math.sin(a) * r * 0.75, 80, 300);
          k++;
        } while (k < 6 && m.pt.some(q => q.on && Math.hypot(q.x - tx, q.y - ty) < 40));
        const d = Math.hypot(tx - m.x, ty - m.y),
          o = this.add
            .image(m.x, m.y + 24, 'gdkEgg')
            .setDepth(11)
            .setScale(1.1),
          e = { x: tx, y: ty, t: 4, o, live: 0, hp: 1 };
        m.eggs.push(e);
        const st = { k: 0 },
          x0 = m.x,
          y0 = m.y + 24,
          h = 50 + d * 0.25;
        for (let j = 0; j < 3; j++) {
          const b = this.add.circle(x0 + (Math.random() - 0.5) * 20, y0, 2, 0xbff0ff, 0.8).setDepth(12);
          this.tweens.add({ targets: b, y: y0 - 12, alpha: 0, duration: 250, onComplete: () => b.destroy() });
        }
        this.tweens.add({
          targets: st,
          k: 1,
          duration: 520 + d * 0.9,
          ease: 'Sine.out',
          onUpdate: () => {
            o.setPosition(
              x0 + (tx - x0) * st.k,
              y0 + (ty - y0) * st.k - Math.sin(st.k * Math.PI) * h
            ).setRotation(st.k * 9);
          },
          onComplete: () => {
            o.setRotation(0);
            e.live = 1;
            this.gdkDust(tx, ty, 4);
          }
        });
      });
  }
  // 새끼 게 이동: 플레이어 쪽 + 수정 기둥을 비켜 돌아감
  gdkKidStep(m, k, p, v) {
    let dx = p.x - k.x,
      dy = p.y - k.y;
    const d = Math.hypot(dx, dy) || 1;
    dx /= d;
    dy /= d;
    for (const q of m.pt) {
      if (!q.on) continue;
      const qx = k.x - q.x,
        qy = k.y - q.y,
        qd = Math.hypot(qx, qy) || 1;
      if (qd < 56) {
        const w = ((56 - qd) / 56) * 2.2,
          sx = -dy,
          sy = dx,
          sd = qx * sx + qy * sy >= 0 ? 1 : -1;
        dx += (qx / qd) * w * 0.6 + sx * sd * w;
        dy += (qy / qd) * w * 0.6 + sy * sd * w;
      }
    }
    const l = Math.hypot(dx, dy) || 1;
    k.x += (dx / l) * v + (Math.random() - 0.5) * 1.2;
    k.y += (dy / l) * v * 0.85;
    for (const q of m.pt) {
      if (!q.on) continue;
      const qx = k.x - q.x,
        qy = k.y - q.y,
        qd = Math.hypot(qx, qy);
      if (qd < 24 && qd > 0.01) {
        k.x = q.x + (qx / qd) * 24;
        k.y = q.y + (qy / qd) * 24;
      }
    }
    return d;
  }
  // 돌진에 깔린 새끼 게: 뒤집히며 빙글 돌다 부스러짐
  gdkKidDie(k) {
    k.dead = 1;
    const o = k.o;
    o.setFlipY(true).setTintFill(0xdff4ff);
    this.time.delayedCall(70, () => {
      if (o.active) o.setTint(0x8ab0e0);
    });
    this.tweens.add({
      targets: o,
      y: o.y - 14,
      angle: (Math.random() < 0.5 ? -1 : 1) * 220,
      duration: 260,
      ease: 'Quad.out',
      onComplete: () =>
        this.tweens.add({
          targets: o,
          y: o.y + 18,
          alpha: 0,
          scale: 0.08,
          duration: 300,
          ease: 'Quad.in',
          onComplete: () => o.destroy()
        })
    });
    for (let i = 0; i < 6; i++) {
      const a = Math.random() * 6.283,
        b = this.add.triangle(k.x, k.y, 0, -2.5, 2, 1.5, -2, 1.5, 0xbff0ff).setDepth(12).setRotation(a);
      this.tweens.add({
        targets: b,
        x: k.x + Math.cos(a) * 16,
        y: k.y + Math.sin(a) * 12,
        alpha: 0,
        angle: 180,
        duration: 360,
        onComplete: () => b.destroy()
      });
    }
  }
  // ===== v103: 떨어지는 종유석 그림 — 천장 바위 뿌리 · 마디진 바위 원뿔 · 옆에 박힌 수정 · 끝은 날카로운 수정 =====
  gdkStlTex() {
    if (this.textures.exists('gdkStl')) return;
    tex(this, 'gdkStl', 20, 50, 2, x => {
      const H = 50;
      for (let y = 0; y < H; y++) {
        const t = y / (H - 1),
          c = 10 + Math.sin(y * 0.21) * 0.6,
          w = Math.max(0.6, 9.4 * Math.pow(1 - t, 0.8) + Math.sin(y * 0.95) * 0.7 * (1 - t)),
          band = y % 7 == 3 && t < 0.72;
        for (let X = 0; X < 20; X++) {
          const u = (X + 0.5 - c) / w;
          if (Math.abs(u) > 1) continue;
          let col;
          if (t > 0.72) {
            col = Math.abs(u) > 0.78 ? '#2a4a8a' : u < -0.25 ? '#e8f8ff' : u > 0.35 ? '#4a8ad0' : '#9fd8ff';
          } else {
            col = Math.abs(u) > 0.85 ? '#1a1428' : u < -0.45 ? '#8a80aa' : u > 0.4 ? '#2e2846' : '#5a5078';
            if (band && Math.abs(u) < 0.85) col = u > 0.4 ? '#221d36' : '#463e62';
            if (y < 4) col = Math.abs(u) > 0.85 ? '#1a1428' : '#3a3352';
          }
          x.fillStyle = col;
          x.fillRect(X, y, 1, 1);
        }
      }
      const sh = (a, b, s, d) => {
        for (let i = 0; i < s; i++) {
          x.fillStyle = i == 0 ? '#e8f8ff' : '#9fd8ff';
          x.fillRect(a + d * i, b - i, 1, 1);
          x.fillStyle = '#4a8ad0';
          x.fillRect(a + d * i, b - i + 1, 1, 1);
        }
      };
      sh(4, 16, 3, -1);
      sh(15, 23, 3, 1);
      sh(6, 31, 2, -1);
      x.fillStyle = '#ffffff';
      x.fillRect(9, 47, 1, 2);
    });
  }
  // ===== v104 =====
  // 종유석 크기 셋: 작은(0.7) · 중간(1) · 큰(1.4) — 크기에 따라 낙하 범위(반지름 17/24/34) · 피해 · 예고 시간 · 그림 크기가 다름
  gdkDrop(m, D, i) {
    const p = this.pl,
      lead = i % 3 == 0;
    let x,
      y,
      k = 0;
    do {
      x = lead ? p.x + p.body.velocity.x * 0.5 + (Math.random() - 0.5) * 30 : 80 + Math.random() * 640;
      y = lead ? p.y + p.body.velocity.y * 0.5 + (Math.random() - 0.5) * 20 : 90 + Math.random() * 210;
      k++;
    } while (k < 8 && m.pt.some(q => q.on && Math.hypot(q.x - x, q.y - y) < 52));
    x = Phaser.Math.Clamp(x, 70, 730);
    y = Phaser.Math.Clamp(y, 80, 300);
    const r = Math.random(),
      sz = lead ? 1 : r < 0.4 ? 0.7 : r < 0.75 ? 1 : 1.4,
      t = 0.75 + 0.18 * sz,
      R = Math.round(24 * sz);
    this.telAdd({
      k: 'c',
      x,
      y,
      r: R,
      sy: 0.8,
      t,
      dmg: D(Math.round(18 * (0.6 + 0.4 * sz))),
      src: '떨어지는 종유석',
      m,
      fx: 0,
      on: () => this.gdkStal(m, x, y, sz)
    });
    const sh = this.add
        .ellipse(x, y, R * 2.1, R * 1.7, 0x000000, 1)
        .setDepth(1.54)
        .setAlpha(0.18)
        .setScale(0.3),
      rim = this.add
        .ellipse(x, y, R * 2.1, R * 1.7)
        .setStrokeStyle(1.5, 0xe8e0ff, 0.6)
        .setDepth(1.545)
        .setScale(0.3);
    this.gdkStlTex();
    const H = 100 * 0.9 * sz,
      o = this.add
        .image(x, y - 260, 'gdkStl')
        .setOrigin(0.5, 1)
        .setScale(0.9 * sz)
        .setTint(0x3a3058)
        .setDepth(13)
        .setAlpha(0),
      tr = this.add.graphics().setDepth(12.9),
      st = { k: 0 };
    this.tweens.add({ targets: o, alpha: 1, duration: 220 });
    this.tweens.add({
      targets: st,
      k: 1,
      duration: t * 1000,
      ease: 'Quad.in',
      onUpdate: () => {
        const q = st.k;
        o.setY(y - 260 + 250 * q);
        sh.setScale(0.3 + 0.7 * q).setAlpha(0.18 + 0.6 * q);
        rim.setScale(0.3 + 0.7 * q).setAlpha(0.6 * (1 - q * 0.5));
        const c = Phaser.Display.Color.Interpolate.ColorWithColor(
          { r: 58, g: 48, b: 88 },
          { r: 255, g: 255, b: 255 },
          1,
          q
        );
        o.setTint(Phaser.Display.Color.GetColor(c.r, c.g, c.b));
        tr.clear();
        if (q > 0.15) {
          tr.lineStyle(2, 0xe8e0ff, 0.25 + 0.35 * q);
          for (const dx of [-6, 0, 6])
            tr.lineBetween(x + dx * sz, o.y - H - 8 - 60 * q, x + dx * sz, o.y - H - 8);
        }
      },
      onComplete: () => {
        o.destroy();
        tr.destroy();
        this.tweens.add({
          targets: [sh, rim],
          alpha: 0,
          duration: 180,
          onComplete: () => {
            sh.destroy();
            rim.destroy();
          }
        });
      }
    });
  }
  // 떨어짐: 흔들림은 큰 종유석만 아주 약하게 · 작은 것은 부서져 흩어지고(기둥 없음) · 중간·큰 것은 크기만큼 임시 기둥
  gdkStal(m, x, y, sz) {
    if (!m.on) return;
    sz = sz || 1;
    this.gdkDust(x, y, Math.round(6 * sz));
    if (sz >= 1.3) this.cameras.main.shake(70, 0.0016);
    const p = this.pl;
    for (let i = 0; i < Math.round(6 * sz); i++) {
      const a = Math.random() * 6.283,
        b = this.add
          .rectangle(x, y, 3, 6, i % 3 ? 0xd8d0f0 : 0x9fd8ff)
          .setRotation(a)
          .setDepth(12);
      this.tweens.add({
        targets: b,
        x: x + Math.cos(a) * 26 * sz,
        y: y + Math.sin(a) * 16 * sz,
        alpha: 0,
        angle: 160,
        duration: 380,
        onComplete: () => b.destroy()
      });
    }
    if (
      sz >= 1 &&
      Math.hypot(p.x - x, p.y - y) > 34 * sz &&
      !m.pt.some(q => q.on && Math.hypot(q.x - x, q.y - y) < 52)
    ) {
      const T = m.pt.filter(q => q.tmp && q.on && !q.dead);
      if (T.length >= 5) {
        const q0 = T[0];
        q0.dead = 1;
        q0.on = 0;
        const oo = q0.o;
        this.tweens.add({
          targets: oo,
          alpha: 0,
          scaleY: 0.15,
          duration: 300,
          onComplete: () => oo.destroy()
        });
      }
      const s0 = 0.8 * Math.min(1.2, sz),
        o = this.add
          .image(x, y + 14, this.artPillarKey(0))
          .setOrigin(0.5, 0.86)
          .setDepth(8.4)
          .setTintFill(0xffffff)
          .setScale(s0, 0.2);
      this.tweens.add({
        targets: o,
        scaleY: s0,
        duration: 220,
        ease: 'Back.out',
        onComplete: () => o.clearTint()
      });
      m.pt.push({ x, y, hp: 1, on: 1, rt: 0, tmp: 1, life: 1e9, o });
    }
  }
  // 2페이즈: 등의 정동이 뜯겨 나가며 산산조각 (굴리기·불러들여 던지기 없음)
  gdkGeoBreak(m) {
    const x = m.x,
      y = m.y - 40,
      o = this.add.image(x, y + 6, 'gdkG').setDepth(9.4);
    this.tweens.add({
      targets: o,
      y: y - 26,
      scale: 1.15,
      duration: 220,
      ease: 'Quad.out',
      onComplete: () => {
        o.destroy();
        const f = this.add.circle(x, y - 26, 26, 0xffffff, 0.8).setDepth(13);
        this.tweens.add({ targets: f, scale: 2, alpha: 0, duration: 240, onComplete: () => f.destroy() });
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * 6.283 + Math.random() * 0.3,
            d = 50 + Math.random() * 80,
            b = this.add
              .rectangle(
                x,
                y - 26,
                4 + Math.random() * 4,
                3 + Math.random() * 3,
                [0xffd080, 0xc8a0ff, 0x9fd8ff, 0x8a6a4a][i % 4]
              )
              .setRotation(a)
              .setDepth(13);
          this.tweens.add({
            targets: b,
            x: x + Math.cos(a) * d,
            y: y - 26 + Math.sin(a) * d * 0.7 + 30,
            angle: 300,
            alpha: 0,
            duration: 520 + Math.random() * 200,
            ease: 'Quad.out',
            onComplete: () => b.destroy()
          });
        }
      }
    });
  }
  // ===== v105 정동 집게왕 2페이즈: 정동 지뢰(수정 꽃) =====
  // 2페이즈 공격 순서 끝(돌진 바로 앞)에 '심기': 집게를 들었다 내려치면 봉오리 3개(집게왕과 나 사이 1 + 내 양옆 2)가 솟음.
  // 봉오리는 3.2초 뒤 꽃이 피며 십자(가로 240 · 세로 200)로 가시가 터짐(마지막 1초는 붉은 십자 예고). 돌진하던 집게왕이 봉오리를 밟으면 그 자리에서 터지고 집게왕이 맞아 휘청(최대 체력 4% · 1.1초).
  gdkBudTex() {
    if (this.textures.exists('gdkBud')) return;
    tex(this, 'gdkBud', 16, 16, 2, x => {
      x.fillStyle = '#3a2f4a';
      x.fillRect(3, 13, 10, 3);
      x.fillStyle = '#5a4a6a';
      x.fillRect(4, 12, 8, 2);
      const sh = (a, b, w, h, c1, c2) => {
        for (let i = 0; i < h; i++) {
          const ww = Math.max(1, Math.round(w * (1 - i / h)));
          x.fillStyle = i < h * 0.3 ? '#ffffff' : c1;
          x.fillRect(a - Math.floor(ww / 2), b - i, ww, 1);
          x.fillStyle = c2;
          x.fillRect(a + Math.ceil(ww / 2) - 1, b - i, 1, 1);
        }
      };
      sh(5, 12, 3, 7, '#c8a0ff', '#7a4ac0');
      sh(11, 12, 3, 6, '#c8a0ff', '#7a4ac0');
      sh(8, 12, 4, 11, '#e0c8ff', '#8a5ad0');
    });
  }
  // 정동 집게왕: 수정 싹 심기
  gdkPlantGo(m, D) {
    const p = this.pl,
      ux = p.x - m.x,
      uy = p.y - m.y,
      L = Math.hypot(ux, uy) || 1,
      nx = -uy / L,
      ny = ux / L,
      ok = (x, y) =>
        !m.pt.some(q => q.on && Math.hypot(q.x - x, q.y - y) < 46) &&
        !(m.bd || []).some(b => Math.hypot(b.x - x, b.y - y) < 60);
    const S = [
      [m.x + ux * 0.6, m.y + uy * 0.6],
      [p.x + nx * 80, p.y + ny * 60],
      [p.x - nx * 80, p.y - ny * 60]
    ];
    m.bd = m.bd || [];
    this.gdkBudTex();
    this.gdkDust(m.x, m.y + 40, 8);
    this.cameras.main.shake(120, 0.003);
    for (let [x, y] of S) {
      x = Phaser.Math.Clamp(x, 80, 720);
      y = Phaser.Math.Clamp(y, 90, 295);
      if (!ok(x, y) || m.bd.filter(b => !b.done).length >= 5) continue;
      const o = this.add.image(x, y, 'gdkBud').setOrigin(0.5, 0.9).setDepth(8.6).setScale(0.2);
      this.dec.push(o);
      this.gdkDust(x, y, 4);
      const b = { x, y, t: 0, T: 3.2, o, tl: null, done: 0 };
      m.bd.push(b);
    }
  }
  // 정동 집게왕: 싹 터짐 연출
  gdkBudFx(b) {
    const x = b.x,
      y = b.y;
    b.o.destroy();
    const f = this.add.circle(x, y - 8, 14, 0xffffff, 0.85).setDepth(12);
    this.tweens.add({ targets: f, scale: 2, alpha: 0, duration: 200, onComplete: () => f.destroy() });
    for (const [dx, dy, L] of [
      [1, 0, 120],
      [-1, 0, 120],
      [0, 1, 100],
      [0, -1, 100]
    ])
      for (let i = 1; i <= 5; i++) {
        const sx = x + (dx * L * i) / 5,
          sy = y + (dy * L * i) / 5,
          s = this.add
            .image(sx, sy + 6, 'gdkBud')
            .setOrigin(0.5, 0.9)
            .setDepth(8.7)
            .setScale(0.15)
            .setTint(0xe0c8ff);
        this.tweens.add({
          targets: s,
          scale: 0.85,
          duration: 90,
          delay: i * 35,
          ease: 'Back.out',
          onComplete: () =>
            this.tweens.add({
              targets: s,
              alpha: 0,
              scale: 0.5,
              duration: 260,
              delay: 120,
              onComplete: () => s.destroy()
            })
        });
      }
  }
  // 정동 집게왕: 수정 싹 자라기·터짐
  gdkBudU(m, dt, D) {
    if (!m.bd || !m.bd.length) return;
    const p = this.pl,
      now = this.time.now;
    for (const b of m.bd) {
      if (b.done) continue;
      b.t += dt;
      const k = Math.min(1, b.t / 1.1);
      b.o.setScale(0.25 + 0.75 * k);
      if (b.t > b.T - 1) {
        b.o.setTint(Math.floor(now / 90) % 2 ? 0xffffff : 0xffd0f0);
      }
      if (!b.tl && b.t >= b.T - 1) {
        const q1 = this.telAdd({
            k: 'l',
            x: Phaser.Math.Clamp(b.x - 120, 50, 750),
            y: b.y,
            x2: Phaser.Math.Clamp(b.x + 120, 50, 750),
            y2: b.y,
            w: 22,
            t: 1,
            dmg: D(16),
            src: '정동 지뢰',
            m,
            fx: 0,
            bud: 1,
            on: () => {
              if (!b.done) {
                b.done = 1;
                this.gdkBudFx(b);
              }
            }
          }),
          q2 = this.telAdd({
            k: 'l',
            x: b.x,
            y: Phaser.Math.Clamp(b.y - 100, 55, 305),
            x2: b.x,
            y2: Phaser.Math.Clamp(b.y + 100, 55, 305),
            w: 22,
            t: 1,
            dmg: D(16),
            src: '정동 지뢰',
            m,
            fx: 0,
            bud: 1
          });
        b.tl = [q1, q2];
      }
      // 돌진하던 집게왕이 밟으면 그 자리에서 터지고 스스로 맞음
      if (m.st == 'ch' && Math.hypot(b.x - m.x, b.y - (m.y + 30)) < 60) {
        b.done = 1;
        if (b.tl) this.tel = this.tel.filter(q => !b.tl.includes(q));
        const H = { k: 'l', x: b.x - 120, y: b.y, x2: b.x + 120, y2: b.y, w: 22 },
          V = { k: 'l', x: b.x, y: b.y - 100, x2: b.x, y2: b.y + 100, w: 22 };
        if (this.telIn(H, p.x, p.y) || this.telIn(V, p.x, p.y)) this.hurt(D(16), '정동 지뢰', m);
        this.gdkBudFx(b);
        if (!m.on) return;
        this.dmgM(m, m.mh * 0.04, 1);
        if (!m.on) return;
        m.st = 'stag';
        m.tm = 1.1;
        m.rep = 0;
        this.cameras.main.shake(160, 0.004);
        this.dtx(m.x, m.y - 70, '지뢰를 밟았다!', '#ffe066');
      }
    }
    m.bd = m.bd.filter(b => !b.done);
  }
  // ===== v110 정동 집게왕 =====
  // 돌진이 수정 기둥을 부수며 지나감 → 부서진 기둥에서 파편 2개 (원래 기둥은 18초 뒤 다시 자람, 종유석 기둥은 사라짐)
  gdkSmash(m, q) {
    if (!q.on) return;
    q.on = 0;
    q.rt = 18;
    if (q.tmp) {
      q.dead = 1;
      const o = q.o;
      this.tweens.add({ targets: o, alpha: 0, scaleY: 0.1, duration: 200, onComplete: () => o.destroy() });
    } else q.o.setVisible(false);
    this.gdkDust(q.x, q.y, 10);
    this.cameras.main.shake(90, 0.004);
    const f = this.add.circle(q.x, q.y - 20, 22, 0xffffff, 0.7).setDepth(12);
    this.tweens.add({ targets: f, scale: 1.8, alpha: 0, duration: 200, onComplete: () => f.destroy() });
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * 6.283,
        d = 40 + Math.random() * 50,
        o = this.add
          .rectangle(
            q.x,
            q.y - 20,
            3 + Math.random() * 3,
            6 + Math.random() * 5,
            [0x9fd8ff, 0xdff4ff, 0xb07aff][i % 3]
          )
          .setRotation(a)
          .setDepth(12);
      this.tweens.add({
        targets: o,
        x: q.x + Math.cos(a) * d + m.cdx * 30,
        y: q.y - 20 + Math.sin(a) * d * 0.7 + m.cdy * 20 + 16,
        angle: 260,
        alpha: 0,
        duration: 420 + Math.random() * 200,
        ease: 'Quad.out',
        onComplete: () => o.destroy()
      });
    }
    if (!q.tmp || Math.random() < STLP) this.gdkShardFly(q.x, q.y, 2);
  }
  // 플레이어의 수정 방패에 몸 공격이 막히면 기절 (3.5초 안에는 다시 안 걸림)
  gdkStunB(m) {
    const now = this.time.now;
    if (
      m.air ||
      m.st == 'stun' ||
      m.st == 'rip' ||
      m.st == 'cl' ||
      m.st == 'ceil' ||
      m.st == 'dropW' ||
      m.st == 'clW' ||
      m.sbc > now
    )
      return;
    m.sbc = now + 3500;
    m.st = 'stun';
    m.tm = (m.ph == 2 ? 2.4 : 3) * GDK_STUNM;
    m.rep = 0;
    this.tel = this.tel.filter(q => q.m !== m);
    this.cameras.main.shake(160, 0.004);
    this.gdkDust(m.x, m.y + 30, 10);
    this.dtx(m.x, m.y - 70, '수정에 막혔다 — 기절! 지금 물 것', '#ffe066');
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * 6.283,
        o = this.add
          .rectangle(m.x, m.y, 3, 7, i % 2 ? 0x9fd8ff : 0xdff4ff)
          .setRotation(a)
          .setDepth(12);
      this.tweens.add({
        targets: o,
        x: m.x + Math.cos(a) * 60,
        y: m.y + Math.sin(a) * 40,
        angle: 200,
        alpha: 0,
        duration: 500,
        onComplete: () => o.destroy()
      });
    }
  }
  // 2페이즈: 큰 집게 휘두르기 — 집게를 높이 들고(0.85초) 넓은 부채꼴(반지름 250 · 약 130°)을 크게 휩쓴다
  gdkSweep(m, D, en) {
    const p = this.pl,
      a = Math.atan2(p.y - m.y, p.x - m.x);
    m.st = 'swW';
    m.tm = 0.85 * en;
    m.swa = a;
    this.telAdd({
      k: 's',
      x: m.x,
      y: m.y,
      r: 250,
      a,
      h: 1.15,
      t: m.tm,
      dmg: D(24),
      src: '큰 집게 휘두르기',
      m,
      on: () => this.gdkSweepFx(m, a)
    });
  }
  // 정동 집게왕: 쓸기 연출
  gdkSweepFx(m, a) {
    const sd = Math.random() < 0.5 ? 1 : -1,
      D = Phaser.Math.RadToDeg,
      a0 = a - sd * 1.15,
      st = { k: 0 };
    this.cameras.main.shake(140, 0.005);
    const A = [0, 1, 2, 3].map(j => {
      const o = this.add
        .arc(m.x, m.y, 150 + j * 26, D(a0), D(a0), sd < 0)
        .setStrokeStyle(13 - j * 3, j < 2 ? 0xffffff : 0xbfe0ff, 1 - j * 0.15)
        .setDepth(12.3);
      o.closePath = false;
      o.isFilled = false;
      return o;
    });
    this.tweens.add({
      targets: st,
      k: 1,
      duration: 260,
      ease: 'Quad.out',
      onUpdate: () => {
        const e = D(a0 + sd * 2.3 * st.k);
        A.forEach(o => o.setEndAngle(e));
      },
      onComplete: () =>
        this.tweens.add({
          targets: A,
          alpha: 0,
          duration: 300,
          onComplete: () => A.forEach(o => o.destroy())
        })
    });
    for (let i = 0; i < 10; i++) {
      const an = a - 1.15 + (2.3 * i) / 9,
        r = 170 + Math.random() * 70;
      this.time.delayedCall(i * 20, () =>
        this.gdkDust(m.x + Math.cos(an) * r, m.y + Math.sin(an) * r * 0.8, 2)
      );
    }
  }
  // ===== v112 정동 집게왕: 확실하게 무는 씹기 =====
  // 입을 천천히 크게 벌림(예고 0.7초, 앞쪽 붉은 부채꼴) → 콱 닫힘(0.06초) + 흰 번쩍 + 부스러기 + 짧은 흔들림 → 0.25초 문 채로 → 한 번 더 우물우물 → 끝
  gdkSnap(m, D) {
    const p = this.pl,
      a = Math.atan2(p.y - m.y, p.x - m.x),
      T = 0.7;
    m.st = 'snap';
    m.tm = T + 0.65;
    this.telAdd({
      k: 's',
      x: m.x,
      y: m.y,
      r: 98,
      a,
      h: 0.62,
      t: T,
      dmg: D(12),
      src: '집게왕의 씹기',
      m,
      on: () => this.gdkBiteHit(m, a)
    });
    this.gdkBiteFx(m, a, T);
  }
  // 정동 집게왕: 집게 물기 연출
  gdkBiteFx(m, a, T) {
    const mx = m.x + Math.cos(a) * 34,
      my = m.y - 44 + Math.sin(a) * 22,
      g = this.add.graphics().setDepth(12.4),
      c = Math.cos(a),
      s = Math.sin(a),
      nx = -s,
      ny = c,
      st = { t: 0 },
      TT = T + 0.65;
    const jaw = (op, lean, al) => {
      g.clear();
      for (const sg of [-1, 1]) {
        const bx = mx + nx * sg * op + c * lean,
          by = my + ny * sg * op + s * lean,
          P = [
            [-16, 0],
            [-7, -6 * sg],
            [11, -5 * sg],
            [21, 2 * sg],
            [7, 4 * sg],
            [-7, 5 * sg]
          ].map(([u, v]) => ({ x: bx + c * u + nx * v, y: by + s * u + ny * v }));
        g.fillStyle(0x1a1030, al).fillPoints(
          P.map(q => ({ x: q.x + 1.5, y: q.y + 1.5 })),
          true
        );
        g.fillStyle(0xd8d0f0, al).fillPoints(P, true);
        g.lineStyle(1.5, 0x6a5a90, al).strokePoints(P, true);
        for (let i = 0; i < 4; i++) {
          const u = -8 + i * 7,
            tx = bx + c * u - nx * sg * 5,
            ty = by + s * u - ny * sg * 5;
          g.fillStyle(0xffffff, al).fillTriangle(
            tx - c * 2.4,
            ty - s * 2.4,
            tx + c * 2.4,
            ty + s * 2.4,
            tx - nx * sg * 7,
            ty - ny * sg * 7
          );
        }
      }
    };
    this.tweens.add({
      targets: st,
      t: TT,
      duration: TT * 1000,
      onUpdate: () => {
        const t = st.t;
        let op,
          lean = 0,
          al = 1;
        if (t < T) {
          const k = t / T;
          op = 4 + 20 * Math.pow(k, 0.7);
          lean = -6 * k + Math.sin(t * 40) * k * 1.2;
        } // 천천히 크게 벌림 · 뒤로 젖힘 · 떨림
        else if (t < T + 0.06) {
          op = 24 * (1 - (t - T) / 0.06) + 1;
          lean = 10;
        } // 콱
        else if (t < T + 0.31) {
          op = 1;
          lean = 10 - ((t - T - 0.06) / 0.25) * 4;
        } // 문 채로
        else if (t < T + 0.55) {
          const k = (t - T - 0.31) / 0.24;
          op = 1 + 8 * Math.sin(k * Math.PI);
          lean = 6;
        } // 한 번 더 우물
        else {
          op = 1;
          lean = 6;
          al = 1 - (t - T - 0.55) / 0.1;
        }
        jaw(op, lean, Math.max(0, al));
      },
      onComplete: () => g.destroy()
    });
  }
  // 정동 집게왕: 집게 물기 명중
  gdkBiteHit(m, a) {
    const mx = m.x + Math.cos(a) * 44,
      my = m.y - 40 + Math.sin(a) * 26;
    this.cameras.main.shake(90, 0.004);
    const f = this.add.circle(mx, my, 16, 0xffffff, 0.85).setDepth(12.5);
    this.tweens.add({ targets: f, scale: 1.9, alpha: 0, duration: 180, onComplete: () => f.destroy() });
    for (let i = 0; i < 9; i++) {
      const an = a + (Math.random() - 0.5) * 1.8,
        b = this.add.rectangle(mx, my, 3, 3, i % 2 ? 0xc8b8a0 : 0x9fd8ff).setDepth(12.5);
      this.tweens.add({
        targets: b,
        x: mx + Math.cos(an) * (20 + Math.random() * 20),
        y: my + Math.sin(an) * (16 + Math.random() * 14) + 10,
        alpha: 0,
        duration: 360,
        onComplete: () => b.destroy()
      });
    }
  }

