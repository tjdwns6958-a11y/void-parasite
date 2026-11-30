# v139 낫그늘(전갈) 걸음 자세: 다리 4쌍을 번갈아 딛기(서 있기·왼발·오른발) + 꼬리 끝·집게가 살짝 따라 움직임. 같은 크기로 잘라 냄
from colors4 import *
import shapes as SH2
P=SH2.P;R=SH2.R
def sc1p(pose):
    S=Scene();B1,B2,AC,EY=SH2.B1,SH2.B2,SH2.AC,SH2.EY
    S.add(ell(P(0,6,5),(5,3.4,5)),B1,1.5,'b')
    for i in range(5):S.add(ell(P(0,5.6,-1-i*3),(5.6-i*.5,3.2,1.8)),B2 if i%2 else B1,.6,'b')
    tx=pose*.6   # 꼬리 끝이 걸음에 따라 살짝 좌우로
    SH2.segs(S,[P(0,7,-15),P(tx*.3,11,-15),P(tx*.6,14.5,-12),P(tx*.9,16.5,-8),P(tx,17,-4)],2.2,1.6,B1,'t')
    S.add(ell(P(tx,16.5,-.5),(1.8,1.6,2.4)),B2,1,'t');S.add(cap(P(tx,16,1.5),P(tx,14.5,4),.7,.15),AC,0)
    for s in(-1,1):
        S.add(sphere(P(s*1.4,9,7),.7),EY,0)
        cz=pose*s*.5   # 집게도 걸음 따라 앞뒤로 조금
        SH2.claw(S,s,P(s*4,6,7),P(s*8,6.5,11+cz),P(s*9,6.5,15+cz),4.2)
        for k in range(4):
            ph=pose*(1 if (k+(s>0))%2==0 else -1)*1.6
            SH2.L(S,[P(s*4.5,5,4-k*2.8),P(s*8.5,4+abs(ph)*.35*(ph>0),3-k*3.4+ph*.6),P(s*10.5,0,1-k*4+ph)],1.0,.6)
    return S
if __name__=='__main__':
    mon.ORI='up';ims={}
    for n,k in (('kha','sk_a'),('kha2','sk_c'),('kha3','sk_e')):
        b,d,l,a,e=SC2[k];M=GLOSS2(b,d,l,a,e)
        for pn,po in (('',0),('_a',1),('_b',-1)):ims[n+pn]=spr(sc1p(po),96,108,.67,(0,6,-2),89,'kw_'+n+pn,(),M=M,light=(-.4,.8,-.45),crop=False)
    bb=None
    for im in ims.values():
        b=im.getbbox();bb=b if bb is None else (min(bb[0],b[0]),min(bb[1],b[1]),max(bb[2],b[2]),max(bb[3],b[3]))
    for k,im in ims.items():im.crop(bb).save(os.path.join(OUT,'kw_'+k+'.png'))
    print('bbox',bb,(bb[2]-bb[0],bb[3]-bb[1]))
