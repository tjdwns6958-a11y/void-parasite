# v138 결정 진드기: 등에 아주 조금 — 가운데 얕은 홈 + 작은 돌기 몇 개(유기적인 느낌), 결정 무늬는 없이
from mite3 import *
def m2q(pose,var):
    S=m2p(pose)
    if var in('C','D'):  # 등 가운데 낮은 능선(몸과 한 덩어리로 부드럽게)
        S.add(cap(P(0,5.25,1.4),P(0,5.1,-2.6),.5,.4),B2,.9,'b')
    if var=='D':  # 둥근 혹 3개가 몸에 녹아듦
        for (x,f,r) in [(-1.4,.2,.75),(1.5,-.7,.7),(-.6,-2.2,.62)]:S.add(sphere(P(x,4.95-abs(x)*.2,f),r),B1,1.0,'b')
    return S
if __name__=='__main__':
    MN.ORI='up'
    for var in('C','D'):
        ims={}
        for n,(b,d,l,a,e) in SK.items():
            M=PAL(b,d,l,a,e,CRY)
            for k in (SH.B1,SH.B2):m=dict(M[k]);m.update(texk=.035,spec=8);M[k]=m
            for pn,po in (('',0),('_a',1),('_b',-1)):ims[n+pn]=spr(m2q(po,var),40,40,.5,(0,3,0),89,'m4%s_'%var+n+pn,(),M=M,light=LT,crop=False)
        bb=(9,10,31,30)
        for k,im in ims.items():im.crop(bb).save(os.path.join(OUT,'m4%s_'%var+k+'.png'))
