// 생태 먹이 관계: ECO(생물 이름) · ECOW(먹는 쪽 > 먹히는 쪽) · ECON(관계 수)
// ===== v130 공허 생태계 먹이 관계 (먹는 쪽 > 먹히는 쪽) =====
const ECO = {
  kha: { n: '낫그늘' },
  rek: { n: '땅울음' },
  lmp: { n: '공허 칠성장어' },
  gna: { n: '제르사이 유생' },
  fl: { n: '청개구리' },
  fs: { n: '결정 진드기' },
  fc: { n: '결정', v: '광물' },
  fu: { n: '공허 균사', v: '균' },
  h: { n: '사체', v: '분해' },
  spn: { n: '가시 산호충' },
  lsp: { n: '빛 포자' },
  wd: { n: '감시자' },
  qn: { n: '산호 여왕' }
};
const ECOW = [
    ['kha', 'fl'],
    ['kha', 'fs'],
    ['kha', 'lmp'],
    ['kha', 'h'],
    ['rek', 'fs'],
    ['rek', 'fl'],
    ['rek', 'gna'],
    ['rek', 'lmp'],
    ['lmp', 'fs'],
    ['lmp', 'fl'],
    ['fl', 'fs'],
    ['gna', 'fc'],
    ['fu', 'h'],
    ['fs', 'fu'],
    ['spn', 'fs'],
    ['spn', 'lsp'],
    ['fl', 'lsp'],
    ['lsp', 'fu'],
    ['wd', 'kha'],
    ['wd', 'fl'],
    ['qn', 'fs'],
    ['qn', 'fc']
  ],
  ECON = ECOW.length;
