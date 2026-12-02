// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // HUD 그리기(체력·에너지·재료·레벨)
  hud() {
    const ctx = {};
    if (this.hud_bars(ctx)) return;
    if (this.hud_joy(ctx)) return;
    if (this.hud_molt(ctx)) return;
    if (this.hud_map(ctx)) return;
    if (this.hud_foes(ctx)) return;
    if (this.hud_lin(ctx)) return;
  }
  // HUD 그리기 — bars(hud에서 나눔)
  hud_bars(ctx) {
    ctx.g = this.gfx;
    ctx.g.clear();
    const GL = this.gL;
    ctx.GR = this.gR;
    GL.clear();
    ctx.GR.clear();
    GL.fillStyle(0x3a2f57).fillRoundedRect(44, 13, 96, 6, 3);
    {
      const gr = (this.enG =
        this.enG == null || this.enG < this.en
          ? this.en
          : this.enG - Math.max(0.15, (this.enG - this.en) * 0.05));
      if (gr > this.en) GL.fillStyle(0xffffff, 0.5).fillRect(44, 13, 96 * Math.min(1, gr / this.emax), 6);
    }
    {
      const pa = this.hA ? this.hA.L : 1;
      ctx.g.fillStyle(0x2a2342, 0.9 * pa).fillCircle(215, 16, 8);
      ctx.g.fillStyle(0xece6f7, pa).fillRect(211.5, 12, 2.5, 8).fillRect(216, 12, 2.5, 8);
    }
    {
      const lo = this.en / this.emax < 0.25,
        pu = 0.5 + 0.5 * Math.sin(this.time.now / 150);
      GL.fillStyle(lo ? (pu > 0.5 ? 0xff3a5a : 0xd94f8c) : 0xd94f8c).fillRect(
        44,
        13,
        Math.max(0, 96 * Math.min(1, this.en / this.emax)),
        6
      );
      this.t1.setColor(lo ? '#ff8a9a' : '#ece6f7');
      if (this.tHp) this.tHp.setColor(lo ? '#ff8a9a' : '#c9c0de');
      if (!this.vig) this.vig = this.add.graphics().setDepth(48);
      this.vig.clear();
      if (lo && !this.over) {
        const a = (0.12 + 0.18 * pu) * (1 - (this.en / this.emax / 0.25) * 0.5);
        for (let i = 0; i < 5; i++) {
          this.vig
            .lineStyle(10, 0xff2a4a, a * (1 - i / 5))
            .strokeRect(5 + i * 10, 5 + i * 10, 790 - i * 20, 350 - i * 20);
        }
      }
      if (lo && !this.loW && !this.over) {
        this.loW = 1;
        this.pop('체력 부족 — 먹이를 섭취해 회복할 것', 400, 150);
      } else if (this.en / this.emax > 0.35) this.loW = 0;
    }
  }
  // HUD 그리기 — joy(hud에서 나눔)
  hud_joy(ctx) {
    this.xpDraw(ctx.g);
    this.bodyHp(ctx.g);
    const J = this.joy && this.joy.isDown,
      jo = this.jo || { x: 0, y: 0 };
    let kx = jo.x,
      ky = jo.y;
    if (J) {
      const vx = this.joy.x / VZ - jo.x,
        vy = this.joy.y / VZ - jo.y,
        l = Math.hypot(vx, vy) || 1,
        m = Math.min(l, 46);
      kx += (vx / l) * m;
      ky += (vy / l) * m;
    }
    // 조작 버튼 밑에 플레이어·몬스터·먹이가 있으면 버튼을 흐리게
    ctx.und = (cx, cy, r) => {
      const p = this.pl;
      if (Math.hypot(p.x - cx, p.y - cy) < r + 14) return 1;
      for (const m of this.cur.en)
        if (
          m.on &&
          m.spr &&
          m.spr.visible &&
          !(m.k == 'rek' && m.st == 'under') &&
          Math.hypot(m.x - cx, m.y - cy) < r + 16
        )
          return 1;
      for (const f of this.cur.food)
        if (f.on && f.spr && Math.hypot(f.spr.x - cx, f.spr.y - cy) < r + 8) return 1;
      for (const k in this.cur.hp || {})
        if (
          this.cur.d[k] &&
          (this.cur.ct[k] == 'hole' || this.cur.ct[k] == 'rift' || this.cur.ct[k] == 'vort')
        ) {
          const [hc, hr] = this.cur.hp[k];
          if (Math.hypot((hc + 0.5) * 40 - cx, (hr + 0.5) * 40 - cy) < r + 22) return 1;
        }
      return 0;
    };
    this.bA = this.bA || { J: 1, E: 1, M: 1, A: 1 };
    const kb = 0.2;
    this.bA.J += ((J ? 1 : 0) - this.bA.J) * 0.35;
    this.bA.E += ((ctx.und(752, 310, 26) && !(this.eat && this.eat.isDown) ? 0.3 : 1) - this.bA.E) * kb;
    this.bA.A =
      (this.bA.A ?? 1) +
      ((ctx.und(752, 226, 34) && !(this.atk && this.atk.isDown) ? 0.3 : 1) - (this.bA.A ?? 1)) * kb;
    this.bA.M += ((ctx.und(636, 296, 30) ? 0.35 : 1) - this.bA.M) * kb;
    if (this.bA.J > 0.02 && this.jo) {
      const a = this.bA.J;
      ctx.g.fillStyle(0x241c38, 0.3 * a).fillCircle(jo.x, jo.y, 55);
      ctx.g.lineStyle(1.5, 0xa08cdc, 0.5 * a).strokeCircle(jo.x, jo.y, 55);
      ctx.g.fillStyle(0xa65cff, 0.65 * a).fillCircle(kx, ky, 20);
      ctx.g.lineStyle(1, 0xe0c8ff, 0.6 * a).strokeCircle(kx, ky, 20);
    }
    // 처음 한 번만: 어디를 눌러야 하는지 흐린 고리로 안내 (터치 기기)
    if (!window.__vpJoyUsed && this.sys.game.device.input.touch && !this.boss) {
      const pu = 0.5 + 0.5 * Math.sin(this.time.now / 400);
      ctx.g.lineStyle(1.5, 0xa08cdc, 0.25 + 0.2 * pu).strokeCircle(110, 270, 55);
      ctx.g.fillStyle(0xa65cff, 0.18 + 0.12 * pu).fillCircle(110, 270, 20);
      if (!this.jhT)
        this.jhT = this.add
          .text(110, 203, '왼쪽을 누르고 끌면 이동', ST({ fontSize: '12px', color: '#c8b8ee' }))
          .setOrigin(0.5)
          .setDepth(61);
      this.jhT.setAlpha(0.55 + 0.3 * pu);
    } else if (this.jhT) {
      this.jhT.destroy();
      this.jhT = null;
    }
    {
      const ed = this.eat && this.eat.isDown;
      ctx.g.fillStyle(ed ? 0x7be0a8 : 0x3f8a66, (ed ? 0.85 : 0.42) * this.bA.E).fillCircle(752, 310, 26);
      ctx.g.lineStyle(1.5, 0xb8f0d0, 0.6 * this.bA.E).strokeCircle(752, 310, 26);
      if (this.etx) this.etx.setAlpha((ed ? 1 : 0.75) * this.bA.E);
    }
    {
      const ad = (this.atk && this.atk.isDown) || this.chg,
        cf = this.chg ? this.chg.t / 1.2 : 0,
        ac = this.domK() == 'c' ? 0x6f8fd8 : 0xd94f8c;
      ctx.g.fillStyle(ad ? 0xffffff : ac, (ad ? 0.35 + 0.3 * cf : 0.45) * this.bA.A).fillCircle(752, 226, 34);
      ctx.g.lineStyle(2, ac, 0.8 * this.bA.A).strokeCircle(752, 226, 34);
      if (cf > 0)
        ctx.g.lineStyle(4, 0xbfeaff, 0.95)
          .beginPath()
          .arc(752, 226, 38, -Math.PI / 2, -Math.PI / 2 + cf * 6.283, false)
          .strokePath();
      if (this.atx)
        this.atx
          .setText(this.domK() == 'c' ? '박치기' : this.domK() == 'v' ? '구체' : '공격')
          .setAlpha((ad ? 1 : 0.8) * this.bA.A);
    }
  }
  // HUD 그리기 — molt(hud에서 나눔)
  hud_molt(ctx) {
    ctx.msf = this.moltSafe();
    if (ctx.msf && (this.cur.tr == 'haven' || this.moltPts() >= 3)) {
      const ok = this.moltPts() >= 3;
      ctx.g.fillStyle(
        ok ? 0x7be0a8 : 0x3a2f57,
        (ok ? 0.75 + 0.2 * Math.sin(this.time.now / 200) : 0.8) * this.bA.M
      ).fillCircle(636, 296, 30);
      this.mtx
        .setVisible(true)
        .setColor(ok ? '#12091f' : '#a99fc2')
        .setAlpha(this.bA.M);
    } else this.mtx.setVisible(false);
    // 처음 보는 몬스터 소개 (판마다 종류별 1번)
    if (!this.mcard && !this.over) {
      const IN = {
        kha: [
          '낫그늘',
          '바위·광물 틈에 숨어 진동을 느끼는 매복 사냥꾼 · 숨은 곳에서 가끔 눈이 빛난다 · 다가오면 덮쳐 집게로 잡고 꼬리 독침(붉은 줄) · 붉은 부채꼴 = 집게'
        ],
        rek: [
          '땅울음',
          '땅속에서 발소리를 듣는 매복자 · 진드기·개구리, 굶주리면 유생·칠성장어까지 · 천천히 움직이면 못 느낀다 · 붉은 원 = 솟구치기'
        ],
        gna: [
          '제르사이 유생',
          '결정을 갉아 먹는 순한 유생 · 놀라면 몸을 말고 무리에 알린다 · 땅울음의 먹이 · 잡으면 체력과 무기물'
        ],
        lmp: [
          '공허 칠성장어',
          '소용돌이에 사는 흡혈 물고기 · 한 입 물고 소용돌이로 달아난다 · 진드기·개구리를 노리고 낫그늘을 피한다'
        ],
        vdl: ['보이드링', '소용돌이에서 떼로 나온다 · 나오는 수가 정해져 있다'],
        spn: [
          '가시 산호충',
          '산호 속에 숨어 가시 3발을 쏜다 · 노란 조준선 = 발사 예고 · 산호를 물어 부수면 끌려 나온다'
        ],
        lsp: ['빛 포자', '빛줄기에 닿아 있을 때만 빛 화살을 쏜다 · 그림자·기둥 뒤에서는 안전'],
        qn: ['산호 여왕 (정예)', '주변에 산호 감옥을 키우고 가시 산호충을 부른다 · 분홍 원 = 감옥 예고'],
        em: [
          '라벤더 아래의 여제',
          '수면 아래에서는 닿지 않는다 · 수면 위로 솟을 때 물 것 · 2페이즈: 거울 속의 나로 물 것'
        ],
        rw: [
          '공허를 걷는 자',
          '틈을 밟고 나타난다 · 4번 걷고 나면 지친다 — 그때 물 것 · 곁에서 물거나 침을 쏠수록 메아리(점 5개)가 차오른다'
        ],
        wd: [
          '감시자 (정예)',
          '빛줄기로 쫓다가 오래 비추면 광선 · 앞껍질은 물기를 막는다 — 뒤로 돌아가 등(약점)을 노릴 것'
        ]
      };
      for (const m of this.cur.en) {
        if (!m.on || !m.spr || !m.spr.visible || m.hid || (m.k == 'rek' && m.st == 'under')) continue;
        const k = m.k || 'kha';
        if (this.seenM[k] || Math.hypot(m.x - this.pl.x, m.y - this.pl.y) > 300) continue;
        if (this.cur.tr == 'dark' && Math.hypot(m.x - this.pl.x, m.y - this.pl.y) > 110) continue;
        this.seenM[k] = 1;
        const c = (this.mcard = this.add
          .text(
            400,
            316,
            IN[k][0],
            ST({
              fontSize: '13px',
              fontStyle: 'bold',
              align: 'center',
              color: '#ece6f7',
              backgroundColor: '#2a1f40',
              padding: { x: 12, y: 5 }
            })
          )
          .setOrigin(0.5)
          .setDepth(62));
        this.tweens.add({
          targets: c,
          alpha: 0,
          delay: 2500,
          duration: 500,
          onComplete: () => {
            c.destroy();
            if (this.mcard === c) this.mcard = null;
          }
        });
        break;
      }
    }
    if (this.molts == 0 && this.moltPts() >= 3 && !this.mxS && !this.over) {
      this.mxS = 1;
      const ih = this.moltSafe(),
        tt = this.add
          .text(
            400,
            150,
            '탈피 재료가 모였다! (적 없을 때 탈피 버튼' + ({ touch: ')', pad: ' RB)', kb: ' F)' }[this.inMode()]),
            ST({
              fontSize: '14px',
              align: 'center',
              color: '#c9f7dd',
              backgroundColor: '#163024',
              padding: { x: 14, y: 9 }
            })
          )
          .setOrigin(0.5)
          .setDepth(62);
      this.tweens.add({ targets: tt, alpha: 0, delay: 5000, duration: 700, onComplete: () => tt.destroy() });
    }
    if (!ctx.msf && this.moltPts() >= 3) {
      const hv = this.lv.rooms.find(r => r.tr == 'haven');
      if (hv) {
        const dx = hv.c - this.cur.c,
          dy = hv.r - this.cur.r,
          l = Math.hypot(dx, dy * 1.6) || 1,
          ux = dx / l,
          uy = (dy * 1.6) / l,
          k = Math.min(320 / Math.max(Math.abs(ux), 0.01), 120 / Math.max(Math.abs(uy), 0.01)),
          ax = 400 + ux * k,
          ay = 180 + uy * k,
          al = 0.6 + 0.35 * Math.sin(this.time.now / 180),
          an = Math.atan2(uy, ux);
        ctx.g.fillStyle(0x7be0a8, al).fillTriangle(
          ax + Math.cos(an) * 14,
          ay + Math.sin(an) * 14,
          ax + Math.cos(an + 2.5) * 11,
          ay + Math.sin(an + 2.5) * 11,
          ax + Math.cos(an - 2.5) * 11,
          ay + Math.sin(an - 2.5) * 11
        );
        if (!this.hvT)
          this.hvT = this.add
            .text(0, 0, '둥지', ST({ fontSize: '12px', color: '#7be0a8', fontStyle: 'bold' }))
            .setOrigin(0.5)
            .setDepth(61);
        this.hvT
          .setVisible(true)
          .setPosition(ax - Math.cos(an) * 20, ay - Math.sin(an) * 20)
          .setAlpha(al);
      }
    } else if (this.hvT) this.hvT.setVisible(false);
  }
  // HUD 그리기 — map(hud에서 나눔)
  hud_map(ctx) {
    if (this.exT > 0)
      ctx.g.lineStyle(4, 0xffd27a, 0.95)
        .beginPath()
        .arc(400, 180, 34, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, this.exT), false)
        .strokePath();
    if (this.exR && this.lv.exit && this.cur !== this.lv.exit && !(!ctx.msf && this.moltPts() >= 3)) {
      const ex = this.lv.exit,
        dx = ex.c - this.cur.c,
        dy = ex.r - this.cur.r,
        l = Math.hypot(dx, dy * 1.6) || 1,
        ux = dx / l,
        uy = (dy * 1.6) / l,
        k = Math.min(320 / Math.max(Math.abs(ux), 0.01), 120 / Math.max(Math.abs(uy), 0.01)),
        ax = 400 + ux * k,
        ay = 180 + uy * k,
        al = 0.6 + 0.35 * Math.sin(this.time.now / 180),
        an = Math.atan2(uy, ux);
      ctx.g.fillStyle(0xff7aa8, al).fillTriangle(
        ax + Math.cos(an) * 14,
        ay + Math.sin(an) * 14,
        ax + Math.cos(an + 2.5) * 11,
        ay + Math.sin(an + 2.5) * 11,
        ax + Math.cos(an - 2.5) * 11,
        ay + Math.sin(an - 2.5) * 11
      );
      if (!this.exTx)
        this.exTx = this.add
          .text(0, 0, '출구', ST({ fontSize: '12px', color: '#ffd27a', fontStyle: 'bold' }))
          .setOrigin(0.5)
          .setDepth(61);
      this.exTx
        .setVisible(true)
        .setPosition(ax - Math.cos(an) * 20, ay - Math.sin(an) * 20)
        .setAlpha(al);
    } else if (this.exTx) this.exTx.setVisible(false);
    for (const m of this.lv.rooms) {
      const c =
        m === this.cur
          ? 0xece6f7
          : m === this.lv.exit && (m.seen || this.exR)
            ? 0xe0a84a
            : m.seen
              ? 0xa65cff
              : 0x3a2f57;
      ctx.GR.fillStyle(c).fillRect(722 + m.c * 16, 58 + m.r * 16, 14, 14);
      if ((m.seen || m.tr == 'haven') && m.tr)
        ctx.GR.fillStyle(TR[m.tr][1]).fillRect(726 + m.c * 16, 62 + m.r * 16, 6, 6);
    }
    const CC = { hole: 0xa07850, rift: 0xc070ff, vort: 0x7ff0ff, gate: 0xff7a9a, cave: 0x8a7ab0 },
      Lv = this.lv;
    for (const m of Lv.rooms) {
      const e = Lv.at(m.r, m.c + 1),
        so = Lv.at(m.r + 1, m.c);
      if (m.d.E && (m.seen || e.seen)) ctx.GR.fillStyle(CC[m.ct.E]).fillRect(736 + m.c * 16, 63 + m.r * 16, 2, 4);
      if (m.d.S && (m.seen || so.seen))
        ctx.GR.fillStyle(CC[m.ct.S]).fillRect(727 + m.c * 16, 72 + m.r * 16, 4, 2);
    }
    for (const f of this.cur.food)
      if (f.on && f.p > 0) {
        ctx.g.fillStyle(0x3a2f57).fillRect(f.spr.x - 14, f.spr.y - 24, 28, 5);
        ctx.g.fillStyle(0x7be0a8).fillRect(f.spr.x - 14, f.spr.y - 24, 28 * Math.min(1, f.p), 5);
      }
  }
  // HUD 그리기 — foes(hud에서 나눔)
  hud_foes(ctx) {
    const dk = this.cur.tr == 'dark';
    for (const m of this.cur.en) if (m.lvT) m.lvT.setVisible(false);
    for (const m of this.cur.en)
      if (m.on && m.spr && !m.hid && !(m.k == 'rek' && m.st != 'up' && m.st != 'dig')) {
        if (m.k == 'sw') {
          this.swBar(ctx.g, m);
          continue;
        }
        if (m.mb) {
          this.mbBar(ctx.g, m);
          continue;
        }
        if (dk && this.lin.v < 1 && Math.hypot(m.x - this.pl.x, m.y - this.pl.y) > 110) continue;
        if (m.k == 'lmp' && m.spr.alpha < 0.6) continue;
        const mh = m.mh || MON(m.k).hp,
          r = Math.max(0, Math.min(1, m.hp / mh)),
          w = { rek: 34, gna: 22, vdl: 16, spn: 22, lsp: 14, qn: 46, wd: 52 }[m.k] || 28,
          yy =
            m.spr.y -
            (m.k == 'gna'
              ? 18 * (m.sz || 1)
              : { rek: 36, vdl: 16, spn: 20, lsp: 16, qn: 38, wd: 34 }[m.k] || 22);
        ctx.g.fillStyle(0x12091f, 0.85).fillRect(m.spr.x - w / 2 - 1, yy - 1, w + 2, 6);
        if (m.lvT && m.k != 'vdl' && m.k != 'lsp') {
          const df = m.lv - this.plv,
            lc = df >= 2 ? '#ff7a7a' : df <= -2 ? '#a0a0b8' : '#ffffff';
          m.lvT.setVisible(true).setPosition(m.spr.x - w / 2 - 3, yy + 2);
          if (m.lvc !== lc) {
            m.lvT.setColor(lc);
            m.lvc = lc;
          }
        }
        ctx.g.fillStyle(
          {
            gna: 0x7cc4ff,
            rek: 0xc070ff,
            vdl: 0xffe066,
            spn: 0xd070ff,
            lsp: 0x8fdcff,
            qn: 0xff6ab0,
            wd: 0xff9a4a
          }[m.k] || 0xff4a6a
        ).fillRect(m.spr.x - w / 2, yy, w * r, 4);
        if (!m.k || m.k == 'rek') {
          const hv = Math.max(0, (m.hg ?? 70) / 100);
          ctx.g.fillStyle(0x12091f, 0.85).fillRect(m.spr.x - w / 2 - 1, yy + 5, w + 2, 4);
          ctx.g.fillStyle(m.hg < 40 ? 0xff7a2a : 0xffd060).fillRect(m.spr.x - w / 2, yy + 6, w * hv, 2);
        }
      }
    {
      const a = 'Lv.' + this.plv,
        b = Math.ceil(this.en) + '/' + this.emax + (this.lin.c >= 3 && !this.rvU ? ' ✦' : '');
      if (this.t1.text !== a) this.t1.setText(a);
      if (this.tHp && this.tHp.text !== b) this.tHp.setText(b);
    }
    {
      let hint =
        this.molts >= this.lmax()
          ? (this.zi || 1) < 2
            ? '1구역 변이 한계 (3/3)'
            : '변이 한계 도달 (5/5)'
          : '진화 완료';
      if (this.canMolt()) hint = '탈피 가능 (적이 없을 때)';
      else {
        let b = null,
          br = -1;
        for (const k of LK) {
          const t = this.lin[k];
          if (this.molts >= this.lmax() || t >= 3 || (t == 2 && !LK.some(o => o != k && this.lin[o] >= 1)))
            continue;
          const r = this.lavail(k) / this.lcost(k);
          if (r > br) {
            br = r;
            b = k;
          }
        }
        if (b)
          hint =
            LN[b] + ' ' + (this.lin[b] + 1) + '단계 ' + Math.max(0, this.lavail(b)) + ' / ' + this.lcost(b);
      }
      if (0) {
        if (!this.rgT)
          this.rgT = LK.map((k, i) =>
            this.add
              .text(684 + i * 40, 150, LN[k][0], ST({ fontSize: '12px', fontStyle: 'bold', color: LCS[k] }))
              .setOrigin(0.5)
              .setDepth(61)
          );
        const ua = ctx.und(724, 150, 44) ? 0.55 : 1;
        LK.forEach((k, i) => {
          const x = 684 + i * 40,
            y = 150,
            t = this.lin[k],
            lk = this.nodeLock(k),
            ok = lk === '',
            r = t >= 3 ? 1 : Math.max(0, Math.min(1, this.lavail(k) / this.lcost(k)));
          ctx.g.fillStyle(0x0d0818, 0.75 * ua).fillCircle(x, y, 15);
          ctx.g.lineStyle(3, 0x3a2f57, ua).strokeCircle(x, y, 12);
          if (r > 0)
            ctx.g.lineStyle(3, LCN[k], ua * (ok && t < 3 ? 0.7 + 0.3 * Math.sin(this.time.now / 150) : 1))
              .beginPath()
              .arc(x, y, 12, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r, false)
              .strokePath();
          for (let j = 0; j < 3; j++)
            ctx.g.fillStyle(j < t ? LCN[k] : 0x3a2f57, ua).fillCircle(x - 6 + j * 6, y + 19, 2);
          this.rgT[i].setAlpha(ua);
        });
        if (!this.rgL)
          this.rgL = this.add
            .text(
              724,
              180,
              { touch: '눌러서 진화 나무', pad: 'BACK: 진화 나무', kb: 'T: 진화 나무' }[this.inMode()],
              ST({ fontSize: '12px', color: '#a99fc2' })
            )
            .setOrigin(0.5)
            .setDepth(61);
        this.rgL.setVisible(this.time.now - this.t0 < 25000).setAlpha(ua);
      }
      if (this.sil > 0) {
        ctx.g.lineStyle(2, 0xb0a0d0, 0.5 + 0.4 * Math.sin(this.time.now / 90)).strokeCircle(
          this.pl.x,
          this.pl.y,
          22
        );
      }
      this.t2.setText('구역 ' + this.zi + ' / 3\n변이 ' + this.molts + ' / ' + this.lmax());
      this.lqDraw();
    }
  }
  // HUD 그리기 — lin(hud에서 나눔)
  hud_lin(ctx) {
    if (this.lin.v >= 1) {
      const GR2 = this.gR,
        pu = 0.55 + 0.3 * Math.sin(this.time.now / 160);
      for (const m of this.cur.en) {
        if (!m.on) continue;
        if (m.k == 'rek' && m.st != 'up') {
          ctx.g.lineStyle(2, m.trk > 0 ? 0xff5a7a : 0xc070ff, pu).strokeCircle(m.x, m.y, 16);
        } else if (!m.k && (m.st == 'idle' || m.st == 'hunt' || m.st == 'eat')) {
          ctx.g.lineStyle(1.5, 0xc070ff, pu * 0.8).strokeCircle(m.x, m.y, 18);
        } else if (m.k == 'spn' && m.st == 'hide') {
          ctx.g.lineStyle(1.5, 0xc070ff, pu * 0.8).strokeCircle(m.x, m.y, 15);
        }
      }
      const D = { N: [-1, 0], S: [1, 0], W: [0, -1], E: [0, 1] };
      for (const k in D) {
        if (!this.cur.d[k]) continue;
        const b = this.lv.at(this.cur.r + D[k][0], this.cur.c + D[k][1]);
        if (!b) continue;
        const n = Math.min(4, b.en.filter(e => e.on && e.k != 'gna').length);
        for (let q = 0; q < n; q++)
          GR2.fillStyle(0xff5a7a, 1).fillRect(723 + b.c * 16 + q * 3, 59 + b.r * 16, 2, 2);
      }
    }
    // HUD 패널 아래에 플레이어·몬스터가 있으면 패널을 투명하게 (가려진 적이 안 보이던 문제)
    {
      const occ = (x0, y0, x1, y1) => {
        const p = this.pl;
        if (p.x > x0 - 12 && p.x < x1 + 12 && p.y > y0 - 12 && p.y < y1 + 18) return 1;
        for (const m of this.cur.en)
          if (
            m.on &&
            m.spr &&
            m.spr.visible &&
            !(m.k == 'rek' && m.st == 'under') &&
            m.x > x0 - 14 &&
            m.x < x1 + 14 &&
            m.y > y0 - 14 &&
            m.y < y1 + 22
          )
            return 1;
        return 0;
      };
      const tl = occ(8, 6, 228, 26) || occ(8, 30, 8 + (this.lqW || 110), 30 + (this.lqH || 20)) ? 0.22 : 1,
        tr = occ(640, 6, 794, 130) ? 0.22 : 1,
        k = 0.18;
      this.hA.L += (tl - this.hA.L) * k;
      this.hA.R += (tr - this.hA.R) * k;
      this.pnL.setAlpha(this.hA.L);
      this.gL.setAlpha(this.hA.L);
      this.t1.setAlpha(this.hA.L);
      if (this.tHp) this.tHp.setAlpha(this.hA.L);
      if (this.gQ) this.gQ.setAlpha(this.hA.L);
      for (const k in this.lqT || {}) this.lqT[k].setAlpha(this.hA.L);
      this.pnR.setAlpha(this.hA.R);
      this.gR.setAlpha(this.hA.R);
      this.t2.setAlpha(this.hA.R);
    }
  }
