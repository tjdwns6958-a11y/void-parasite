// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 엔딩 연출·퀘스트 창·경험치 막대
  // ===== 엔딩: 공허에 차원이 열린다 (v37) =====
  // 금이 번지고 → 세로로 찢어진 틈이 열리며 → 바깥의 빛·별이 쏟아지고 → 부서진 공허 조각이 빨려 든다
  dimOpen(sub) {
    if (this.dimS || this.over) return;
    const cx = 400,
      cy = 168,
      cam = this.cameras.main,
      R = () => Math.random();
    const g = this.add.graphics().setDepth(150),
      gl = this.add.graphics().setDepth(151).setBlendMode(Phaser.BlendModes.ADD),
      vg = this.add.graphics().setDepth(149);
    const cr = [],
      branch = (x, y, a, len, dp, t0) => {
        const pts = [[x, y]];
        let L = 0;
        while (L < len) {
          const st = 9 + R() * 14;
          a += (R() - 0.5) * 1.1;
          x += Math.cos(a) * st;
          y += Math.sin(a) * st * 0.78;
          L += st;
          pts.push([x, y, L]);
          if (dp < 2 && R() < 0.11)
            branch(x, y, a + (R() < 0.5 ? 1 : -1) * (0.5 + R() * 0.7), len * 0.45, dp + 1, t0 + L / 380);
        }
        cr.push({ pts, t0, w: Math.max(1, 2.6 - dp * 0.8) });
      };
    for (let i = 0; i < 7; i++) branch(cx, cy, (i / 8) * 6.283 + R() * 0.5, 240 + R() * 200, 0, i * 0.05);
    const sh = [];
    for (let i = 0; i < 30; i++) {
      const a = R() * 6.283,
        r = 140 + R() * 320;
      sh.push({
        x: cx + Math.cos(a) * r,
        y: cy + Math.sin(a) * r * 0.62,
        a: R() * 6.283,
        s: 5 + R() * 12,
        va: (R() - 0.5) * 5,
        t0: 2.9 + R() * 2.2,
        v: 0,
        c: R() < 0.5 ? 0x2a1a40 : 0x3d2660
      });
    }
    const st = [];
    for (let i = 0; i < 120; i++)
      st.push({
        a: R() * 6.283,
        r: R(),
        v: 0.18 + R() * 0.5,
        c: R() < 0.25 ? 0xffe6b0 : R() < 0.5 ? 0xcfe8ff : 0xffffff
      });
    const ray = [];
    for (let i = 0; i < 12; i++)
      ray.push({ a: (i / 12) * 6.283 + R() * 0.3, w: 0.04 + R() * 0.05, l: 300 + R() * 240 });
    const S = (this.dimS = { g, gl, vg, cx, cy, cr, sh, st, ray, t: 0 });
    const ease = k => (k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k)),
      OPEN0 = 2.7,
      OPEN1 = 5.2;
    // 틈 모양(세로로 긴 눈꼴): 높이 H, 폭 W
    const eye = (H, W, n) => {
      const P = [];
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI;
        P.push({ x: cx + Math.sin(a) * W * (i <= n ? 1 : 0), y: cy - Math.cos(a) * H });
      }
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI;
        P.push({ x: cx - Math.sin(a) * W, y: cy + Math.cos(a) * H });
      }
      return P;
    };
    const inEye = (x, y, H, W) => {
      if (H < 1) return false;
      const v = (y - cy) / H;
      if (Math.abs(v) > 1) return false;
      return Math.abs(x - cx) < W * Math.sqrt(1 - v * v);
    };
    S.draw = (t, dt) => {
      g.clear();
      gl.clear();
      vg.clear();
      const now = this.time.now / 1000;
      // 어두워지는 가장자리
      const dk = Math.min(0.55, t * 0.18);
      vg.fillStyle(0x05020c, dk * 0.6).fillRect(0, 0, 800, 360);
      // 금
      for (const c of cr) {
        const vis = (t - 0.5 - c.t0) * 420;
        if (vis <= 0) continue;
        const op = t < OPEN1 ? 1 : Math.max(0.25, 1 - (t - OPEN1) * 0.5);
        let prev = c.pts[0];
        for (let i = 1; i < c.pts.length; i++) {
          const q = c.pts[i];
          if (q[2] > vis) break;
          gl.lineStyle(c.w + 5, 0x9a5cff, 0.18 * op).lineBetween(prev[0], prev[1], q[0], q[1]);
          g.lineStyle(c.w, 0xf4ecff, 0.9 * op).lineBetween(prev[0], prev[1], q[0], q[1]);
          prev = q;
        }
      }
      // 틈
      const k = ease((t - OPEN0) / (OPEN1 - OPEN0)),
        pul = 1 + 0.03 * Math.sin(now * 3),
        H = (14 + 216 * k) * pul,
        W = (3 + 92 * k) * pul;
      if (t > OPEN0 - 0.4) {
        for (const r of ray) {
          const ra = r.a + now * 0.05,
            l = r.l * k,
            a1 = ra - r.w,
            a2 = ra + r.w;
          gl.fillStyle(0xfff0d0, 0.09 * k).fillTriangle(
            cx,
            cy,
            cx + Math.cos(a1) * l,
            cy + Math.sin(a1) * l * 0.7,
            cx + Math.cos(a2) * l,
            cy + Math.sin(a2) * l * 0.7
          );
        }
        const lay = [
          [1.22, 0x7a3cff, 0.35],
          [1.1, 0xc89bff, 0.55],
          [1.0, 0xfff4e0, 1],
          [0.9, 0xd8e8ff, 1],
          [0.78, 0x9cc2f2, 1],
          [0.6, 0x6f9fe0, 1],
          [0.4, 0x88b4ee, 1],
          [0.18, 0xfff2d8, 0.9]
        ];
        for (const [f, col, al] of lay) {
          g.fillStyle(col, al).fillPoints(eye(H * f, W * f, 22), true);
        }
        // 바깥의 별이 쏟아져 나온다
        for (const s of st) {
          s.r += s.v * dt * (0.4 + k);
          if (s.r > 1) {
            s.r = 0;
            s.a = R() * 6.283;
          }
          const rr = s.r * s.r,
            x = cx + Math.cos(s.a) * W * 1.6 * rr,
            y = cy + Math.sin(s.a) * H * 1.05 * rr;
          if (inEye(x, y, H * 0.9, W * 0.9)) {
            g.fillStyle(s.c, 1).fillRect(x - 1, y - 1, 2, 2);
          } else if (k > 0.6 && rr < 1.6) {
            gl.fillStyle(s.c, 0.5 * (1 - rr / 1.6)).fillRect(x - 1, y - 1, 2, 2);
          }
        }
        gl.lineStyle(3, 0xffe6b0, 0.5 + 0.3 * Math.sin(now * 9)).strokePoints(eye(H, W, 22), true, true);
        gl.lineStyle(10, 0xb07aff, 0.16).strokePoints(eye(H * 1.06, W * 1.12, 22), true, true);
      }
      // 부서진 공허 조각이 빨려 든다
      for (const q of sh) {
        if (t < q.t0) continue;
        const dx = cx - q.x,
          dy = cy - q.y,
          d = Math.hypot(dx, dy) || 1;
        q.v += dt * (120 + 300 * k);
        q.x += (dx / d) * q.v * dt;
        q.y += (dy / d) * q.v * dt;
        q.a += q.va * dt;
        const sc = Math.min(1, d / 90);
        if (d < 10 || sc <= 0.05) continue;
        const s2 = q.s * sc,
          ca = Math.cos(q.a),
          sa = Math.sin(q.a);
        const P = [
          [1, 0],
          [-0.6, 0.8],
          [-0.5, -0.9]
        ].map(([u, v]) => ({ x: q.x + (u * ca - v * sa) * s2, y: q.y + (u * sa + v * ca) * s2 }));
        g.fillStyle(q.c, 0.95 * sc).fillPoints(P, true);
        g.lineStyle(1, 0xc8a8ff, 0.8 * sc).strokePoints(P, true, true);
      }
    };
    // 남은 먹이·무리 점도 틈으로
    const food = (this.cur.food || []).filter(f => f.on && f.spr);
    this.cineStart(
      6.8,
      (t, dt) => {
        S.t = t;
        S.draw(t, dt || 0.016);
        const p = this.pl;
        this.ang = Math.atan2(cy - p.y, cx - p.x);
        if (t > 0.4 && t < 0.45) cam.zoomTo(VZ * 1.12, 5200, 'Sine.easeInOut');
        for (const tt of [1.0, 1.7, 2.3, 2.75])
          if (Math.abs(t - tt) < 0.009) cam.shake(220, 0.004 + tt * 0.002);
        if (t > 3.2)
          for (const f of food) {
            if (!f.on || !f.spr) continue;
            const dx = cx - f.x,
              dy = cy - f.y,
              d = Math.hypot(dx, dy);
            if (d < 14) {
              f.spr.setVisible(false);
              continue;
            }
            f.x += (dx / d) * Math.min(d, (t - 3.2) * 70) * (dt || 0.016);
            f.y += (dy / d) * Math.min(d, (t - 3.2) * 70) * (dt || 0.016);
            f.spr.setPosition(f.x, f.y).setRotation(t * 4);
          }
        if (Math.abs(t - 5.25) < 0.009) {
          cam.flash(700, 255, 244, 224);
          cam.shake(400, 0.008);
        }
      },
      () => {
        cam.zoomTo(VZ * 1, 900, 'Sine.easeInOut');
        this.hudVis(false);
        this.ending(sub, 1);
        // 엔딩 화면 뒤에서도 틈이 계속 숨 쉰다
        let tt = 6.8;
        S.ev = this.time.addEvent({
          delay: 16,
          loop: true,
          callback: () => {
            tt += 0.016;
            if (!g.scene) {
              S.ev.remove();
              return;
            }
            S.draw(tt, 0.016);
          }
        });
      }
    );
  }
  // 전체 화면 버튼
  fsBtn(x, y, dp) {
    const lb = () => (vpFS.on() ? '전체 화면 끄기' : '⛶ 전체 화면');
    const b = this.add
      .text(
        x,
        y,
        lb(),
        ST({
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#ece6f7',
          backgroundColor: '#2a2342',
          padding: { x: 10, y: 6 }
        })
      )
      .setOrigin(1, 0)
      .setDepth(dp)
      .setInteractive();
    this.tapPad(b);
    b.on('pointerup', () => {
      const was = vpFS.on();
      if (vpFS.toggle()) {
        setTimeout(() => {
          if (b.scene) this.tapPad(b.setText(vpFS.on() ? '전체 화면 끄기' : '⛶ 전체 화면'));
        }, 400);
        if (!was)
          setTimeout(() => {
            if (b.scene && !vpFS.on()) this.fsMsg(b);
          }, 700);
      } else this.fsMsg(b);
    });
    return b;
  }
  // 전체 화면을 못 쓸 때 안내
  fsMsg(b) {
    if (b.msg && b.msg.scene) return;
    const t = this.add
      .text(
        782,
        b.y + b.height + 6,
        '이 화면에서는 전체 화면을 쓸 수 없어요\n링크를 크롬·사파리 같은 브라우저에서 열어 주세요\n(아이폰: 사파리 공유 → 홈 화면에 추가)',
        ST({
          fontSize: '12px',
          color: '#ffe9a8',
          backgroundColor: '#1a1428',
          padding: { x: 8, y: 6 },
          align: 'right',
          lineSpacing: 3
        })
      )
      .setOrigin(1, 0)
      .setDepth(b.depth + 1);
    b.msg = t;
    (this.pzo || this.treeO || []).push(t);
    setTimeout(() => {
      if (t.scene) t.destroy();
    }, 5000);
  }
  // ===== v42: 계통 퀘스트 창 (에너지 막대 밑) · 경험치 막대 (화면 맨 밑) =====
  lqInfo(k) {
    const t = this.lin[k],
      lk = this.nodeLock(k),
      c = t < 3 ? this.lcost(k) : 1,
      a = Math.max(0, this.lavail(k)),
      r = t >= 3 ? 1 : Math.min(1, a / c);
    let st = 'prog',
      tx = a + ' / ' + c;
    if (t >= 3) {
      st = 'done';
      tx = '완성';
    } else if (lk === '') {
      st = 'ready';
      tx = '탈피 가능!';
    } else if (lk.indexOf('한계') >= 0) {
      st = 'cap';
      tx = '한계';
    } else if (lk.indexOf('다른 계통') >= 0) {
      st = 'need';
      tx = '다른 계통 1단계 필요';
    }
    return { k, t, st, tx, r, a, c, next: t < 3 ? ND[k][t][0] : '', mat: LRS[k], nm: LN[k] };
  }
  // 퀘스트 알약 색
  lqCol(q) {
    return q.st == 'ready' ? 0x7be0a8 : q.st == 'done' ? 0xffe066 : q.st == 'cap' ? 0x6b6280 : LCN[q.k];
  }
  // 계통 아이콘 그리기
  lqIcon(g, k, x, y, s, col, al) {
    g.fillStyle(col, al);
    if (k == 'p') {
      g.fillTriangle(x - s, y - s * 0.55, x - s * 0.15, y - s * 0.55, x - s * 0.6, y + s * 0.8);
      g.fillTriangle(x + s * 0.15, y - s * 0.55, x + s, y - s * 0.55, x + s * 0.6, y + s * 0.8);
      g.fillRect(x - s, y - s * 0.8, s * 2, s * 0.35);
    } else if (k == 'c') {
      const P = [];
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * 6.283 + Math.PI / 6;
        P.push({ x: x + Math.cos(a) * s, y: y + Math.sin(a) * s });
      }
      g.fillPoints(P, true);
      g.fillStyle(0x0d0818, al * 0.55).fillPoints(
        P.map(p => ({ x: x + (p.x - x) * 0.45, y: y + (p.y - y) * 0.45 })),
        true
      );
    } else {
      g.fillEllipse(x, y, s * 2.3, s * 1.25);
      g.fillStyle(0x0d0818, al).fillCircle(x, y, s * 0.42);
      g.fillStyle(col, al).fillCircle(x, y, s * 0.16);
    }
  }
  // ===== v43: 퀘스트 창 = 알리미(Q2) 고정 + 세 계통 펼치기/접기 · 경험치 막대 연하게 =====
  lqFocus(Q) {
    let f = Q.find(q => q.st == 'ready');
    if (!f) {
      let br = -1;
      for (const q of Q)
        if (q.st == 'prog' && q.r > br) {
          br = q.r;
          f = q;
        }
    }
    return f || Q.find(q => q.st == 'need') || Q.find(q => q.st != 'done') || Q[0];
  }
  // 퀘스트 상태 설명 문장
  lqMsg(q) {
    return q.st == 'ready'
      ? '적이 없는 곳에서 탈피하자!'
      : q.st == 'need'
        ? '다른 계통을 1단계 올려야 열린다'
        : q.st == 'cap'
          ? (this.zi || 1) < 2
            ? '1구역 변이 한계 — 2구역에서 다시'
            : '변이 한계 도달'
          : q.st == 'done'
            ? '모든 단계를 마쳤다'
            : q.mat + (q.k == 'v' ? '를' : '을') + ' 모으자';
  }
  // 퀘스트 제목
  lqTitle(q) {
    return q.st == 'done' ? '[' + q.nm + '] 완성' : '[' + q.nm + '] ' + (q.t + 1) + '단계 · ' + q.next;
  }
  // 글자 재사용 시 색·크기·굵기도 갱신 (v42 lqTx는 처음 만들 때만 스타일을 정함)
  lqTx(id, x, y, s, o) {
    const T = this.lqT || (this.lqT = {});
    let t = T[id];
    o = o || {};
    if (!t) {
      t = T[id] = this.add.text(0, 0, '', ST(Object.assign({ fontSize: '12px' }, o))).setDepth(61);
    } else {
      if (o.color && t.style.color !== o.color) t.setColor(o.color);
      const fs = ST({ fontSize: o.fontSize || '11px' }).fontSize;
      if (t.style.fontSize !== fs) t.setFontSize(fs);
      const st = o.fontStyle || '';
      if (t.style.fontStyle !== st) t.setFontStyle(st);
    }
    t.setVisible(true).setPosition(x, y);
    if (t.text !== s) t.setText(s);
    t.__u = 1;
    return t;
  }
  // 퀘스트 창 펼치기/접기
  lqToggle() {
    this.lqO = !this.lqO;
    this.lqOt = this.time.now;
  }
  // 접힘: 단추 누르면 펼침 · 펼침: 창 아무 데나 누르면 접힘
  lqTap(x, y) {
    if (this.boss || !this.gQ || !this.gQ.visible) return false;
    const X = 8,
      Y = 30,
      W = this.lqO ? 232 : this.lqW || 110,
      H = this.lqH || 20;
    if (x < X - 4 || x > X + W + 4 || y < Y - 4 || y > Y + H + 4) return false;
    this.lqToggle();
    return true;
  }
  // 퀘스트 알약 글자
  lqPill(q) {
    return q.st == 'ready'
      ? '탈피 준비!'
      : q.st == 'done'
        ? '진화 완료'
        : q.st == 'prog'
          ? q.nm + ' ' + Math.min(q.a, q.c) + '/' + q.c
          : q.st == 'cap'
            ? '변이 한계'
            : q.nm + ' 잠김';
  }
  // 계통 퀘스트 창(HUD) 그리기
  lqDraw() {
    const g = this.gQ || (this.gQ = this.add.graphics().setDepth(50));
    g.clear();
    const T = this.lqT || (this.lqT = {});
    for (const k in T) T[k].__u = 0;
    if ((this.gfx && !this.gfx.visible) || this.boss) {
      for (const k in T) T[k].setVisible(false);
      return;
    }
    const now = this.time.now,
      pu = 0.6 + 0.4 * Math.sin(now / 170),
      Q = LK.map(k => this.lqInfo(k)),
      X = 8,
      Y = 30,
      W = 232;
    if (this.lqO && now - (this.lqOt || 0) > 9000) this.lqO = false; // 펼친 창은 9초 뒤 저절로 접힘
    const f = this.lqFocus(Q),
      rd = f.st == 'ready',
      dn = f.st == 'done';
    if (!this.lqO) {
      // 접힌 단추: 표시 + 한 줄 + 아주 얇은 진행 막대
      const t = this.lqTx('p', X + 22, Y + 8, this.lqPill(f), {
        fontSize: '12px',
        fontStyle: 'bold',
        color: rd ? '#7be0a8' : dn ? '#ffe9a8' : LCS[f.k]
      }).setOrigin(0, 0.5);
      const w = Math.ceil(t.width) + 36;
      this.lqW = w;
      this.lqH = 20;
      g.fillStyle(0x0d0818, 0.5).fillRoundedRect(X, Y, w, 20, 6);
      if (rd) g.lineStyle(1.5, 0x7be0a8, pu).strokeRoundedRect(X, Y, w, 20, 6);
      g.fillStyle(dn ? 0xffe066 : rd ? 0x7be0a8 : 0xffd34a, rd ? pu : 0.9).fillCircle(X + 11, Y + 10, 6);
      this.lqTx('pq', X + 11, Y + 10, dn ? '★' : '!', {
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#2a1a00'
      }).setOrigin(0.5);
      if (!dn) {
        g.fillStyle(0x3a2f57, 1).fillRect(X + 22, Y + 16, w - 36, 2);
        g.fillStyle(this.lqCol(f), rd ? pu : 1).fillRect(X + 22, Y + 16, Math.max(1, (w - 36) * f.r), 2);
      }
      this.lqTx('pv', X + w - 7, Y + 10, '▾', { fontSize: '12px', color: '#a99fc2' }).setOrigin(1, 0.5);
    } else {
      // 펼친 창: 세 계통 모두
      const H = 24 + 3 * 40;
      this.lqH = H;
      this.lqW = W;
      g.fillStyle(0x0d0818, 0.72).fillRoundedRect(X, Y, W, H, 8);
      this.lqTx('hd', X + 10, Y + 11, '진화 퀘스트', {
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#c8b8ff'
      }).setOrigin(0, 0.5);
      this.lqTx('tg', X + W - 8, Y + 11, '▴ 접기', {
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#a99fc2'
      }).setOrigin(1, 0.5);
      Q.forEach((q, i) => {
        const y0 = Y + 22 + i * 40,
          r = q.st == 'ready',
          d = q.st == 'done',
          id = 'e' + i;
        g.fillStyle(0x3a2f57, 0.7).fillRect(X + 10, y0 - 2, W - 20, 1);
        if (r) g.fillStyle(0x7be0a8, 0.08 + 0.07 * pu).fillRoundedRect(X + 3, y0, W - 6, 38, 5);
        g.fillStyle(d ? 0xffe066 : r ? 0x7be0a8 : 0xffd34a, r ? pu : 1).fillCircle(X + 14, y0 + 9, 6);
        this.lqTx(id + 'q', X + 14, y0 + 9, d ? '★' : '!', {
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#2a1a00'
        }).setOrigin(0.5);
        this.lqTx(id + 't', X + 25, y0 + 9, this.lqTitle(q), {
          fontSize: '12px',
          fontStyle: 'bold',
          color: LCS[q.k]
        }).setOrigin(0, 0.5);
        this.lqTx(id + 'm', X + 12, y0 + 23, this.lqMsg(q), {
          fontSize: '12px',
          color: r ? '#7be0a8' : d ? '#ffe9a8' : '#c9c0de',
          fontStyle: r ? 'bold' : ''
        }).setOrigin(0, 0.5);
        if (q.st == 'prog' || r)
          this.lqTx(id + 'c', X + W - 8, y0 + 23, Math.min(q.a, q.c) + ' / ' + q.c, {
            fontSize: '12px',
            fontStyle: 'bold',
            color: '#ece6f7'
          }).setOrigin(1, 0.5);
        g.fillStyle(0x3a2f57, 1).fillRoundedRect(X + 10, y0 + 31, W - 20, 4, 2);
        g.fillStyle(this.lqCol(q), r ? pu : 1).fillRoundedRect(
          X + 10,
          y0 + 31,
          Math.max(4, (W - 20) * q.r),
          4,
          2
        );
      });
    }
    for (const k in T) if (!T[k].__u) T[k].setVisible(false);
  }
  // ===== v121: 첫 설명 페이지 — 몬스터 그림에 이름표 (PC는 마우스를 올리면, 폰은 누르면) =====
  bsNames() {
    const O = this.bsO;
    if (!O) return;
    const NM = {
        f_s: '결정 진드기 (작은 먹이)',
        fl1: '청개구리 (큰 먹이)',
        kha: '낫그늘',
        f_c: '결정 (무기물)',
        gna: '제르사이 유생',
        rek: '땅울음',
        vdl: '보이드링',
        cor: '공허 산호'
      },
      dep = 334;
    let tip = null;
    const show = (t, x, y) => {
        if (tip) tip.destroy();
        tip = this.add
          .text(
            x,
            Math.max(14, y),
            t,
            ST({
              fontSize: '12px',
              fontStyle: 'bold',
              color: '#ffffff',
              backgroundColor: '#2a2044',
              padding: { x: 8, y: 4 }
            })
          )
          .setOrigin(0.5, 1)
          .setDepth(dep + 1);
        O.D.push(tip);
      },
      hide = () => {
        if (tip) {
          tip.destroy();
          tip = null;
        }
      };
    const add = (x, y, w, h, t) => {
      const z = this.add
        .zone(x, y, Math.max(26, w), Math.max(40, h))
        .setDepth(dep)
        .setInteractive({ useHandCursor: true });
      O.D.push(z);
      const ty = y - Math.max(40, h) / 2 - 2;
      z.on('pointerover', () => show(t, x, ty));
      z.on('pointerout', hide);
      z.on('pointerdown', () => show(t, x, ty));
    };
    for (const o of O.D.slice())
      if (o.type === 'Image' && o.texture && NM[o.texture.key])
        add(o.x, o.y, o.displayWidth + 6, o.displayHeight + 6, NM[o.texture.key]);
    if (!O.pg) add(650 + 48, 116, 22, 18, '공허 정수');
  }
