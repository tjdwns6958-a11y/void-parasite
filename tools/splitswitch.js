#!/usr/bin/env node
// 거대 메서드의 최상위 switch(상태)를 '상태 하나 = 메서드 하나'로 나눈다(동작 그대로, 문법 분석으로 안전하게).
// 사용: node tools/splitswitch.js 파일 메서드이름 "한 줄 설명" [--dry]
//   - 메서드 몸통 최상위의 switch 하나를 찾는다. 각 case(여러 라벨 묶음 포함)는 새 메서드 `메서드이름_라벨`이 된다.
//   - switch 앞에서 선언된 지역 변수 중 case에서 쓰는 것: 읽기만 하면 새 메서드 맨 위에서 꺼내 쓰고(const {…} = c),
//     switch 이후에도 값이 바뀌는 것은 컨텍스트 c에 담아 모든 참조를 c.이름으로 바꾼다.
//   - case 안의 break → return(다음으로), return → return 1(호출한 쪽이 곧바로 return). 값을 돌려주는 return이 있으면 중단.
//   - 새 메서드마다 위에 `// 설명` 한 줄(codemap이 요구).
const fs = require('fs');
const req = n => { try { return require(n); } catch (e) { return require('/opt/node-tools/node_modules/' + n); } };
const espree = req('espree'), escope = req('eslint-scope');
const [file, name, desc, ...flags] = process.argv.slice(2);
const dry = flags.includes('--dry');
const src = fs.readFileSync(file, 'utf8');
const head = 'class G extends Object {\n', pre = head.length;
const ast = espree.parse(head + src + '\n}', { ecmaVersion: 'latest', range: true, comment: true, tokens: false });
const R = n => [n.range[0] - pre, n.range[1] - pre];
const cls = ast.body[0].body.body;
const meth = cls.find(x => x.type === 'MethodDefinition' && x.key.name === name);
if (!meth) { console.error('메서드를 못 찾음: ' + name); process.exit(1); }
// 컨텍스트 변수 이름: 메서드 안에서 이미 쓰는 이름(지역 변수·인자·속성)과 겹치지 않는 것을 고른다
const CX = (() => {
  const ids = new Set();
  (function w(n) { if (!n || typeof n.type !== 'string') return; if (n.type === 'Identifier') ids.add(n.name); for (const k in n) { if (k === 'parent') continue; const c = n[k]; if (Array.isArray(c)) c.forEach(w); else if (c && typeof c.type === 'string') w(c); } })(meth.value);
  return ['c', 'cx', 'ctx', 'cc', '$c'].find(x => !ids.has(x));
})();
const body = meth.value.body.body;
const sw = [];
(function find(n, par) {
  if (!n || typeof n.type !== 'string') return;
  if (/Function/.test(n.type) && n !== meth.value) return;
  if (n.type === 'SwitchStatement') sw.push({ n, par });
  for (const k in n) { if (k === 'parent') continue; const c = n[k]; if (Array.isArray(c)) c.forEach(x => find(x, n)); else if (c && typeof c.type === 'string') find(c, n); }
})(meth.value.body, null);
if (sw.length !== 1) { console.error('switch가 ' + sw.length + '개(정확히 1개여야 함)'); process.exit(1); }
const S = sw[0].n, swPar = sw[0].par;
const needWrap = !(swPar && (swPar.type === 'BlockStatement' || swPar.type === 'SwitchCase' || swPar.type === 'Program'));
const params = meth.value.params.map(p => p.name);
const scopeMgr = escope.analyze(ast, { ecmaVersion: 2022, sourceType: 'script' });
const fscope = scopeMgr.acquire(meth.value);
// switch가 if/else 안에 있어 블록이 아니면: 컨텍스트 c는 그 switch를 품은 최상위 문장 앞에서 만든다(뒤쪽 코드도 c를 쓰므로)
const T = body.find(x => x.range[0] <= S.range[0] && S.range[1] <= x.range[1]);
const swStart = needWrap ? T.range[0] : S.range[0];
// 메서드 지역 변수(매개변수 포함) 중 switch 앞에서 선언된 것
const vars = fscope.variables.filter(v => v.name !== 'arguments' && (v.defs.length && (v.defs[0].type === 'Parameter' || v.defs[0].node.range[0] < swStart)));
const isMutable = v => v.references.some(r => r.isWrite() && !r.init && r.identifier.range[0] >= swStart);
const mutable = new Set(vars.filter(v => !params.includes(v.name) && isMutable(v)).map(v => v.name));
for (const v of vars) if (params.includes(v.name) && isMutable(v)) { console.error('매개변수 ' + v.name + '를 switch 안·뒤에서 다시 대입함 — 중단'); process.exit(1); }
const slice = (a, b) => src.slice(a, b);
// 한 구간 안의 편집(문자 범위 교체) 모으기
function editsIn(a, b, ownerCases) {
  const ed = [];
  // 변수 참조 → c.이름 (mutable)
  for (const v of vars) if (mutable.has(v.name))
    for (const r of v.references) {
      const [s, e] = R(r.identifier);
      if (s >= a && e <= b && s >= swStart) ed.push([s, e, CX + '.' + v.name, 0]);
    }
  return ed;
}
// break/return 편집: case 하나의 AST에서 (함수 경계·중첩 반복문/switch 경계 존중)
function ctlEdits(caseNode, mut) {
  const ed = [], bad = [];
  (function walk(n, inLoop, inFn) {
    if (!n || typeof n.type !== 'string') return;
    switch (n.type) {
      case 'FunctionExpression': case 'FunctionDeclaration': case 'ArrowFunctionExpression': inFn = true; break;
      case 'ForStatement': case 'ForInStatement': case 'ForOfStatement': case 'WhileStatement': case 'DoWhileStatement': case 'SwitchStatement': inLoop = true; break;
    }
    if (!inFn && n.type === 'BreakStatement' && !n.label && !inLoop) ed.push([R(n)[0], R(n)[1], 'return;', 1]);
    if (!inFn && n.type === 'ReturnStatement') { if (n.argument) bad.push(n); else ed.push([R(n)[0], R(n)[1], 'return 1;', 1]); }
    if (!inFn && n.type === 'ContinueStatement' && !n.label && !inLoop) bad.push(n);
    for (const k in n) { if (k === 'parent') continue; const c = n[k]; if (Array.isArray(c)) c.forEach(x => walk(x, inLoop, inFn)); else if (c && typeof c.type === 'string') walk(c, inLoop, inFn); }
  })(caseNode, false, false);
  return { ed, bad };
}
// case 묶기: 비어 있는 case는 다음 case와 라벨을 합침
const groups = []; let cur = [];
for (const c of S.cases) { cur.push(c); if (c.consequent.length) { groups.push(cur); cur = []; } }
if (cur.length) { console.error('마지막 case가 비어 있음'); process.exit(1); }
const labelOf = c => c.test ? (c.test.type === 'Literal' ? String(c.test.value) : slice(...R(c.test)).replace(/\W+/g, '_')) : 'default';
const out = [], calls = [];
const usedNames = new Set(cls.filter(x => x.key).map(x => x.key.name));
for (const g of groups) {
  const last = g[g.length - 1];
  const label = g.map(labelOf).join('_').replace(/[^\w$]/g, '_');
  const mname = name + '_' + label;
  if (usedNames.has(mname)) { console.error('이름 겹침: ' + mname); process.exit(1); }
  // case 몸통: 블록 하나면 그 안, 아니면 consequent 전체
  const cons = last.consequent;
  const inner = cons.length === 1 && cons[0].type === 'BlockStatement' ? cons[0] : null;
  const a = inner ? R(inner)[0] + 1 : R(cons[0])[0];
  const b = inner ? R(inner)[1] - 1 : R(cons[cons.length - 1])[1];
  const stmts = inner ? inner.body : cons;
  const lastStmt = stmts[stmts.length - 1];
  // 끝의 break는 지움, 끝이 break/return/throw/continue가 아니면 이어지는(fall-through) 것이므로 중단
  let endCut = b;
  if (lastStmt && lastStmt.type === 'BreakStatement' && !lastStmt.label) endCut = R(lastStmt)[0];
  else if (g !== groups[groups.length - 1] && !(lastStmt && ['ReturnStatement', 'ThrowStatement'].includes(lastStmt.type))) { console.error(mname + ': case가 break/return으로 끝나지 않음(fall-through?) — 중단'); process.exit(1); }
  const { ed: ce, bad } = ctlEdits({ type: 'BlockStatement', body: stmts }, mutable);
  if (bad.length) { console.error(mname + ': 값을 돌려주는 return 또는 바깥 continue가 있음 — 중단 (' + bad.map(x => '줄 ' + (src.slice(0, R(x)[0]).split('\n').length)).join(',') + ')'); process.exit(1); }
  const edits = ce.filter(e => !(e[0] >= endCut)).concat(editsIn(a, endCut)).filter(e => e[0] >= a && e[1] <= endCut);
  // 끝의 break 바로 앞 편집은 이미 제외. 겹치는 편집이 없다고 가정하고 정렬 적용
  edits.sort((x, y) => y[0] - x[0]);
  let text = src.slice(a, endCut);
  for (const [s, e, rep] of edits) text = text.slice(0, s - a) + rep + text.slice(e - a);
  // 사용하는 읽기 전용 지역 변수 찾기
  const used = new Set();
  for (const v of vars) {
    if (mutable.has(v.name)) continue;
    if (params.includes(v.name)) continue;
    if (v.references.some(r => { const [s, e] = R(r.identifier); return s >= a && e <= endCut; })) used.add(v.name);
  }
  const usesC = text.includes('c.');
  const lines = text.replace(/^\s*\n/, '').replace(/\s+$/, '').split('\n');
  // 들여쓰기: case 몸통(8칸) → 메서드 몸통(4칸)
  const ind = inner ? 4 : 2;
  const ded = lines.map(l => l.startsWith(' '.repeat(ind)) ? l.slice(ind) : l);
  const destruct = used.size ? '    const { ' + [...used].join(', ') + ' } = ' + CX + ';\n' : '';
  const endsReturn = lastStmt && ['ReturnStatement', 'ThrowStatement'].includes(lastStmt.type);
  out.push(`  // ${desc} — '${g.map(labelOf).join("'·'")}' 상태(${name}에서 나눔)\n  ${mname}(m, dt, p, ${CX}) {\n${destruct}${ded.join('\n')}\n  }`);
  usedNames.add(mname);
  calls.push({ g, mname, endsReturn });
}
// switch 교체
const ctxNames = new Set();
for (const v of vars) {
  if (params.includes(v.name)) continue;
  if (mutable.has(v.name) || v.references.some(r => { const [s] = R(r.identifier); return s > swStart && s < R(S)[1]; })) ctxNames.add(v.name);
}
const ctxInit = [...ctxNames].map(n => mutable.has(n) ? `${n}` : n).join(', ');
const sIndent = '    ';
const ctxDecl = `const ${CX} = { ${ctxInit} };`;
let sw2 = `${needWrap ? '' : sIndent + ctxDecl + '\n'}${sIndent}switch (${slice(...R(S.discriminant))}) {\n`;
for (const { g, mname } of calls) {
  for (const c of g) sw2 += `${sIndent}  ${c.test ? 'case ' + slice(...R(c.test)) : 'default'}:\n`;
  sw2 += `${sIndent}    if (this.${mname}(${params.join(', ')}, ${CX})) return;\n${sIndent}    break;\n`;
}
sw2 += `${sIndent}}`;

