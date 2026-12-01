  // [아트팀] 출구 고리: 머무는 시간(0~1)만큼 시계 방향으로 금빛이 차오른다 — 그림이 없으면 아무것도 안 한다
  artExit(pt) {
    if (!pt || !this.textures.exists('pxF')) return;
    pt.setTexture('pxF');
    this.exPt = pt;
  }
  // 출구에 머무는 동안 고리 그림을 바꾼다(8단계)
  artExitProg(t) {
    const pt = this.exPt;
    if (!pt || !pt.scene || !this.textures.exists('pxF')) return;
    const k = t <= 0.01 ? 'pxF' : 'pxP' + Math.min(7, Math.max(1, Math.ceil(t * 8)));
    if (pt.texture.key !== k && this.textures.exists(k)) pt.setTexture(k);
  }
  // 산호 그림: 칸마다 정해진 변형(같은 자리는 늘 같은 모양) — 충돌은 그대로
  artCorKey(o) {
    if (!this.textures.exists('cvC1')) return 'cor';
    const h = (o.c * 73856093) ^ (o.r * 19349663),
      v = Math.abs((h ^ (h >> 7)) % 8);
    return ['cvC1', 'cvC2', 'cvD1', 'cvD2', 'cvH1', 'cvH2', 'cvM1', 'cvM3'][v];
  }
  // 결정 기둥 그림(온전한 것 두 가지 중 하나)
  artPillarKey(i) {
    return this.textures.exists('gvE0') ? (i % 2 ? 'gvE3' : 'gvE0') : 'gdkP';
  }
  // [R15] 최종 보스 방 생명감: 끊긴 바위 8 · 공허 틈 웅덩이 3 · 가장자리 해파리 알갱이 4 (depth 0.6~0.8 — 텔레그래프 1.5·보스·플레이어 아래). 가운데 띠는 비움
  artSwRoom() {
    artTex(this);
    if (!this.textures.exists('r15_poolD0')) return;
    let sd = 9137;
    const R = () => ((sd = (sd * 16807) % 2147483647) / 2147483647),
      D = o => (this.dec.push(o), o),
      all = [];
    // 웅덩이: 오른쪽 아래 버튼에 가리지 않게 안쪽(x 600 안팎)에, 숨쉬기 박자는 서로 다르게
    [
      [118, 96, 'r15_poolD0', 0],
      [606, 236, 'r15_poolD1', 0],
      [132, 262, 'r15_poolD0', 1]
    ].forEach(([x, y, k, f], i) => {
      // 같은 그림이 겹치지 않게: 셋째는 큰 웅덩이를 위아래·좌우로 뒤집어 씀
      const o = D(this.add.image(x, y, k).setScale(2).setFlip(!!f, !!f).setDepth(0.62).setTint(0x8a7ca8)); // 테두리를 회보라로 눌러 보라 고리 예고(0xb07aff)와 구분
      all.push(o);
      this.tweens.add({ targets: o, alpha: { from: 1, to: 0.78 }, duration: 1900 + i * 370, yoyo: true, repeat: -1, ease: 'Sine.easeInOut', delay: 1600 });
    });
    // 바위 조각: 가장자리 위주, 크기 대신 그림 4종 × 뒤집기로 반복을 줄임. 절반만 보라 알갱이가 피어오름
    [
      [70, 160],
      [120, 308],
      [250, 322],
      [330, 40],
      [470, 44],
      [560, 318],
      [720, 170],
      [60, 60]
    ].forEach(([x, y], n) => {
      const o = D(this.add.image(x + Math.round((R() - 0.5) * 16), y + Math.round((R() - 0.5) * 8), 'r15_rockD' + (n % 4)).setScale(2).setFlipX(R() < 0.5).setDepth(0.7));
      all.push(o);
      if (n % 2 == 0) {
        // 알갱이는 채도 낮춘 회보라(보스의 보라 고리 예고 0xb07aff와 구분)
        const sp = D(this.add.rectangle(o.x + 2, o.y - 8, 2, 2, 0x8f7ab8, 0.6).setDepth(0.71));
        this.tweens.add({ targets: sp, y: sp.y - 10, alpha: 0, duration: 2200 + R() * 1200, repeat: -1, delay: R() * 2000 });
      }
    });
    // 해파리 알갱이: 정해진 자리(벽 테두리·공격 버튼·보스 이름 막대를 피한 안쪽) 둘레를 맥동하며 떠다님
    const cr = [],
      CL = (x, y) => {
        x = Phaser.Math.Clamp(x, 60, 740);
        return [x, Phaser.Math.Clamp(y, 60, x > 680 ? 170 : 300)];
      };
    [
      [64, 140, 'y'],
      [736, 120, 'y'],
      [240, 62, 'x'],
      [560, 300, 'x']
    ].forEach(([x, y, ax]) => {
      const o = D(this.add.image(x, y, 'r15_critD').setScale(2).setDepth(0.8));
      all.push(o);
      o.hx = x;
      o.hy = y;
      o.ax = ax;
      o.pl = this.tweens.add({ targets: o, scaleY: 1.85, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.easeInOut', delay: R() * 900 });
      o.dr = () => (o.pt = this.tweens.add({ targets: o, [ax]: o[ax] + (R() < 0.5 ? -1 : 1) * (30 + R() * 15), duration: 3200 + R() * 2000, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' }));
      o.dr();
      cr.push(o);
    });
    // 위협: 플레이어 + 보스 무리 알갱이 표본(8개마다 하나) — 길게 늘어선 돌진 몸통에도 반응
    const near = (o, r) => {
        const p = this.pl,
          m = this.swOn;
        let best = null,
          bd = r;
        const chk = (x, y) => {
          const d = Math.hypot(x - o.x, y - o.y);
          if (d < bd) (bd = d), (best = [x, y]);
        };
        chk(p.x, p.y);
        if (m && m.P) for (let i = 0; i < m.P.length; i += 8) if (m.P[i].on) chk(m.P[i].x, m.P[i].y);
        return best;
      },
      // 1.5초 뒤 위협이 120px 밖이면 천천히(2.8초) 제자리로, 아직 가까우면 1초 뒤 다시 살핌
      home = o => {
        if (!o.scene) return;
        if (near(o, 120)) return this.time.delayedCall(1000, () => home(o));
        this.tweens.add({
          targets: o,
          x: o.hx,
          y: o.hy,
          duration: 2800,
          ease: 'Sine.easeInOut',
          onComplete: () => {
            if (!o.scene) return;
            o.run = 0;
            o.dr();
          }
        });
      };
    const ev = this.time.addEvent({
      delay: 200,
      loop: true,
      callback: () => {
        if (!this.swOn || !cr[0].scene) return ev.remove();
        cr.forEach(o => {
          if (o.run || !o.scene) return;
          const d = near(o, 80);
          if (!d) return;
          // 달아남: 움츠렸다 뿜듯 한 번(scaleY 2→1.6→2.2→2) 위협 반대쪽으로. 벽에 막히면 벽을 따라 미끄러짐(CL)
          o.run = 1;
          if (o.pt) o.pt.remove();
          const a = Math.atan2(o.y - d[1], o.x - d[0]),
            [tx, ty] = CL(o.x + Math.cos(a) * 46, o.y + Math.sin(a) * 46);
          o.pl.pause();
          this.tweens.chain({
            targets: o,
            tweens: [
              { scaleY: 1.6, duration: 70 },
              { scaleY: 2.2, x: tx, y: ty, duration: 300, ease: 'Quad.easeOut' },
              { scaleY: 2, duration: 120 }
            ],
            onComplete: () => {
              if (!o.scene) return;
              o.pl.resume();
              this.time.delayedCall(1500, () => home(o));
            }
          });
        });
      }
    });
    // 별빛 배경과 함께 천천히 나타남
    all.forEach(o => {
      const a = o.alpha;
      o.setAlpha(0);
      this.tweens.add({ targets: o, alpha: a, duration: 1200, delay: 300 });
    });
  }
