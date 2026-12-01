# v154 2구역 벽 산호(cor) 변형 시안: 한쪽으로 기운 부채 / 2~3갈래 가지 / 낮은 덩어리 / 관 다발
# 시점·조명은 가시 산호충(spn)·산호 여왕(qn)과 같은 3/4 시점(pitch 48, mon.q34와 같은 빛). 밑에 작은 바위 받침.
# 색 3안: A 지금 보라 계승(채도 조금 낮춤) / B 어두운 무기물 보라 + 끝만 하늘빛 / C 잿빛 석회 + 보랏빛 끝
from mon import *
CO,CT=40,41   # 산호 몸, 산호 끝(폴립)
def base(S,rx,rz,seed):S.add(lambda Q:ell((0,0,0),(rx,2.2,rz))(Q)+noise3(Q,.5,seed)*1.1,ROCK,1.2,'r')
def br(S,pts,r0,r1,mat=CO,grp='c',k=.9):legs(S,pts,r0,r1,mat,grp,k)
def tip(S,p,r):S.add(sphere(p,r),CT,.5,'c')
def fan(seed,lean=.45,yaw=.35,H=22,depth=4):  # 한쪽으로 기운 부채: 한 평면 안에서 촘촘히 갈라지는 가지 그물(고르곤산호)
    S=Scene();random.seed(seed);base(S,5.5,4,seed)
    ux,uz=math.cos(yaw),math.sin(yaw)
    def pt(u,v):return (u*ux+lean*v*v/H,v,u*uz+.15*math.sin(u*.7))   # 높이에 따라 점점 한쪽으로 휨
    tips=[]
    def grow(u,v,ang,L,r,d):
        u2=u+math.sin(ang)*L;v2=v+math.cos(ang)*L
        br(S,[pt(u,v),pt((u+u2)/2+random.uniform(-.5,.5),(v+v2)/2),pt(u2,v2)],r,r*.8,k=.25)
        if d==0 or v2>H:tips.append((pt(u2,v2),r));return
        sp=random.uniform(.3,.5)
        for da in(-sp,sp*random.uniform(.8,1.1)):
            if d<3 and random.random()<.15:continue   # 가끔 가지가 빠져 비대칭
            grow(u2,v2,ang+da,L*random.uniform(.68,.82),r*.78,d-1)
    grow(0,0,random.uniform(-.15,.15),6.5,1.5,depth)
    for p,r in tips:tip(S,p,max(r*1.15,.65))
    for k in range(5):   # 가지 사이를 잇는 가는 가로줄(그물 느낌)
        v=random.uniform(H*.35,H*.85);w=H*.12+v*.35;u0=random.uniform(-w,0);br(S,[pt(u0,v),pt(u0+random.uniform(2.5,4.5),v+random.uniform(-1,1))],.4,.4,k=.2)
    return S
def stag(seed,n=3,lean=.2):  # 2~3갈래 가지(사슴뿔): 굵은 줄기가 갈라지고 끝은 둥근 폴립
    S=Scene();random.seed(seed);base(S,6.5,4.5,seed)
    a0=random.uniform(0,6.28)
    for k in range(n):
        a=a0+k*6.28/n+random.uniform(-.4,.4);sp=random.uniform(.35,.6);L=random.uniform(9,14)*(1.15 if k==0 else 1)
        d=(math.cos(a)*sp+lean,1,math.sin(a)*sp*.7)
        p0=(math.cos(a)*1.2,1,math.sin(a)*1.2);p1=(p0[0]+d[0]*L*.5+random.uniform(-1,1),p0[1]+L*.5,p0[2]+d[2]*L*.5);p2=(p0[0]+d[0]*L,p0[1]+L,p0[2]+d[2]*L)
        br(S,[p0,p1,p2],2.9,1.4)
        tip(S,p2,1.5)
        if random.random()<.8:   # 옆가지 하나
            s=random.choice((-1,1));L2=L*random.uniform(.35,.55);q=(p1[0]+(d[0]+s*.7)*L2*.6,p1[1]+L2,p1[2]+d[2]*L2*.6+s*.4)
            br(S,[p1,q],1.7,1.0);tip(S,q,1.1)
        for j in range(3):   # 줄기에 붙은 작은 폴립 혹
            t=random.uniform(.2,.9);S.add(sphere((p0[0]+(p2[0]-p0[0])*t+random.uniform(-1.4,1.4),p0[1]+(p2[1]-p0[1])*t,p0[2]+(p2[2]-p0[2])*t+random.uniform(-1,1)),.7),CT,.3,'c')
    return S
