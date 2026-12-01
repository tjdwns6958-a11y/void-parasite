#!/usr/bin/env python3
"""v151 -> v152: 아트 통일성 점검 1차 — 포자 풀숲
 - 네모 점선 테두리 → 변을 따라 불규칙한 간격의 포자 알갱이(2~3px, 어두운 받침), 바깥 모서리 근처에선 안쪽으로 휘어 둥글게
 - 이끼 가장자리 들쭉날쭉 + 바깥 모서리 둥글게 깎기
 - 잎: 바깥 모서리 근처는 솎고 작게, 바깥 변 근처는 작게, 윗변 줄 들쭉날쭉, 바깥으로 살짝 삐져나온 잎
 - 숨으면: 테두리 알파 1, 이끼가 은은하게 밝아짐(0.15초) / 평소 테두리 알파 .5~.7
 - 숨기 판정: 깎인 바깥 모서리(반지름 10px) 밖은 숨지 않음
 (검토: eco-reviewer · 화면·UX 비평 반영. 3구역 바닥 시안은 일반 플레이에서 보이지 않아 넣지 않음 — docs/art/AUDIT_v152.md)
사용: python3 dev/v152/v152_patch.py index.html"""
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)

rep('<title>공허 기생충 v151</title>', '<title>공허 기생충 v152</title>')
rep("window.VP_VER='v151';", "window.VP_VER='v152';")

# 숨기 판정: 깎인 바깥 모서리 밖이면 숨지 않음
rep("zone(x,y){if((this.cur.pl||[]).some(q=>q.lb.some(l=>inL(l,x,y))))return 3;const c=x/C.T|0,r=y/C.T|0;return this.cur.zn.some(o=>o[0]==c&&o[1]==r&&o[2]==2)?2:0}",
    "zone(x,y){if((this.cur.pl||[]).some(q=>q.lb.some(l=>inL(l,x,y))))return 3;const c=x/C.T|0,r=y/C.T|0;if(!this.cur.zn.some(o=>o[0]==c&&o[1]==r&&o[2]==2))return 0;"
    "const K=this.bcvx;if(K&&K.rm===this.cur)for(const[cx,cy,sx,sy]of K.a){const ox=cx-sx*10,oy=cy-sy*10;if((x-ox)*sx>0&&(y-oy)*sy>0&&Math.hypot(x-ox,y-oy)>10)return 0}return 2}")

# 평소·숨었을 때 테두리 + 숨으면 이끼가 은은하게 밝아짐
rep("if(this.bol)this.bol.setAlpha(inB?.85:.3+.18*Math.sin(t*2.6));",
    "if(this.bol)this.bol.setAlpha(inB?1:.6+.1*Math.sin(t*2.6));if(this.bfx){this.bfa=(this.bfa||0)+((inB?.2:0)-(this.bfa||0))*Math.min(1,dt*7);this.bfx.setAlpha(this.bfa)}")

