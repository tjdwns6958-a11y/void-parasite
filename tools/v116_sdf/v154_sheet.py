# v154 묶음 3 그림 시안 비교 시트: dev/proposals/<주제>/sheet.png (어두운 배경, 3배 확대, 안마다 A/B/C 표시, 지금 그림 나란히)
import os
from PIL import Image, ImageDraw, ImageFont
HERE=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(HERE,'out');PROP=os.path.join(HERE,'..','..','dev','proposals')
FONT='/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc'
F=ImageFont.truetype(FONT,18);FS=ImageFont.truetype(FONT,13)
BG=(20,16,30,255);FLOOR=(22,18,30,255)
def L(n):return Image.open(os.path.join(OUT,n+'.png')).convert('RGBA')
def up(im,sc=3):return im.resize((im.width*sc,im.height*sc),Image.NEAREST)
def rot(im,deg):return im.rotate(deg,Image.NEAREST,expand=True)
def build(rows,out,title,sc=3,pad=14):
    # rows: [(라벨, 설명, [(그림, 캡션), ...]), ...]
    lw=200;R=[]
    for lab,desc,items in rows:
        ims=[(up(i,sc) if sc>1 else i,c) for i,c in items];h=max(i.height for i,_ in ims)+38;R.append((lab,desc,ims,h))
    W=max(lw+sum(i.width+pad for i,_ in ims) for _,_,ims,_ in R)+pad;H=40+sum(h+pad for *_,h in R)+pad
    W=max(W,int(ImageDraw.Draw(Image.new('RGB',(1,1))).textlength(title,font=F))+2*pad)
    B=Image.new('RGBA',(W,H),BG);d=ImageDraw.Draw(B);d.text((pad,10),title,font=F,fill=(230,220,255));y=44
    for lab,desc,ims,h in R:
        d.rectangle((pad-6,y-4,W-pad+6,y+h+2),outline=(48,40,66));d.text((pad,y+2),lab,font=F,fill=(255,224,120) if lab!='지금' else (180,180,200))
        yy=y+28
        for ln in desc.split('\n'):d.text((pad,yy),ln,font=FS,fill=(170,160,190));yy+=16
        x=lw
        for im,c in ims:B.alpha_composite(im,(x,y));d.multiline_text((x,y+im.height+3),c,font=FS,fill=(150,140,170),spacing=2);x+=im.width+pad
        y+=h+pad
    os.makedirs(os.path.dirname(out),exist_ok=True);B.save(out);print(out,B.size)
