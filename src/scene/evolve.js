// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // 몬스터 레벨 정하기(방 깊이·구역 기준)
  lvl(e) {
    if (e.mh != null) return;
    if (e.lv == null) {
      const dd = this.cur.dd || 0,
        off = (dd <= 1 ? rnd(4) - 3 : dd <= 3 ? rnd(5) - 2 : rnd(4)) + (this.zi > 1 ? 1 : 0);
      e.lv = Math.max(1, Math.min(18, this.plv + off));
      if (e.k == 'qn' || e.k == 'wd') e.lv = Math.min(18, Math.max(e.lv, this.plv + 2));
    }
    const b = MON(e.k).hp;
    e.mh = Math.round(b * (1 + 0.12 * (e.lv - 1)));
    e.hp = e.mh;
    e.df = 1 + 0.08 * (e.lv - 1);
  }
  // 다음 레벨까지 필요한 경험치
  xpn() {
    return 20 + 12 * (this.plv - 1);
  }
  // 경험치 얻기, 레벨 업
  gainXp(v) {
    if (this.plv >= 18) return;
    this.xp += v;
    while (this.plv < 18 && this.xp >= this.xpn()) {
      this.xp -= this.xpn();
      this.plv++;
      this.recalc();
      this.en = Math.min(this.emax, this.en + 30);
      // 화면 위·옆 끝에서도 잘리지 않게: 시작 높이 56 이상, 가로는 화면 안쪽 8px 안
      const p = this.pl,
        y0 = Math.max(p.y - 40, 56),
        t = this.add
          .text(p.x, y0, '레벨 업! Lv.' + this.plv, ST({ fontSize: '16px', color: '#ffe066', fontStyle: 'bold' }))
          .setOrigin(0.5)
          .setDepth(70);
      const dy = this.flPlace(t);
      this.flBusy(1500, t.x, y0);
      this.tweens.add({ targets: t, y: y0 - 40 + dy, alpha: 0, duration: 1500, onComplete: () => t.destroy() });
      const r = this.add
        .circle(p.x, p.y, 30, 0xffe066, 0)
        .setStrokeStyle(2, 0xffe066, 0.9)
        .setDepth(12)
        .setScale(0.3);
      this.tweens.add({ targets: r, scale: 1.6, alpha: 0, duration: 500, onComplete: () => r.destroy() });
    }
    if (this.plv >= 18) this.xp = 0;
  }
  // 레벨·계통으로 능력치 다시 계산(속도·체력·물기)
  recalc() {
    const L = this.lin || { p: 0, c: 0, v: 0 },
      v = this.plv - 1;
    this.spd = 3 * (1 + 0.015 * v) * (1 - 0.04 * (L.c || 0));
    this.emax = C.EN + 5 * v + 6 * (this.feast || 0);
    this.drm = 1;
    this.dmt = L.c >= 1 ? 0.9 : 1;
    this.bdmg = (C.BITE.dmg + 1.5 * v) * (L.p >= 1 ? 1.25 : 1) * (L.c >= 3 ? 1.1 : 1);
    this.bsc = 1 + 0.04 * (this.feast || 0) + (L.p >= 3 ? 0.08 : 0) + (L.c >= 3 ? 0.06 : 0);
  }
  // 계통 다음 단계 비용
  lcost(k) {
    return Math.ceil(LCOST[k][this.lin[k]] * (1 + 0.3 * this.molts));
  }
  // 구역별 탈피 한계(1구역 3번)
  lmax() {
    return (this.zi || 1) >= 2 ? LMAX : 3;
  }
  // 계통별 쓸 수 있는 재료
  lavail(k) {
    return k == 'p' ? this.org - this.spO : k == 'c' ? this.mn - this.spM : this.ve - this.spV;
  }
  // 진화 노드가 잠긴 이유(빈 문자열이면 열림)
  nodeLock(k) {
    const t = this.lin[k];
    if (t >= 3) return '완성';
    if (this.molts >= this.lmax()) return (this.zi || 1) < 2 ? '1구역 한계 (3번)' : '변이 한계';
    if (t == 2 && !LK.some(o => o != k && this.lin[o] >= 1)) return '다른 계통 1단계 필요';
    if (this.lavail(k) < this.lcost(k))
      return LRS[k] + ' ' + Math.max(0, this.lavail(k)) + ' / ' + this.lcost(k);
    return '';
  }
  // 진화 노드를 고를 수 있는지
  nodeOk(k) {
    return this.nodeLock(k) === '';
  }
  // 탈피할 수 있는 계통이 있는지
  canMolt() {
    return LK.some(k => this.nodeOk(k));
  }
  // 탈피 가능 표시용 점수
  moltPts() {
    return this.canMolt() ? 3 : 0;
  }
  // 지금 탈피해도 안전한지(적·보스 없음)
  moltSafe() {
    if (this.boss || this.mbOn || this.over || this.cine || !this.cur) return false;
    if (this.cur.tr == 'haven') return true;
    const p = this.pl,
      now = this.time.now;
    if (this.lastHit && now - this.lastHit.t < 3000) return false;
    return !this.cur.en.some(
      m =>
        m.on &&
        (Math.hypot(m.x - p.x, m.y - p.y) < 240 || m.st == 'chase' || m.st == 'fight' || m.st == 'track')
    );
  }
  // 탈피(진화) 창 열기
  moltOpen() {
    if (this.molt || this.tr) return;
    if (!this.canMolt()) {
      this.pop('진화할 재료가 부족하다', this.pl.x, this.pl.y);
      return;
    }
    const M = (this.molt = { sel: null, o: [] }),
      A = o => {
        M.o.push(o);
        return o;
      };
    this.pl.setVelocity(0, 0);
    this.vx = this.vy = 0;
    this.joy = null;
    this.eat = null;
    A(this.add.rectangle(400, 180, 800, 360, 0x0d0818, 0.97).setDepth(400));
    A(this.add.text(24, 12, '탈피 — 진화 계통', ST({ fontSize: '22px', fontStyle: 'bold' })).setDepth(401));
    M.sub = A(this.add.text(24, 56, '', ST({ fontSize: '12px', color: '#a99fc2' })).setDepth(401));
    // 닫기(534~630)와 진화 확정(646~776) 사이 16px, 높이 44px. 확정은 계통을 고르기 전엔 꺼진 색
    M.okR = A(this.add.rectangle(711, 30, 130, 44, 0xa65cff).setDepth(401));
    M.okT = A(
      this.add
        .text(711, 30, '진화 확정', ST({ fontSize: '15px', color: '#12091f', fontStyle: 'bold' }))
        .setOrigin(0.5)
        .setDepth(402)
    );
    A(this.add.rectangle(582, 30, 96, 44, 0x3a2f57).setDepth(401));
    A(
      this.add
        .text(582, 30, '닫기', ST({ fontSize: '14px' }))
        .setOrigin(0.5)
        .setDepth(402)
    );
    M.g = A(this.add.graphics().setDepth(401));
    M.tt = [];
    M.rw = [];
    LK.forEach((k, i) => {
      const x0 = 24 + i * 254;
      M.tt.push(
        A(
          this.add
            .text(x0 + 12, 80, '', ST({ fontSize: '15px', fontStyle: 'bold', color: LCS[k] }))
            .setDepth(402)
        )
      );
      M.rw.push(
        [0, 1, 2].map(t =>
          A(
            this.add
              .text(
                x0 + 12,
                106 + t * 80,
                '',
                ST({
                  fontSize: '12px',
                  color: '#ece6f7',
                  lineSpacing: 3,
                  wordWrap: { width: 226, useAdvancedWrap: true }
                })
              )
              .setDepth(402)
          )
        )
      );
    });
    // 카드 아래: 1·2·3단계 사다리 번호와 '고르면 바뀔 몸' 미리보기
    M.ln = LK.map(() => [0, 1, 2].map(t => A(this.add.text(0, 0, String(t + 1), ST({ fontSize: '12px', fontStyle: 'bold' })).setOrigin(0.5).setDepth(402))));
    M.cv = LK.map(() => {
      const a = [];
      for (let i = 4; i >= 1; i--) a.push(A(this.add.image(0, 0, 'ws' + i).setDepth(402)));
      a.push(A(this.add.image(0, 0, 'wh').setDepth(403)));
      return a;
    });
    M.cl = LK.map(() => A(this.add.text(0, 0, '', ST({ fontSize: '12px', color: '#a39bbd' })).setOrigin(0.5).setDepth(402)));
    M.pv = [];
    for (let i = 4; i >= 1; i--) M.pv.push(A(this.add.image(0, 0, 'ws' + i).setDepth(402)));
    M.pv.push(A(this.add.image(0, 0, 'wh').setDepth(403)));
    M.pvT = A(
      this.add
        .text(392, 30, '', ST({ fontSize: '12px', color: '#a99fc2' }))
        .setOrigin(1, 0.5)
        .setDepth(402)
    );
    this.moltRefresh();
  }
  // 탈피 창 내용 다시 그리기
  moltRefresh() {
    const M = this.molt,
      g = M.g,
      L = this.lin;
    g.clear();
    M.sub.setText(
      '쓸 수 있는 재료: 유기물 ' +
        this.lavail('p') +
        ' · 무기물 ' +
        this.lavail('c') +
        ' · 공허 정수 ' +
        this.lavail('v') +
        '   ·   변이 ' +
        this.molts +
        ' / ' +
        this.lmax() +
        ((this.zi || 1) < 2 ? ' (2구역부터 5)' : '') +
        ' — 탈피할수록 재료가 더 든다'
    );
    LK.forEach((k, i) => {
      const x0 = 24 + i * 254,
        sel = M.sel == k,
        lk = this.nodeLock(k);
      g.fillStyle(sel ? 0x2a2040 : 0x1d1726, 1).fillRoundedRect(x0, 72, 246, 272, 8);
      g.lineStyle(sel ? 2 : 1, sel ? LCN[k] : 0x3a2f57, 1).strokeRoundedRect(x0, 72, 246, 272, 8);
      M.tt[i].setText(LN[k] + ' 계통  ·  ' + LRS[k]);
      let yy = 106;
      for (let t = 0; t < 3; t++) {
        const tx = M.rw[i][t],
          [nm, ds] = ND[k][t];
        let head, col;
        if (t < L[k]) {
          head = '✔ ' + (t + 1) + '단계 · ' + nm;
          col = '#7be0a8';
        } else if (t == L[k]) {
          head = (lk ? '· ' : '▶ ') + (t + 1) + '단계 · ' + nm + (lk ? '   [' + lk + ']' : '   [선택 가능]');
          col = lk ? '#a99fc2' : sel ? '#ffe066' : '#ece6f7';
        } else {
          head = '잠김 · ' + (t + 1) + '단계 · ' + nm;
          col = '#958cb2';
        }
        tx.setText(t == L[k] ? head + '\n' + ds : head)
          .setColor(col)
          .setFontSize(12)
          .setLineSpacing(2)
          .setY(yy);
        if (t == L[k] && !lk) {
          g.fillStyle(LCN[k], sel ? 0.22 : 0.1).fillRoundedRect(x0 + 6, yy - 5, 234, tx.height + 10, 6);
        }
        yy += tx.height + 12;
      }
      this.moltLadder(i, k, x0, Math.max(yy, 248), sel, lk);
    });
    M.okR.setFillStyle(M.sel ? 0xa65cff : 0x1d1726).setStrokeStyle(M.sel ? 0 : 1, 0x5a4a7a); // 꺼짐 = 테두리만
    M.okT.setColor(M.sel ? '#12091f' : '#958cb2');
    const pl = M.sel ? { ...L, [M.sel]: L[M.sel] + 1 } : L,
      key = this.skinKey(pl);
    if (key != 'p0c0v0') skinTex(this, key, pl);
    M.pv.forEach((o, i) => {
      const n = 4 - i;
      o.setTexture(key == 'p0c0v0' ? (n ? 'ws' + n : 'wh') : n ? 'ws' + n + '_' + key : 'wh_' + key);
    });
    M.pvT.setText(M.sel ? '진화 후 모습' : '지금 모습');
    M.bs = 1 + 0.04 * (this.feast || 0) + (pl.p >= 3 ? 0.08 : 0) + (pl.c >= 3 ? 0.06 : 0);
  }
  // 탈피 창 카드 아래 칸: 단계 사다리(지난 단계 = 계통 색, 다음 단계 = 고리) + 그 계통으로 탈피했을 때의 몸
  moltLadder(i, k, x0, y0, sel, lk) {
    const M = this.molt,
      g = M.g,
      L = this.lin,
      c = LCN[k],
      h = 336 - y0,
      cp = h < 90, // 칸이 좁으면 사다리(왼쪽)와 몸(오른쪽)을 한 줄로
      ny = y0 + (cp ? 14 : 16),
      sx = cp ? 40 : 75;
    g.fillStyle(0x16102a, 1).fillRoundedRect(x0 + 12, y0, 222, h, 8);
    for (let t = 0; t < 3; t++) {
      const nx = x0 + (cp ? 34 : 48) + t * sx,
        done = t < L[k],
        nxt = t == L[k] && !lk;
      // 이음선: 둘 다 지난 단계면 계통 색, 다음 단계로 이어지는 선은 고르면 진하게
      const sg = t + 1 < L[k] ? 1 : t + 1 == L[k] && !lk ? (sel ? 1 : 0.4) : 0;
      if (t < 2) g.lineStyle(2, sg ? c : 0x3a2f57, sg || 0.8).lineBetween(nx + 11, ny, nx + sx - 11, ny);
      if (done) g.fillStyle(c, 1).fillCircle(nx, ny, 10);
      else if (nxt) {
        g.fillStyle(c, sel ? 0.9 : 0.25).fillCircle(nx, ny, 10);
        g.lineStyle(2, c, 1).strokeCircle(nx, ny, 10);
      } else g.fillStyle(0x2a2342, 1).fillCircle(nx, ny, 10);
      M.ln[i][t].setPosition(nx, ny).setColor(done || (nxt && sel) ? '#12091f' : nxt ? '#ece6f7' : '#958cb2');
    }
    const nl = lk ? L : { ...L, [k]: L[k] + 1 },
      key = this.skinKey(nl),
      by = cp ? y0 + h / 2 : y0 + Math.min(48, h - 40),
      cx = x0 + (cp ? 180 : 123);
    if (key != 'p0c0v0') skinTex(this, key, nl);
    M.cv[i].forEach((o, j) => {
      const n = 4 - j;
      o.setTexture(key == 'p0c0v0' ? (n ? 'ws' + n : 'wh') : n ? 'ws' + n + '_' + key : 'wh_' + key)
        .setPosition(cx + 16 - n * 9, (o.by = by))
        .setScale(1.25)
        .setAlpha(lk ? 0.45 : 1);
    });
    M.cl[i].setPosition(cp ? x0 + 74 : cx, cp ? y0 + h - 14 : Math.min(by + 24, 326)).setText(L[k] >= 3 ? '계통 완성' : lk ? '지금은 고를 수 없음' : MPART[k][L[k]]).setColor(sel ? '#ffe066' : '#a39bbd');
  }
  // 탈피 창 조작(키보드)·미리보기 몸
  moltU(t) {
    const M = this.molt,
      k = this.k,
      J = Phaser.Input.Keyboard.JustDown,
      si = LK.indexOf(M.sel);
    // 고른 카드의 몸만 숨쉬듯 흔들림(나머지는 정지 → 고른 카드가 두드러짐)
    if (si >= 0) M.cv[si].forEach((o, j) => o.setY(o.by + Math.sin(t / 200 + 4 - j) * 1.5));
    const bs = 1.5 * (M.bs || 1),
      fl = (M.sel ? { ...this.lin, [M.sel]: this.lin[M.sel] + 1 } : this.lin).v >= 3 ? 1.3 : 1;
    M.pv.forEach((o, i) => {
      const n = 4 - i;
      o.setPosition(440 + 16 * bs - n * 7 * bs * fl, 28 + Math.sin(t / 200 + n) * 2).setScale(bs);
    });
    ['ONE', 'TWO', 'THREE'].forEach((key, i) => {
      if (J(k[key])) this.moltTap(24 + i * 254 + 100, 200);
    });
    // 확인 창이 떠 있으면 키보드는 확인 창이 받음
    if (M.cf || Date.now() - (this.askT || 0) < 300) return;
    if (J(k.ENTER)) this.moltDone();
    else if (J(k.ESC)) this.moltClose();
  }
  // 탈피 창 터치 처리
  moltTap(x, y) {
    const M = this.molt;
    if (!M || M.cf || Date.now() - (this.askT || 0) < 200) return;
    if (Math.abs(x - 711) < 65 && Math.abs(y - 30) < 22) return this.moltDone();
    if (Math.abs(x - 582) < 48 && Math.abs(y - 30) < 22) return this.moltClose();
    if (y > 72 && y < 344) {
      const i = Math.floor((x - 24) / 254);
      if (i < 0 || i > 2) return;
      const k = LK[i],
        lk = this.nodeLock(k);
      if (lk) {
        this.pop(LN[k] + ' 계통: ' + lk, 400, 150);
        return;
      }
      M.sel = M.sel == k ? null : k;
      this.moltRefresh();
    }
  }
  // 탈피 창 닫기
  moltClose() {
    if (!this.molt) return;
    this.moltAskX();
    this.molt.o.forEach(o => o.destroy());
    this.molt = null;
  }
  // 탈피 확인 창 닫기
  moltAskX() {
    const M = this.molt;
    if (M && M.cf) {
      M.cf.close();
      M.cf = null;
    }
  }
  // 탈피 확정: 재료 쓰고 계통 단계 올림(ok = 확인 창에서 이미 확인함)
  moltDone(ok) {
    const M = this.molt;
    if (!M) return;
    if (!M.sel) {
      this.pop('진화할 계통을 고를 것', 400, 150);
      return;
    }
    // 처음 누르면 확인 창, 확인 창에서 한 번 더(탈피 단추·Enter·패드)면 확정
    if (!M.cf && !ok) {
      const k = M.sel,
        im = this.inMode(),
        kb = im == 'kb',
        nm = ND[k][this.lin[k]][0],
        jo = (nm.charCodeAt(nm.length - 1) - 0xac00) % 28;
      M.cf = this.askBox(
        410,
        LN[k] + ' ' + (this.lin[k] + 1) + '단계 · ' + nm + (jo > 0 && jo != 8 ? '으로' : '로') + ' 탈피할까?',
        '재료를 쓰고 되돌릴 수 없다',
        kb ? '탈피 (Enter)' : im == 'pad' ? '탈피 (A)' : '탈피',
        kb ? '다시 고르기 (Esc)' : im == 'pad' ? '다시 고르기 (B)' : '다시 고르기',
        () => {
          M.cf = null;
          this.moltDone(1);
        },
        () => (M.cf = null),
        1
      );
      return;
    }
    // 패드로 확인 창에서 한 번 더 누르면 확정(뜬 지 0.25초 안의 연타는 무시)
    if (M.cf && !ok) {
      M.cf.yes();
      return;
    }
    this.moltAskX();
    const k = M.sel,
      c = this.lcost(k);
    if (k == 'p') this.spO += c;
    else if (k == 'c') this.spM += c;
    else this.spV += c;
    this.lin[k]++;
    this.molts++;
    if (this.rec)
      this.rec.m.push([k, ND[k][this.lin[k] - 1][0], Math.round((this.time.now - this.t0) / 1000)]);
    if (this.lin[k] == 3 && !this.mq) this.time.delayedCall(1500, () => this.mqStart(k));
    this.recalc();
    this.en = this.emax;
    this.wormSkin();
    this.moltClose();
    const p = this.pl,
      col = LCN[k];
    for (let i = 0; i < 14; i++) {
      const an = (i / 14) * 6.283 + Math.random() * 0.3,
        b = this.add
          .rectangle(p.x, p.y, 6, 4, [0x8f6ab8, 0x4a2f6a, col][i % 3])
          .setRotation(an)
          .setDepth(12);
      this.tweens.add({
        targets: b,
        x: p.x + Math.cos(an) * (30 + Math.random() * 25),
        y: p.y + Math.sin(an) * (20 + Math.random() * 20) + 10,
        angle: Math.random() * 360,
        alpha: 0,
        duration: 700,
        ease: 'Quad.out',
        onComplete: () => b.destroy()
      });
    }
    this.bd.forEach(o => {
      o.setTintFill(0xffffff);
      this.time.delayedCall(140, () => o.clearTint());
    });
    this.pop(LN[k] + ' 계통 ' + this.lin[k] + '단계 · ' + ND[k][this.lin[k] - 1][0], p.x, p.y - 10);
  }
  // 공허 둔화: 이동 전 위치 기억
  linPre() {
    for (const m of this.cur.en)
      if (m.on && m.slw > 0) {
        m.x0 = m.x;
        m.y0 = m.y;
      }
  }
  // 공허 둔화: 이동량 절반으로 되돌림
  linPost(dt) {
    for (const m of this.cur.en) {
      if (!m.on) continue;
      if (m.slw > 0) {
        m.slw -= dt;
        if (m.x0 != null) {
          m.x = m.x0 + (m.x - m.x0) * 0.5;
          m.y = m.y0 + (m.y - m.y0) * 0.5;
          m.x0 = null;
        }
        if (Math.random() < dt * 6) {
          const b = this.add.circle(m.x + (Math.random() - 0.5) * 14, m.y, 1.6, 0xc070ff, 0.8).setDepth(12);
          this.tweens.add({
            targets: b,
            y: b.y + 10,
            alpha: 0,
            duration: 400,
            onComplete: () => b.destroy()
          });
        }
      }
      if (m.bl > 0) {
        m.bl -= dt;
        if (Math.random() < dt * 5) {
          const b = this.add.circle(m.x + (Math.random() - 0.5) * 10, m.y, 1.5, 0xff4a6a, 0.9).setDepth(12);
          this.tweens.add({
            targets: b,
            y: b.y + 12,
            alpha: 0,
            duration: 450,
            onComplete: () => b.destroy()
          });
        }
        this.dmgM(m, 3 * dt, true);
      }
    }
  }
  // ===== 진화 나무 (시작 설명서 + 플레이 중 퀘스트창) =====
  // ===== v60: 그림 도우미 — 진화 나무 · 계통 기초 슬라이드 · 게임 설명에서 같이 씀 =====
  artImg(A, key, x, y, h, dep) {
    const o = this.add.image(x, y, key).setDepth(dep);
    o.setScale(h / (o.height || 1));
    return A(o);
  }
  // 벌레 한 마리(머리 + 마디 4, 오른쪽을 봄). 포식 턱이 있는 머리 그림(wh_)을 씀
  artWorm(A, x, y, L, sc, dep) {
    const key = 'p' + L.p + 'c' + L.c + 'v' + L.v;
    if (key != 'p0c0v0') skinTex(this, key, L);
    const nm = n => (key == 'p0c0v0' ? (n ? 'ws' + n : 'wh') : n ? 'ws' + n + '_' + key : 'wh_' + key);
    for (let i = 4; i >= 1; i--)
      A(
        this.add
          .image(x - 6.5 * sc * i, y + 1.5 * sc * Math.sin(i * 1.3), nm(i))
          .setScale(0.5 * sc)
          .setDepth(dep)
      );
    A(
      this.add
        .image(x, y, nm(0))
        .setScale(0.5 * sc)
        .setDepth(dep + 0.01)
    );
  }
  // 그림용 계통 단계 묶음
  artLv(k, j) {
    const L = { p: 0, c: 0, v: 0 };
    L[k] = j + 1;
    return L;
  }
  // 장면 그림: kind 'atk'(기본 공격) | 'sk'(특수 스킬), 계통 k, 가운데 (cx,cy), 배율 s — 대략 가로 ±62 · 세로 ±26
  artScene(A, kind, k, cx, cy, s, dep) {
    const g = A(this.add.graphics().setDepth(dep + 0.02)),
      X = v => cx + v * s,
      Y = v => cy + v * s,
      L = this.artLv(k, 2),
      mob = (x, y, h) => this.artImg(A, 'kha', X(x), Y(y), h * s, dep).setRotation(-Math.PI / 2);
    const dia = (x, y, r, c, al) => {
      g.fillStyle(0x24304a, al).fillTriangle(x, y - r - 1, x + r * 0.8, y, x, y + r + 1);
      g.fillTriangle(x, y - r - 1, x - r * 0.8, y, x, y + r + 1);
      g.fillStyle(c, al).fillTriangle(x, y - r, x + r * 0.6, y, x, y + r);
      g.fillTriangle(x, y - r, x - r * 0.6, y, x, y + r);
    };
    if (kind == 'atk') {
      if (k == 'p') {
        this.artWorm(A, X(-4), Y(0), L, 1.5 * s, dep);
        mob(42, 0, 26);
        for (const sg of [-1, 1])
          for (let j = 0; j < 3; j++) {
            const ox = X(31 + j * 4.5),
              oy = Y(sg * 5.5),
              ty = oy - sg * 3.2 * s;
            g.lineStyle(3 * s, 0x2a1040, 0.9).lineBetween(ox, oy, ox, ty);
            g.lineStyle(1.6 * s, 0xfff4fa, 1).lineBetween(ox, oy, ox, ty);
          }
      } else if (k == 'c') {
        for (let i = 0; i < 3; i++)
          g.lineStyle(1.5 * s, 0xbfeaff, 0.5).lineBetween(X(-62), Y(-8 + i * 8), X(-46), Y(-8 + i * 8));
        this.artWorm(A, X(8), Y(0), L, 1.5 * s, dep);
        mob(46, 0, 26);
        g.lineStyle(2.2 * s, 0xdff4ff, 0.85).strokeCircle(X(30), Y(0), 9 * s);
        for (let i = 0; i < 6; i++) {
          const an = Math.PI + (i - 2.5) * 0.6,
            d = 16 + 5 * (i % 2);
          dia(
            X(30) + Math.cos(an) * d * s,
            Y(0) + Math.sin(an) * d * s,
            (i % 3 ? 2.2 : 2.8) * s,
            i % 2 ? 0xbfeaff : 0xffffff,
            1
          );
        }
      } else {
        this.artWorm(A, X(-30), Y(0), L, 1.4 * s, dep);
        mob(52, 0, 26);
        for (let i = 1; i <= 5; i++)
          g.fillStyle(0x3a1060, 0.9 - i * 0.15).fillCircle(
            X(14 - i * 7),
            Y(Math.sin(i) * 1.5),
            (2.6 - i * 0.3) * s
          );
        g.fillStyle(0x0a0412, 1).fillCircle(X(16), Y(0), 5.5 * s);
        g.lineStyle(1.8 * s, 0xc070ff, 1).strokeCircle(X(16), Y(0), 5.5 * s);
      }
    } else {
      if (k == 'p') {
        this.artWorm(A, X(-36), Y(0), L, 1.5 * s, dep);
        mob(30, 0, 26).setTint(0x6a3a5a);
        for (const sg of [-1, 1]) {
          const an = sg * 0.55,
            ca = Math.cos(an),
            sa = Math.sin(an),
            P = this.pjBlade(sg, 0).map(([x, y]) => ({
              x: X(8) + (x * ca - y * sa) * 4 * s,
              y: Y(sg * 4) + (x * sa + y * ca) * 4 * s
            }));
          g.lineStyle(1.8 * s, 0x3d1b6b, 1).strokePoints(P, true);
          g.fillStyle(0xf0c8d8, 1).fillPoints(P, true);
          g.lineStyle(0.9 * s, 0xffffff, 1)
            .beginPath()
            .moveTo(P[3].x, P[3].y);
          for (let i = 4; i < P.length - 1; i++) g.lineTo(P[i].x, P[i].y);
          g.strokePath();
        }
        for (let i = 0; i < 4; i++)
          g.fillStyle(0x7be0a8, 0.9).fillCircle(X(-58 + i * 10), Y(-22 - (i % 2) * 5), 2 * s);
      } else if (k == 'c') {
        for (let i = 0; i < 3; i++)
          g.lineStyle(1.6 * s, 0xbfeaff, 0.55).lineBetween(X(-62), Y(-8 + i * 8), X(-30), Y(-8 + i * 8));
        for (let i = 0; i < 4; i++) dia(X(-50 + i * 10), Y(10 - i * 5), 1.6 * s, 0xbfeaff, 0.8);
        this.artWorm(A, X(10), Y(0), L, 1.4 * s, dep);
        mob(52, -2, 24);
        g.lineStyle(2.4 * s, 0xdff4ff, 0.9).strokeCircle(X(32), Y(0), 11 * s);
        for (let i = 0; i < 7; i++) {
          const an = Math.PI + (i - 3) * 0.5;
          dia(
            X(32) + Math.cos(an) * 18 * s,
            Y(0) + Math.sin(an) * 14 * s,
            (i % 2 ? 2.2 : 2.8) * s,
            i % 2 ? 0xbfeaff : 0xffffff,
            1
          );
        }
        for (let i = 0; i < 3; i++)
          g.lineStyle(1.4 * s, 0xffffff, 0.6).lineBetween(X(64), Y(-8 + i * 8), X(72), Y(-8 + i * 8));
      } else if (k == 'c0') {
        this.artWorm(A, X(14), Y(0), L, 1.4 * s, dep);
        g.lineStyle(2 * s, 0x9fd8ff, 0.85).strokeEllipse(X(-4), Y(0), 70 * s, 46 * s);
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * 6.283 + 0.3;
          dia(X(-4) + Math.cos(a) * 35 * s, Y(0) + Math.sin(a) * 23 * s, 3 * s, 0x8ad8ff, 1);
        }
        g.fillStyle(0xff9a4a, 1).fillCircle(X(54), Y(-14), 3.2 * s);
        g.lineStyle(1.6 * s, 0xffc890, 0.9)
          .beginPath()
          .arc(X(44), Y(-4), 12 * s, -2.4, -0.4, false)
          .strokePath();
        g.fillStyle(0xffc890, 0.9).fillTriangle(X(53), Y(-8), X(57), Y(-3), X(50), Y(-2));
      } else {
        this.artImg(A, 'rift', X(-50), Y(0), 34 * s, dep).setTint(0xc98bff);
        for (let i = 1; i < 10; i++) {
          const t = i / 10,
            x = X(-50 + 86 * t),
            y = Y(-28 * 4 * t * (1 - t));
          g.fillStyle(0xe0c0ff, 0.9).fillCircle(x, y, 1.3 * s);
        }
        g.fillStyle(0xc98bff, 0.22).fillCircle(X(32), Y(2), 26 * s);
        g.lineStyle(1.6 * s, 0xc98bff, 0.8).strokeCircle(X(32), Y(2), 26 * s);
        this.artWorm(A, X(44), Y(0), L, 1.3 * s, dep);
        mob(56, 16, 18);
      }
    }
  }
  // 진화 나무 노드 위치
  treePos(k, j) {
    const cx = 400,
      cy = 204;
    return k == 'p'
      ? [cx, cy - 48 * (j + 1)]
      : k == 'c'
        ? [cx + 84 * (j + 1), cy + 27 * (j + 1)]
        : [cx - 84 * (j + 1), cy + 27 * (j + 1)];
  }
  // 진화 나무 설명 카드 위치
  treeCard(k) {
    return { p: [492, 40], c: [662, 140], v: [20, 140] }[k];
  }
  // 진화 나무 그리기
  treeDraw() {
    const O = this.treeO,
      g = O.g;
    g.clear();
    O.tx.forEach(t => t.destroy());
    O.tx = [];
    const D = o => {
        O.tx.push(o);
        return o;
      },
      dep = 322,
      cx = 400,
      cy = 204;
    const T = (x, y, s, o, ox, oy) =>
      D(
        this.add
          .text(x, y, s, ST(Object.assign({ fontSize: '12px' }, o)))
          .setOrigin(ox ?? 0.5, oy ?? 0.5)
          .setDepth(dep + 0.1)
      );
    for (const k of LK) {
      const t = this.lin[k];
      let px = cx,
        py = cy;
      for (let j = 0; j < 3; j++) {
        const [x, y] = this.treePos(k, j),
          own = j < t;
        g.lineStyle(own ? 4 : 2, LCN[k], own ? 1 : 0.3).lineBetween(px, py, x, y);
        px = x;
        py = y;
      }
      const [x3, y3] = this.treePos(k, 2),
        [qx, qy] = this.treeCard(k);
      g.lineStyle(1.5, LCN[k], 0.3).lineBetween(x3, y3, qx + 59, qy + 35);
    }
    // 가운데: 지금 내 모습 + 탈피 횟수(점)
    g.fillStyle(0x241c38, 1).fillCircle(cx, cy, 25);
    g.lineStyle(2, 0xc98bff, 1).strokeCircle(cx, cy, 25);
    this.artWorm(D, cx + 12, cy, this.lin, 0.95, dep);
    {
      const n = this.lmax(),
        w = n * 8;
      for (let i = 0; i < n; i++)
        g.fillStyle(i < this.molts ? 0xc98bff : 0x3a2f57, 1).fillCircle(cx - w / 2 + 4 + i * 8, cy + 33, 2.6);
    }
    // 특수 스킬 장면 카드 (3단계 → 중간 보스 → ★)
    for (const k of LK) {
      const [x, y] = this.treeCard(k),
        W = 118,
        H = 70,
        dn = this.skl == k,
        qo = this.mq && this.mq.k == k && this.mq.st == 'open';
      g.fillStyle(0x140e24, 1).fillRoundedRect(x, y, W, H, 8);
      g.lineStyle(dn ? 2.5 : 1.5, dn ? 0xffe066 : LCN[k], dn ? 1 : 0.6).strokeRoundedRect(x, y, W, H, 8);
      this.artScene(D, 'sk', k, x + W / 2, y + 29, 0.6, dep);
      if (!dn)
        D(this.add.rectangle(x + W / 2, y + 29, W - 6, 52, 0x0b0716, qo ? 0.15 : 0.45).setDepth(dep + 0.06));
      T(x + W / 2, y + H - 9, (dn ? '★ ' : '☆ ') + MBQ[k].s, {
        fontStyle: 'bold',
        color: dn ? '#ffe066' : qo ? '#ff9af4' : LCS[k]
      });
    }
    // 단계 칸 (네모 썸네일)
    for (const k of LK) {
      const t = this.lin[k];
      for (let j = 0; j < 3; j++) {
        const [x, y] = this.treePos(k, j),
          own = j < t,
          nx = j == t,
          ok = nx && this.nodeOk(k),
          sel = O.sel && O.sel[0] == k && O.sel[1] == j,
          W = 46,
          H = 26;
        if (ok) g.fillStyle(LCN[k], 0.3).fillRoundedRect(x - W / 2 - 4, y - H / 2 - 4, W + 8, H + 8, 8);
        g.fillStyle(0x1c1430, 1).fillRoundedRect(x - W / 2, y - H / 2, W, H, 6);
        g.lineStyle(
          sel ? 3 : own ? 2 : 1.5,
          sel ? 0xffffff : own || nx ? LCN[k] : 0x4a3e66,
          own || nx || sel ? 1 : 0.8
        ).strokeRoundedRect(x - W / 2, y - H / 2, W, H, 6);
        this.artWorm(D, x + 10, y, this.artLv(k, j), 0.8, dep);
        if (!own) D(this.add.rectangle(x, y, W - 3, H - 3, 0x0b0716, nx ? 0.3 : 0.6).setDepth(dep + 0.05));
        if (own || ok) {
          g.fillStyle(own ? LCN[k] : 0x7be0a8, 1).fillCircle(x + W / 2 - 1, y - H / 2 + 1, 6);
          T(x + W / 2 - 1, y - H / 2 + 1, own ? '✓' : '!', {
            fontSize: '12px',
            fontStyle: 'bold',
            color: '#12091f'
          });
        }
        if (k == 'p')
          T(
            x + W / 2 + 6,
            y,
            ND[k][j][0],
            {
              fontSize: '12px',
              fontStyle: own ? 'bold' : 'normal',
              color: own ? LCS[k] : nx ? '#c9c0de' : '#a39bbd'
            },
            0,
            0.5
          );
        else
          T(x, y + H / 2 + 7, ND[k][j][0], {
            fontSize: '12px',
            fontStyle: own ? 'bold' : 'normal',
            color: own ? LCS[k] : nx ? '#c9c0de' : '#a39bbd'
          });
      }
    }
    // 재료 칩: 다음 단계까지 모은 양
    const chip = (k, x, y) => {
      const q = this.lqInfo(k);
      g.fillStyle(0x1c1430, 1).fillRoundedRect(x - 36, y - 10, 72, 20, 10);
      g.lineStyle(1, LCN[k], 0.7).strokeRoundedRect(x - 36, y - 10, 72, 20, 10);
      this.lqIcon(g, k, x - 23, y, 5, LCN[k], 1);
      T(x + 6, y, q.t >= 3 ? '완성' : Math.min(q.a, q.c) + ' / ' + q.c, {
        fontSize: '12px',
        fontStyle: 'bold',
        color: q.st == 'ready' ? '#7be0a8' : '#ece6f7'
      });
    };
    chip('p', 400, 28);
    chip('c', 730, 290);
    chip('v', 70, 290);
    // 누른 칸 설명 (말풍선)
    if (O.sel) {
      const [k, j] = O.sel,
        sk = j == 3,
        t = this.lin[k];
      g.fillStyle(0x1a1330, 0.98).fillRoundedRect(180, 312, 440, 44, 8);
      g.lineStyle(1.5, LCN[k], 0.8).strokeRoundedRect(180, 312, 440, 44, 8);
      const h = sk ? '★ ' + MBQ[k].s : LN[k] + ' ' + (j + 1) + '단계 · ' + ND[k][j][0],
        st = sk
          ? this.skl == k
            ? '얻음'
            : '3단계 → 「' + MBQ[k].q + '」'
          : j < t
            ? '✓ 얻음'
            : j == t
              ? this.nodeOk(k)
                ? '적이 없을 때 탈피!'
                : this.nodeLock(k)
              : '앞 단계 먼저';
      T(192, 323, h, { fontSize: '12px', fontStyle: 'bold', color: LCS[k] }, 0, 0.5);
      T(608, 323, st, { color: '#a99fc2' }, 1, 0.5);
      T(
        192,
        343,
        sk ? MBQ[k].sd : ND[k][j][1],
        { fontSize: '12px', color: '#ece6f7', wordWrap: { width: 416 } },
        0,
        0.5
      );
    } else T(400, 336, '칸을 누르면 설명', { fontSize: '12px', color: '#a39bbd' });
  }
  // 진화 나무 터치 처리
  treeTap(x, y) {
    const O = this.treeO;
    if (!O) return;
    if (O.fs && O.fs.getBounds().contains(x, y)) return;
    if (O.cl && O.cl.getBounds().contains(x, y)) {
      this.treeClose();
      return;
    }
    for (const k of LK)
      for (let j = 0; j < 3; j++) {
        const [nx, ny] = this.treePos(k, j);
        if (Math.abs(nx - x) < 27 && Math.abs(ny - y) < 18) {
          O.sel = [k, j];
          this.treeDraw();
          return;
        }
      }
    for (const k of LK) {
      const [cx0, cy0] = this.treeCard(k);
      if (x > cx0 && x < cx0 + 118 && y > cy0 && y < cy0 + 70) {
        O.sel = [k, 3];
        this.treeDraw();
        return;
      }
    }
    if (O.sel) {
      O.sel = null;
      this.treeDraw();
      return;
    }
    this.treeClose();
  }
  // 진화 나무 닫기
  treeClose() {
    const O = this.treeO;
    if (!O) return;
    O.tx.forEach(t => t.destroy());
    O.forEach(o => o.destroy());
    this.treeO = null;
    if (!O.fp) {
      this.paused = false;
      this.physics.resume();
      this.tweens.resumeAll();
      this.time.paused = false;
    }
  }
  // ===== v98: 진화 나무 화면 없앰 (T 키 · 퀘스트 패널 누르기 · 게임 설명 버튼 모두) =====
  treeOpen() {
    return;
  }
  // 경험치 막대: 화면 맨 밑, 얇고 연하게
  xpDraw(g) {
    const Y = 355,
      H = 5,
      full = this.plv >= 18,
      r = full ? 1 : Math.min(1, this.xp / this.xpn());
    g.fillStyle(0x07040e, 0.35).fillRect(0, Y, 800, H);
    g.fillStyle(0x7cc4ff, 0.28).fillRect(0, Y, 800 * r, H);
    g.fillStyle(0xbfe4ff, 0.25).fillRect(0, Y, 800 * r, 1);
    const s = full
      ? '경험치 MAX'
      : '경험치 ' + Math.floor(this.xp) + ' / ' + this.xpn() + '  [' + (r * 100).toFixed(2) + '%]';
    if (!this.xpT)
      this.xpT = this.add
        .text(400, Y - 1, '', ST({ fontSize: '8px', color: '#ffffff' }))
        .setOrigin(0.5, 1)
        .setDepth(61)
        .setAlpha(0.4);
    if (this.xpT.text !== s) this.xpT.setText(s);
    if (!this.xpL)
      this.xpL = this.add
        .text(6, Y - 1, '', ST({ fontSize: '8px', color: '#ffe9a8' }))
        .setOrigin(0, 1)
        .setDepth(61)
        .setAlpha(0.45);
    const ls = 'Lv.' + this.plv;
    if (this.xpL.text !== ls) this.xpL.setText(ls);
    const vis = !this.gfx || this.gfx.visible;
    this.xpT.setVisible(vis);
    this.xpL.setVisible(false);
  }
  // ===== v45: 물기·섭취 모션 = M3 용수철 꿈틀 (확정) =====
  moStart(k) {
    this.mo = { k, t: 0, dur: k == 'bite' ? 0.24 : 0.34 };
  }
  // 플레이어 머리 움직임 보정(먹는 동안 먹이 쪽으로)
  moApply(dt) {
    const g = this.moG || (this.moG = this.add.graphics().setDepth(10.6));
    g.clear();
    if (this.over || !this.hd || !this.hd.visible) return;
    const hd = this.hd,
      S = this.bsc || 1;
    let a = this.ang;
    // 먹는 동안: 머리가 먹이 쪽으로
    const F = this.moEat && this.moEat.spr ? this.moEat : null;
    if (F) {
      const ta = Math.atan2(F.spr.y - hd.y, F.spr.x - hd.x);
      this.ang += Phaser.Math.Angle.Wrap(ta - this.ang) * Math.min(1, dt * 12);
      a = this.ang;
      hd.setRotation(a);
    }
    const fx = Math.cos(a),
      fy = Math.sin(a),
      px = -fy,
      py = fx,
      now = this.time.now / 1000,
      seg = this.sg,
      mv = (o, dx, dy) => o.setPosition(o.x + dx, o.y + dy);
    const mo = this.mo;
    let q = -1;
    if (mo) {
      mo.t += dt;
      q = mo.t / mo.dur;
      if (q >= 1) {
        this.mo = null;
        q = -1;
      }
    }
    let L = 0;
    if (q >= 0) {
      // 물기 (v56 S3): 몸은 그대로, 송곳니가 다무는 순간 머리만 4px 콕
      L =
        mo.bk == 'c'
          ? (q < 0.3 ? (-2 * q) / 0.3 : q < 0.5 ? -2 + (9 * (q - 0.3)) / 0.2 : 7 * (1 - (q - 0.5) / 0.5)) *
            (1 + (mo.sf || 0))
          : mo.bk == 'v'
            ? q < 0.3
              ? (-3 * q) / 0.3
              : -3 * (1 - (q - 0.3) / 0.7)
            : q < 0.4
              ? 0
              : q < 0.6
                ? (4 * (q - 0.4)) / 0.2
                : 4 * (1 - (q - 0.6) / 0.4);
    } else if (F) {
      // 섭취: 몸 전체가 머리→꼬리로 꿈틀 물결, 먹이가 보랏빛 알갱이로 녹아 머리로
      const T = now * 6;
      seg.forEach((o, i) => o.setScale(S * (1 + 0.16 * Math.max(0, Math.sin(T - i * 1.2)))));
      hd.setScale(S * (1 + 0.07 * Math.max(0, Math.sin(T + 1.2))));
      if (Math.random() < 0.6) {
        const an = Math.random() * 6.283,
          b = this.add
            .circle(F.spr.x + Math.cos(an) * 8, F.spr.y + Math.sin(an) * 8, 1.8, 0xc070ff, 0.8)
            .setDepth(12);
        this.tweens.add({
          targets: b,
          x: hd.x,
          y: hd.y,
          scale: 0.3,
          alpha: 0,
          duration: 380,
          ease: 'Quad.in',
          onComplete: () => b.destroy()
        });
      }
    }
    if (L) mv(hd, fx * L, fy * L);
  }

