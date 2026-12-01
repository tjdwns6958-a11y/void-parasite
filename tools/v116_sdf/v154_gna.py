# v154 제르사이 유생(gna) 걷는 모습 시안: 머리 위(ORI='up'), 몸을 만 그림(gnac = rek6.rt3('c'))과 같은 종으로 보이게
# 같은 재료: 띠 두른 몸(B1/B2 번갈아) + 등 결정(AC=CRY) + 작은 둥근 귀(LG) + 가는 꼬리(LG). 색은 RT2 rq_c(gna)·rq_e(gna2)
# 걸음 3장(서기·왼발·오른발): 대각선 다리 쌍이 번갈아 딛고 꼬리 끝이 ±1px 흔들림. 같은 bbox로 잘라 냄
from rek6 import *
mon.ORI='up'
def ear(S,c,r=1.5):S.add(ell(c,(r,.55,r*.85)),LG,.25,'e')
def body(S,pose,bend=0,fat=1.0,f0=3.4,f1=-4.8):
    # 몸통: 띠 공 여러 개를 이어 붙여 길쭉한 쥐 몸 (gnac의 curlbody와 같은 방식). bend는 몸이 옆으로 휘는 정도
    n=8
    for k in range(n):
        t=k/(n-1);f=f0+(f1-f0)*t;x=bend*math.sin(t*3.14)
        r=(2.0,2.6,3.15,3.5,3.75,3.8,3.65,3.3)[k]*fat   # 어깨는 좁고 엉덩이 쪽이 넓은 쥐 몸
        S.add(sphere(P(x,5.2,f),r),B2 if k%2 else B1,1.0,'s')
    return [(bend*math.sin(k/(n-1)*3.14),f0+(f1-f0)*k/(n-1)) for k in range(n)]
def head(S,f=5.4,x=0,sn=1.0,er=1.15):
    S.add(ell(P(x,5.9,f),(2.6,2.3,2.5)),B1,.8,'h')
    S.add(cap(P(x,5.6,f+.8),P(x+.25,5.0,f+3.0*sn),1.7,.6),B1,.6,'h')         # 주둥이
    S.add(sphere(P(x+.25,5.0,f+3.2*sn),.55),EY,0)                              # 코
    for s in(-1,1):
        S.add(sphere(P(x+s*1.35,7.5,f+1.2),.5),EY,0)                           # 눈
        ear(S,P(x+s*2.35,7.9,f-.3),er)                                          # 앞쪽 양옆 작은 귀 돌기
def feet(S,pose,fr,rr,xs=2.8):
    for s in(-1,1):
        for j,(f,a) in enumerate(((fr,1.0),(rr,-1.0))):
            ph=pose*(1 if (j+(s>0))%2==0 else -1)*1.1
            legs(S,[P(s*xs,4,f),P(s*(xs+1.6),2.2+.4*(ph>0)*abs(ph),f+a*.5+ph*.6),P(s*(xs+2.0),0,f+a*1.1+ph)],.8,.55,LG,'l',.5)
def tail(S,pose,root,curve,L=4.0):
    # 진행 반대쪽(뒤)으로 가는 꼬리. curve: 꼬리가 한쪽으로 휘는 정도, pose: 끝이 ±1px(=±.5) 흔들림
    x0,f0=root;f0-=2.6;pts=[P(x0,4.4,f0+1.0)]
    for k in range(1,5):
        t=k/4;pts.append(P(x0+curve*t*t+pose*.5*t**2,4.0-.6*t,f0-L*t))
    tailc(S,pts,.6,.28)
def shards_two(S,pts,skip=()):  # 등 양옆 엇갈린 결정 두 줄 (gnac 바깥 줄 느낌)
    for k,(x,f) in enumerate(pts[1:-1]):
        if k in skip:continue
        s=1 if k%2 else -1;S.add(crystal(P(x+s*1.8,7.4,f),D(s*1.3,.7,-.6),3.0+.8*(k%3==1),.9,tip=.6,tw=k*.5),AC,0)   # 옆·뒤로 비스듬히 뻗어 몸 윤곽 밖으로 살짝 나옴(gnac 가시와 같은 인상)