BUSH = r'''
 // v152: 포자 풀숲 — 네모 점선 대신 불규칙한 포자 테두리, 바깥 모서리 둥글게, 잎 실루엣 들쭉날쭉
 bushMk(a){const T=C.T,cells=a.zn.filter(z=>z[2]==2),has=(c,r)=>cells.some(z=>z[0]==c&&z[1]==r);this.bl=[];this.bsp=[];this.bol=null;this.bfx=null;this.bfa=0;this.bcvx=null;if(!cells.length)return;
  let sd=(a.r*7+a.c*13+3)*2654435761%2147483647||7;const R=()=>{sd=sd*16807%2147483647;return sd/2147483647};
  // 바깥 모서리(이웃이 두 방향 다 없는 꼭짓점) — 반 해상도 좌표 [x,y,바깥x,바깥y]
  const cvx=[];for(const[c,r]of cells)for(const[dx,dy]of[[0,0],[1,0],[0,1],[1,1]]){const sx=dx?1:-1,sy=dy?1:-1;if(!has(c+sx,r)&&!has(c,r+sy)&&!has(c+sx,r+sy))cvx.push([(c+dx)*20,(r+dy)*20,sx,sy])}
  this.bcvx={rm:a,a:cvx.map(([x,y,sx,sy])=>[x*2,y*2,sx,sy])};
  const cn=(X,Y)=>{let m=0;for(const[px,py]of cvx){const d=Math.hypot(X-px*2,Y-py*2);if(d<14)m=Math.max(m,1-d/14)}return m},
   eg=(X,Y,c,r)=>{let d=99;if(!has(c,r-1))d=Math.min(d,Y-r*T);if(!has(c,r+1))d=Math.min(d,(r+1)*T-Y);if(!has(c-1,r))d=Math.min(d,X-c*T);if(!has(c+1,r))d=Math.min(d,(c+1)*T-X);return d};
  const key='bm152_'+(this.zi||1)+'_'+a.r+'_'+a.c;if(!this.textures.exists(key)){const W=400,H=180,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
   const dc=(cx,cy,r,col)=>{x.fillStyle=col;for(let yy=-Math.ceil(r);yy<=r;yy++)for(let xx=-Math.ceil(r);xx<=r;xx++)if(xx*xx+yy*yy<=r*r)x.fillRect(Math.round(cx+xx),Math.round(cy+yy),1,1)};
   for(const[c,r]of cells)for(let i=0;i<4;i++)dc(c*20+4+R()*12,r*20+5+R()*10,6+R()*1.5,'#2a1640');
   // 가장자리 들쭉날쭉: 바깥 변을 따라 작은 이끼 덩이를 안팎으로
   for(const[c,r]of cells)for(const[dx,dy]of[[0,-1],[0,1],[-1,0],[1,0]]){if(has(c+dx,r+dy))continue;for(let i=0;i<3;i++){const t=3+R()*14,o=(R()-.35)*4,ex=dx?(dx<0?c*20:(c+1)*20)+dx*o:c*20+t,ey=dy?(dy<0?r*20:(r+1)*20)+dy*o:r*20+t;dc(ex,ey,1.5+R()*2,R()<.5?'#2a1640':'#331a4e')}}
   // 바깥 모서리 둥글게 깎기
   x.globalCompositeOperation='destination-out';for(const[px,py,sx,sy]of cvx){const rr=5+R()*2;for(let yy=-4;yy<=rr+2;yy++)for(let xx=-4;xx<=rr+2;xx++){const cx=rr-xx,cy=rr-yy;if(cx>0&&cy>0&&cx*cx+cy*cy>rr*rr)x.fillRect(px-sx*xx-(sx>0?1:0),py-sy*yy-(sy>0?1:0),1,1)}}x.globalCompositeOperation='source-over';
   for(const[c,r]of cells){for(let i=0;i<3;i++)dc(c*20+5+R()*10,r*20+4+R()*9,3.5,'#4a2470');x.fillStyle='#c98bff';for(let i=0;i<5;i++)x.fillRect(Math.round(c*20+2+R()*16),Math.round(r*20+2+R()*16),1,1)}
   const b=document.createElement('canvas');b.width=W*2;b.height=H*2;const g=b.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(cv,0,0,W*2,H*2);this.textures.addCanvas(key,b).setFilter(Phaser.Textures.FilterMode.NEAREST)}
  this.dec.push(this.add.image(400,180,key).setDepth(.6));
  // 숨었을 때 이끼가 은은하게 밝아지는 겹 (모양은 이끼 그대로라 네모가 생기지 않음)
  this.bfx=this.add.image(400,180,key).setDepth(.61).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);this.dec.push(this.bfx);
  // 테두리: 변을 따라 4~7px 간격의 포자 알갱이(2~3px, 어두운 받침), 바깥 모서리 가까이선 안쪽으로 휘어 둥글게
  const ol=this.add.graphics().setDepth(.66);
  for(const[c,r]of cells)for(const[dx,dy]of[[0,-1],[0,1],[-1,0],[1,0]]){if(has(c+dx,r+dy))continue;let t=R()*4;while(t<T){const ex=dx?(dx<0?c*T:(c+1)*T):c*T+t,ey=dy?(dy<0?r*T:(r+1)*T):r*T+t,m=cn(ex,ey),ins=2+R()*3+m*m*9;
    const X=Math.round(ex-dx*ins),Y=Math.round(ey-dy*ins),z=R()<.25?3:2;ol.fillStyle(0x1a0d2b,.6);ol.fillRect(X-1,Y-1,z+2,z+2);ol.fillStyle(R()<.4?0xe0b4ff:0xc98bff,.75+R()*.25);ol.fillRect(X,Y,z,z);t+=4+R()*3}}
  this.bol=ol;this.dec.push(ol);
  const leaf=(bx,by,sc)=>{const im=this.add.image(bx,by,R()<.6?'bl0':'bl1').setOrigin(.5,1).setScale(sc).setDepth(.75+by/10000);this.dec.push(im);this.bl.push({im,bx,by,ph:R()*6.28,amp:7+R()*5,bend:0})};
  for(const[c,r]of cells){for(let i=0;i<9;i++){let bx=c*T+3+R()*34,by=r*T+10+R()*30;if(!has(c,r-1)&&by<r*T+18)by=r*T+18+R()*6;
    const m=cn(bx,by),e=eg(bx,by,c,r);let sc=.9+R()*.35;if(m>.15){if(R()<.7)continue;sc=.65+R()*.15}else if(e<6)sc*=.8;leaf(bx,by,sc)}
   // 바깥 변이 있는 칸: 잎 1~2개가 바깥으로 살짝 삐져나옴(작게)
   for(const[dx,dy]of[[0,1],[-1,0],[1,0]]){if(has(c+dx,r+dy)||R()<.45)continue;const t=8+R()*24,o=4+R()*4,bx=dx?(dx<0?c*T-o:(c+1)*T+o):c*T+t,by=dy?(r+1)*T+o:r*T+12+R()*24;if(cn(bx,by)>.1)continue;leaf(bx,by,.6+R()*.15)}
   for(let i=0;i<2;i++){const o=this.add.circle(c*T+6+R()*28,r*T+8+R()*28,1.6,0xe0a0ff,.9).setDepth(.8);this.dec.push(o);this.bsp.push({o,ph:R()*6.28})}}
 }
'''
rep(" // v151: 처음 한 번 난이도 고르기\n", BUSH + " // v151: 처음 한 번 난이도 고르기\n")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
