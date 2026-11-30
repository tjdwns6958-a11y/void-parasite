# v139 진드기 등짐: 게임 속 실제 물건과 같은 모습으로 작게 (먹는 결정 · 공명 결정 · 사체 버섯 · 빛이끼 · 돌멩이)
from env import *
import mon as MN
def cry():  # 먹는 결정(f_c)과 같은 모양: 뾰족한 청록 결정 기둥 3개
    S=Scene();S.add(lambda Q:ell((0,0,0),(3.6,1.6,2.8))(Q)+noise3(Q,.5)*.4,ROCK,1)
    for k,(a,L,dx) in enumerate([(0,12,0),(2.4,8,.45),(4.4,7,-.5)]):S.add(crystal((math.cos(a)*1.2,0,math.sin(a)*1.0),(dx,1,.1),L,1.9 if k==0 else 1.4,tip=.35,tw=k*.5),CRY,0)
    return S
def res():  # 공명 조각: 보라 결정 한 개 + 안에서 빛
    S=Scene();S.add(lambda Q:ell((0,0,0),(3.6,1.8,3))(Q)+noise3(Q,.5)*.5,ROCK,1)
    S.add(crystal((0,0,0),(.15,1,.1),10,2.4,tip=.4),CRY2,0);S.add(sphere((0,4,0),1.2),GLOW,0)
    return S
def mush():  # 사체에 자라는 균사 버섯과 같은 모양: 파란 갓 버섯 2개
    S=Scene()
    for k,(x,z,h,r) in enumerate([(0,0,7,4.2),(-4.6,2,4.6,2.8)]):
        S.add(cap((x,0,z),(x,h,z),1.1,.9),BONE,0)
        S.add(lambda Q,x=x,z=z,h=h,r=r:np.maximum(ell((x,h,z),(r,r*.55,r))(Q),-(Q[...,1]-(h-.6))),CRY,0)
    return S
def moss():  # 빛이끼 덩이: 작은 이끼 뭉치 여럿 + 빛나는 포자 줄기
    S=Scene();random.seed(5)
    for k in range(7):x=random.uniform(-4,4);z=random.uniform(-2.4,2.4);r=random.uniform(1.4,2.2);S.add(lambda Q,x=x,z=z,r=r:ell((x,0,z),(r,r*1.2,r))(Q)+noise3(Q,1.2,5)*.5,SHELL,.6,'b')
    for k in range(5):x=random.uniform(-3.5,3.5);z=random.uniform(-2,2);S.add(cap((x,1,z),(x*1.1,3.6,z),.35,.3),SHELL,.3,'b');S.add(sphere((x*1.1,3.8,z),.75),GLOW,0)
    return S
def peb():  # 돌멩이
    S=Scene();S.add(lambda Q:ell((0,1.4,0),(4.4,2.8,3.4))(Q)+noise3(Q,.7,3)*.6,ROCK,1)
    return S
if __name__=='__main__':
    M=EM();MO=dict(M);MO[SHELL]=dict(M[SHELL]);MO[SHELL]['ramp']=ramp(0x123a34,0x1c5248,0x2a6e60,0x3c8c7a,0x58ac96)
    MO[GLOW]=dict(ramp=ramp(0x5ad8b0,0x9ff0d8,0xe0fff4),amb=1,dif=0,rim=0,dith=0,gk=0)
    M[GLOW]=dict(ramp=ramp(0x9a70ff,0xc8b0ff,0xf4eeff),amb=1,dif=0,rim=0,dith=0,gk=0)
    MT=MN.TM();MT[ROCK]=M[ROCK];MT[GLOW]=M[GLOW]
    for n,f,mm in (('cry',cry,MT),('res',res,MT),('mush',mush,M),('moss',moss,MO),('peb',peb,M)):spr(f(),40,40,.62,(0,3,0),48,'mc3_'+n,(),M=mm)
