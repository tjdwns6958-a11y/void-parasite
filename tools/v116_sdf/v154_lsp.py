# v154 빛 포자(lsp) 시안: 둥글고 일그러진 포자낭 + 늘어진 실 2~3가닥 + 은은한 빛. 위에서 본 모습(실은 아래=뒤쪽으로 늘어짐)
# A 하늘빛 포자낭 + 실 3 / B 어두운 보라 막 + 숨구멍으로 새는 하늘빛 + 실 2 / C 큰 혹·작은 혹 두 덩이 + 말린 실 3
from mon import *
SAC,COR,THR=42,43,44
TH=[]
def thread(S,pts,r0=None,r1=None):TH.append([(p[0],p[2]) for p in pts])   # 실은 SDF로 그리면 외곽선만 남아서, 렌더 뒤 1px 선으로 그림
def draw_threads(im,thr,W,H,scale,cz):
    # 위에서 본 투영: 화면 x = x/scale+W/2, 화면 y = (z-cz)/scale+H/2. 뿌리는 진하게, 끝으로 갈수록 옅게
    A=np.array(im);cols=[np.array(c) for c in thr]
    for pts in TH:
        P2=[(x/scale+W/2,(z-cz)/scale+H/2) for x,z in pts];seg=[]
        for i in range(len(P2)-1):
            (x0,y0),(x1,y1)=P2[i],P2[i+1];n=int(max(abs(x1-x0),abs(y1-y0))*2)+1
            for k in range(n):seg.append((x0+(x1-x0)*k/n,y0+(y1-y0)*k/n))
        for j,(x,y) in enumerate(seg):
            t=j/max(1,len(seg)-1);xi,yi=int(round(x)),int(round(y))
            if A[yi,xi,3]==255 and A[yi,xi,:3].sum()>120:continue   # 포자낭 위는 덮지 않음
            c=cols[min(len(cols)-1,int((1-t)*len(cols)))];a=int(255*(1-t*.7))
            A[yi,xi]=(*c,a)
    return Image.fromarray(A)
def lsA():
    S=Scene()
    S.add(lambda Q:smin(ell((0,3,0),(3.0,2.6,3.2))(Q),sphere((1.6,2.8,-1.6),1.6)(Q),1.2)+noise3(Q,.9,3)*.8,SAC,0)
    S.add(sphere((-.6,4.8,-.6),1.1),COR,0)
    for x0,pts in ((-1.2,[(-1.4,2,2.6),(-1.8,1.2,4.2),(-1.2,.6,5.8),(-1.7,.3,7.4)]),(.4,[(.2,2,3),(.7,1.2,4.8),(.2,.6,6.6),(.6,.3,8.4)]),(1.6,[(1.5,2,2.6),(2.2,1.2,4),(2.0,.6,5.4),(2.5,.3,6.2)])):thread(S,pts)
    return S
def lsB():
    S=Scene()
    S.add(lambda Q:ell((0,3,0),(3.3,2.6,3.0))(Q)+noise3(Q,.8,7)*.6,SAC,0,None,lambda Q:np.min(np.stack([sphere(p,.75)(Q) for p in ((1,5.3,-.8),(-1.6,4.6,.6),(.4,4.5,1.9))]),0))
    for p in ((1,5.0,-.8),(-1.6,4.3,.6),(.4,4.2,1.9)):S.add(sphere(p,.7),COR,0)   # 숨구멍 안에서 새는 빛
    for pts in ([(-.8,2,2.4),(-1.3,1.2,4.4),(-.8,.6,6.2),(-1.3,.3,7.8)],[(1.2,2,2.4),(1.6,1.2,4.2),(1.2,.6,5.8),(1.6,.3,6.8)]):thread(S,pts,.38,.2)
    return S
def lsC():
    S=Scene()
    S.add(lambda Q:np.minimum(ell((-.4,3,.2),(2.8,2.5,2.9))(Q),ell((2.2,2.6,-1.8),(1.5,1.4,1.5))(Q))+noise3(Q,.9,11)*.45,SAC,0)
    S.add(sphere((-.9,4.6,-.4),.95),COR,0);S.add(sphere((2.3,3.7,-2.1),.5),COR,0)
    for pts in ([(-1.6,2,2.4),(-2.6,1.2,3.8),(-3.4,.8,5.4),(-2.8,.5,6.8),(-1.9,.3,7)],[(0,2,2.8),(.2,1.2,4.6),(-.4,.6,6.2),(.1,.3,7.6)],[(1.4,2,2.2),(2.4,1.2,3.2),(3.4,.7,4.6),(3.2,.4,5.8)]):thread(S,pts,.3,.16)
    return S
PALS={
 'A':dict(sac=(0x163e5c,0x1f6a90,0x3496c0,0x5cc0e6,0x96e2fa),cor=(0xbff0ff,0xeafcff,0xffffff),thr=(0x5ea0bc,0x7cc4e0,0xa8e4f8),halo=(120,210,255,45)),
 'B':dict(sac=(0x1a1430,0x261e44,0x342a5c,0x463a76,0x5c4e92),cor=(0x3a9ad0,0x6fd0ff,0xb0ecff),thr=(0x5a4e86,0x6e64a0,0x8a84c0),halo=(110,190,255,40)),
 'C':dict(sac=(0x14404e,0x1c6474,0x2a8c9c,0x4cb8c4,0x8ee0e6),cor=(0xb8f6ff,0xe8feff,0xffffff),thr=(0x4c9ca4,0x6cbcc2,0x9ee0e2),halo=(120,230,240,45)),
}
def M_(p):
    M=TM()
    M[SAC]=dict(ramp=ramp(*p['sac']),tex=lambda Q:noise3(Q,1.2,2),texk=.08,rim=.45,amb=.3,dif=.6,gk=.3,dith=.05,fill=.1,spec=0)
    M[COR]=dict(ramp=ramp(*p['cor']),amb=.8,dif=.2,rim=0,dith=0,gk=0)
    M[THR]=dict(ramp=ramp(*p['thr']),amb=.35,dif=.55,rim=.2,dith=.04,gk=.3)
    return M
def halo(im,col):  # 포자낭 둘레 1px 은은한 빛(투명도 낮게). 실 둘레에는 안 넣음
    A=np.array(im);a=A[...,3]==255;H,W=a.shape
    B=np.zeros((H+4,W+4,4),np.uint8);B[2:-2,2:-2]=A;aa=np.zeros((H+4,W+4),bool);aa[2:-2,2:-2]=a
    ring=np.zeros_like(aa)
    for dy,dx in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1)):ring|=np.roll(np.roll(aa,dy,0),dx,1)
    ring&=~aa;ring&=B[...,3]==0;B[ring]=col
    return Image.fromarray(B)
if __name__=='__main__':
    for v,f in (('A',lsA),('B',lsB),('C',lsC)):
        p=PALS[v];TH.clear();S=f()
        im=spr(S,40,40,.5,(0,3,2),89,'v154_lsp'+v,[((0,5,0),p['halo'][:3],6,.35)],M=M_(p),light=LT,crop=False)
        h=halo(im,p['halo']);h=draw_threads(h,[hexc(c) for c in p['thr']],44,44,.5,2)
        im=draw_threads(im,[hexc(c) for c in p['thr']],40,40,.5,2);im=im.crop(im.getbbox());im.save(os.path.join(OUT,'v154_lsp%s.png'%v));h=h.crop(h.getbbox());h.save(os.path.join(OUT,'v154_lsp%s_h.png'%v));print(v,im.size,'halo',h.size)
