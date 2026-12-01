# v154 제르사이 유생(gna) 걷기 2차: A안 몸(결정 두 줄 옆으로 삐침) + C안의 조금 통통한 배·긴 주둥이
# + 몸길이의 70~90%인 가늘고 긴 꼬리(gnac처럼). 뒤로 뻗다가 한쪽으로 휘고 끝은 바깥으로 퍼지지 않게 안쪽으로 말림.
# 걸음 3장: 다리 번갈아 딛기 + 꼬리가 뿌리에서 끝으로 갈수록 크게 좌우로 흔들림(끝 ±2~3px). 합친 bbox로 잘라 냄
from v154_gna import *
SC=.5   # 렌더 배율(1px = .5)
def tail_long(S,pose,root,turn,L=15,n=14,bias=.0,sway=1.25,r0=.72,r1=.46):
    # turn(t): 0~1 사이 위치 t에서의 누적 회전각(라디안, +는 오른쪽으로 휨). L: 꼬리 길이(몸길이 약 18의 70~90%)
    # sway: 꼬리 끝 좌우 흔들림(단위, .5 = 1px) → 걸음마다 끝이 ±2~3px
    x,f=root;pts=[P(x,4.6,f+1.2),P(x,4.3,f)];ds=L/n
    for k in range(1,n+1):
        t=k/n;h=turn(t)+bias
        x+=math.sin(h)*ds;f-=math.cos(h)*ds
        sx=pose*sway*t**1.6   # 끝으로 갈수록 크게 흔들림
        pts.append(P(x+sx*math.cos(h),4.1-.9*t,f-sx*math.sin(h)*.4))
    tailc(S,pts,r0,r1)
def rat(S,pose):  # A 몸 + C의 통통한 배·긴 주둥이
    pts=body(S,pose,bend=.3,fat=1.07);head(S,sn=1.22,er=1.22)
    shards_two(S,pts);S.add(crystal(P(.3,8.1,-1),D(.1,1,-.5),3.2,1.0,tip=.6),AC,0)
    feet(S,pose,2.4,-3.7,3.6);return pts
def root(pts):x,f=pts[-1];return (x,f-2.6)
def tA(pose):  # A 갈고리: 곧게 뒤로 뻗다가 마지막 1/3에서 오른쪽으로 꺾이며 끝이 몸 쪽으로 갈고리처럼 말림
    S=Scene();pts=rat(S,pose)
    tail_long(S,pose,root(pts),lambda t:.15*t+2.9*(max(0,t-.5)/.5)**1.3,L=15);return S
def tB(pose):  # B 완만한 S자: 처음엔 살짝 왼쪽, 중간부터 오른쪽으로 크게 휘며 끝이 안쪽으로 감김 (gnac 꼬리 느낌)
    S=Scene();pts=rat(S,pose)
    tail_long(S,pose,root(pts),lambda t:-.35*math.sin(min(t,.4)/.4*1.57)+3.4*(max(0,t-.3)/.7)**1.5,L=14.5);return S
def tC(pose):  # C 반 바퀴 말림: 오른쪽으로 완만히 휘면서 끝 1/4이 반 바퀴 돌돌 말림 (가장 짧게 보임)
    S=Scene();pts=rat(S,pose)
    tail_long(S,pose,root(pts),lambda t:.6*t+3.3*max(0,t-.7)/.3,L=16,n=18);return S
VAR3={'A':tA,'B':tB,'C':tC}
if __name__=='__main__':
    for v,f in VAR3.items():
        ims={}
        for n,rk in SK:
            b,d,c=RT2[rk];M=PAL(b,d,d[:4],c,(0x101010,0x202020,0x707070),CRY)
            for pn,po in (('',0),('_a',1),('_b',-1)):ims[n+pn]=spr(f(po),70,84,SC,(3,5,6),89,'v154_t%s%s%s'%(n,v,pn),(),M=M,light=LT,crop=False)
        bb=None
        for im in ims.values():
            b=im.getbbox();bb=b if bb is None else (min(bb[0],b[0]),min(bb[1],b[1]),max(bb[2],b[2]),max(bb[3],b[3]))
        assert bb[0]>0 and bb[1]>0 and bb[2]<70 and bb[3]<84,bb
        for k,im in ims.items():
            n,pn=(k.split('_')+[''])[:2];pn=('_'+pn) if pn else ''
            im.crop(bb).save(os.path.join(OUT,'v154_t%s%s%s.png'%(n,v,pn)))
        print(v,'bbox',(bb[2]-bb[0],bb[3]-bb[1]))
