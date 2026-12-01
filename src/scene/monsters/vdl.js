// [G 클래스 메서드] 빌드할 때 class G extends Phaser.Scene { … } 안에 이어 붙는다. 메서드 하나 = 한 곳.
  // 공허체 AI: 맴돌다 내리꽂기
  vdlAI(m, dt, p) {
    const V = C.V,
      now = this.time.now,
      s = m.spr,
      a = this.cur;
    m.cd = (m.cd || 0) - dt;
    m.tm = (m.tm || 0) - dt;
    const dx = p.x - m.x,
      dy = p.y - m.y,
      d = Math.hypot(dx, dy) || 1,
      w = this.flowAt(m.x, m.y);
    let mx, my;
    if (m.st == 'dive') {
      const an = Math.atan2(dy, dx) + Math.sin(now / 90 + m.x * 0.05) * 0.5;
      mx = Math.cos(an) * V.v + w[0] * V.fl * 0.5;
      my = Math.sin(an) * V.v + w[1] * V.fl * 0.5;
      if (d < 18) {
        this.hurt(Math.round(V.dmg * (m.df || 1)), '보이드링 무리', m);
        m.st = 'orbit';
        m.cd = 2.2;
        m.tm = 0;
      } else if (d > 260) m.st = 'orbit';
    } else {
      if (m.tm <= 0 || m.wx == null) {
        m.tm = 1.5 + Math.random() * 1.5;
        const an = Math.random() * 6.283,
          r = 110 + Math.random() * 70;
        m.wx = 400 + Math.cos(an) * r;
        m.wy = 180 + Math.sin(an) * r * 0.72;
      }
      const ex = m.wx - m.x,
        ey = m.wy - m.y,
        ed = Math.hypot(ex, ey) || 1;
      mx = (ex / ed) * Math.min(80, ed * 2) + w[0] * V.fl;
      my = (ey / ed) * Math.min(80, ed * 2) + w[1] * V.fl;
      const cx = m.x - 400,
        cy = (m.y - 180) / 0.75,
        cr = Math.hypot(cx, cy) || 1;
      if (cr < 85) {
        mx += (cx / cr) * 95;
        my += (cy / cr) * 95 * 0.75;
      }
      if (d < V.aggro && m.cd <= 0) {
        m.st = 'dive';
        this.exc(m);
        let jn = 0;
        for (const o of a.en)
          if (
            jn < 1 &&
            o.on &&
            o.k == 'vdl' &&
            o.st != 'dive' &&
            (o.cd || 0) <= 0 &&
            Math.hypot(o.x - m.x, o.y - m.y) < 90
          ) {
            o.st = 'dive';
            jn++;
          }
      }
    }
    m.vx = (m.vx || 0) + (mx - (m.vx || 0)) * Math.min(1, dt * 6);
    m.vy = (m.vy || 0) + (my - (m.vy || 0)) * Math.min(1, dt * 6);
    m.x = Phaser.Math.Clamp(m.x + m.vx * dt, 50, 750);
    m.y = Phaser.Math.Clamp(m.y + m.vy * dt, 50, 310);
    s.setPosition(m.x, m.y + Math.sin(now / 120 + m.x * 0.03) * 2)
      .setRotation(Math.atan2(m.vy, m.vx) + Math.PI / 2)
      .setScale(1.3 * (1 + Math.sin(now / 45 + m.x * 0.1) * 0.25), 1.3);
  }