// switch 뒤(및 switch 앞이 아닌) 코드의 mutable 참조 → c.이름
const afterEdits = [];
for (const v of vars) if (mutable.has(v.name))
  for (const r of v.references) { const [s, e] = R(r.identifier); if (s >= swStart && !(s >= R(S)[0] && s < R(S)[1])) afterEdits.push([s, e, CX + '.' + v.name]); }
// 뒤쪽부터 적용: ① switch 뒤 참조 ② switch 교체 ③ 메서드 뒤에 새 메서드 삽입
afterEdits.sort((x, y) => y[0] - x[0]);
const swR = R(S);
let rebuilt = src;
for (const [s, e, rep] of afterEdits) rebuilt = rebuilt.slice(0, s) + rep + rebuilt.slice(e);
rebuilt = rebuilt.slice(0, swR[0]) + sw2.replace(/^ +/, '') + rebuilt.slice(swR[1]);
if (needWrap) { const tp = R(T)[0]; rebuilt = rebuilt.slice(0, tp) + ctxDecl + '\n    ' + rebuilt.slice(tp); }
const mEnd = R(meth)[1] + (rebuilt.length - src.length);
rebuilt = rebuilt.slice(0, mEnd) + '\n' + out.join('\n') + rebuilt.slice(mEnd);
// 안전 검사: 새로 풀리지 않는 이름(변수를 빠뜨림)이 생겼는지
{
  const ast2 = espree.parse(head + rebuilt + '\n}', { ecmaVersion: 'latest', range: true });
  const sm2 = escope.analyze(ast2, { ecmaVersion: 2022, sourceType: 'script' });
  const thr = n => new Set(n.through.map(r => r.identifier.name));
  const before = thr(fscope);
  const cls2 = ast2.body[0].body.body.filter(x => x.type === 'MethodDefinition' && (x.key.name === name || x.key.name.startsWith(name + '_')));
  const after = new Set();
  for (const m2 of cls2) thr(sm2.acquire(m2.value)).forEach(x => after.add(x));
  const extra = [...after].filter(x => !before.has(x));
  if (extra.length) { console.error('풀리지 않는 이름이 새로 생김: ' + extra.join(', ') + ' — 중단'); process.exit(1); }
}
if (dry) { console.log(out.map(o => o.split('\n').slice(0, 2).join(' ')).join('\n')); console.log('새 메서드 ' + out.length + '개, 컨텍스트 c = { ' + ctxInit + ' }, 바뀌는 변수(c.): ' + [...mutable].join(',')); process.exit(0); }
fs.writeFileSync(file, rebuilt);
console.log(name + ' → 새 메서드 ' + out.length + '개. c = { ' + ctxInit + ' } · c.로 바뀐 변수: ' + [...mutable].join(','));
