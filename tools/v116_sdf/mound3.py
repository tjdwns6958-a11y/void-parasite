# v136 땅울음 땅속 모습: 납작하고 좁게 — 바닥이 살짝 들려 갈라진 틈 + 낫 턱 끝 + 눈 + 결정 몇 개. 바위는 바닥색, 가장자리는 투명하게 번짐
from mineral import *
from rek2 import SL,M_,B1,AC,EY
from rek6 import sick
def mN(pitch_flat=1.0):
    S=Scene()
    S.add(lambda Q:np.minimum(ell((0,0,-1),(3.6,1.3*pitch_flat,6.2))(Q),ell((.4,0,4.2),(3,1.1*pitch_flat,3.4))(Q))+noise3(Q,.6,3)*.6,ROCK,1.6,'m')
    for s in(-1,1):
        legs(S,[(s*1.6,.9,-5.2),(s*2.8,1.4,-7.6),(s*1.8,1.1,-9.4)],.8,.32,B1,'sk%d'%s,.5)
        S.add(sphere((s*1.1,1.6,-5.6),.6),EY,0)
    for k,(x,z,L,dx) in enumerate([(1,1.4,3.2,.5),(1.8,.2,2.2,.8),(.2,3,2,.2)]):S.add(crystal((x,.9,z),(dx,1,.4),L,.85,tip=.55,tw=k),AC,0)
    return S
if __name__=='__main__':
    M=M_(SL);m=dict(M[B1]);m.update(spec=10,rim=.4);M[B1]=m
    M[ROCK]=dict(ramp=ramp(0x1c1826,0x241f2e,0x2d2737,0x363042,0x3f384c),tex=lambda P:noise3(P,.6,2),texk=.35,rim=.05,amb=.25,dif=.6,gk=.3,dith=.05,fill=.05)
    spr(mN(),70,70,.425,(0,1,0),75,'rkm_n75',(),M=M)
    spr(mN(.7),70,70,.425,(0,1,0),89,'rkm_n89',(),M=M)
