// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // 매 프레임 지금 방 몬스터마다 this[m.k+'AI'] 호출(낫그늘은 khaAI2), 겹침 밀어내기
  foe(dt, p) {
    const now = this.time.now;
    for (const m of this.cur.en)
      if (m.on) {
        if (m.k) {
          try {
            this[m.k + 'AI'](m, dt, p);
          } catch (e) {
            vpErr(e, m.k + 'AI ' + (m.st || ''));
          }
          continue;
        }
        try {
          this.khaAI2(m, dt, p);
        } catch (e) {
          vpErr(e, 'khaAI2 ' + (m.st || ''));
        }
        continue;
      }
    const L = this.cur.en.filter(m => m.on && m.spr && m.k != 'vdl' && !(m.k == 'rek' && m.st != 'up'));
    for (let i = 0; i < L.length; i++)
      for (let j = i + 1; j < L.length; j++) {
        const A = L[i],
          B = L[j],
          ex = B.x - A.x,
          ey = B.y - A.y,
          ed = Math.hypot(ex, ey);
        if (ed > 0 && ed < 26) {
          const q = (26 - ed) * 0.25;
          this.mv(A, (-ex / ed) * q, (-ey / ed) * q, 28);
          this.mv(B, (ex / ed) * q, (ey / ed) * q, 28);
        }
      }
  }
