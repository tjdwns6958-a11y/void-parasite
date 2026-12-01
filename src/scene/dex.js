// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // 생태 도감(v153): 1구역 / 2구역 탭
  dexOpen() {
    if (this.dxO) return;
    try {
      if (!this.textures.exists('lmpH') && this.vtxTex) this.vtxTex();
    } catch (e) {}
    const O = (this.dxO = []),
      A = o => {
        O.push(o);
        return o;
      },
      D = 380,
      dx = VPDEX.d,
      Z = this.dxZ || ((this.zi || 1) >= 2 ? 2 : 1);
    A(this.add.rectangle(400, 180, 800, 360, 0x05030a, 0.75).setDepth(D).setInteractive());
    const g = A(this.add.graphics().setDepth(D + 0.1));
    g.fillStyle(0x16102a, 0.98).fillRoundedRect(14, 10, 772, 340, 14);
    g.lineStyle(2, 0x7a5ab4, 1).strokeRoundedRect(14, 10, 772, 340, 14);
    const S1 = ['kha', 'rek', 'lmp', 'gna', 'fl', 'fs', 'fc', 'fu', 'h'],
      S2 = ['spn', 'lsp', 'wd', 'qn'],
      SA = S1.concat(S2),
      SP = Z == 1 ? S1 : S2,
      W = Z == 1 ? ECOW.slice(0, 14) : ECOW.slice(14),
      ns = SA.filter(k => dx.seen[k]).length,
      ne = ECOW.filter(([p, q]) => dx.eco[p + '>' + q]).length;
    A(
      this.add
        .text(34, 30, '생태 도감', ST({ fontSize: '20px', fontStyle: 'bold' }))
        .setOrigin(0, 0.5)
        .setDepth(D + 1)
    );
    A(
      this.add
        .text(
          150,
          31,
          '만난 생물 ' +
            ns +
            '/' +
            SA.length +
            ' · 먹이 관계 ' +
            ne +
            '/' +
            ECOW.length +
            ' — 판이 끝나도 남는다',
          ST({ fontSize: '12px', color: '#a99fc2' })
        )
        .setOrigin(0, 0.5)
        .setDepth(D + 1)
    );
    const close = () => {
      O.forEach(o => {
        if (o.scene) o.destroy();
      });
      this.dxO = null;
      if (this.dxK) this.input.keyboard.off('keydown', this.dxK);
    };
    this.dexClose = close;
    [
      [1, '1구역'],
      [2, '2구역 심연']
    ].forEach(([z, t], i) => {
      const b = A(
        this.add
          .text(
            548 + i * 70,
            30,
            t,
            ST({
              fontSize: '12px',
              fontStyle: 'bold',
              color: Z == z ? '#12091f' : '#cfc5e8',
              backgroundColor: Z == z ? '#9fe8c0' : '#2a2342',
              padding: { x: 8, y: 4 }
            })
          )
          .setOrigin(0.5)
          .setDepth(D + 2)
          .setInteractive({ useHandCursor: true })
      );
      b.on('pointerdown', () => {
        if (Z == z) return;
        VPS.sfx('ui');
        this.dxZ = z;
        this.time.delayedCall(10, () => {
          close();
          this.dexOpen();
        });
      });
    });
    const IC = {
      kha: 'kha',
      rek: this.textures.exists('rek') ? 'rek' : 'mound',
      lmp: 'lmpH',
      gna: 'gna',
      fl: 'fl1',
      fs: 'f_s',
      fc: 'f_c',
      fu: 'mush',
      h: 'fleshM',
      spn: 'spn',
      lsp: 'lsp',
      wd: 'wd',
      qn: 'qn'
    };
    const DS = {
      kha: '바위 틈에 숨었다 덮쳐 독침을 찌른다',
      rek: '땅속을 헤엄치다 솟구쳐 문다',
      lmp: '소용돌이에서 나와 물고 달아난다',
      gna: '결정을 갉고, 들키면 몸을 만다',
      fl: '연못가에서 진드기와 포자를 잡아먹는다',
      fs: '등에 이것저것 지고 다니는 먹이',
      fc: '바닥에서 솟은 광물, 무기물 재료',
      fu: '사체를 분해해 진드기와 포자를 낳는다',
      h: '모든 것은 결국 누군가의 먹이',
      spn: '산호에 숨어 지나가는 먹이를 가시로 잡는다',
      lsp: '빛에 끌려 떠다니고, 균사에서 피어난다',
      wd: '빛줄기에 걸린 것을 광선으로 사냥한다',
      qn: '산호 사이를 거닐며 진드기와 결정을 먹는다'
    };
    SP.forEach((k, i) => {
      const x = 30 + (i % 3) * 156,
        y = 52 + Math.floor(i / 3) * 98,
        on = !!dx.seen[k];
      g.fillStyle(on ? 0x221a3c : 0x1a1430, 1).fillRoundedRect(x, y, 148, 90, 8);
      if (on) {
        g.lineStyle(1, 0x4a3a78, 1).strokeRoundedRect(x, y, 148, 90, 8);
      }
      if (this.textures.exists(IC[k])) {
        const im = A(this.add.image(x + 24, y + 26, IC[k]).setDepth(D + 1));
        const s = Math.min(34 / (im.height || 1), 40 / (im.width || 1));
        im.setScale(s);
        if (!on) im.setTintFill(0x0b0814).setAlpha(0.8);
      } else A(this.add.circle(x + 24, y + 26, 10, on ? 0x7a5ab4 : 0x0b0814).setDepth(D + 1));
      A(
        this.add
          .text(
            x + 48,
            y + 18,
            on ? ECO[k].n : '???',
            ST({ fontSize: '12px', fontStyle: 'bold', color: on ? '#ece6f7' : '#958cb2' })
          )
          .setOrigin(0, 0.5)
          .setDepth(D + 1)
      );
      const kc = dx.kill[k] || 0;
      A(
        this.add
          .text(
            x + 48,
            y + 36,
            on ? (kc ? '처치 ' + kc : ECO[k].v ? ECO[k].v : '만남') : '만나지 못함',
            ST({ fontSize: '12px', color: on ? '#ffb0c8' : '#958cb2' })
          )
          .setOrigin(0, 0.5)
          .setDepth(D + 1)
      );
      A(
        this.add
          .text(
            x + 10,
            y + 56,
            on ? DS[k] : '아직 모른다',
            ST({
              fontSize: '12px',
              color: on ? '#c8bfe0' : '#958cb2',
              wordWrap: { width: 130, useAdvancedWrap: true },
              lineSpacing: 2
            })
          )
          .setOrigin(0, 0)
          .setDepth(D + 1)
      );
    });
    const rx = 504,
      nz = W.filter(([p, q]) => dx.eco[p + '>' + q]).length;
    g.fillStyle(0x1d1633, 1).fillRoundedRect(rx - 8, 52, 282, 286, 8);
    A(
      this.add
        .text(
          rx + 4,
          66,
          (Z == 1 ? '1구역' : '2구역') + ' 먹이 관계 ' + nz + '/' + W.length,
          ST({ fontSize: '12px', fontStyle: 'bold', color: '#9fe8c0' })
        )
        .setOrigin(0, 0.5)
        .setDepth(D + 1)
    );
    W.forEach(([p, q], i) => {
      const y = 88 + i * 17.5,
        on = !!dx.eco[p + '>' + q];
      A(
        this.add
          .text(
            rx + 4,
            y,
            on ? ECO[p].n + '  →  ' + ECO[q].n + (ECO[q].v ? ' (' + ECO[q].v + ')' : '') : '???  →  ???',
            ST({ fontSize: '12px', color: on ? '#d8f5e6' : '#958cb2' })
          )
          .setOrigin(0, 0.5)
          .setDepth(D + 1)
      );
    });
    const cb = A(
      this.add
        .text(
          770,
          30,
          '닫기',
          ST({
            fontSize: '13px',
            fontStyle: 'bold',
            color: '#12091f',
            backgroundColor: '#a65cff',
            padding: { x: 14, y: 5 }
          })
        )
        .setOrigin(1, 0.5)
        .setDepth(D + 2)
        .setInteractive({ useHandCursor: true })
    );
    cb.on('pointerdown', () => {
      VPS.sfx('ui');
      this.time.delayedCall(10, close);
    });
    this.dxK = e => {
      if (e.key == 'Escape' && this.dxO) close();
      else if ((e.key == 'ArrowLeft' || e.key == 'ArrowRight') && this.dxO) {
        this.dxZ = Z == 1 ? 2 : 1;
        close();
        this.dexOpen();
      }
    };
    this.input.keyboard.on('keydown', this.dxK);
  }
