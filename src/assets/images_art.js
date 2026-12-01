// [아트팀] 출구 고리·산호 변형·결정 기둥 그림 (tools/art/gen_art_assets.py 가 assets/art/ 에 만든다)
const ARTI = {
  cvC1: 'asset:art/cvC1.png',
  cvC2: 'asset:art/cvC2.png',
  cvD1: 'asset:art/cvD1.png',
  cvD2: 'asset:art/cvD2.png',
  cvH1: 'asset:art/cvH1.png',
  cvH2: 'asset:art/cvH2.png',
  cvK0: 'asset:art/cvK0.png',
  cvK1: 'asset:art/cvK1.png',
  cvK2: 'asset:art/cvK2.png',
  cvM1: 'asset:art/cvM1.png',
  cvM2: 'asset:art/cvM2.png',
  cvM3: 'asset:art/cvM3.png',
  gvE0: 'asset:art/gvE0.png',
  gvE1: 'asset:art/gvE1.png',
  gvE2: 'asset:art/gvE2.png',
  gvE3: 'asset:art/gvE3.png',
  pxF: 'asset:art/pxF.png',
  pxP1: 'asset:art/pxP1.png',
  pxP2: 'asset:art/pxP2.png',
  pxP3: 'asset:art/pxP3.png',
  pxP4: 'asset:art/pxP4.png',
  pxP5: 'asset:art/pxP5.png',
  pxP6: 'asset:art/pxP6.png',
  pxP7: 'asset:art/pxP7.png',
  // R15 최종 보스 방 소품(tools/art/gen_r15_props.py D안, 1픽셀 = 화면 2픽셀)
  r15_rockD0: 'asset:art/r15_rockD0.png',
  r15_rockD1: 'asset:art/r15_rockD1.png',
  r15_rockD2: 'asset:art/r15_rockD2.png',
  r15_rockD3: 'asset:art/r15_rockD3.png',
  r15_poolD0: 'asset:art/r15_poolD0.png',
  r15_poolD1: 'asset:art/r15_poolD1.png',
  r15_critD: 'asset:art/r15_critD.png'
};
window.__artIm = {};
for (const k in ARTI) {
  const im = new Image();
  im.src = ARTI[k];
  __artIm[k] = im;
}
