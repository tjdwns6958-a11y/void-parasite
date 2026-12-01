// [아트팀] 새 그림을 게임 텍스처로 등록 — 기존 키는 건드리지 않고 새 키만 더한다
function artTex(s) {
  const L = window.__artIm || {};
  for (const k in L) {
    const im = L[k];
    if (!im.complete || !im.naturalWidth || s.textures.exists(k)) continue;
    s.textures.addImage(k, im).setFilter(Phaser.Textures.FilterMode.NEAREST);
  }
}
// 새 그림이 있으면 새 키, 없으면 옛 키로 되돌린다
function artKey(s, nk, ok) {
  return s.textures.exists(nk) ? nk : ok;
}
