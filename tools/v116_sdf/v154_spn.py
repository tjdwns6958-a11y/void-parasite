# v154 가시 산호충(spn) 바닥 접지: 둥근 바위 둔덕(받침)을 없애고 산호 2차 A와 같은 방식
# (반쯤 묻힌 돌 부스러기 + 바닥으로 번지는 그림자, 몸 밑동은 바닥면에서 잘려 박힌 모양, 밑동엔 외곽선 없음)
# 게임은 숨음(hide)·나옴(out) 두 상태 모두 같은 'spn' 그림 한 장을 씀(숨으면 산호 위 y-3에 겹쳐 그림) → 그림은 한 장
import mon
from v154_cor2 import *
def spn2(sink=2.2):
    # mon.spn()과 같은 몸·머리·눈·가시(같은 난수 11)에서 바위 둔덕만 빼고, 몸을 sink만큼 내려 바닥에 박음
    S=Scene();dy=-sink
    S.add(ell((0,9+dy,0),(5,7,5)),SHELL,2,'b');S.add(sphere((0,15+dy,2),3),SHELL,1.5,'b')
    S.add(sphere((0,15.5+dy,4.6),1.6),EYE)
    random.seed(11)
    for k in range(11):
        a=k/11*6.283;S.add(crystal((math.cos(a)*4,11+dy+random.uniform(-2,3),math.sin(a)*4),(math.cos(a),.6,math.sin(a)),random.uniform(6,10),1.1),CRY2 if k%2 else CRY,0)
    rubble(S,5.2,4,11)
    S.parts=[(f,m,k,g,sb) if m==ROCK else ((lambda Q,f=f:np.maximum(f(Q),-Q[...,1])),m,k,g,sb) for (f,m,k,g,sb) in S.parts]
    S.add(lambda Q:np.maximum(np.abs(Q[...,1]+.6)-.6,length(Q[...,[0,2]])-24),GND,0)
    return S
if __name__=='__main__':
    M=mon.TM();M[GND]=dict(ramp=ramp(0x000000),amb=0,dif=0)
    M[ROCK]=dict(ramp=ramp(0x1e1a28,0x272232,0x302a3c,0x3a3346,0x463e54,0x544a62),tex=lambda P:noise3(P,.7,2),texk=.3,rim=.08,amb=.25,dif=.7,gk=.3,dith=.06,fill=.05)
    for n,sk in (('spn2',2.2),('spn2b',3.4)):   # b: 더 깊이 박힘(몸 아래 1/3이 바닥 속)
        S=spn2(sk);E=[((0,15-sk,5),(255,90,60),5,.5)]
        sh=foot(S,60,64,.7,(0,9,0),48)
        spr_g(S,60,64,.7,(0,9,0),48,'v154_'+n,E,M,sh)
