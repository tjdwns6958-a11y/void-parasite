#!/usr/bin/env node
// 위에서 아래로 이어지는 거대 메서드를 '구간 하나 = 메서드 하나'로 나눈다(동작 그대로, 문법 분석으로 안전하게).
// 사용: node tools/splitsections.js 파일 메서드이름 "한 줄 설명" --at 줄:이름,줄:이름,… [--dry]
//   --at: 각 구간의 시작 줄(파일 기준 줄 번호, 최상위 문장의 첫 줄)과 새 메서드 이름 꼬리. 첫 구간은 메서드 몸통의 시작부터.
//   - 한 구간에서 선언한 지역 변수가 다른 구간에서도 쓰이면 컨텍스트 c에 담고 모든 참조를 c.이름으로 바꾼다
//     (const/let 선언은 대입으로 바뀜). 한 구간 안에서만 쓰는 변수는 그대로 둔다.
//   - 구간 안의 return → return 1; (값 있는 return은 --ignore-return일 때만 `{ 식; return 1; }`)
//   - 구간 안의 return(옛 설명) → return 1; 호출한 쪽이 `if (this.메서드_이름(…, c)) return;`으로 곧바로 빠져나간다.
//     값을 돌려주는 return·최상위 함수 선언·구조 분해 선언이 걸치면 중단.
const fs = require('fs');
const req = n => { try { return require(n); } catch (e) { return require('/opt/node-tools/node_modules/' + n); } };
const espree = req('espree'), escope = req('eslint-scope');
const args = process.argv.slice(2);
const [file, name, desc] = args;
const dry = args.includes('--dry');
const ignoreRet = args.includes('--ignore-return'); // 메서드의 반환값을 아무도 쓰지 않을 때(예: Phaser update) return 식; → { 식; return 1; }
const at = (args[args.indexOf('--at') + 1] || '').split(',').filter(Boolean).map(x => { const [l, n] = x.split(':'); return { line: +l, tail: n }; });
if (!file || !name || !desc || at.length < 1) { console.error('사용법: 파일 메서드 설명 --at 줄:이름,…'); process.exit(1); }
const src = fs.readFileSync(file, 'utf8');
const head = 'class G extends Object {\n', pre = head.length;
const ast = espree.parse(head + src + '\n}', { ecmaVersion: 'latest', range: true });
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
const stmts = meth.value.body.body;
const params = meth.value.params.map(p => p.name);
const lineOf = pos => src.slice(0, pos).split('\n').length;
// 구간 나누기: 시작 줄 이상에서 처음 시작하는 최상위 문장
const starts = [0];
for (const a of at) {
  const i = stmts.findIndex(s => lineOf(R(s)[0]) >= a.line);
  if (i < 0 || i <= starts[starts.length - 1]) { console.error('구간 시작 줄을 문장에 맞출 수 없음: ' + a.line); process.exit(1); }
  starts.push(i);
}
const groups = starts.map((s, k) => ({ s, e: k + 1 < starts.length ? starts[k + 1] : stmts.length, tail: k === 0 ? (at.head || 'head') : at[k - 1].tail }));
// 첫 구간 이름: --at 앞에 'head:이름' 이 없으면 'head'
const headIdx = args.indexOf('--head');
if (headIdx >= 0) groups[0].tail = args[headIdx + 1];
const gOf = pos => groups.findIndex(g => R(stmts[g.s])[0] <= pos && pos < R(stmts[g.e - 1])[1]);
for (const s of stmts) {
  if (s.type === 'FunctionDeclaration') { console.error('최상위 함수 선언이 있음 — 중단'); process.exit(1); }
}
const scopeMgr = escope.analyze(ast, { ecmaVersion: 2022, sourceType: 'script' });
const fscope = scopeMgr.acquire(meth.value);
const cross = new Set(), declGroup = {};
for (const v of fscope.variables) {
  if (v.name === 'arguments' || params.includes(v.name)) continue;
  const d = v.defs[0]; if (!d) continue;
  const dg = gOf(R(d.node)[0]);
  if (dg < 0) continue;            // 최상위 문장 바깥(예: 중첩 블록)에서 선언됨 — 그 블록 안에서만 쓰임
  // 최상위 문장의 선언인지 확인
  const top = stmts.find(s => s.range[0] <= d.node.range[0] && d.node.range[1] <= s.range[1]);
  if (!(top.type === 'VariableDeclaration')) continue;   // for(let …) 등 문장 안 변수
  declGroup[v.name] = dg;
  if (v.references.some(r => gOf(R(r.identifier)[0]) !== dg)) {
    if (d.node.id.type !== 'Identifier') { console.error('구조 분해 선언 ' + v.name + '가 구간에 걸침 — 중단'); process.exit(1); }
    cross.add(v.name);
  }
}
// 편집 모으기
const edits = [];
for (const v of fscope.variables) if (cross.has(v.name))
  for (const r of v.references) {
    const [s, e] = R(r.identifier);
    edits.push([s, e, CX + '.' + v.name]);
  }
