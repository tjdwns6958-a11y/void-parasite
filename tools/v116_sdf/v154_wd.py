# v154 감시자(wd) 위에서 본 모습 시안: 머리 위(ORI='up'), 몸통 마디 + 양쪽 다리 + 앞쪽 등불 더듬이(주황 빛 기관)
# 걸음 3장(서기·왼발·오른발)을 같은 bbox로 잘라 냄. 색·재질은 지금 wd와 같은 mon.TM() (보라 껍질 + 하늘/보라 결정 + 주황 등불)
from mon import *
import mon
mon.ORI='up'
def stalk(S,pts,r0,r1,mat=BONE,grp='st'):legs(S,pts,r0,r1,mat,grp,.8)
def lamp(S,c,r):  # 등불: 주황 구 + 가운데 흰 빛
    S.add(sphere(c,r),EYE,0);S.add(sphere((c[0]-r*.25,c[1]+r*.55,c[2]+r*.2),r*.42),GLOW,0)
def legset(S,pose,rows,reach,r0=1.3,r1=.55,lift=.35):
    # rows: (몸 옆 x, 앞뒤 f, 기울기 a). 대각선 쌍이 번갈아 딛음
    for s in(-1,1):
        for k,(x,f,a) in enumerate(rows):
            ph=pose*(1 if (k+(s>0))%2==0 else -1)*1.5
            legs(S,[P(s*x,5.5,f),P(s*(x+reach*.6),7.5+abs(ph)*lift*(ph>0),f+a*.25+ph*.5),P(s*(x+reach*.85),1,f+a*1.6+ph)],r0,r1)
def wA(pose):  # A: 애벌레형 — 둥근 마디 6개, 짧은 다리 4쌍, 가운데에서 앞으로 휘어 나온 등불 하나
    S=Scene();sw=pose*.35
    S.add(ell(P(0,7,8),(6.4,4.6,5.2)),SHELL,1.6,'b')                    # 머리
    for i,(f,r) in enumerate([(2,8.4),(-3.8,8.6),(-9.4,7.8),(-14.6,6.6),(-19.2,5.0),(-23,3.4)]):
        S.add(ell(P(sw*i*.25,6.6-i*.35,f),(r,4.4-i*.35,3.3)),SHELL,1.1,'b')
    legset(S,pose,[(7.2,1,2.6),(7.8,-4.5,.4),(7.2,-10,-1.8),(5.8,-15.5,-3.4)],8,1.8,.8)
    for s in(-1,1):S.add(cap(P(s*3.4,6.4,11),P(s*4.2,6.6,14.6),1.1,.5),BONE,.5);S.add(crystal(P(s*4.2,6.6,14.2),Dv(s*-.5,0,1),3.2,.8,tip=.7),BONE,0)   # 흰 턱(지금 wd의 흰 가시 이어받음)
    for i,f in enumerate([2,-3.8,-9.4,-14.6]):
        for s in(-1,1):
            if (i+(s>0))%2==0:S.add(crystal(P(s*3.6,9.4-i*.4,f),Dv(s*.7,.9,-.3),5.6-i*.8,1.4),CRY if i%2 else CRY2,0)
    # 등불 더듬이: 머리 꼭대기에서 위로 솟았다가 앞으로 휘어 내려옴 (조금 오른쪽으로 치우침)
    st=[P(.8,9,10),P(1.6,10.4,13.5),P(3,10.6,16.5),P(3.8,10,18.6)];stalk(S,st,1.7,1.1);lamp(S,P(4,10,20.6),3.7)
    S.add(cap(P(-2.6,8.6,11),P(-5.4,9,16.5),.8,.25),BONE,0)                  # 반대편 짧은 감각 더듬이
    return S,P(4,10,21)
