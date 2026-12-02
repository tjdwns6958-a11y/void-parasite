// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
// (v161 나눔) 배경·구역 분위기·맵·물방울
  // ===== v117 배경: 방 한 장짜리 바닥 + 울퉁불퉁한 동굴 벽 (3안) =====
  v117Bg() {
    return window.__vpBg != null ? window.__vpBg : V117B;
  }
  // 방 테두리(바위 틀) 그리기
  v117Frame(a) {
    const st = this.v117Bg();
    if (!st) return;
    const z = Math.min(3, this.zi || 1),
      key = 'fr117' + st + z + '_' + this.lv.rooms.indexOf(a) + '_' + a.r + '_' + a.c + (a.tr || '');
    if (!this.textures.exists(key)) {
      const W = 800,
        H = 360,
        cv = document.createElement('canvas');
      cv.width = W;
      cv.height = H;
      const x = cv.getContext('2d'),
        im = x.createImageData(W, H),
        d = im.data,
        S = (a.r * 7 + a.c * 13 + 1) * 3 + st.charCodeAt(0);
      const cvk = k => a.d[k] && (a.ct[k] == 'cave' || a.ct[k] == 'gate'),
        gN = cvk('N'),
        gS = cvk('S'),
        gW = cvk('W'),
        gE = cvk('E'),
        JT = [];
      for (let k = 1; k <= 8; k++) {
        const a = new Float32Array(802);
        for (let t = 0; t < 802; t++)
          a[t] = (v117f(t / 46, k, S) * 2 - 1) * 8 + (v117n(t / 9, k + 3, S) - 0.5) * 3;
        JT[k] = a;
      }
      const J = (t, k) => JT[k][Math.max(0, Math.min(801, t | 0))];
      const dep = (px, py) => {
        let m = -99;
        const top = 40 + J(px, 1) - py,
          bot = py - (320 - J(px, 2)),
          lef = 40 + J(py, 3) - px,
          rig = px - (760 - J(py, 4));
        const gx = px < 320 ? 320 - px : px > 480 ? px - 480 : -Math.min(px - 320, 480 - px),
          gy = py < 120 ? 120 - py : py > 240 ? py - 240 : -Math.min(py - 120, 240 - py);
        m = Math.max(
          gN ? Math.min(top, gx + J(px, 5) * 0.5) : top,
          gS ? Math.min(bot, gx + J(px, 6) * 0.5) : bot,
          gW ? Math.min(lef, gy + J(py, 7) * 0.5) : lef,
          gE ? Math.min(rig, gy + J(py, 8) * 0.5) : rig
        );
        return m;
      };
      const pal =
        st == 'A'
          ? z == 1
            ? [
                [36, 32, 46],
                [64, 58, 78],
                [94, 86, 112],
                [156, 146, 178]
              ]
            : z == 2
              ? [
                  [16, 11, 28],
                  [32, 22, 52],
                  [52, 36, 82],
                  [104, 74, 164]
                ]
              : [
                  [10, 6, 18],
                  [22, 12, 36],
                  [40, 22, 64],
                  [88, 50, 144]
                ]
          : st == 'B'
            ? z == 1
              ? [
                  [26, 12, 32],
                  [40, 18, 48],
                  [56, 26, 66],
                  [110, 54, 120]
                ]
              : [
                  [18, 14, 36],
                  [30, 22, 56],
                  [44, 32, 80],
                  [90, 66, 140]
                ]
            : z == 1
              ? [
                  [16, 12, 22],
                  [34, 26, 42],
                  [56, 44, 66],
                  [92, 76, 104]
                ]
              : [
                  [12, 14, 24],
                  [28, 30, 48],
                  [46, 50, 76],
                  [80, 86, 120]
                ];
      for (let py = 0; py < H; py++)
        for (let px = 0; px < W; px++) {
          if (px > 70 && px < 730 && py > 70 && py < 290) continue;
          const o = (py * W + px) * 4,
            m = dep(px, py);
          if (m <= 0) {
            if (m > -7) {
              const sh = dep(px - 3, py - 4) > 0 ? 0.45 : 0;
              if (sh) {
                d[o + 3] = sh * 255 * (1 + m / 7);
              }
            }
            continue;
          }
          const n = v117n(px / 9, py / 9, S + 11) * 0.7 + v117h(px >> 1, py >> 1, S) * 0.3,
            by = V117BAY[(py & 3) * 4 + (px & 3)];
          let c;
          if (st == 'A') {
            const lv = m < 2.5 ? 3 : m < 6 ? 2 : (n + by * 0.25 > 0.55 ? 1 : 0) + (m > 22 ? -1 : 0);
            c = pal[Math.max(0, lv)];
            const lit = dep(px - 2, py - 2) <= 0 && m < 5;
            if (lit) c = pal[3];
          } else if (st == 'B') {
            const rid = Math.sin(m * 0.3 + n * 4);
            let lv = m < 2 ? 3 : rid > 0.75 ? 2 : rid > -0.5 ? 1 : 0;
            if (v117n(px / 7, py / 7, S + 5) > 0.86 && m > 6) lv = 3;
            c = pal[lv];
          } else {
            const band = Math.floor((py * 0.8 + px * 0.25 + n * 14) / 7) % 3;
            let lv = m < 2.5 ? 3 : band == 0 ? 2 : band == 1 ? 1 : 0;
            if (m > 26) lv = Math.min(lv, 1);
            c = pal[lv];
          }
          d[o] = c[0];
          d[o + 1] = c[1];
          d[o + 2] = c[2];
          d[o + 3] = 255;
        }
      x.putImageData(im, 0, 0);
      if (st == 'A') {
        const sh = (bx, by, ang, L, w, c1, c2) => {
          const ca = Math.cos(ang),
            sa = Math.sin(ang);
          x.fillStyle = c1;
          x.beginPath();
          x.moveTo(bx - sa * w, by + ca * w);
          x.lineTo(bx + ca * L, by + sa * L);
          x.lineTo(bx + sa * w, by - ca * w);
          x.closePath();
          x.fill();
          x.fillStyle = c2;
          x.beginPath();
          x.moveTo(bx, by);
          x.lineTo(bx + ca * L, by + sa * L);
          x.lineTo(bx + sa * w, by - ca * w);
          x.closePath();
          x.fill();
        };
        let n = 0;
        for (let t = 0; t < 2400 && n < 14; t += 37) {
          const r = v117h(t, n, S);
          if (r > 0.16) continue;
          const side = t % 4,
            u = v117h(t, 1, S + 1);
          let px, py, ang;
          if (side == 0) {
            px = 60 + u * 680;
            py = 40 + J(px, 1) - 1;
            ang = Math.PI / 2;
          } else if (side == 1) {
            px = 60 + u * 680;
            py = 320 - J(px, 2) + 1;
            ang = -Math.PI / 2;
          } else if (side == 2) {
            py = 60 + u * 240;
            px = 40 + J(py, 3) - 1;
            ang = 0;
          } else {
            py = 60 + u * 240;
            px = 760 - J(py, 4) + 1;
            ang = Math.PI;
          }
          if (dep(px, py) < -1 || dep(px, py) > 4) continue;
          n++;
          const tl = v117h(t, 2, S) < 0.5,
            c1 = tl ? '#22446e' : '#3c2478',
            c2 = tl ? '#5a8cb8' : '#8466c8';
          for (let k = 0; k < 3; k++)
            sh(
              px + (k - 1) * 5 * Math.abs(Math.sin(ang)) + (k - 1) * 5 * Math.abs(Math.cos(ang)) * 0,
              py + (k - 1) * 5 * Math.abs(Math.cos(ang)),
              ang + (k - 1) * 0.45,
              9 + v117h(t, k + 3, S) * 9 - (k != 1 ? 4 : 0),
              2.6,
              c1,
              c2
            );
        }
      }
      this.textures.addCanvas(key, cv).setFilter(Phaser.Textures.FilterMode.NEAREST);
    }
    this.dec.push(this.add.image(400, 180, key).setDepth(2.05));
  }
  // ===== v118 구역별 분위기: 1구역 밝은 수정 동굴(빛줄기·먼지) / 2구역 공허가 스며듦(보라 티끌·짙은 어둠) / 3구역 공허 =====
  v118Amb(a) {
    if (this.mbOn || a.tr == 'void') return;
    const z = Math.min(3, this.zi || 1),
      dark = a.tr == 'dark';
    if (!this.textures.exists('v116vig')) {
      const cv = document.createElement('canvas');
      cv.width = 400;
      cv.height = 180;
      const x = cv.getContext('2d'),
        g = x.createRadialGradient(200, 90, 40, 200, 90, 230);
      g.addColorStop(0, 'rgba(6,3,14,0)');
      g.addColorStop(0.55, 'rgba(6,3,14,.18)');
      g.addColorStop(1, 'rgba(4,2,10,.78)');
      x.fillStyle = g;
      x.fillRect(0, 0, 400, 180);
      this.textures.addCanvas('v116vig', cv);
    }
    if (!this.textures.exists('v116mote')) {
      const cv = document.createElement('canvas');
      cv.width = cv.height = 16;
      const x = cv.getContext('2d'),
        g = x.createRadialGradient(8, 8, 0, 8, 8, 8);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.25, 'rgba(255,255,255,.55)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, 16, 16);
      this.textures.addCanvas('v116mote', cv);
    }
    if (!this.textures.exists('v118ray')) {
      const cv = document.createElement('canvas');
      cv.width = 64;
      cv.height = 256;
      const x = cv.getContext('2d');
      for (let i = 0; i < 64; i++) {
        const e = Math.sin((Math.PI * i) / 63) ** 2;
        const g = x.createLinearGradient(0, 0, 0, 256);
        g.addColorStop(0, `rgba(255,255,255,${0.9 * e})`);
        g.addColorStop(0.7, `rgba(255,255,255,${0.35 * e})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g;
        x.fillRect(i, 0, 1, 256);
      }
      this.textures.addCanvas('v118ray', cv);
    }
    this.dec.push(
      this.add
        .image(400, 180, 'v116vig')
        .setDisplaySize(800, 360)
        .setDepth(39.2)
        .setAlpha(dark ? 0 : z == 1 ? 0.38 : 1)
    );
    let sd = ((a.r * 31 + a.c * 17 + 5) * 2654435761) % 2147483647 || 9;
    const R = () => {
      sd = (sd * 16807) % 2147483647;
      return sd / 2147483647;
    };
    if (z == 1 && !dark) {
      const n = 2 + (R() < 0.5 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        const x = 120 + R() * 560,
          o = this.add
            .image(x, -10, 'v118ray')
            .setOrigin(0.5, 0)
            .setDepth(39)
            .setRotation(0.32 + R() * 0.12)
            .setScale(0.9 + R() * 0.9, 1.7)
            .setBlendMode(Phaser.BlendModes.ADD)
            .setTint(R() < 0.5 ? 0xfff0d0 : 0xd8f0ff)
            .setAlpha(0.07);
        this.dec.push(o);
        this.tweens.add({
          targets: o,
          alpha: { from: 0.05, to: 0.12 },
          duration: 2600 + R() * 2200,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.inOut'
        });
      }
    }
    const n = z == 1 ? 10 : a.tr == 'mine' ? 18 : 15,
      cols = z == 1 ? [0xfff0d0, 0xd8f0ff, 0xb8ffe8] : [0x8a6aff, 0x5ab0e8, 0xc0a0ff, 0x7a3aff];
    for (let i = 0; i < n; i++) {
      const x = 40 + R() * 720,
        y = 40 + R() * 280,
        o = this.add
          .image(x, y, 'v116mote')
          .setDepth(3.2)
          .setTint(cols[(R() * cols.length) | 0])
          .setBlendMode(Phaser.BlendModes.ADD)
          .setScale(z == 1 ? 0.18 + R() * 0.22 : 0.25 + R() * 0.4)
          .setAlpha(0);
      this.dec.push(o);
      const T = (z == 1 ? 7000 : 5000) + R() * 5000;
      this.tweens.add({
        targets: o,
        y: y - (z == 1 ? 14 : 30) - R() * 40,
        x: x + (R() - 0.5) * (z == 1 ? 70 : 40),
        duration: T,
        repeat: -1,
        delay: R() * T,
        onRepeat: () => {
          o.setPosition(40 + Math.random() * 720, 60 + Math.random() * 280);
        }
      });
      this.tweens.add({
        targets: o,
        alpha: { from: 0, to: (z == 1 ? 0.25 : 0.35) + R() * 0.4 },
        duration: T / 2,
        yoyo: true,
        repeat: -1,
        delay: R() * T
      });
    }
  }

  // ===================== v134 맵·인터페이스: 처음 봐도 알 수 있게 =====================
  // ① 통로: 바깥을 가리키는 바닥 화살표(맥박) + 그 너머 방 이름(가 본 방=종류, 안 가 본 방=?, 출구=출구)
  // ② 처음 들어간 방: 방 이름 밑에 사는 것 한 줄  ③ 먹이·사체·결정에 처음 다가가면 한 번 설명
  v134Room(a) {
    if (this.boss || this.mbOn || !a || !this.lv || !this.lv.at) return;
    const D = { N: [-1, 0], S: [1, 0], W: [0, -1], E: [0, 1] },
      P = { N: [400, 48, 0, -1], S: [400, 314, 0, 1], W: [48, 180, -1, 0], E: [752, 180, 1, 0] };
    for (const k in D) {
      if (!a.d || !a.d[k] || (a.ct && a.ct[k] && a.ct[k] != 'cave')) continue;
      const b = this.lv.at(a.r + D[k][0], a.c + D[k][1]);
      if (!b) continue;
      const [x, y, dx, dy] = P[k],
        g = this.add.graphics().setDepth(0.9);
      this.dec.push(g);
      for (let i = 0; i < 3; i++) {
        const cx = x + dx * i * 10,
          cy = y + dy * i * 10,
          px = -dy,
          py = dx;
        g.lineStyle(5, 0x0b0814, 0.35);
        g.beginPath();
        g.moveTo(cx - px * 9 - dx * 5, cy - py * 9 - dy * 5);
        g.lineTo(cx, cy);
        g.lineTo(cx + px * 9 - dx * 5, cy + py * 9 - dy * 5);
        g.strokePath();
        g.lineStyle(2.5, 0xe8ecff, 0.85 - i * 0.2);
        g.beginPath();
        g.moveTo(cx - px * 9 - dx * 5, cy - py * 9 - dy * 5);
        g.lineTo(cx, cy);
        g.lineTo(cx + px * 9 - dx * 5, cy + py * 9 - dy * 5);
        g.strokePath();
      }
      this.tweens.add({
        targets: g,
        alpha: { from: 0.35, to: 1 },
        duration: 1100,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.inOut'
      });
      const nm =
          b === this.lv.exit && b.seen ? '출구' : b.seen ? (b.tr && TR[b.tr] ? TR[b.tr][0] : '방') : '?',
        lx = k == 'N' || k == 'S' ? x + 52 : k == 'W' ? x + 16 : x - 16,
        ly = k == 'N' || k == 'S' ? y : y - 34;
      const t = this.add
        .text(
          lx,
          ly,
          nm,
          ST({
            fontSize: '12px',
            color: nm == '?' ? '#a89fd0' : nm == '출구' ? '#ff9ac0' : '#e0d8ff',
            backgroundColor: '#0b0814aa',
            padding: { x: 4, y: 1 }
          })
        )
        .setOrigin(0.5)
        .setDepth(46)
        .setAlpha(0.9);
      this.dec.push(t);
    }
    if (!a.v134) {
      a.v134 = 1;
      const N = {
          kha: '낫그늘',
          rek: '땅울음',
          gna: '유생',
          lmp: '칠성장어',
          spn: '가시 산호충',
          wd: '감시자',
          qn: '산호 여왕',
          vdl: '보이드링',
          lsp: '빛 포자'
        },
        C = {};
      for (const e of a.en)
        if (e.on) {
          const k = e.k || 'kha';
          if (N[k]) C[N[k]] = (C[N[k]] || 0) + 1;
        }
      const F = { l: '개구리', s: '진드기', c: '결정' };
      for (const f of a.food) if (f.on && F[f.t]) C[F[f.t]] = (C[F[f.t]] || 0) + 1;
      const parts = Object.entries(C).map(([n, c]) => n + ' ' + c);
      if (parts.length && a !== this.lv.start) {
        const t = this.add
          .text(
            400,
            48,
            parts.join(' · '),
            ST({ fontSize: '12px', color: '#c8c0e8', backgroundColor: '#0b0814cc', padding: { x: 6, y: 2 } })
          )
          .setOrigin(0.5)
          .setDepth(61)
          .setAlpha(0);
        this.dec.push(t);
        this.tweens.add({
          targets: t,
          alpha: 1,
          duration: 300,
          hold: 2600,
          yoyo: true,
          onComplete: () => t.destroy()
        });
      }
    }
  }
  // 처음 보는 먹이·지형에 짧은 안내 글자(0.25초마다 확인, 한 번씩만)
  v134U(dt) {
    if (this.boss || this.mbOn || this.over || this.cine || !this.cur) return;
    this.v134c = (this.v134c || 0) - dt;
    if (this.v134c > 0) return;
    this.v134c = 0.25;
    const T = this.v134T || (this.v134T = {}),
      p = this.pl,
      im = this.inMode();
    if (this.flT > this.time.now) return;
    const tip = (f, k, txt) => {
      T[k] = 1;
      this.wTip(f.spr.x, f.spr.y - 22, txt, '#e8e0ff', () => (T[k] = 0), f.spr, -22);
    };
    for (const f of this.cur.food) {
      if (!f.on || !f.spr) continue;
      const d = Math.hypot(f.spr.x - p.x, f.spr.y - p.y);
      if (d > 70) continue;
      if ((f.t == 's' || f.t == 'l') && !T.food) {
        tip(f, 'food', { touch: '먹이 — 섭취 버튼을 누르고 있으면 먹는다', pad: '먹이 — X를 누르고 있으면 먹는다', kb: '먹이 — W를 누르고 있으면 먹는다' }[im]);
        return;
      }
      if (f.t == 'h' && !T.h) {
        tip(f, 'h', '사체 — 먹으면 회복 · 두면 균사가 덮어 분해한다');
        return;
      }
      if (f.t == 'c' && !T.c) {
        tip(f, 'c', '결정 — 무기물(갑각 재료) · 섭취로 먹는다');
        return;
      }
    }
  }
  // 몬스터 그림자 정리
  v139U() {
    if (!this.cur || this.boss || this.mbOn) return;
    for (const m of this.cur.en)
      if (m.shS && (!m.on || !m.spr)) {
        if (m.shS.scene) m.shS.destroy();
        m.shS = null;
      }
    // 등짐 진 진드기에 처음 다가가면 무엇인지 한 번
    const p = this.pl,
      T = this.v139T || (this.v139T = {}),
      N = {
        cry: ['결정 조각', '먹으면 무기 +2'],
        res: ['공명 조각', '먹으면 공허 정수 +1'],
        moss: ['빛이끼', '먹으면 유기 +2'],
        mush: ['균사 버섯', '먹으면 체력 +4'],
        peb: ['돌멩이', '아무 쓸모 없음']
      };
    if (this.v139c > this.time.now || this.flT > this.time.now) return;
    this.v139c = this.time.now + 250;
    for (const f of this.cur.food) {
      if (!f.on || !f.spr || f.t != 's' || !f.cr || T[f.cr]) continue;
      if (Math.hypot(f.spr.x - p.x, f.spr.y - p.y) > 80) continue;
      T[f.cr] = 1;
      const [n, e] = N[f.cr];
      this.wTip(
        f.spr.x,
        f.spr.y - 20,
        '등에 ' + n + ((n.charCodeAt(n.length - 1) - 0xac00) % 28 > 0 ? '을' : '를') + ' 진 진드기 — ' + e,
        '#bfeaff',
        () => (T[f.cr] = 0),
        f.spr,
        -20
      );
      return;
    }
  }

  // 물체 위 첫 설명 글(먹이·사체·등짐): 한 번에 하나만, 화면 안쪽 8px 안(오른쪽 아래 터치 버튼 자리는 피함), 대상을 따라감
  wTip(x, y, txt, col, re, tg, dy) {
    this.wTipX();
    const t = (this.wTipO = this.add
      .text(x, y, txt, ST({ fontSize: '12px', color: col, backgroundColor: '#0b0814b3', padding: { x: 6, y: 3 } }))
      .setOrigin(0.5, 1)
      .setDepth(95)
      .setAlpha(0));
    const pos = (x, y) => {
      t.y = Phaser.Math.Clamp(y, 8 + t.height, 352);
      t.x = Phaser.Math.Clamp(x, 8 + t.width / 2, (t.y > 170 ? 700 : 792) - t.width / 2);
    };
    pos(x, y);
    t.re = re;
    t.t0 = this.time.now;
    this.dec.push(t);
    this.tweens.add({
      targets: t,
      alpha: 1,
      duration: 250,
      hold: 3200,
      yoyo: true,
      onUpdate: () => {
        if (tg && tg.active) pos(tg.x, tg.y + dy);
      },
      onComplete: () => {
        if (this.wTipO === t) this.wTipO = null;
        t.destroy();
      }
    });
    return t;
  }
  // 물체 위 첫 설명 글을 바로 지움(새 안내·떠오르는 글이 나올 때). 1.5초도 못 보였으면 나중에 다시 띄울 수 있게 되돌림
  wTipX() {
    const o = this.wTipO;
    this.wTipO = null;
    if (o && o.scene) {
      if (o.re && this.time.now - o.t0 < 1500) o.re();
      this.tweens.killTweensOf(o);
      o.destroy();
    }
  }
  // 떠오르는 글을 화면 안쪽 8px 안에 두고, 이미 떠 있는 글과 겹치면 위로 한 줄씩 비켜 놓음(최대 4번). 비킨 높이를 돌려줌
  flPlace(t) {
    const A = (this.flA = (this.flA || []).filter(o => o.scene && o.alpha > 0.15));
    t.x = Phaser.Math.Clamp(t.x, 8 + t.width / 2, 792 - t.width / 2);
    const y0 = t.y,
      hit = () =>
        A.some(o => Math.abs(o.x - t.x) < (o.width + t.width) / 2 && Math.abs(o.y - t.y) < (o.height + t.height) / 2);
    for (let i = 0; i < 4 && hit(); i++) t.y -= t.height + 2;
    if (t.y - t.height / 2 < 8) t.y = y0;
    A.push(t);
    return t.y - y0;
  }
  // 떠오르는 글(경험치·피해 수치 등)이 나오는 동안 첫 설명을 미루고, 가까이 떠 있던 설명은 지움
  flBusy(ms, x, y) {
    this.flT = Math.max(this.flT || 0, this.time.now + ms);
    const o = this.wTipO;
    if (o && Math.abs(o.x - x) < o.width / 2 + 60 && Math.abs(o.y - o.height / 2 - y) < 60) this.wTipX();
  }

  // 바닥 텍스처 만들기(구역·배경 종류별)
  v117Floor() {
    const FV = window.__flv || FLV2,
      st = this.v117Bg(),
      z = Math.min(3, this.zi || 1),
      key = 'fl135_' + FV + st + z;
    if (this.textures.exists(key)) return key;
    const W = 800,
      H = 360,
      cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const x = cv.getContext('2d'),
      im = x.createImageData(W, H),
      d = im.data,
      S = z * 31 + st.charCodeAt(0),
      base = z == 1 ? [58, 53, 70] : z == 2 ? [22, 17, 36] : [13, 10, 25],
      q = v => Math.max(0, Math.min(255, Math.round(v / 3) * 3));
    const CS = FV == 2 || FV == 4 ? 72 : FV == 1 ? 88 : 58,
      seed = [];
    if (st == 'A' && FV != 3)
      for (let j = -1; j <= Math.ceil(H / CS) + 1; j++)
        for (let i = -1; i <= Math.ceil(W / CS) + 1; i++)
          seed.push([
            i,
            j,
            (i + 0.15 + 0.7 * v117h(i, j, S)) * CS,
            (j + 0.15 + 0.7 * v117h(i, j, S + 5)) * CS
          ]);
    for (let py = 0; py < H; py++)
      for (let px = 0; px < W; px++) {
        const o = (py * W + px) * 4,
          n = v117f(px / 34, py / 34, S),
          fine = v117h(px, py, S + 9);
        let k = 0.82 + 0.36 * n + (fine - 0.5) * 0.1,
          add = [0, 0, 0];
        if (st == 'A' && FV == 3) {
          const mt = v117f(px / 120, py / 120, S + 21),
            ri = 1 - Math.abs(2 * v117f(px / 64, py / 64, S + 12) - 1);
          k *= 0.9 + 0.2 * mt + (v117h(px, py, S + 30) - 0.5) * 0.04;
          if (ri > 0.985 && v117f(px / 40, py / 40, S + 13) > 0.55) k *= 0.86;
          if (fine > 0.996) add = [30, 40, 70];
        } else if (st == 'A') {
          const ci = Math.floor(px / CS),
            cj = Math.floor(py / CS);
          let d1 = 1e9,
            d2 = 1e9,
            c1 = null;
          for (let j = cj - 1; j <= cj + 1; j++)
            for (let i = ci - 1; i <= ci + 1; i++) {
              const s = seed[(j + 1) * (Math.ceil(W / CS) + 3) + (i + 1)];
              if (!s) continue;
              const dd = Math.hypot(px - s[2], py - s[3]);
              if (dd < d1) {
                d2 = d1;
                d1 = dd;
                c1 = s;
              } else if (dd < d2) d2 = dd;
            }
          const e = (d2 - d1) / 2,
            brk = v117f(px / 28, py / 28, S + 11),
            w =
              FV == 1
                ? Math.max(0, Math.min(1, (brk - 0.38) / 0.2))
                : FV == 2 || FV == 4
                  ? Math.max(0, Math.min(1, (brk - 0.58) / 0.15))
                  : 1,
            EW = FV == 2 || FV == 4 ? 0.8 : 1.1;
          k *= 0.95 + 0.1 * v117h(c1[0], c1[1], S + 3);
          if (FV) {
            k *= 0.96 + 0.08 * Math.min(1, e / (CS * 0.35));
            k *= 0.94 + 0.12 * v117f(px / 120, py / 120, S + 21);
          }
          if (e < EW) {
            k *= 1 - (FV ? (z == 1 ? 0.18 : 0.26) * w : z == 1 ? 0.24 : 0.34);
            if (v117h(px, py, S + 4) < (z == 1 ? 0.03 : 0.012))
              add = v117h(px, py, S + 6) < (z == 1 ? 0.25 : 0.5) ? [60, 40, 110] : [30, 80, 100];
          }
          if (z >= 2 && e < 2.4) {
            const vv = v117f(px / 110, py / 110, S + 9),
              th = z == 2 ? 0.6 : 0.46;
            if (vv > th) {
              const w = Math.min(1, (vv - th) * 9) * (1 - e / 2.4);
              add = [add[0] + 70 * w, add[1] + 18 * w, add[2] + 130 * w];
            }
          } else if (e < 2.6) k *= FV ? 1 - 0.06 * w : 0.88;
        } else if (st == 'B') {
          const v = 1 - Math.abs(2 * v117f(px / 90, py / 90, S + 2) - 1),
            v2 = 1 - Math.abs(2 * v117f(px / 38, py / 38, S + 7) - 1);
          if (v > 0.975) add = [14 + 30 * (v - 0.975) * 40, 4, 26 + 40 * (v - 0.975) * 40];
          else if (v2 > 0.985) add = [8, 2, 16];
          k *= 0.9 + 0.2 * v117n(px / 12, py / 12, S + 3);
        } else {
          const rp = Math.sin((px * 0.55 + py) * 0.11 + v117f(px / 70, py / 70, S + 3) * 7);
          k *= 0.9 + 0.1 * rp;
          if (fine > 0.993) add = [40, 34, 60];
          else if (fine < 0.004) add = v117h(px, py, S + 8) < 0.5 ? [20, 50, 80] : [50, 26, 80];
        }
        if (FV == 4) {
          const hh = (X, Y) =>
              v117f(X / 40, Y / 40, S + 40) * 0.55 +
              v117f(X / 15, Y / 15, S + 41) * 0.3 +
              (1 - Math.abs(2 * v117f(X / 26, Y / 26, S + 42) - 1)) * 0.15,
            sl = hh(px - 2, py - 2) - hh(px + 2, py + 2);
          k *= 1 + (Math.round(sl * 2.6 * 4) / 4) * 0.55;
          {
            const r2 = 1 - Math.abs(2 * v117f(px / 34, py / 34, S + 48) - 1);
            if (r2 > 0.972) k *= 0.74;
            else if (r2 > 0.955) k *= 0.9;
          }
          const ed = Math.min(px - 34, 766 - px, py - 46, 328 - py) + v117f(px / 30, py / 30, S + 44) * 14;
          if (ed < 70) k *= 0.62 + (0.38 * Math.max(0, ed)) / 70;
          const wet = v117f(px / 90, py / 90, S + 46);
          if (wet > 0.66) {
            const wq = Math.min(1, (wet - 0.66) * 8);
            k *= 1 - 0.1 * wq;
            add = [add[0] - 2 * wq, add[1] + 1 * wq, add[2] + 6 * wq];
            if (v117h(px, py, S + 47) < 0.004 * wq) add = [50, 70, 90];
          }
        }
        d[o] = q(base[0] * k + add[0]);
        d[o + 1] = q(base[1] * k + add[1]);
        d[o + 2] = q(base[2] * k + add[2]);
        d[o + 3] = 255;
      }
    if (FV == 4) {
      let sd = (S * 9973) >>> 0;
      const R = () => {
          sd = (sd * 1664525 + 1013904223) >>> 0;
          return sd / 4294967296;
        },
        put = (X, Y, f, ad) => {
          X |= 0;
          Y |= 0;
          if (X < 0 || Y < 0 || X >= W || Y >= H) return;
          const o = (Y * W + X) * 4;
          d[o] = q(d[o] * f + ad);
          d[o + 1] = q(d[o + 1] * f + ad);
          d[o + 2] = q(d[o + 2] * f + ad * 1.3);
        };
      for (let n = 0; n < 7; n++) {
        let X = 60 + R() * 680,
          Y = 60 + R() * 240,
          a = R() * 6.283;
        const L = 40 + R() * 90;
        for (let s2 = 0; s2 < L; s2++) {
          a += (R() - 0.5) * 0.45;
          X += Math.cos(a);
          Y += Math.sin(a) * 0.7;
          put(X, Y, 0.55, 0);
          put(X + 1, Y - 1, 1.06, 4);
          if (R() < 0.025) {
            let bx = X,
              by = Y,
              ba = a + (R() < 0.5 ? 1 : -1) * (0.8 + R() * 0.6);
            for (let k2 = 0; k2 < 8 + R() * 14; k2++) {
              ba += (R() - 0.5) * 0.5;
              bx += Math.cos(ba);
              by += Math.sin(ba) * 0.7;
              put(bx, by, 0.66, 0);
            }
          }
        }
      }
      for (let n = 0; n < 520; n++) {
        let X = 40 + R() * 720,
          Y = 50 + R() * 270;
        if (n % 2 == 0) {
          const sd2 = Math.floor(R() * 4);
          if (sd2 == 0) Y = 48 + R() * 34;
          else if (sd2 == 1) Y = 296 + R() * 30;
          else if (sd2 == 2) X = 36 + R() * 34;
          else X = 730 + R() * 34;
        }
        const sz = R() < 0.3 ? 2 : 1;
        for (let a2 = 0; a2 <= sz; a2++)
          for (let b2 = 0; b2 <= sz; b2++)
            put(X + a2, Y + b2, a2 + b2 == 0 ? 1.25 : a2 + b2 >= sz * 2 ? 0.6 : 1.05, a2 + b2 == 0 ? 6 : 0);
      }
    }
    x.putImageData(im, 0, 0);
    const t = this.textures.addCanvas(key, cv);
    t.setFilter(Phaser.Textures.FilterMode.NEAREST);
    return key;
  }
  // ===================== v141 동굴 분위기: 천장에서 물방울 =====================
  v141U(dt) {
    if (!this.cur || this.boss || this.mbOn) return;
    for (const m of this.cur.en)
      if (m.eyeG && (!m.on || !m.spr || !m.hid)) {
        if (m.eyeG.scene) m.eyeG.destroy();
        m.eyeG = null;
      }
    this.drT = (this.drT ?? 2) - dt;
    if (this.drT > 0) return;
    this.drT = 1.6 + Math.random() * 3.2;
    let x = 0,
      y = 0;
    for (let j = 0; j < 8; j++) {
      x = 70 + Math.random() * 660;
      y = 70 + Math.random() * 220;
      if (!this.blk(x, y, 22)) break;
    }
    const dr = this.add.rectangle(x, y - 46, 1, 4, 0xbfe8ff, 0.75).setDepth(39);
    this.dec.push(dr);
    this.tweens.add({
      targets: dr,
      y: y,
      duration: 420,
      ease: 'Quad.in',
      onComplete: () => {
        dr.destroy();
        for (const k of [0, 1]) {
          const r = this.add
            .ellipse(x, y, 4, 2)
            .setStrokeStyle(1, 0x9fd8f0, 0.55 - k * 0.2)
            .setDepth(0.62);
          r.isFilled = false;
          this.dec.push(r);
          const o = { t: 0 };
          this.tweens.add({
            targets: o,
            t: 1,
            delay: k * 160,
            duration: 700,
            onUpdate: () => {
              if (r.scene) {
                r.setSize(4 + o.t * (14 + k * 8), 2 + o.t * (7 + k * 4));
                r.setAlpha(1 - o.t);
              }
            },
            onComplete: () => r.destroy()
          });
        }
        for (let i = 0; i < 3; i++) {
          const b = this.add.rectangle(x, y, 1, 1, 0xbfe8ff, 0.8).setDepth(12);
          this.dec.push(b);
          const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
          this.tweens.add({
            targets: b,
            x: x + Math.cos(a) * 6,
            y: y + Math.sin(a) * 5,
            alpha: 0,
            duration: 300,
            onComplete: () => b.destroy()
          });
        }
      }
    });
  }

  // v152: 포자 풀숲 — 네모 점선 대신 불규칙한 포자 테두리, 바깥 모서리 둥글게, 잎 실루엣 들쭉날쭉
  bushMk(a) {
    const T = C.T,
      cells = a.zn.filter(z => z[2] == 2),
      has = (c, r) => cells.some(z => z[0] == c && z[1] == r);
    this.bl = [];
    this.bsp = [];
    this.bol = null;
    this.bfx = null;
    this.bfa = 0;
    this.bcvx = null;
    if (!cells.length) return;
    let sd = ((a.r * 7 + a.c * 13 + 3) * 2654435761) % 2147483647 || 7;
    const R = () => {
      sd = (sd * 16807) % 2147483647;
      return sd / 2147483647;
    };
    // 바깥 모서리(이웃이 두 방향 다 없는 꼭짓점) — 반 해상도 좌표 [x,y,바깥x,바깥y]
    const cvx = [];
    for (const [c, r] of cells)
      for (const [dx, dy] of [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1]
      ]) {
        const sx = dx ? 1 : -1,
          sy = dy ? 1 : -1;
        if (!has(c + sx, r) && !has(c, r + sy) && !has(c + sx, r + sy))
          cvx.push([(c + dx) * 20, (r + dy) * 20, sx, sy]);
      }
    this.bcvx = { rm: a, a: cvx.map(([x, y, sx, sy]) => [x * 2, y * 2, sx, sy]) };
    const cn = (X, Y) => {
        let m = 0;
        for (const [px, py] of cvx) {
          const d = Math.hypot(X - px * 2, Y - py * 2);
          if (d < 14) m = Math.max(m, 1 - d / 14);
        }
        return m;
      },
      eg = (X, Y, c, r) => {
        let d = 99;
        if (!has(c, r - 1)) d = Math.min(d, Y - r * T);
        if (!has(c, r + 1)) d = Math.min(d, (r + 1) * T - Y);
        if (!has(c - 1, r)) d = Math.min(d, X - c * T);
        if (!has(c + 1, r)) d = Math.min(d, (c + 1) * T - X);
        return d;
      };
    const key = 'bm152_' + (this.zi || 1) + '_' + a.r + '_' + a.c;
    if (!this.textures.exists(key)) {
      const W = 400,
        H = 180,
        cv = document.createElement('canvas');
      cv.width = W;
      cv.height = H;
      const x = cv.getContext('2d');
      const dc = (cx, cy, r, col) => {
        x.fillStyle = col;
        for (let yy = -Math.ceil(r); yy <= r; yy++)
          for (let xx = -Math.ceil(r); xx <= r; xx++)
            if (xx * xx + yy * yy <= r * r) x.fillRect(Math.round(cx + xx), Math.round(cy + yy), 1, 1);
      };
      for (const [c, r] of cells)
        for (let i = 0; i < 4; i++)
          dc(c * 20 + 4 + R() * 12, r * 20 + 5 + R() * 10, 6 + R() * 1.5, '#2a1640');
      // 가장자리 들쭉날쭉: 바깥 변을 따라 작은 이끼 덩이를 안팎으로
      for (const [c, r] of cells)
        for (const [dx, dy] of [
          [0, -1],
          [0, 1],
          [-1, 0],
          [1, 0]
        ]) {
          if (has(c + dx, r + dy)) continue;
          for (let i = 0; i < 3; i++) {
            const t = 3 + R() * 14,
              o = (R() - 0.35) * 4,
              ex = dx ? (dx < 0 ? c * 20 : (c + 1) * 20) + dx * o : c * 20 + t,
              ey = dy ? (dy < 0 ? r * 20 : (r + 1) * 20) + dy * o : r * 20 + t;
            dc(ex, ey, 1.5 + R() * 2, R() < 0.5 ? '#2a1640' : '#331a4e');
          }
        }
      // 바깥 모서리 둥글게 깎기
      x.globalCompositeOperation = 'destination-out';
      for (const [px, py, sx, sy] of cvx) {
        const rr = 5 + R() * 2;
        for (let yy = -4; yy <= rr + 2; yy++)
          for (let xx = -4; xx <= rr + 2; xx++) {
            const cx = rr - xx,
              cy = rr - yy;
            if (cx > 0 && cy > 0 && cx * cx + cy * cy > rr * rr)
              x.fillRect(px - sx * xx - (sx > 0 ? 1 : 0), py - sy * yy - (sy > 0 ? 1 : 0), 1, 1);
          }
      }
      x.globalCompositeOperation = 'source-over';
      for (const [c, r] of cells) {
        for (let i = 0; i < 3; i++) dc(c * 20 + 5 + R() * 10, r * 20 + 4 + R() * 9, 3.5, '#4a2470');
        x.fillStyle = '#c98bff';
        for (let i = 0; i < 5; i++)
          x.fillRect(Math.round(c * 20 + 2 + R() * 16), Math.round(r * 20 + 2 + R() * 16), 1, 1);
      }
      const b = document.createElement('canvas');
      b.width = W * 2;
      b.height = H * 2;
      const g = b.getContext('2d');
      g.imageSmoothingEnabled = false;
      g.drawImage(cv, 0, 0, W * 2, H * 2);
      this.textures.addCanvas(key, b).setFilter(Phaser.Textures.FilterMode.NEAREST);
    }
    this.dec.push(this.add.image(400, 180, key).setDepth(0.6));
    // 숨었을 때 이끼가 은은하게 밝아지는 겹 (모양은 이끼 그대로라 네모가 생기지 않음)
    this.bfx = this.add.image(400, 180, key).setDepth(0.61).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);
    this.dec.push(this.bfx);
    // 테두리: 변을 따라 4~7px 간격의 포자 알갱이(2~3px, 어두운 받침), 바깥 모서리 가까이선 안쪽으로 휘어 둥글게
    const ol = this.add.graphics().setDepth(0.66);
    for (const [c, r] of cells)
      for (const [dx, dy] of [
        [0, -1],
        [0, 1],
        [-1, 0],
        [1, 0]
      ]) {
        if (has(c + dx, r + dy)) continue;
        let t = R() * 4;
        while (t < T) {
          const ex = dx ? (dx < 0 ? c * T : (c + 1) * T) : c * T + t,
            ey = dy ? (dy < 0 ? r * T : (r + 1) * T) : r * T + t,
            m = cn(ex, ey),
            ins = 2 + R() * 3 + m * m * 9;
          const X = Math.round(ex - dx * ins),
            Y = Math.round(ey - dy * ins),
            z = R() < 0.25 ? 3 : 2;
          ol.fillStyle(0x1a0d2b, 0.6);
          ol.fillRect(X - 1, Y - 1, z + 2, z + 2);
          ol.fillStyle(R() < 0.4 ? 0xe0b4ff : 0xc98bff, 0.75 + R() * 0.25);
          ol.fillRect(X, Y, z, z);
          t += 4 + R() * 3;
        }
      }
    this.bol = ol;
    this.dec.push(ol);
    const leaf = (bx, by, sc) => {
      const im = this.add
        .image(bx, by, R() < 0.6 ? 'bl0' : 'bl1')
        .setOrigin(0.5, 1)
        .setScale(sc)
        .setDepth(0.75 + by / 10000);
      this.dec.push(im);
      this.bl.push({ im, bx, by, ph: R() * 6.28, amp: 7 + R() * 5, bend: 0 });
    };
    for (const [c, r] of cells) {
      for (let i = 0; i < 9; i++) {
        let bx = c * T + 3 + R() * 34,
          by = r * T + 10 + R() * 30;
        if (!has(c, r - 1) && by < r * T + 18) by = r * T + 18 + R() * 6;
        const m = cn(bx, by),
          e = eg(bx, by, c, r);
        let sc = 0.9 + R() * 0.35;
        if (m > 0.15) {
          if (R() < 0.7) continue;
          sc = 0.65 + R() * 0.15;
        } else if (e < 6) sc *= 0.8;
        leaf(bx, by, sc);
      }
      // 바깥 변이 있는 칸: 잎 1~2개가 바깥으로 살짝 삐져나옴(작게)
      for (const [dx, dy] of [
        [0, 1],
        [-1, 0],
        [1, 0]
      ]) {
        if (has(c + dx, r + dy) || R() < 0.45) continue;
        const t = 8 + R() * 24,
          o = 4 + R() * 4,
          bx = dx ? (dx < 0 ? c * T - o : (c + 1) * T + o) : c * T + t,
          by = dy ? (r + 1) * T + o : r * T + 12 + R() * 24;
        if (cn(bx, by) > 0.1) continue;
        leaf(bx, by, 0.6 + R() * 0.15);
      }
      for (let i = 0; i < 2; i++) {
        const o = this.add
          .circle(c * T + 6 + R() * 28, r * T + 8 + R() * 28, 1.6, 0xe0a0ff, 0.9)
          .setDepth(0.8);
        this.dec.push(o);
        this.bsp.push({ o, ph: R() * 6.28 });
      }
    }
  }


