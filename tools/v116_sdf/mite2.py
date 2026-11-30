# v135 작은 먹이(결정 진드기) 새 디자인 — 실제 작은 절지동물을 바탕으로
from colors4 import *
B1,B2,LG,AC,EY=SH.B1,SH.B2,SH.LG,SH.AC,SH.EY
P=MN.P;D=MN.Dv
def m1():  # 공벌레형: 겹친 마디 판 + 더듬이 + 짧은 다리 + 등 결정 알갱이
    S=Scene()
    for i in range(5):S.add(ell(P(0,3.4-abs(i-2)*.15,2.8-i*1.5),(3.4-abs(i-2)*.35,2.3,1.2)),B1 if i%2==0 else B2,.5,'b')
    S.add(ell(P(0,3,4.6),(2.2,1.6,1.4)),B2,.6,'b')
    for s in(-1,1):
        S.add(cap(P(s*.8,3.4,5.6),P(s*2.6,3,7.6),.35,.2),LG,.3,'a')
        for f in(2.4,.6,-1.2):legs(S,[P(s*3,2,f),P(s*4.2,0,f-.4)],.45,.35,LG,'l',.4)
        S.add(sphere(P(s*1,3.8,5.4),.4),EY,0)
    for k,(x,f) in enumerate([(0,1.6),(.4,-.4),(-.3,-2.2)]):S.add(crystal(P(x,4.6,f),D(x*.3,1,-.2),1.8-k*.3,.6,tip=.6,tw=k),AC,0)
    return S
def m2():  # 응애형: 둥근 몸 + 관절 있는 가는 다리 8개 + 등 결정 알갱이
    S=Scene()
    S.add(ell(P(0,3.2,-.6),(3.2,2.4,3.4)),B1,1,'b');S.add(ell(P(0,3,3.2),(1.7,1.4,1.5)),B2,.6,'b')
    for s in(-1,1):
        for j,(f,a) in enumerate([(2.2,.9),(1,.4),(-.6,-.3),(-2,-.9)]):legs(S,[P(s*2.4,2.6,f),P(s*4,2.6,f+a*1.1),P(s*5,0,f+a*2)],.42,.28,LG,'l',.3)
        S.add(sphere(P(s*.7,3.8,4.2),.35),EY,0)
    for k in range(5):a=k*1.3;S.add(crystal(P(math.cos(a)*1.2,5,-.6+math.sin(a)*1.4),D(math.cos(a)*.3,1,math.sin(a)*.3),1.2+(k%2)*.6,.45,tip=.6,tw=k),AC,0)
    return S
def m3():  # 톡토기형: 길쭉한 몸 + 긴 더듬이 + 꼬리 뜀판 + 결정 가루
    S=Scene()
    for i in range(4):S.add(ell(P(0,3,2.6-i*1.9),(2.2-i*.15,1.9,1.3)),B1 if i%2==0 else B2,.6,'b')
    S.add(ell(P(0,3,4.2),(1.8,1.5,1.3)),B2,.6,'b')
    for s in(-1,1):
        S.add(cap(P(s*.6,3.3,5.2),P(s*2,3.4,7.4),.3,.18),LG,.2,'a');S.add(cap(P(s*2,3.4,7.4),P(s*3.2,3.2,8.6),.18,.12),LG,.2,'a')
        for f in(3,1.6,.2):legs(S,[P(s*2,2,f),P(s*3.4,0,f+.2)],.35,.25,LG,'l',.3)
        S.add(sphere(P(s*.8,3.7,4.8),.35),EY,0)
    S.add(cap(P(0,1.6,-3.6),P(0,1.2,-6),.4,.25),LG,.3,'t')
    for k,(x,f) in enumerate([(.5,1.8),(-.5,.2),(.4,-1.6),(-.3,-3)]):S.add(crystal(P(x,4.2,f),D(0,1,-.3),.9+(k%2)*.5,.35,tip=.6,tw=k),AC,0)
    return S
NAT=((0x2e3440,0x3a4252,0x485266,0x58647a,0x6a788e,0x7e8ca2),(0x222832,0x2c3440,0x384252,0x445064,0x525f74),(0x1c2028,0x262c36,0x303844,0x3a4452),(0x46c8f0,0x80e0ff,0xc0f4ff,0xf4fdff),(0x101010,0x202020,0x606060))
if __name__=='__main__':
    MN.ORI='up';b,d,l,a,e=NAT
    for n,f in (('m1',m1),('m2',m2),('m3',m3)):spr(f(),40,40,.5,(0,3,0),89,'mite_'+n,(),M=PAL(b,d,l,a,e,CRY),light=LT)
    SK={'fs1':NAT,
        'fs2':((0x233a3a,0x2c4848,0x385a58,0x466c68,0x56807a,0x6a948c),(0x1a2c2c,0x223838,0x2c4646,0x365452,0x426260),(0x162424,0x1c2e2e,0x243a3a,0x2c4646),(0x50e0c8,0x8af4e0,0xc8fff4,0xf4fffd),(0x101010,0x202020,0x606060)),
        'fs3':((0x342c44,0x40384f,0x4e4660,0x5e5672,0x706886,0x847c9a),(0x282236,0x322a42,0x3c3450,0x48405e,0x544c6c),(0x201c2a,0x2a2434,0x342e40,0x3e384c),(0x9a8cf0,0xc0b4ff,0xe4dcff,0xfaf8ff),(0x101010,0x202020,0x606060))}
    for n,(b,d,l,a,e) in SK.items():spr(m2(),40,40,.5,(0,3,0),89,'mite_'+n,(),M=PAL(b,d,l,a,e,CRY),light=LT)
