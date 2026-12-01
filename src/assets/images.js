// 그림(PNG)을 불러오는 표. 'asset:경로'는 빌드할 때 assets/ 의 PNG가 data URI로 들어간다
const GDKI = {
  A0: 'asset:gdk/A0.png',
  A1: 'asset:gdk/A1.png',
  A2: 'asset:gdk/A2.png',
  A3: 'asset:gdk/A3.png',
  Ar: 'asset:gdk/Ar.png',
  B0: 'asset:gdk/B0.png',
  B1: 'asset:gdk/B1.png',
  B2: 'asset:gdk/B2.png',
  B3: 'asset:gdk/B3.png',
  Br: 'asset:gdk/Br.png',
  G: 'asset:gdk/G.png',
  P: 'asset:gdk/P.png'
};
window.__gdkIm = {};
for (const k in GDKI) {
  const im = new Image();
  im.src = GDKI[k];
  __gdkIm[k] = im;
}
const V116I = {
  kha: 'asset:v116/kha.png',
  rek: 'asset:v116/rek.png',
  mound: 'asset:v116/mound.png',
  gna: 'asset:v116/gna.png',
  gnac: 'asset:v116/gnac.png',
  vdl: 'asset:v116/vdl.png',
  lmpH: 'asset:v116/lmpH.png',
  lmpS: 'asset:v116/lmpS.png',
  spn: 'asset:v116/spn.png',
  qn: 'asset:v116/qn.png',
  wd: 'asset:v116/wd.png',
  f_s: 'asset:v116/f_s.png',
  f_l: 'asset:v116/f_l.png',
  f_c: 'asset:v116/f_c.png',
  tree0: 'asset:v116/tree0.png',
  tree1: 'asset:v116/tree1.png',
  wtree: 'asset:v116/wtree.png',
  moss: 'asset:v116/moss.png',
  mush: 'asset:v116/mush.png',
  peb0: 'asset:v116/peb0.png',
  peb1: 'asset:v116/peb1.png'
};
window.__v116Im = {};
for (const k in V116I) {
  const im = new Image();
  im.src = V116I[k];
  __v116Im[k] = im;
}
const V120I = { hcrJ: 'asset:v120/hcrJ.png', hcrR: 'asset:v120/hcrR.png', swQ: 'asset:v120/swQ.png' };
window.__v120Im = {};
for (const k in V120I) {
  const im = new Image();
  im.src = V120I[k];
  __v120Im[k] = im;
}
const V123I = {
  fl1: 'asset:v123/fl1.png',
  fl2: 'asset:v123/fl2.png',
  fl3: 'asset:v123/fl3.png',
  flj1: 'asset:v123/flj1.png',
  flj2: 'asset:v123/flj2.png',
  flj3: 'asset:v123/flj3.png'
};
window.__v123Im = {};
for (const k in V123I) {
  const im = new Image();
  im.src = V123I[k];
  __v123Im[k] = im;
}
const V124I = {
  kha: 'asset:v124/kha.png',
  kha2: 'asset:v124/kha2.png',
  kha3: 'asset:v124/kha3.png',
  gna: 'asset:v124/gna.png',
  gna2: 'asset:v124/gna2.png',
  gnac: 'asset:v124/gnac.png',
  gnac2: 'asset:v124/gnac2.png',
  rek: 'asset:v124/rek.png',
  mound: 'asset:v124/mound.png',
  f_s: 'asset:v124/f_s.png',
  f_s2: 'asset:v124/f_s2.png',
  f_s3: 'asset:v124/f_s3.png'
};
window.__v124Im = {};
for (const k in V124I) {
  const im = new Image();
  im.src = V124I[k];
  __v124Im[k] = im;
}
const V125I = {
  rek: 'asset:v125/rek.png',
  rek2: 'asset:v125/rek2.png',
  mound: 'asset:v125/mound.png',
  gnac: 'asset:v125/gnac.png',
  gnac2: 'asset:v125/gnac2.png'
};
window.__v125Im = {};
for (const k in V125I) {
  const im = new Image();
  im.src = V125I[k];
  __v125Im[k] = im;
}
const V126I = { fla1: 'asset:v126/fla1.png', fla2: 'asset:v126/fla2.png', fla3: 'asset:v126/fla3.png' };
window.__v126Im = {};
for (const k in V126I) {
  const im = new Image();
  im.src = V126I[k];
  __v126Im[k] = im;
}
const V127I = { mound: 'asset:v127/mound.png' };
window.__v127Im = {};
for (const k in V127I) {
  const im = new Image();
  im.src = V127I[k];
  __v127Im[k] = im;
}
const V128I = { mound: 'asset:v128/mound.png', mound2: 'asset:v128/mound2.png' };
window.__v128Im = {};
for (const k in V128I) {
  const im = new Image();
  im.src = V128I[k];
  __v128Im[k] = im;
}
const V131I = {
  tree0: 'asset:v131/tree0.png',
  tree1: 'asset:v131/tree1.png',
  tree2: 'asset:v131/tree2.png',
  tree3: 'asset:v131/tree3.png',
  wtree: 'asset:v131/wtree.png',
  wtree2: 'asset:v131/wtree2.png'
};
window.__v131Im = {};
for (const k in V131I) {
  const im = new Image();
  im.src = V131I[k];
  __v131Im[k] = im;
}
const V135I = { f_s: 'asset:v135/f_s.png', f_s2: 'asset:v135/f_s2.png', f_s3: 'asset:v135/f_s3.png' };
window.__v135Im = {};
for (const k in V135I) {
  const im = new Image();
  im.src = V135I[k];
  __v135Im[k] = im;
}
const V136I = { mound: 'asset:v136/mound.png', mound2: 'asset:v136/mound2.png' };
window.__v136Im = {};
for (const k in V136I) {
  const im = new Image();
  im.src = V136I[k];
  __v136Im[k] = im;
}
const V137I = {
  f_s: 'asset:v137/f_s.png',
  f_s_a: 'asset:v137/f_s_a.png',
  f_s_b: 'asset:v137/f_s_b.png',
  f_s2: 'asset:v137/f_s2.png',
  f_s2_a: 'asset:v137/f_s2_a.png',
  f_s2_b: 'asset:v137/f_s2_b.png',
  f_s3: 'asset:v137/f_s3.png',
  f_s3_a: 'asset:v137/f_s3_a.png',
  f_s3_b: 'asset:v137/f_s3_b.png'
};
window.__v137Im = {};
for (const k in V137I) {
  const im = new Image();
  im.src = V137I[k];
  __v137Im[k] = im;
}
const V139I = {
  kha: 'asset:v139/kha.png',
  kha_a: 'asset:v139/kha_a.png',
  kha_b: 'asset:v139/kha_b.png',
  kha2: 'asset:v139/kha2.png',
  kha2_a: 'asset:v139/kha2_a.png',
  kha2_b: 'asset:v139/kha2_b.png',
  kha3: 'asset:v139/kha3.png',
  kha3_a: 'asset:v139/kha3_a.png',
  kha3_b: 'asset:v139/kha3_b.png',
  mc_cry: 'asset:v139/mc_cry.png',
  mc_res: 'asset:v139/mc_res.png',
  mc_mush: 'asset:v139/mc_mush.png',
  mc_moss: 'asset:v139/mc_moss.png',
  mc_peb: 'asset:v139/mc_peb.png'
};
window.__v139Im = {};
for (const k in V139I) {
  const im = new Image();
  im.src = V139I[k];
  __v139Im[k] = im;
}

