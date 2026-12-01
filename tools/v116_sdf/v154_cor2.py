# v154 산호 A 2차: 둥근 바위 받침(떠 보이는 어두운 타원)을 없앰.
# 대신 ① 테두리가 불규칙한 작은 돌 부스러기(외곽선 없음, 가장자리는 바닥으로 번짐) ② 바닥으로 번지는 부드러운 그림자(외곽선 없음)
# ③ 산호 밑동은 바닥면에서 잘려 바닥에 박혀 들어간 모양. 렌더할 때 보이지 않는 바닥판을 함께 넣어 밑동에 외곽선이 생기지 않게 하고, 바닥판은 뒤에 지움
import v154_cor as C
from v154_cor import *
from PIL import ImageFilter
GND=45
def rubble(S,rx,rz,seed):
    # 밑동 둘레에 반쯤 묻힌 작은 돌 부스러기 (모양·크기 제각각)
    R=random.Random(seed*7+1)   # 산호 모양의 난수 흐름을 건드리지 않게 따로
    for k in range(7):
        a=R.uniform(0,6.28);rr=R.uniform(.45,1.0);r=R.uniform(.6,1.5)*(1.2 if k<2 else 1)
        c=(math.cos(a)*rx*rr,-r*.35,math.sin(a)*rz*rr)
        S.add(lambda Q,c=c,r=r,s=k:ell(c,(r*1.25,r,r))(Q)+noise3(Q,1.1,seed+s)*.5,ROCK,0)
C.base=lambda S,rx,rz,seed:rubble(S,rx*.75,rz*.75,seed)   # 1차 모양 함수들이 부르는 받침을 돌 부스러기로 바꿈
def clip_ground(S):
    # 산호(그룹 c)를 바닥면 y=0에서 잘라 박혀 들어간 모양으로, 이어서 보이지 않는 바닥판 추가
    S.parts=[(f,m,k,g,sb) if g!='c' else ((lambda Q,f=f:np.maximum(f(Q),-Q[...,1])),m,k,g,sb) for (f,m,k,g,sb) in S.parts]
    S.add(lambda Q:np.maximum(np.abs(Q[...,1]+.6)-.6,length(Q[...,[0,2]])-24),GND,0)
    return S
def spr_g(S,W,H,scale,center,pitch,name,emit,M,shadow):
    img,Mi,hit,Dp=render(S,W,H,scale=scale,center=center,pitch=pitch,mats=M,emit_pts=emit,light=(-.5,.85,.6))
    # 외곽선: 산호만. 바닥판과 닿는 곳(깊이가 거의 같은 이웃)은 밑동이 바닥에 박힌 곳이라 선을 긋지 않음
    A=img.copy();g=hit&(Mi==GND);co=hit&(Mi!=GND)&(Mi!=ROCK)
    for dy,dx in((1,0),(-1,0),(0,1),(0,-1)):
        nb=np.roll(np.roll(co|(hit&(Mi==ROCK)),dy,0),dx,1);ng=np.roll(np.roll(g,dy,0),dx,1);nd=np.roll(np.roll(Dp,dy,0),dx,1)
        edge=co&~nb&~(ng&(np.abs(Dp-nd)<1.2));A[edge]=(10,6,18,255)
        dep=co&nb&(Dp-nd>6)&(Mi!=CRY);A[dep]=(28,18,40,255)
    A[g]=0;A[~hit]=0
    # 돌 부스러기: 바닥과 맞닿는 가장자리를 투명하게 번지게 (바닥판 쪽으로 1~2px)
    rock=hit&(Mi==ROCK);near=np.zeros_like(rock)
    for dy,dx in((1,0),(-1,0),(0,1),(0,-1)):near|=np.roll(np.roll(g,dy,0),dx,1)
    near2=near.copy()
    for dy,dx in((1,0),(-1,0),(0,1),(0,-1)):near2|=np.roll(np.roll(near,dy,0),dx,1)
    A[rock&near2&~near,3]=210;A[rock&near,3]=130
    im=Image.fromarray(A).convert('RGBA')
    # 부드러운 그림자: 밑동 아래 타원을 흐리게(외곽선 없음), 오른쪽 아래로 조금 치우침(빛이 왼쪽 위)
    sh=Image.new('RGBA',(W,H),(0,0,0,0));cx,cy,rx,ry=shadow;d=ImageDraw.Draw(sh)
    d.ellipse((cx-rx,cy-ry,cx+rx,cy+ry),fill=(6,3,12,150));sh=sh.filter(ImageFilter.GaussianBlur(2.2))
    out=Image.alpha_composite(sh,im);out=out.crop(out.getbbox());out.save(os.path.join(OUT,name+'.png'));print(name,out.size);return out
from PIL import ImageDraw
def foot(S,W,H,scale,center,pitch):
    # 바닥판과 산호가 만나는 화면 위치(그림자 자리)를 찾음: 바닥판 렌더 결과에서 산호·돌 바로 아래
    img,Mi,hit,Dp=render(S,W,H,scale=scale,center=center,pitch=pitch,mats={GND:dict(ramp=ramp(0))},steps=110)
    m=hit&(Mi!=GND);ys,xs=np.nonzero(m);by=ys.max()
    low=xs[ys>by-6];return (int(low.mean())+2,by-1,max(6,(low.max()-low.min())//2+4),3)
if __name__=='__main__':
    p=PALS['A'];M=CM(p);M[GND]=dict(ramp=ramp(0x000000),amb=0,dif=0)
    M[ROCK]=dict(ramp=ramp(0x1e1a28,0x272232,0x302a3c,0x3a3346,0x463e54,0x544a62),tex=lambda P:noise3(P,.7,2),texk=.3,rim=.08,amb=.25,dif=.7,gk=.3,dith=.06,fill=.05)
    for n,f in SHAPES:
        S=clip_ground(f());E=[((0,14,2),p['gl'],16,.18)]
        sh=foot(S,110,120,.43,(0,12,0),48)
        spr_g(S,110,120,.43,(0,12,0),48,'v154_cor2A_'+n,E,M,sh)
