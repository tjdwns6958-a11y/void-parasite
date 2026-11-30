import json,sys
for f in sys.argv[1:]:
    for l in open(f):
        try:d=json.loads(l)
        except:continue
        print(d['lin'],d['seed'],d['res'],'t',d.get('t'),'lv',d.get('lv'),'mb',(d.get('mb') or {}).get('win'),'sw',(d.get('sw') or {}).get('win'),(d.get('sw') or {}).get('hp'),'eco',len(d.get('eco',[])),d.get('ecoN'),'errs',[x[:140] for x in d.get('errs',[])[:2]],'flags',[x[:120] for x in d.get('flags',[])[:2]])
        print('   ',d.get('eco'),' ev',[e[0] for e in d.get('ev',[])])