// v154: 위에서 본 감시자(걸음 3장)·산호 6종(바닥에 박힘)·빛 포자(포자낭+실)·가시 산호충(받침 없음)·긴 꼬리 유생(걸음 3장)
const V154I = {
  wd: 'asset:v154/wd.png',
  wd_a: 'asset:v154/wd_a.png',
  wd_b: 'asset:v154/wd_b.png',
  cor1: 'asset:v154/cor1.png',
  cor2: 'asset:v154/cor2.png',
  cor3: 'asset:v154/cor3.png',
  cor4: 'asset:v154/cor4.png',
  cor5: 'asset:v154/cor5.png',
  cor6: 'asset:v154/cor6.png',
  lsp: 'asset:v154/lsp.png',
  spn: 'asset:v154/spn.png',
  gna: 'asset:v154/gna.png',
  gna_a: 'asset:v154/gna_a.png',
  gna_b: 'asset:v154/gna_b.png',
  gna2: 'asset:v154/gna2.png',
  gna2_a: 'asset:v154/gna2_a.png',
  gna2_b: 'asset:v154/gna2_b.png'
};
window.__v154Im = {};
for (const k in V154I) {
  const im = new Image();
  im.src = V154I[k];
  __v154Im[k] = im;
}

const OBSI = { N: 'asset:obs/N.png', Nc: 'asset:obs/Nc.png' };
window.__obsIm = {};
for (const k in OBSI) {
  const im = new Image();
  im.src = OBSI[k];
  __obsIm[k] = im;
}