def lump(seed,rx=8.5,rz=6.5,h=8):  # 낮은 덩어리(뇌산호): 비뚤어진 반구 두 덩이 + 구불구불한 능선 + 폴립 몇 개
    S=Scene();random.seed(seed);base(S,rx*1.05,rz*1.05,seed)
    def ridge(Q):  # 구불구불한 능선: 띠 무늬를 잡음으로 휘게
        w=Q[...,0]*.85+Q[...,2]*.35+noise3(Q,.18,seed+4)*7
        return (np.abs(np.sin(w))-.5)*1.3
    S.add(lambda Q:np.maximum(ell((0,0,0),(rx,h,rz))(Q)+noise3(Q,.25,seed)*1.3+ridge(Q),-(Q[...,1]+.5)),CO,1.5,'c')
    S.add(lambda Q:ell((rx*.55,h*.45,rz*.35),(rx*.55,h*.6,rz*.55))(Q)+noise3(Q,.3,seed+2)*1.0+ridge(Q),CO,2,'c')
    for k in range(5):
        a=random.uniform(0,6.28);rr=random.uniform(.1,.55);S.add(sphere((math.cos(a)*rx*rr,h*(1-rr*rr)+.2,math.sin(a)*rz*rr),random.uniform(.7,1.0)),CT,.4,'c')
    return S
def tubes(seed,n=4):  # 관 다발: 높이 다른 관 3~5개, 끝이 열린 구멍(안쪽은 어둡게) — 가시 산호충이 숨기 좋은 모양
    S=Scene();random.seed(seed);base(S,7,5,seed);T=[]
    for k in range(n):
        a=k*2.4+random.uniform(-.3,.3);rr=0 if k==0 else random.uniform(2.4,3.8)
        L=(15 if k==0 else random.uniform(6,12));r=(2.4 if k==0 else random.uniform(1.4,2.0))
        o=np.array((math.cos(a)*rr,0,math.sin(a)*rr));d=np.array((math.cos(a)*.25*(k>0)+.12,1,math.sin(a)*.2*(k>0)));d=d/np.linalg.norm(d);T.append((o,d,L,r))
    holes=[cap(tuple(o+d*(L-3.5)),tuple(o+d*(L+2)),r*.62) for o,d,L,r in T]
    H=lambda Q:np.min(np.stack([h(Q) for h in holes]),0)
    for o,d,L,r in T:
        e=o+d*L;S.add(cap(tuple(o),tuple(e),r*.85,r),CO,.8,'c',H);S.add(cap(tuple(e-d*.4),tuple(e),r+.25,r+.25),CT,.4,'c',H)
        S.add(cap(tuple(o+d*(L-4)),tuple(o+d*(L-3.2)),r*.7),DARK,0)   # 구멍 안 어두운 속
    return S
PALS={
 'A':dict(co=(0x1c0e2c,0x2e1848,0x462862,0x603a80,0x7c509e,0x9a6cbc,0xb68cd6),ct=(0x7a4cae,0xa678d8,0xd0a8f6,0xf0dcff),gl=(170,110,255)),
 'B':dict(co=(0x120e1e,0x1c1630,0x282044,0x382c5a,0x4a3c72,0x5e508a),ct=(0x1c6a96,0x2fa0d0,0x6fd0ff,0xbff0ff),gl=(70,190,255)),
 'C':dict(co=(0x1a1820,0x26232e,0x34303e,0x46404f,0x5a5364,0x70687a,0x8a8294),ct=(0x6a3a9c,0x9058c8,0xbc8aec,0xe6d0ff),gl=(160,100,255)),
}
SHAPES=[('fan',lambda:fan(3,lean=.5,H=19)),('fan2',lambda:fan(21,lean=-.4,yaw=-.7,H=21,depth=4)),('stag',lambda:stag(5,3)),('stag2',lambda:stag(12,2,lean=-.15)),('lump',lambda:lump(4)),('tube',lambda:tubes(6))]
def CM(p):
    M=TM()
    M[CO]=dict(ramp=ramp(*p['co']),tex=lambda Q:noise3(Q,.6,1),texk=.22,rim=.15,amb=.16,dif=.75,gk=.4,dith=.06,fill=.1)
    M[CT]=dict(ramp=ramp(*p['ct']),amb=.3,dif=.45,rim=.2,dith=.04,gk=.2,spec=0)
    M[DARK]=dict(ramp=ramp(0x08050e,0x120a1c,0x1c1228),amb=.3,dif=.3,dith=0,gk=0)
    return M
if __name__=='__main__':
    import sys
    only=sys.argv[1:] or list(PALS)
    for v in only:
        p=PALS[v];M=CM(p)
        for n,f in SHAPES:
            S=f();E=[((0,14,2),p['gl'],16,.18)]
            spr(S,110,120,.43,(0,12,0),48,'v154_cor%s_%s'%(v,n),E,M=M)
