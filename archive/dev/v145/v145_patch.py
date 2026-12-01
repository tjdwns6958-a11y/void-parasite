#!/usr/bin/env python3
"""v144 -> v145: 배포 꾸러미 — 아이콘(icon180/icon32) · 테마색 · 설명/공유 미리보기 메타 · 홈 화면 앱 모드 · 불러오는 중 표시 · 엔진을 못 불러오면 안내
사용: python3 dev/v145/v145_patch.py index.html"""
import sys, os, base64
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
b64 = lambda f: base64.b64encode(open(os.path.join(H, f), 'rb').read()).decode()
rep('<title>공허 기생충 v144</title>', '<title>공허 기생충 v145</title>')
rep("window.VP_VER='v144';", "window.VP_VER='v145';")
DESC = '공허 속 동굴에서 먹고, 변하고, 살아남는 기생충 로그라이크. 먹은 재료에 따라 포식·갑각·공허 세 갈래로 진화한다.'
rep('<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
    f'<meta name="description" content="{DESC}">\n'
    '<meta name="theme-color" content="#120e1a">\n'
    '<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-capable" content="yes">\n'
    '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<meta name="apple-mobile-web-app-title" content="공허 기생충">\n'
    f'<meta property="og:title" content="공허 기생충">\n<meta property="og:description" content="{DESC}">\n<meta property="og:type" content="website">\n'
    f'<link rel="icon" type="image/png" sizes="32x32" href="data:image/png;base64,{b64("icon32.png")}">\n'
    f'<link rel="apple-touch-icon" sizes="180x180" href="data:image/png;base64,{b64("icon180.png")}">')
# 불러오는 중
rep('#game{width:100%;height:100%}', '#game{width:100%;height:100%}\n#ld{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:var(--bg);z-index:8;font-size:15px;letter-spacing:2px;color:#b9a6e0;text-align:center;line-height:1.7}\n#ld b{font-size:30px;letter-spacing:4px;color:#f1e8ff;text-shadow:0 0 16px #a46cff}\n#ld i{display:inline-block;width:8px;height:8px;margin:0 4px;border-radius:50%;background:#a66cff;animation:ldp 1.2s infinite ease-in-out}#ld i:nth-child(2){animation-delay:.2s}#ld i:nth-child(3){animation-delay:.4s}\n@keyframes ldp{0%,100%{opacity:.2;transform:scale(.7)}50%{opacity:1;transform:scale(1)}}')
rep('<div id="game"></div>', '<div id="game"></div>\n<div id="ld"><b>공허 기생충</b><span>불러오는 중</span><div><i></i><i></i><i></i></div></div>')
rep('<script src="https://cdnjs.cloudflare.com/ajax/libs/phaser/3.80.1/phaser.min.js"></script>',
    '<script src="https://cdnjs.cloudflare.com/ajax/libs/phaser/3.80.1/phaser.min.js" onerror="var l=document.getElementById(\'ld\');if(l)l.innerHTML=\'<b>공허 기생충</b><span>게임 엔진을 불러오지 못했다<br>인터넷 연결을 확인하고 새로 고침해 주세요</span>\'"></script>')
# 엔진이 없으면(인터넷 끊김) 개발용 오류 띠는 띄우지 않음 — 안내 문구만
rep("addEventListener('error',ev=>vpErr(ev.error||ev.message,'window'))", "addEventListener('error',ev=>{if(!window.Phaser)return;vpErr(ev.error||ev.message,'window')})")
# 첫 장면이 만들어지면 불러오는 중 표시를 지움
rep("window.__vpBoot=()=>{", "(()=>{const P=G.prototype,cr=P.create;P.create=function(...a){const r=cr.apply(this,a);const l=document.getElementById('ld');if(l){l.style.transition='opacity .4s';l.style.opacity='0';setTimeout(()=>l.remove(),450)}return r}})();\nwindow.__vpBoot=()=>{")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
