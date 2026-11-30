# v137 결정 진드기: 무늬 없는 등딱지 + 걸음 자세 3가지(서 있기·왼발·오른발), 같은 크기로 잘라 냄
from mite2 import *
def m2p(pose):
    S=Scene()
    S.add(ell(P(0,3.2,-.6),(3.2,2.4,3.4)),B1,1,'b');S.add(ell(P(0,3,3.2),(1.7,1.4,1.5)),B2,.6,'b')
    for s in(-1,1):
        for j,(f,a) in enumerate([(2.2,.9),(1,.4),(-.6,-.3),(-2,-.9)]):
            ph=pose*(1 if (j+(s>0))%2==0 else -1)*.9
            legs(S,[P(s*2.4,2.6,f),P(s*4,2.6+abs(ph)*.3*(ph>0),f+a*1.1+ph*.7),P(s*5,0,f+a*2+ph)],.42,.28,LG,'l',.3)
        S.add(sphere(P(s*.7,3.8,4.2),.35),EY,0)
    return S
SK={'f_s':NAT,
    'f_s2':((0x233a3a,0x2c4848,0x385a58,0x466c68,0x56807a,0x6a948c),(0x1a2c2c,0x223838,0x2c4646,0x365452,0x426260),(0x162424,0x1c2e2e,0x243a3a,0x2c4646),(0x50e0c8,0x8af4e0,0xc8fff4,0xf4fffd),(0x101010,0x202020,0x606060)),
    'f_s3':((0x342c44,0x40384f,0x4e4660,0x5e5672,0x706886,0x847c9a),(0x282236,0x322a42,0x3c3450,0x48405e,0x544c6c),(0x201c2a,0x2a2434,0x342e40,0x3e384c),(0x9a8cf0,0xc0b4ff,0xe4dcff,0xfaf8ff),(0x101010,0x202020,0x606060))}
if __name__=='__main__':
    MN.ORI='up';ims={}
    for n,(b,d,l,a,e) in SK.items():
        M=PAL(b,d,l,a,e,CRY)
        for k in (SH.B1,SH.B2):m=dict(M[k]);m.update(texk=.02,spec=6);M[k]=m   # 무늬(잡티) 없이 매끈하게
        for pn,po in (('',0),('_a',1),('_b',-1)):ims[n+pn]=spr(m2p(po),40,40,.5,(0,3,0),89,'m3_'+n+pn,(),M=M,light=LT,crop=False)
    bb=None
    for im in ims.values():
        b=im.getbbox();bb=b if bb is None else (min(bb[0],b[0]),min(bb[1],b[1]),max(bb[2],b[2]),max(bb[3],b[3]))
    for k,im in ims.items():im.crop(bb).save(os.path.join(OUT,'m3_'+k+'.png'))
    print('bbox',bb,(bb[2]-bb[0],bb[3]-bb[1]))
