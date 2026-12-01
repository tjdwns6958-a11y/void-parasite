import json,sys
for f in sys.argv[1:]:
    for l in open(f):
        try:d=json.loads(l)
        except:continue
        print(d['lin'],d['seed'],d['res'],'t',d.get('t'),'lv',d.get('lv'),d.get('linEnd'),'mb',d.get('mb'),'sw',d.get('sw'),'flags',[x[:150] for x in d.get('flags',[])[:2]],'errs',[x[:150] for x in d.get('errs',[])[:2]])
        print('   ev',d.get('ev',[])[:10]);print('   dmg',d.get('dmgTop',[])[:5]);print('   assist',len(d.get('assist',[])),[a[:120] for a in d.get('assist',[])[:4]])