// 선언문 → 대입(걸치는 이름만)
const declEdits = [];
for (const top of stmts) if (top.type === 'VariableDeclaration') {
  const ds = top.declarations;
  if (!ds.some(d => d.id.type === 'Identifier' && cross.has(d.id.name))) continue;
  const parts = ds.map(d => ({ d, x: cross.has(d.id.name) }));
  // 모두 걸치면: `c.a = X; c.b = Y;` / 섞이면: 걸치는 것은 대입, 나머지는 새 const/let 선언으로 분리
  const kind = top.kind;
  const stmtsText = [];
  for (const { d, x } of parts) {
    const init = d.init ? src.slice(...R(d.init)) : 'undefined';
    stmtsText.push(x ? `${CX}.${d.id.name} = ${init};` : `${kind} ${src.slice(...R(d.id))}${d.init ? ' = ' + init : ''};`);
  }
  declEdits.push([R(top)[0], R(top)[1], stmtsText.join('\n    '), top, parts]);
}
// 변수 참조 편집 중 선언문 안(초기값 식 안의 참조 포함)은 선언문 재작성에서 처리해야 하므로,
// 선언문 범위 안의 참조 편집은 init 식 텍스트에 직접 적용한다
function applyIn(text, base, list) {
  list = list.filter(e => e[0] >= base && e[1] <= base + text.length).sort((a, b) => b[0] - a[0]);
  for (const [s, e, rep] of list) text = text.slice(0, s - base) + rep + text.slice(e - base);
  return text;
}
// return 편집
function retEdits(a, b) {
  const ed = [], bad = [];
  (function walk(n, inFn) {
    if (!n || typeof n.type !== 'string') return;
    if (/Function/.test(n.type)) inFn = true;
    if (!inFn && n.type === 'ReturnStatement') {
      if (!n.argument) ed.push([R(n)[0], R(n)[1], 'return 1;']);
      else if (ignoreRet) { ed.push([R(n)[0], R(n.argument)[0], '{ ']); ed.push([R(n.argument)[1], R(n)[1], '; return 1; }']); }
      else bad.push(n);
    }
    for (const k in n) { if (k === 'parent') continue; const c = n[k]; if (Array.isArray(c)) c.forEach(x => walk(x, inFn)); else if (c && typeof c.type === 'string') walk(c, inFn); }
  })({ type: 'Block', body: stmts.slice(a, b) }, false);
  return { ed, bad };
}
const leadStart = pos => { // 문장 바로 위에 붙은 // 주석 줄은 그 문장과 함께
  let p = src.lastIndexOf('\n', pos - 1) + 1;
  for (;;) {
    const prevEnd = p - 1; if (prevEnd < 0) break;
    const prevStart = src.lastIndexOf('\n', prevEnd - 1) + 1;
    if (src.slice(prevStart, prevEnd).trim().startsWith('//')) p = prevStart; else break;
  }
  return p;
};
const out = [], calls = [];
const used = new Set(cls.filter(x => x.key).map(x => x.key.name));
const bodyStart = R(meth.value.body)[0] + 1;
for (let gi = 0; gi < groups.length; gi++) {
  const g = groups[gi];
  const a = gi === 0 ? src.indexOf('\n', bodyStart) + 1 : leadStart(R(stmts[g.s])[0]);
  const b = gi + 1 < groups.length ? leadStart(R(stmts[groups[gi + 1].s])[0]) : (src.lastIndexOf('\n', R(meth.value.body)[1] - 2) + 1);
  const { ed, bad } = retEdits(g.s, g.e);
  if (bad.length) { console.error(`구간 ${g.tail}: 값을 돌려주는 return이 있음 — 중단`); process.exit(1); }
  // 이 구간의 편집: return, 참조, 선언문 재작성
  let list = ed.slice();
  for (const e of edits) if (e[0] >= a && e[1] <= b) list.push(e);
  // 선언문 재작성은 참조 편집을 포함해야 하므로 먼저 init 텍스트에 참조 편집 적용
  const dEd = [];
  for (const [s, e, , top, parts] of declEdits) if (s >= a && e <= b) {
    const kind = top.kind; const t = [];
    for (const { d, x } of parts) {
      const init = d.init ? applyIn(src.slice(...R(d.init)), R(d.init)[0], edits.concat(ed)) : null;
      t.push(x ? `${CX}.${d.id.name} = ${init ?? 'undefined'};` : `${kind} ${src.slice(...R(d.id))}${init != null ? ' = ' + init : ''};`);
    }
    dEd.push([s, e, t.join('\n    ')]);
  }
  list = list.filter(e => !dEd.some(d => e[0] >= d[0] && e[1] <= d[1])).concat(dEd);
  let text = applyIn(src.slice(a, b), a, list).replace(/\s+$/, '');
  // 이 구간에서 '읽기만' 하는 걸치는 변수는 c.로 그대로 쓰므로 destructure 필요 없음
  const mname = name + '_' + g.tail;
  if (used.has(mname)) { console.error('이름 겹침: ' + mname); process.exit(1); }
  used.add(mname);
  const lines = text.split('\n').map(l => l);
  out.push(`  // ${desc} — ${g.tail}(${name}에서 나눔)\n  ${mname}(${params.concat(CX).join(', ')}) {\n${text}\n  }`);
  calls.push(mname);
}
// 원래 메서드: 호출만 남김
const mi = R(meth);
const header = src.slice(mi[0], bodyStart);
const callText = calls.map(m => `    if (this.${m}(${params.concat(CX).join(', ')})) return;`).join('\n');
let rebuilt = src.slice(0, mi[0]) + header + `\n    const ${CX} = {};\n` + callText + '\n  }\n' + out.join('\n') + src.slice(mi[1]);
// 안전 검사: 새로 풀리지 않는 이름이 생기지 않았는지
{
  const ast2 = espree.parse(head + rebuilt + '\n}', { ecmaVersion: 'latest', range: true });
  const sm2 = escope.analyze(ast2, { ecmaVersion: 2022, sourceType: 'script' });
  const thr = n => new Set(n.through.map(r => r.identifier.name));
  const before = thr(fscope);
  const after = new Set();
  for (const m2 of ast2.body[0].body.body.filter(x => x.type === 'MethodDefinition' && (x.key.name === name || x.key.name.startsWith(name + '_')))) thr(sm2.acquire(m2.value)).forEach(x => after.add(x));
  const extra = [...after].filter(x => !before.has(x));
  if (extra.length) { console.error('풀리지 않는 이름이 새로 생김: ' + extra.join(', ') + ' — 중단'); process.exit(1); }
}
if (dry) { console.log(groups.map(g => `${name}_${g.tail}: 문장 ${g.e - g.s}개`).join('\n')); console.log('컨텍스트로 옮긴 변수: ' + [...cross].join(', ')); process.exit(0); }
fs.writeFileSync(file, rebuilt);
console.log(name + ' → 새 메서드 ' + groups.length + '개. c로 옮긴 변수: ' + [...cross].join(', '));
