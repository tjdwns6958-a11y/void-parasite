# v131 무기물 '나무' 새 디자인: 바닥에서 솟아오른 광물 덩어리 (바닥과 같은 바위 + 안에서 빛나는 어두운 결정)
from env import *
def MM():
    M=EM()
    M[ROCK]=dict(ramp=ramp(0x16121c,0x1e1a26,0x272230,0x302a3a,0x3a3345,0x453d51),tex=lambda P:noise3(P,.45,2),texk=.45,rim=.12,amb=.14,dif=.8,gk=.6,dith=.06,fill=.1)
    M[CRY]=dict(ramp=ramp(0x070a12,0x0c1220,0x121c30,0x1a2a44,0x24405e,0x3a7a9c,0x8fe6ff),amb=.05,spec=44,rim=.9,dif=.5,gk=.15,dith=.03)
    M[CRY2]=dict(ramp=ramp(0x0a0814,0x120e22,0x1c1636,0x2a2050,0x40357a,0x9a88e8),amb=.05,spec=40,rim=.85,dif=.5,gk=.15,dith=.03)
    M[GLOW]=dict(ramp=ramp(0x3ab0d8,0x8ae8ff,0xe0fcff),amb=1,dif=0,rim=0,dith=0,gk=0)
    return M
def outcrop(S,seed,rx,rz,h):
    S.add(lambda Q:ell((0,0,0),(rx,h,rz))(Q)+noise3(Q,.35,seed)*2.2,ROCK,3,'b')
    S.add(lambda Q:ell((rx*.25,h*.6,-rz*.1),(rx*.55,h*.9,rz*.5))(Q)+noise3(Q,.5,seed+3)*1.6,ROCK,2.5,'b')
def growth(seed,n,H,lean,rx,rz):
    S=Scene();random.seed(seed);outcrop(S,seed,rx,rz,4)
    la=random.uniform(0,6.28)
    for k in range(n):
        if k==0:o=(rx*.15,2,0);L=H;r=H*.16
        else:
            a=la+random.uniform(-1.3,1.3);rr=random.uniform(.2,.75);o=(math.cos(a)*rx*rr,1.5,math.sin(a)*rz*rr);L=H*random.uniform(.35,.75);r=L*random.uniform(.14,.2)
        d=(math.cos(la)*lean+random.uniform(-.25,.25),1,math.sin(la)*lean*.6+random.uniform(-.2,.2))
        S.add(crystal(o,d,L,r,tip=random.uniform(.22,.4),tw=random.uniform(0,1)),CRY2 if (k%4==3) else CRY,0)
    for k in range(7):  # 바위 틈에서 새는 빛
        a=random.uniform(0,6.28);S.add(sphere((math.cos(a)*rx*random.uniform(.5,.95),random.uniform(.5,2.5),math.sin(a)*rz*random.uniform(.4,.9)),random.uniform(.5,.9)),GLOW,0)
    return S
def big(seed):
    S=Scene();random.seed(seed);outcrop(S,seed,26,18,7)
    S.add(lambda Q:ell((-4,10,0),(12,12,9))(Q)+noise3(Q,.3,seed+7)*3,ROCK,4,'b')
    la=random.uniform(0,6.28)
    for k in range(14):
        a=la+random.uniform(-1.6,1.6);rr=random.uniform(0,.8);o=(math.cos(a)*14*rr,8+random.uniform(0,10),math.sin(a)*10*rr)
        d=(math.cos(a)*random.uniform(.2,.7),1,math.sin(a)*random.uniform(.1,.5));L=random.uniform(16,44) if k<6 else random.uniform(8,20)
        S.add(crystal(o,d,L,L*random.uniform(.12,.17),tip=random.uniform(.2,.35),tw=random.uniform(0,1)),CRY2 if k%5==4 else CRY,0)
    for k in range(12):
        a=random.uniform(0,6.28);S.add(sphere((math.cos(a)*random.uniform(10,25),random.uniform(1,5),math.sin(a)*random.uniform(6,16)),random.uniform(.6,1.1)),GLOW,0)
    return S
def spr2(scene,W,H,scale,center,pitch,name,emit=(),M=None):
    img,Mi,hit,D=render(scene,W,H,scale=scale,center=center,pitch=pitch,mats=M,emit_pts=emit,light=(-.5,.85,.6))
    img=outline(img,hit,D,Mi,skip=(CRY,CRY2,GLOW,ROCK))
    a=img[...,3].astype(float) if img.shape[2]==4 else None
    rock=(Mi==ROCK)&hit
    # 바위 가장자리를 바닥으로 부드럽게: 배경까지 거리 0~4px에 따라 투명도
    d=np.zeros(hit.shape);cur=hit.copy()
    for k in range(1,6):
        er=cur.copy();er[1:,:]&=cur[:-1,:];er[:-1,:]&=cur[1:,:];er[:,1:]&=cur[:,:-1];er[:,:-1]&=cur[:,1:]
        d[cur&~er]=k;cur=er
    d[cur]=6
    im=Image.fromarray(img).convert('RGBA');A=np.array(im)
    fe=rock&(d<=4);A[...,3]=np.where(fe,(A[...,3]*np.clip((d-.5)/4.5,0,1)).astype(np.uint8),A[...,3])
    # 바깥 테두리(외곽선 색) 중 바위 옆 것도 지움
    ol=(A[...,0]<20)&(A[...,1]<16)&(A[...,2]<26)&(A[...,3]>0)
    nb=np.zeros_like(rock);nb[1:,:]|=rock[:-1,:];nb[:-1,:]|=rock[1:,:];nb[:,1:]|=rock[:,:-1];nb[:,:-1]|=rock[:,1:]
    A[ol&nb&~hit,3]=0
    im=Image.fromarray(A);im=im.crop(im.getbbox());im.save(os.path.join(OUT,name+'.png'));print(name,im.size);return im
spr=spr2
if __name__=='__main__':
    M=MM();E=lambda y:[((0,y,4),(70,200,255),24,.35)]
    for i,(sd,n,H,ln,rx,rz) in enumerate([(3,5,34,.35,11,8),(7,6,28,.55,12,9),(11,4,38,.2,10,7),(17,7,24,.6,13,9)]):
        spr(growth(sd,n,H,ln,rx,rz),60,84,.72,(0,16,0),40,'mtree%d'%i,E(14),M=M)
    for i,sd in enumerate((5,9)):spr(big(sd),140,160,.72,(0,36,0),40,'mwtree%d'%i,[((0,40,8),(70,200,255),50,.45),((0,10,16),(120,100,255),30,.3)],M=M)