def wB(pose):  # B: 납작 등판형 — 넓고 겹친 등판(쥐며느리처럼) 5장, 다리 3쌍 길게, 등불은 왼쪽 굵은 줄기 끝
    S=Scene();sw=pose*.3
    S.add(ell(P(0,6.6,8.4),(7.2,3.8,4.6)),SHELL,1.4,'b')
    for i,(f,r) in enumerate([(3.2,9.6),(-2.2,10),(-7.6,9.4),(-12.8,8),(-17.6,6),(-21.4,3.6)]):
        S.add(lambda Q,f=f,r=r,i=i:np.maximum(ell(P(sw*i*.25,6-i*.3,f),(r,4,3.6))(Q),-(Q[...,1]-1.5)),SHELL,.5,'b')
        S.add(ell(P(sw*i*.25,8.2-i*.3,f-1.6),(r*.92,1.2,1.0)),SHELL,.4,'b')     # 판 뒤 가장자리 턱
    legset(S,pose,[(8.8,1,3.2),(9.2,-6,-.6),(8,-12.5,-3.6)],9.5,2.0,.9)
    for i,(x,f) in enumerate([(-3,1.6),(4.2,-3.6),(-4.4,-9),(2.6,-14.2),(-1.6,-19)]):
        S.add(crystal(P(x,9.2-i*.3,f),Dv(x*.15,1,-.35),5.2-i*.6,1.35,tw=i*.4),CRY2 if i%2 else CRY,0)
    st=[P(-1.6,8.6,10.6),P(-3.4,10.4,13.4),P(-5,10.6,16.6),P(-5.6,10,18.6)];stalk(S,st,2.0,1.3);lamp(S,P(-5.6,10,21),4.0)
    S.add(cap(P(2.4,7.6,12),P(4.8,8,15.4),.8,.4),BONE,0);S.add(cap(P(4.8,8,15.4),P(7.4,8,17),.4,.15),BONE,0)
    for s in(-1,1):S.add(cap(P(s*2.6,5.4,12),P(s*1.6,5.2,13.8),.9,.4),BONE,.5)
    return S,P(-5.6,10,21.2)
def wC(pose):  # C: 마디 사이 좁은 '목'이 있는 지네형 — 다리 5쌍 짧고 촘촘, 등불 두 개(큰 것 + 작은 것), 꼬리 끝 갈래
    S=Scene();sw=pose*.45
    S.add(ell(P(0,6.6,9),(5.6,4.2,4.6)),SHELL,1.4,'b')
    fs=[(3.4,7.2),(-1.6,7.6),(-6.6,7.4),(-11.6,6.6),(-16.4,5.4),(-20.6,4)]
    for i,(f,r) in enumerate(fs):S.add(ell(P(sw*math.sin(i*.9),6.4-i*.3,f),(r,4-i*.3,2.6)),SHELL,.9,'b')
    for s in(-1,1):S.add(cap(P(0,5.4,-22),P(s*2.6,5,-25.4),1.0,.45),SHELL,.6,'b')
    legset(S,pose,[(6.4,3.4,2.6),(6.8,-1.6,1.2),(6.6,-6.6,-.4),(6,-11.6,-1.8),(5,-16.4,-3)],6.5,1.5,.7)
    for i,(f,r) in enumerate(fs[:5]):
        x=(1.8 if i%2 else -1.8);S.add(crystal(P(x,9-i*.3,f),Dv(x*.3,1,-.2),4.6-i*.5,1.2,tw=i*.5),CRY if i%2 else CRY2,0)
    st=[P(1.2,8.6,11),P(2.4,10,14),P(3.8,10.2,17),P(4.4,9.6,19)];stalk(S,st,1.5,1.0);lamp(S,P(4.6,9.6,20.8),3.4)
    st2=[P(-1.6,8.6,11),P(-3.6,9.6,13.6),P(-5.2,9.4,15.4)];stalk(S,st2,1.1,.7,grp='st2');lamp(S,P(-5.8,9.2,17),1.8)
    for s in(-1,1):S.add(cap(P(s*2.4,5.4,12.4),P(s*1.4,5.2,14.2),.85,.35),BONE,.5)
    return S,P(4.6,9.6,21.2)
VAR={'A':wA,'B':wB,'C':wC}
if __name__=='__main__':
    M=TM()
    for v,f in VAR.items():
        ims={}
        for pn,po in (('',0),('_a',1),('_b',-1)):
            S,lp=f(po);E=[(lp,(255,140,60),14,.9),(P(0,12,0),(80,50,190),20,.15)]
            ims[pn]=spr(S,80,90,.85,(0,6,-1),89,'v154_wd%s%s'%(v,pn),E,M=M,light=LT,crop=False)
        bb=None
        for im in ims.values():
            b=im.getbbox();bb=b if bb is None else (min(bb[0],b[0]),min(bb[1],b[1]),max(bb[2],b[2]),max(bb[3],b[3]))
        for pn,im in ims.items():im.crop(bb).save(os.path.join(OUT,'v154_wd%s%s.png'%(v,pn)))
        print(v,'bbox',(bb[2]-bb[0],bb[3]-bb[1]))
