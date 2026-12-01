// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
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

  // ===================== v139 낫그늘 걸음 · 진드기 등짐 알림 =====================
  // 낫그늘: 실제로 움직인 거리만큼 걸음이 나아감 → 다리 그림 2장 번갈아 + 들썩 + 좌우로 조금 · 바닥 그림자
  khaWalk(m, s, rot) {
    const mvd = Math.hypot(m.x - (m.wx0 ?? m.x), m.y - (m.wy0 ?? m.y));
    m.wx0 = m.x;
    m.wy0 = m.y;
    m.wph = (m.wph || 0) + Math.min(mvd, 8) * 0.55;
    const wk = mvd > 0.25 || m.pv > 0,
      b0 = this.skin(m, 'kha'),
      fr = wk ? (Math.sin(m.wph) > 0 ? '_a' : '_b') : m.twk ? '_a' : '';
    if (this.textures.exists(b0 + '_a') && s.texture.key !== b0 + fr) s.setTexture(b0 + fr);
    m.bob = wk ? -Math.abs(Math.sin(m.wph)) * 0.8 : 0;
    m.sway = wk ? Math.sin(m.wph) * 0.035 : 0;
    if (!m.shS || !m.shS.scene) {
      m.shS = this.add.ellipse(m.x, m.y, 26, 11, 0x000000, 0.26).setDepth(8.9);
      this.dec.push(m.shS);
    }
    m.shS
      .setPosition(m.x, m.y + 5)
      .setVisible(s.visible !== false)
      .setAlpha(0.26 * s.alpha);
  }

  // ===================== v140 낫그늘(전갈) AI — 실제 전갈처럼 =====================
  // 돌아다니기(짧게 내달림↔멈춤, 부드러운 회전) · 은신(바위·광물 가장자리에 반쯤 파묻힘, 어둡게, 체력바 숨김, 가끔 눈 반짝)
  // 숨어서 진동 감지(천천히 몸을 돌림) → 매복 덮치기(집게로 잡음, 잠깐 느려짐) → 꼬리 독침 · 쫓기(다가가기↔멈춤) · 다치면 위협 자세 후 은신처로 물러나 회복
  khaSpot(m) {
    const p = this.pl,
      T = C.T,
      ob = this.cur.obs,
      occ = new Set(ob.map(o => o[0] + ',' + o[1])),
      taken = this.cur.en.filter(o => o !== m && o.on && !o.k && o.hs).map(o => o.hs);
    let best = null,
      bs = -1e9;
    for (const o of ob) {
      if (o[2] > 2 || (o[2] == 2 && (o[0] != o[5] || o[1] != o[6]))) continue;
      const F = o[2] == 2 ? v141Foot(o) : null,
        cx = F ? F[0] : (o[0] + 0.5) * T,
        cy = F ? F[1] : (o[1] + 0.5) * T,
        dm = Math.hypot(cx - m.x, cy - m.y);
      if (dm > 300) continue;
      for (const [ddx, ddy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ]) {
        if (F ? ddy > 0 : occ.has(o[0] + ddx + ',' + (o[1] + ddy))) continue;
        const x = F ? cx + ddx * (F[2] + 8) : cx + ddx * 15,
          y = F ? cy + ddy * (F[3] + 6) : cy + ddy * 13 + (o[2] >= 1 ? -6 : 0);
        if (F && this.blk(x, y, 24)) continue;
        if (x < 50 || x > 750 || y < 55 || y > 305) continue;
        if (taken.some(h => Math.hypot(h.x - x, h.y - y) < 70)) continue;
        const sc =
          Math.min(Math.hypot(x - p.x, y - p.y), 260) -
          dm * 0.6 +
          Math.random() * 30 -
          (this.v153Lit(x, y) ? 200 : 0);
        if (sc > bs) {
          bs = sc;
          best = { x, y, a: Math.atan2(ddy, ddx), dp: o[2] == 0 ? 1.95 : 9 };
        }
      }
    }
    return best;
  }
  khaHide(m, on) {
    const s = m.spr;
    if (!s) return;
    if (on) {
      m.hid = 1;
      s.setDepth(m.hs ? m.hs.dp : 1.95)
        .setTint(0x77748c)
        .setAlpha(0.92);
    } else {
      if (m.hid) {
        m.hid = 0;
        s.setDepth(9).clearTint().setAlpha(1);
      }
    }
  }
  khaAI2(m, dt, p) {
    const E = C.E,
      s = m.spr,
      now = this.time.now,
      dx = p.x - m.x,
      dy = p.y - m.y,
      d = Math.hypot(dx, dy) || 1;
    if (!s) return;
    if (m.kAim && !m.kAim.scene) m.kAim = null;
    m.cd -= dt;
    m.cq = (m.cq || 0) - dt;
    m.cw = (m.cw || 0) - dt;
    m.tm = (m.tm || 0) - dt;
    m.fcd = (m.fcd || 0) - dt;
    m.hg = Math.max(0, (m.hg ?? 70) - E.hd * dt * (m.hid ? 0.4 : 1));
    const hg = m.hg;
    let face = null,
      sx = 1,
      sy = 1,
      tr = 6;
    const pv = Math.hypot(this.vx || 0, this.vy || 0),
      mov = pv > 40,
      dts = dt;
    if (m.lhp == null) m.lhp = m.hp;
    const hurtNow = m.hp < m.lhp - 0.01;
    m.lhp = m.hp;
    // 처음 방에 들어오면: 대부분 이미 숨어 있음(가까운 은신처로 바로), 나머지는 돌아다님
    if (!m.v140) {
      m.v140 = 1;
      m.st = m.st == 'chase' ? 'chase' : 'idle';
      if (Math.random() < 0.7) {
        const h = this.khaSpot(m);
        if (h && Math.hypot(h.x - m.x, h.y - m.y) < 140) {
          m.x = h.x;
          m.y = h.y;
          m.hs = h;
          m.st = 'hide';
          m.rr = h.a;
          this.khaHide(m, 1);
          m.tm = 6 + Math.random() * 8;
        }
      }
    }
    if (m.st == 'chase' && m.hid) this.khaHide(m, 0);
    // 다치면: 숨어 있었으면 튀어나와 집게 / 많이 다치면 위협 자세 → 물러남
    if (hurtNow && m.hid) {
      this.khaHide(m, 0);
      m.st = d < 55 ? 'claw0' : 'chase';
      m.cq = 0;
      this.exc(m);
    }
    if (
      m.hp < (m.mh || E.hp) * 0.3 &&
      !['flee', 'threat', 'ambush', 'sting', 'claw'].includes(m.st) &&
      m.fcd <= 0
    ) {
      this.khaHide(m, 0);
      m.st = 'threat';
      m.tm = 0.6;
      if (m.kAim) {
        m.kAim.destroy();
        m.kAim = null;
      }
      this.pop('위협', m.x, m.y);
    }
    const notice = d < 170 && this.los(m.x, m.y, p.x, p.y) && (mov || d < 90);
    switch (m.st) {
      case 'hide': {
        const h = m.hs;
        if (!h || !this.cur.obs.length) {
          m.st = 'idle';
          break;
        }
        if (!m.hid) {
          const hd = Math.hypot(h.x - m.x, h.y - m.y);
          if (hd > 5) {
            m.hb = (m.hb ?? 0.3) - dt;
            if (m.hb < -(m.hbp || 0.25)) {
              m.hb = 0.35 + Math.random() * 0.4;
              m.hbp = 0.12 + Math.random() * 0.28;
            }
            const go = m.hb > 0;
            this.steer(
              m,
              Math.atan2(h.y - m.y, h.x - m.x),
              go ? (hd < 40 ? 58 : 74) * Math.min(1, 0.45 + m.hb * 3) : 0,
              dt
            );
            face = Math.atan2(h.y - m.y, h.x - m.x);
            tr = go ? 8 : 3;
            if (m.tm < -7) {
              m.st = 'idle';
              m.hs = null;
            }
            break;
          }
          this.khaHide(m, 1);
          m.tm = 8 + Math.random() * 10;
          m.hf = h.a;
          m.rr = m.rr ?? h.a;
        }
        if (m.heal) {
          m.hp = Math.min(m.mh || E.hp, m.hp + 3 * dt);
          m.lhp = m.hp;
          if (m.hp >= (m.mh || E.hp) * 0.7) m.heal = 0;
        }
        // 몸은 틈 바깥을 향해 고정 — 돌리지 않음. 진동을 느끼면: 눈이 계속 빛나고, 몸을 낮추고, 다리를 움찔
        const sense = d < 165 && (mov || d < 80);
        m.sn = sense ? (m.sn || 0) + dt : Math.max(0, (m.sn || 0) - dt * 0.5);
        // 뒤쪽(시야 밖)에서 다가오면 한 번 홱 돌아섬(짧고 빠르게), 그 뒤엔 다시 고정
        // 단, 바위 쪽으로는 고개를 돌리지 않음(틈 바깥 ±35° 안에서만), 한 번 돈 뒤 2.5초는 그대로
        m.pcd = (m.pcd || 0) - dt;
        if (
          sense &&
          d < 125 &&
          m.pcd <= 0 &&
          !(m.pv > 0) &&
          Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(dy, dx) - m.hf)) > 1.6
        ) {
          const ta = h.a + Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(Math.atan2(dy, dx) - h.a), -0.6, 0.6);
          if (Math.abs(Phaser.Math.Angle.Wrap(ta - m.hf)) > 0.4) {
            m.hf = ta;
            m.pv = 0.28;
            m.pcd = 2.5;
          }
        }
        if (m.pv > 0) {
          m.pv -= dt;
          face = m.hf;
          tr = 11;
          m.wph = (m.wph || 0) + dt * 14;
        } else {
          face = m.hf;
          tr = 11;
        }
        if (sense) {
          sy = 0.95;
          m.tw2 = (m.tw2 ?? 0.8) - dt;
          if (m.tw2 <= 0) {
            m.tw2 = 0.6 + Math.random() * 0.7;
            m.tw = 0.12;
          }
        } else if (Math.random() < dt * 0.12) m.tw = 0.12;
        if (m.tw > 0) {
          m.tw -= dt;
          m.twk = 1;
        } else m.twk = 0;
        // 눈: 느낄 때는 계속, 아닐 때는 가끔 반짝
        if (!m.eyeG || !m.eyeG.scene) {
          m.eyeG = this.add.graphics();
          this.dec.push(m.eyeG);
        }
        m.eyeG.setDepth((s ? s.depth : 9) + 0.01);
        m.gl = (m.gl ?? 2 + Math.random() * 3) - dt;
        let ea = sense ? 0.85 : 0;
        if (!sense && m.gl <= 0) {
          m.gl = 2.5 + Math.random() * 3.5;
          m.gk = 0.45;
        }
        if (m.gk > 0) {
          m.gk -= dt;
          ea = Math.max(ea, Math.sin(Math.PI * (1 - m.gk / 0.45)) * 0.9);
        }
        {
          const a = m.rr || 0,
            hx = m.x + Math.cos(a) * 15,
            hy = m.y + Math.sin(a) * 15,
            px = -Math.sin(a),
            py = Math.cos(a);
          m.eyeG.clear();
          if (ea > 0.02) {
            m.eyeG.fillStyle(0xffa040, ea);
            for (const k of [-1, 1]) m.eyeG.fillRect(hx + px * k * 2.5 - 1, hy + py * k * 2.5 - 1, 2, 2);
          }
        }
        // 덮치기: 가까우면 / 가까이서 오래 머물면
        if (!m.heal && ((d < 78 && m.cd <= 0) || (d < 115 && m.sn > 2.2 && m.cd <= 0))) {
          this.khaHide(m, 0);
          if (m.eyeG) {
            m.eyeG.destroy();
            m.eyeG = null;
          }
          m.st = 'ambush';
          m.tm = 0.3;
          m.ph = 0;
          m.lx = p.x + (this.vx || 0) * 0.15;
          m.ly = p.y + (this.vy || 0) * 0.15;
          s.setTint(0xff7070);
          break;
        }
        // 배고프면 먹이 사냥
        if (hg < 40 && !m.heal) {
          let b = null,
            bd = 150;
          for (const f of this.cur.food)
            if (f.on && f.spr && (f.t == 's' || f.t == 'l' || f.t == 'h')) {
              const q = Math.hypot(f.x - m.x, f.y - m.y);
              if (q < bd) {
                bd = q;
                b = f;
              }
            }
          if (b) {
            this.khaHide(m, 0);
            if (m.eyeG) {
              m.eyeG.destroy();
              m.eyeG = null;
            }
            m.st = 'hunt';
            m.prey = b;
            m.tm = 8;
            break;
          }
        }
        // 오래 숨어 있었고 주변이 조용하면 나와서 돌아다님
        if (m.tm <= 0 && d > 200 && !m.heal) {
          this.khaHide(m, 0);
          if (m.eyeG) {
            m.eyeG.destroy();
            m.eyeG = null;
          }
          m.st = 'idle';
          m.tm = 0;
          m.bn = 0;
        }
        break;
      }
      case 'idle': {
        // 플레이어를 느낌: 배부르면 숨으러 감 / 아니면 다가감(쫓기)
        if (notice) {
          if (hg >= 70) {
            const h = this.khaSpot(m);
            if (h) {
              m.hs = h;
              m.st = 'hide';
              m.tm = 0;
              break;
            }
          } else {
            m.st = 'chase';
            m.side = Math.random() < 0.5 ? 1 : -1;
            m.bt = 0;
            if (!m.exd) {
              m.exd = 1;
              this.exc(m);
            }
            break;
          }
        }
        // 배고프면 먹이
        if (hg < 70) {
          let b = null,
            bd = hg < 40 ? 9999 : 160;
          for (const f of this.cur.food)
            if (f.on && f.spr && (f.t == 's' || f.t == 'l' || f.t == 'h')) {
              const q = Math.hypot(f.x - m.x, f.y - m.y);
              if (q < bd) {
                bd = q;
                b = f;
              }
            }
          for (const g of this.cur.en)
            if (g.on && g.k == 'lmp' && g.spr) {
              const q = Math.hypot(g.x - m.x, g.y - m.y) * 1.2;
              if (q < bd) {
                bd = q;
                b = g;
              }
            }
          if (b && (hg < 40 || Math.random() < dt * 0.4)) {
            m.st = 'hunt';
            m.prey = b;
            m.tm = hg < 40 ? 8 : 4;
            break;
          }
        }
        // 짧게 내달리고(속도가 붙었다 줄어듦) 멈춰서 더듬음
        if (m.tm <= 0) {
          if (m.go) {
            m.go = 0;
            m.tm = 0.7 + Math.random() * 1.5;
            m.bn = (m.bn || 0) + 1;
            if (m.bn >= 3 + Math.floor(Math.random() * 3) && Math.random() < 0.6) {
              const h = this.khaSpot(m);
              if (h) {
                m.hs = h;
                m.st = 'hide';
                m.tm = 0;
                m.bn = 0;
                break;
              }
            }
          } else {
            m.go = 1;
            m.gT = m.tm = 0.22 + Math.random() * 0.3;
            let wa = (m.wa ?? Math.random() * 6.283) + (Math.random() - 0.5) * 2.2;
            const ok = this.cur.en.find(
              o => o !== m && o.on && !o.k && Math.hypot(o.x - m.x, o.y - m.y) < 80
            );
            if (ok) wa = Math.atan2(m.y - ok.y, m.x - ok.x);
            m.wa = wa;
          }
        }
        if (m.go) {
          const q = 1 - Math.max(0, m.tm) / m.gT,
            v = 78 * Math.sin(Math.PI * Math.min(1, q)) + 12;
          face = m.wa;
          tr = 7;
          if (Math.abs(Phaser.Math.Angle.Wrap(m.wa - (m.rr ?? m.wa))) < 0.6)
            m.wa = this.steer(m, m.wa, v, dt);
        } else {
          face = (m.wa ?? 0) + Math.sin(now / 420 + m.y) * 0.3;
          tr = 2;
        }
        break;
      }
      case 'hunt': {
        const f = m.prey;
        if (!f || !f.on || (!f.spr && !f.k)) {
          m.st = 'idle';
          m.prey = null;
          break;
        }
        const fx = f.x - m.x,
          fy = f.y - m.y,
          fd = Math.hypot(fx, fy) || 1;
        if (notice && hg >= 40) {
          m.st = 'chase';
          m.prey = null;
          break;
        }
        m.hph = (m.hph || 0) + dt;
        const burst = Math.sin(m.hph * 5) > -0.3;
        if (fd > 50) {
          if (burst) this.steer(m, Math.atan2(fy, fx), hg < 40 ? 80 : 58, dt);
        } else {
          this.steer(m, Math.atan2(fy, fx), 190, dt);
          sy = 1.12;
        }
        face = Math.atan2(fy, fx);
        tr = 8;
        if (fd < 16) {
          this.devour(m, f);
          const h = this.khaSpot(m);
          if (h) {
            m.hs = h;
            m.st = 'hide';
            m.tm = 0;
          }
        } else if (m.tm <= 0) {
          m.st = 'idle';
          m.prey = null;
        }
        break;
      }
      case 'eat': {
        sy = 1 + Math.sin(now / 60) * 0.06;
        if (m.tm <= 0) {
          const h = this.khaSpot(m);
          if (h) {
            m.hs = h;
            m.st = 'hide';
            m.tm = 0;
          } else m.st = 'idle';
        }
        break;
      }
      case 'chase': {
        m.lt = this.los(m.x, m.y, p.x, p.y) ? 0 : (m.lt || 0) + dt;
        if (m.lt > 2.5 || (hg >= 85 && d > 200) || d > 300) {
          const h = this.khaSpot(m);
          m.st = h ? 'hide' : 'idle';
          if (h) {
            m.hs = h;
            m.tm = 0;
          }
          m.lt = 0;
          break;
        }
        face = Math.atan2(dy, dx);
        tr = 8;
        // 다가가기 ↔ 멈춤(집게를 살짝 듦)
        m.bt = (m.bt || 0) - dt;
        if (m.bt <= 0) {
          m.bgo = !m.bgo;
          m.bt = m.bgo ? 0.22 + Math.random() * 0.16 : 0.3 + Math.random() * 0.35;
          if (m.bgo && Math.random() < 0.35) m.side = -(m.side || 1);
        }
        if (m.bgo) {
          const ofs = (m.side || 1) * (d > 110 ? 0.5 : 1.1),
            v = E.chase * (d > 110 ? 0.8 : 0.62);
          this.steer(m, Math.atan2(dy, dx) + ofs, v, dt);
        } else {
          sx = 1.05;
        }
        if (!m.lt) {
          if (d < 46 && m.cq <= 0) {
            m.st = 'claw0';
          } else if (d >= 58 && d < 100 && m.cw <= 0) {
            m.st = 'sting';
            m.tm = 0.45;
            m.lock = 0;
            m.sa = Math.atan2(dy, dx);
            s.setTint(0xc070ff);
          }
        }
        break;
      }
      case 'claw0': {
        m.st = 'claw';
        m.tm = 0.4;
        m.hits = 0;
        s.setTint(0xff5a5a);
        m.ca = Math.atan2(dy, dx);
        const wg = this.add.graphics().setDepth(1.6);
        wg.fillStyle(0xff5a5a, 0.5)
          .slice(m.x, m.y, 52, m.ca - 0.9, m.ca + 0.9, false)
          .fillPath();
        wg.lineStyle(2, 0xff8a8a, 0.9)
          .beginPath()
          .arc(m.x, m.y, 52, m.ca - 0.9, m.ca + 0.9, false)
          .strokePath();
        this.tweens.add({
          targets: wg,
          alpha: { from: 0.35, to: 1 },
          duration: 400,
          onComplete: () => wg.destroy()
        });
        face = m.ca;
        tr = 20;
        break;
      }
      case 'claw': {
        face = Math.atan2(dy, dx);
        tr = 10;
        if (m.hits == 0) {
          sx = 0.9;
          sy = 1.1;
          if (m.tm <= 0) {
            m.hits = 1;
            m.tm = 0.16;
            s.clearTint();
            this.slash(m, dx, dy, d);
          }
        } else if (m.hits == 1) {
          sx = 1.18;
          sy = 0.86;
          if (m.tm <= 0) {
            m.hits = 2;
            m.tm = 0.4;
            m.ca = null;
            this.slash(m, dx, dy, d);
          }
        } else {
          sx = 1.08;
          sy = 0.92;
          if (m.tm <= 0) {
            m.st = 'chase';
            m.cq = 2.2;
            m.bt = 0.5;
            m.bgo = 0;
          }
        }
        break;
      }
      case 'ambush': {
        // 집게를 벌리고(0.3초) → 낮게 덮침
        if (m.ph == 0) {
          face = Math.atan2(m.ly - m.y, m.lx - m.x);
          tr = 14;
          sx = 1.14;
          sy = 0.88;
          if (!m.kAim) {
            m.kAim = this.add.graphics().setDepth(1.6);
            this.dec.push(m.kAim);
          }
          const a = face;
          m.kAim
            .clear()
            .fillStyle(0xff5a5a, 0.35)
            .slice(m.x, m.y, 70, a - 0.35, a + 0.35, false)
            .fillPath();
          if (m.tm <= 0) {
            m.ph = 1;
            m.tm = 0.22;
            m.ua = a;
            s.clearTint();
            if (m.kAim) {
              m.kAim.destroy();
              m.kAim = null;
            }
            for (let i = 0; i < 5; i++)
              this.rkClod && this.rkClod(m.x, m.y, a + Math.PI + (Math.random() - 0.5) * 1.4, 0.8);
          }
        } else {
          face = m.ua;
          tr = 20;
          sx = 0.92;
          sy = 1.16;
          this.mv(m, Math.cos(m.ua) * 330 * dt, Math.sin(m.ua) * 330 * dt, 30);
          const pd = Math.hypot(p.x - m.x, p.y - m.y);
          if (pd < 30 || m.tm <= 0) {
            m.cd = 4;
            if (pd < 34) {
              this.hurt(Math.round(E.claw * 1.5 * (m.df || 1)), '낫그늘의 매복', m);
              this.slow = Math.max(this.slow || 0, 0.7);
              m.hg = Math.min(100, m.hg + 8);
              this.dtx(p.x, p.y - 24, '집게에 붙잡혔다', '#ff9a9a');
              m.st = 'sting';
              m.tm = 0.32;
              m.lock = 0;
              m.sa = Math.atan2(p.y - m.y, p.x - m.x);
              s.setTint(0xc070ff);
            } else {
              m.st = 'rec';
              m.tm = 0.5;
            }
          }
        }
        break;
      }
      case 'sting': {
        // 꼬리를 치켜들고 조준(붉은 줄) → 찌르기
        if (!m.lock) {
          m.sa = Math.atan2(dy, dx);
          if (m.tm < 0.12) m.lock = 1;
        }
        face = m.sa;
        tr = 10;
        sy = 1.1 + Math.sin(now / 40) * 0.03;
        if (!m.kAim) {
          m.kAim = this.add.graphics().setDepth(1.6);
          this.dec.push(m.kAim);
        }
        const L = 88;
        m.kAim
          .clear()
          .fillStyle(m.lock ? 0xffffff : 0xff5a7a, m.lock ? 0.55 : 0.3)
          .fillRect(0, -6, L, 12);
        m.kAim.setPosition(m.x, m.y).setRotation(m.sa);
        if (m.tm <= 0) {
          if (m.kAim) {
            m.kAim.destroy();
            m.kAim = null;
          }
          s.clearTint();
          const ux = Math.cos(m.sa),
            uy = Math.sin(m.sa),
            qx = p.x - m.x,
            qy = p.y - m.y,
            t = qx * ux + qy * uy,
            n = Math.abs(-qx * uy + qy * ux);
          const fx = this.add
            .rectangle(m.x + (ux * L) / 2, m.y + (uy * L) / 2, L, 4, 0xe0c0ff, 0.9)
            .setRotation(m.sa)
            .setDepth(12);
          this.tweens.add({
            targets: fx,
            alpha: 0,
            scaleY: 2,
            duration: 200,
            onComplete: () => fx.destroy()
          });
          if (t > -4 && t < L + 8 && n < 15) {
            this.hurt(Math.round(E.dmg * 0.85 * (m.df || 1)), '낫그늘의 꼬리 독침', m);
            this.slow = Math.max(this.slow || 0, 0.6);
            this.dtx(p.x, p.y - 24, '독침', '#c8a0ff');
          }
          m.cw = 2.6;
          m.st = 'rec';
          m.tm = 0.45;
        }
        break;
      }
      case 'rec': {
        sx = 1.12;
        sy = 0.86;
        face = m.rr;
        if (m.tm <= 0) {
          m.st = d < 260 ? 'chase' : 'idle';
          m.bt = 0.4;
          m.bgo = 0;
        }
        break;
      }
      case 'threat': {
        // 집게와 꼬리를 치켜든 위협 자세
        face = Math.atan2(dy, dx);
        tr = 10;
        const q = Math.sin(now / 70) * 0.04;
        sx = 1.16 + q;
        sy = 1.16 - q;
        if (m.tm <= 0) {
          m.st = 'flee';
          m.tm = 6;
          const h = this.khaSpot(m);
          m.hs = h;
          s.clearTint();
        }
        break;
      }
      case 'flee': {
        const h = m.hs;
        if (h) {
          const hd = Math.hypot(h.x - m.x, h.y - m.y);
          if (hd < 8) {
            m.st = 'hide';
            m.heal = 1;
            m.fcd = 8;
            break;
          }
          this.steer(m, Math.atan2(h.y - m.y, h.x - m.x), E.chase * 0.95, dt);
          face = Math.atan2(h.y - m.y, h.x - m.x);
        } else {
          this.steer(m, Math.atan2(-dy, -dx), E.chase * 1.15, dt);
          face = Math.atan2(-dy, -dx);
          if (d > 200) m.hp = Math.min(m.mh || E.hp, m.hp + 3 * dt);
        }
        tr = 9;
        if (m.tm <= 0) {
          m.st = 'idle';
          m.fcd = 8;
        }
        break;
      }
      default: {
        m.st = 'idle';
      }
    }
    if (m.st != 'ambush' && m.st != 'sting' && m.kAim) {
      m.kAim.destroy();
      m.kAim = null;
    }
    // 부드러운 회전
    if (face != null) {
      m.rr = m.rr ?? face;
      m.rr += Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(face - m.rr), -tr * dts, tr * dts);
    }
    this.khaWalk(m, s);
    s.setRotation((m.rr ?? 0) + Math.PI / 2 + (m.sway || 0))
      .setScale(sx, sy)
      .setPosition(m.x + (m.ox || 0), m.y + (m.oy || 0) + (m.bob || 0));
  }
