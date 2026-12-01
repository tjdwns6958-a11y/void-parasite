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
