# v154 2차 비교 시트: 유생 긴 꼬리(gna_walk/sheet2.png), 산호 A 바닥 접지(coral/sheet2.png, wall2.png)
from v154_sheet import *
if __name__=='__main__':
    rows=[('지금','방추형(오른쪽을 봄)\n+ 몸 만 gnac',[(L('v154_cur_gna'),'gna 43×18'),(L('v154_cur_gnac'),'몸 만 gnac'),(L('v154_cur_gnac2'),'gnac2')]),
          ('1차 A','꼬리 5~6px\n(거의 안 보임)',[(L('v154_gnaA'),'서기\n24×41')])]
    D={'A':'갈고리: 곧게 뒤로 뻗다가\n끝 절반이 오른쪽으로\n꺾여 몸 쪽으로 말림','B':'S자: 처음 살짝 왼쪽,\n중간부터 오른쪽으로\n크게 휘어 안쪽으로 감김','C':'반 바퀴 말림: 완만히\n오른쪽으로 휘다가\n끝 1/4이 돌돌 말림'}
    for v in 'ABC':
        s=L('v154_tgna%s'%v)
        rows.append((v,D[v],[(s,'서기\n%d×%d'%s.size),(L('v154_tgna%s_a'%v),'왼발'),(L('v154_tgna%s_b'%v),'오른발'),(L('v154_tgna2%s'%v),'gna2 색'),(rot(s,-90),'오른쪽으로'),(L('v154_cur_gnac'),'몸 만 gnac')]))
    build(rows,os.path.join(PROP,'gna_walk','sheet2.png'),'제르사이 유생 걷기 2차 — A 몸 + C의 통통한 배·긴 주둥이, 몸길이 70~90% 긴 꼬리, 꼬리 끝 ±2~3px')
    shp=['fan','fan2','stag','stag2','lump','tube'];cap={'fan':'기운 부채','fan2':'반대로 기운 부채','stag':'세 갈래 가지','stag2':'두 갈래 가지','lump':'낮은 덩어리','tube':'관 다발'}
    rows=[('1차 A','둥근 바위 받침\n(떠 보임)',[(L('v154_corA_%s'%n),'%s\n%d×%d'%((cap[n],)+L('v154_corA_%s'%n).size)) for n in shp]),
          ('2차 A','받침 없앰: 돌 부스러기\n+ 번지는 그림자,\n밑동은 바닥에 박힘',[(L('v154_cor2A_%s'%n),'%s\n%d×%d'%((cap[n],)+L('v154_cor2A_%s'%n).size)) for n in shp])]
    build(rows,os.path.join(PROP,'coral','sheet2.png'),'산호 A 2차 — 받침 없이 바닥에 박힌 밑동 (외곽선 없는 돌 부스러기·그림자)')
    order=[('fan',0),('lump',0),('stag',1),('tube',0),('fan2',0),('stag2',0),('fan',1)]
    rows=[('지금','같은 그림 반복',[(wall([(L('v154_cur_cor'),i%2) for i in range(8)]),'40×40 칸, 칸 아래 기준')]),
          ('1차 A','바위 받침',[(wall([(L('v154_corA_%s'%n),f) for n,f in order[:3]]+[(L('v154_cur_spn'),0)]+[(L('v154_corA_%s'%n),f) for n,f in order[3:]]),'')]),
          ('2차 A','받침 없음',[(wall([(L('v154_cor2A_%s'%n),f) for n,f in order[:3]]+[(L('v154_cur_spn'),0)]+[(L('v154_cor2A_%s'%n),f) for n,f in order[3:]]),'')])]
    build(rows,os.path.join(PROP,'coral','wall2.png'),'산호 칸 배치 시험 2차 — 받침 있음/없음 비교 (+가시 산호충 1)',sc=1)
def hidecomp(cor,spn,T=40,sc=3):
    # 게임 배치 재현: 산호는 칸 아래(+3px) 기준 setOrigin(.5,1), 숨은 spn은 칸 가운데 y-3에 가운데 기준으로 위에 겹침
    W,H=T*2,T*2;B=Image.new('RGBA',(W,H),FLOOR);ox,oy=T//2,T//2+6
    if cor is not None:B.alpha_composite(cor,(ox+T//2-cor.width//2,oy+T+3-cor.height))
    if spn is not None:B.alpha_composite(spn,(ox+T//2-spn.width//2,oy+T//2-3-spn.height//2))
    return B.resize((W*sc,H*sc),Image.NEAREST)
def spn_sheet():
    rows=[]
    for lab,desc,sp,cors in (('지금','둥근 바위 둔덕 받침',L('v154_cur_spn'),[('지금 산호',L('v154_cur_cor'))]),
                             ('A','받침 없앰, 몸 밑동 2.2만큼\n바닥에 박힘 + 돌 부스러기\n+ 번지는 그림자',L('v154_spn2'),[]),
                             ('B','A보다 깊이 박힘(3.4)\n아래쪽 가시가 바닥에 묻힘',L('v154_spn2b'),[])):
        cl=cors or [('산호 2차 관 다발',L('v154_cor2A_tube')),('산호 2차 기운 부채',L('v154_cor2A_fan')),('산호 2차 덩어리',L('v154_cor2A_lump'))]
        items=[(hidecomp(None,sp),'나옴(바닥 위) %d×%d'%sp.size)]+[(hidecomp(c,sp),'숨음: '+n) for n,c in cl]
        rows.append((lab,desc,items))
    build(rows,os.path.join(PROP,'coral','spn.png'),'가시 산호충(spn) 바닥 접지 — 숨음/나옴 모두 같은 그림 한 장 (40×40 칸, 3배)',sc=1)
if __name__=='__main__':spn_sheet()
