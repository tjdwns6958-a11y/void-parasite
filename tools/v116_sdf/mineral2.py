# v132 광물 성장체: 바위 받침 없이 결정만 — 땅 높이(y=0)에서 잘려 바닥에서 바로 솟은 모양. 밑부분은 게임에서 그 자리 바닥으로 그린다
from mineral import *
def cutc(o,d,L,r,tip,tw):
    f=crystal(o,d,L,r,tip=tip,tw=tw);return lambda Q:np.maximum(f(Q),-Q[...,1])
def growth2(seed,n,H,lean,rx,rz):
    S=Scene();random.seed(seed);la=random.uniform(0,6.28)
    for k in range(n):
        if k==0:o=(0,-3,0);L=H;r=H*.16
        else:
            a=la+random.uniform(-1.4,1.4);rr=random.uniform(.25,.9);o=(math.cos(a)*rx*rr,-3,math.sin(a)*rz*rr);L=H*random.uniform(.3,.7);r=L*random.uniform(.15,.21)
        d=(math.cos(la)*lean+random.uniform(-.3,.3),1,math.sin(la)*lean*.6+random.uniform(-.2,.2))
        S.add(cutc(o,d,L+3,r,random.uniform(.22,.4),random.uniform(0,1)),CRY2 if (k%4==3) else CRY,0)
    for k in range(5):  # 땅에 반쯤 묻힌 작은 조각
        a=random.uniform(0,6.28);rr=random.uniform(.9,1.4);S.add(cutc((math.cos(a)*rx*rr,-1.5,math.sin(a)*rz*rr),(math.cos(a)*.8,1,math.sin(a)*.5),random.uniform(3,6),random.uniform(1,1.6),.5,random.uniform(0,1)),CRY,0)
    return S
def big2(seed):
    S=Scene();random.seed(seed);la=random.uniform(0,6.28)
    for k in range(15):
        a=la+random.uniform(-1.7,1.7);rr=random.uniform(0,1);o=(math.cos(a)*16*rr,-4,math.sin(a)*11*rr)
        d=(math.cos(a)*random.uniform(.15,.65),1,math.sin(a)*random.uniform(.1,.45));L=random.uniform(26,50) if k<6 else random.uniform(10,24)
        S.add(cutc(o,d,L,L*random.uniform(.12,.17),random.uniform(.2,.35),random.uniform(0,1)),CRY2 if k%5==4 else CRY,0)
    for k in range(8):
        a=random.uniform(0,6.28);rr=random.uniform(1,1.35);S.add(cutc((math.cos(a)*20*rr,-1.5,math.sin(a)*13*rr),(math.cos(a)*.8,1,math.sin(a)*.5),random.uniform(4,8),random.uniform(1.2,2),.5,random.uniform(0,1)),CRY,0)
    return S
if __name__=='__main__':
    M=MM();E=lambda y:[((0,y,4),(70,200,255),24,.35)]
    for i,(sd,n,H,ln,rx,rz) in enumerate([(3,5,34,.35,9,6),(7,6,28,.55,10,7),(11,4,38,.2,8,6),(17,7,24,.6,11,7)]):
        spr(growth2(sd,n,H,ln,rx,rz),60,84,.72,(0,16,0),40,'ntree%d'%i,E(14),M=M)
    for i,sd in enumerate((5,9)):spr(big2(sd),140,160,.72,(0,32,0),40,'nwtree%d'%i,[((0,40,8),(70,200,255),50,.45)],M=M)