def gA(pose):  # A: 곧은 몸 + 등 결정 두 줄 엇갈림 + 꼬리 오른쪽으로 살짝 휨
    S=Scene();pts=body(S,pose,bend=.3);head(S)
    shards_two(S,pts);S.add(crystal(P(.3,7.8,-1),D(.1,1,-.5),3.2,1.0,tip=.6),AC,0)
    feet(S,pose,2.4,-3.6,3.4);tail(S,pose,pts[-1],1.4);return S
def gB(pose):  # B: 몸이 왼쪽으로 조금 휜 자세 + 결정이 등 오른쪽에 몰림(크기 들쭉날쭉) + 꼬리는 반대쪽으로 휨
    S=Scene();pts=body(S,pose,bend=-1.0);head(S,x=-.3,f=5.3)
    random.seed(4)
    for k,(x,f) in enumerate(pts[1:-1]):
        if k in(0,3):continue
        L=random.uniform(2.6,4.6);S.add(crystal(P(x+1.7+random.uniform(-.3,.5),7.6,f),D(1.1,.8,-.5),L,.95,tip=.6,tw=k*.7),AC,0)
        if k in(1,4):S.add(crystal(P(x-1.7,7.6,f-.4),D(-.6,1,-.3),1.8,.7,tip=.7),AC,0)
    feet(S,pose,2.4,-3.6,3.4);tail(S,pose,pts[-1],2.0);return S
def gC(pose):  # C: 통통한 배 + 등 가운데 큰 결정 3개(크기 다름, 조금 비껴 섬) + 긴 주둥이·조금 큰 귀
    S=Scene();pts=body(S,pose,bend=.4,fat=1.12);head(S,sn=1.25,er=1.35)
    for k,(i,L,dx) in enumerate(((2,4.2,-.4),(4,3.2,.6),(5,2.4,-.2))):x,f=pts[i];S.add(crystal(P(x+dx,8.6,f),D(dx*.6,1,-.45),L,1.2,tip=.55,tw=k*.6),AC,0)
    for k,(x,f) in enumerate(pts[1:-1]):
        s=-1 if k%2 else 1;S.add(crystal(P(x+s*3.2,6.4,f),D(s,.5,-.3),1.4,.55,tip=.8),AC,0)   # 옆구리 작은 결정 조각
    feet(S,pose,2.4,-3.8,3.7);tail(S,pose,pts[-1],-1.2);return S
VAR={'A':gA,'B':gB,'C':gC}
SK=(('gna','rq_c'),('gna2','rq_e'))
if __name__=='__main__':
    for v,f in VAR.items():
        ims={}
        for n,rk in SK:
            b,d,c=RT2[rk];M=PAL(b,d,d[:4],c,(0x101010,0x202020,0x707070),CRY)
            for pn,po in (('',0),('_a',1),('_b',-1)):ims[n+pn]=spr(f(po),40,50,.5,(0,5,0),89,'v154_%s%s%s'%(n,v,pn),(),M=M,light=LT,crop=False)
        bb=None
        for im in ims.values():
            b=im.getbbox();bb=b if bb is None else (min(bb[0],b[0]),min(bb[1],b[1]),max(bb[2],b[2]),max(bb[3],b[3]))
        for k,im in ims.items():
            n,pn=(k.split('_')+[''])[:2];pn=('_'+pn) if pn else ''
            im.crop(bb).save(os.path.join(OUT,'v154_%s%s%s.png'%(n,v,pn)))
        print(v,'bbox',(bb[2]-bb[0],bb[3]-bb[1]))
    # 비교용: 지금 몸 만 그림(gnac)을 같은 배율로
    for n,rk in (('gnac','rq_c'),('gnac2','rq_e')):
        b,d,c=RT2[rk];spr(rt3('c'),80,80,.54,(0,7,0),89,'v154_rt3_'+n,(),M=PAL(b,d,d[:4],c,(0x101010,0x202020,0x707070),CRY),light=LT)
