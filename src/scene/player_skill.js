// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 대시·특수 스킬·물기 범위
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
        .text(690, 318, '', ST({ fontSize: '12px', fontStyle: 'bold', color: '#ffffff', align: 'center' }))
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
    const t = { touch: '대시', pad: '대시\nB', kb: '대시\nR' }[this.inMode()];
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
        .text(676, 228, '', ST({ fontSize: '12px', fontStyle: 'bold', color: '#12091f', align: 'center' }))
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
          .text(712, 184, '', ST({ fontSize: '12px', fontStyle: 'bold', color: '#ffe9a8' }))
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
        .text(p.x, p.y - 18, '회피', ST({ fontSize: '12px', color: '#9a92a8' }))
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