def wall(items,cells=None,T=40,sc=3):
    # 게임처럼 40×40 칸 바닥 위에 벽 산호를 칸 아래 가운데 기준(setOrigin(.5,1))으로 세운 모습
    n=len(items);W=n*T+T;H=T*2;B=Image.new('RGBA',(W,H),FLOOR);d=ImageDraw.Draw(B)
    for i in range(W//T+1):d.line((i*T,0,i*T,H),fill=(30,25,40))
    d.line((0,T,W,T),fill=(30,25,40))
    for i,(im,fl) in enumerate(items):
        if fl:im=im.transpose(Image.FLIP_LEFT_RIGHT)
        B.alpha_composite(im,(T//2+i*T+T//2-im.width//2,2*T-3-im.height))
    return B.resize((W*sc,H*sc),Image.NEAREST)
if __name__=='__main__':
    # 1) 감시자 위에서 본 모습
    rows=[('지금','옆모습 애벌레\n(오른쪽을 봄, 다리 한쪽)',[(L('v154_cur_wd'),'wd 49×49'),(rot(L('v154_cur_wd'),90),'위로 돌림'),(rot(L('v154_cur_wd'),-90),'아래로 돌림(뒤집힘)')])]
    D={'A':'애벌레형: 둥근 마디 6,\n짧은 다리 4쌍, 흰 턱,\n가운데 등불 하나',
       'B':'납작 등판형: 겹친 판 6장,\n긴 다리 3쌍, 굵은 줄기 끝\n큰 등불(왼쪽)',
       'C':'지네형: 좁은 마디 6,\n다리 5쌍, 등불 2개(큰·작은),\n꼬리 끝 갈래'}
    for v in 'ABC':
        s=L('v154_wd%s'%v);rows.append((v,D[v],[(s,'서기\n%d×%d'%s.size),(L('v154_wd%s_a'%v),'왼발'),(L('v154_wd%s_b'%v),'오른발'),(rot(s,-90),'오른쪽으로 돌림'),(rot(s,135),'왼쪽 아래로')]))
    build(rows,os.path.join(PROP,'wd_top','sheet.png'),'감시자(wd) 위에서 본 모습 — 머리 위, 걸음 3장 같은 bbox, 회전 시험')
    # 2) 산호
    shp=['fan','fan2','stag','stag2','lump','tube'];cap={'fan':'기운 부채','fan2':'반대로 기운 부채','stag':'세 갈래 가지','stag2':'두 갈래 가지','lump':'낮은 덩어리','tube':'관 다발'}
    rows=[('지금','대칭 부채꼴 한 장을\n같은 크기로 반복',[(L('v154_cur_cor'),'cor 44×52'),(L('v154_cur_spn'),'가시 산호충(spn)'),(L('v154_cur_tree0'),'광물 tree0'),(L('v154_cur_peb1'),'돌 peb1')])]
    D={'A':'지금 보라 계승\n(채도 조금 낮춤)\n끝 폴립만 밝게','B':'어두운 무기물 보라\n+ 끝만 하늘빛\n(광물·결정과 같은 빛)','C':'잿빛 석회 몸\n+ 보랏빛 끝'}
    for v in 'ABC':
        rows.append((v,D[v],[(L('v154_cor%s_%s'%(v,n)),'%s\n%d×%d'%((cap[n],)+L('v154_cor%s_%s'%(v,n)).size)) for n in shp]))
    build(rows,os.path.join(PROP,'coral','sheet.png'),'2구역 벽 산호(cor) 변형 6종 × 색 3안 — 3/4 시점(pitch 48, 가시 산호충과 같은 빛)')
    # 산호 칸 배치 시험(1:1 픽셀을 3배): 지금(반복) vs 각 안
    rows=[('지금','같은 그림 반복\n(좌우 뒤집기만)',[(wall([(L('v154_cur_cor'),i%2) for i in range(7)]),'40×40 칸, 칸 아래 기준')])]
    order=[('fan',0),('lump',0),('stag',1),('tube',0),('fan2',0),('stag2',0),('fan',1)]
    for v in 'ABC':rows.append((v,'섞어 배치\n(+가시 산호충 1)',[(wall([(L('v154_cor%s_%s'%(v,n)),f) for n,f in order[:3]]+[(L('v154_cur_spn'),0)]+[(L('v154_cor%s_%s'%(v,n)),f) for n,f in order[3:]]),'')]))
    build(rows,os.path.join(PROP,'coral','wall.png'),'산호 칸 배치 시험 — 반복감 비교',sc=1)
    # 3) 빛 포자
    rows=[('지금','십자 빛 정사각 마름모',[(L('v154_cur_lsp'),'lsp 24×24'),(L('v154_cur_f_s'),'비교: 진드기 f_s')])]
    D={'A':'하늘빛 포자낭(혹 하나)\n+ 실 3가닥','B':'어두운 보라 막 +\n숨구멍 3개로 새는 하늘빛\n+ 실 2가닥','C':'큰 혹·작은 혹 두 덩이\n청록 + 말린 실 3가닥'}
    for v in 'ABC':
        s=L('v154_lsp%s'%v);h=L('v154_lsp%s_h'%v)
        rows.append((v,D[v],[(s,'빛 없음\n%d×%d'%s.size),(h,'1px 빛\n%d×%d'%h.size),(rot(h,-90),'돌림')]))
    build(rows,os.path.join(PROP,'lsp','sheet.png'),'빛 포자(lsp) — 둥글고 일그러진 포자낭 + 늘어진 실, 빛은 1px만',sc=4)
    # 4) 제르사이 유생 걷기
    rows=[('지금','양끝 뾰족한 방추형\n(오른쪽을 봄)',[(L('v154_cur_gna'),'gna 43×18'),(L('v154_cur_gna2'),'gna2'),(L('v154_cur_gnac'),'몸 만 gnac'),(L('v154_cur_gnac2'),'gnac2')])]
    D={'A':'곧은 몸 + 등 결정\n두 줄 엇갈림(옆으로 삐침)\n꼬리 오른쪽으로 휨','B':'몸이 왼쪽으로 휨\n+ 결정이 오른쪽에 몰림\n꼬리는 반대로 휨','C':'통통한 배 + 등 가운데\n큰 결정 3개, 긴 주둥이,\n조금 큰 귀'}
    for v in 'ABC':
        s=L('v154_gna%s'%v)
        rows.append((v,D[v],[(s,'서기\n%d×%d'%s.size),(L('v154_gna%s_a'%v),'왼발'),(L('v154_gna%s_b'%v),'오른발'),(L('v154_gna2%s'%v),'gna2 색'),(rot(s,-90),'오른쪽으로'),(L('v154_cur_gnac'),'몸 만 gnac')]))
    build(rows,os.path.join(PROP,'gna_walk','sheet.png'),'제르사이 유생(gna) 걷는 모습 — 머리 위, 꼬리·귀, 걸음 3장 같은 bbox')
