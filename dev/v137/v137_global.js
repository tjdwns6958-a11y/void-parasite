// v137 진드기 등짐: 위에서 본 모양, 등딱지 대부분을 덮음(12x12, 어두운 테두리)
function v137Carry(s){const mk=(k,rows,pal)=>{if(s.textures.exists(k))s.textures.remove(k);const c=document.createElement('canvas');c.width=c.height=12;const x=c.getContext('2d'),P=[];rows.forEach((r,y)=>[...r].forEach((ch,xx)=>{if(ch!='.')P.push([xx+1,y+1,pal[ch]])}));const on=new Set(P.map(([a,b])=>a+','+b));
  for(const[a,b]of P)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(!on.has((a+dx)+','+(b+dy))){x.fillStyle='#100a1a';x.fillRect(a+dx,b+dy,1,1)}
  for(const[a,b,c2]of P){x.fillStyle=c2;x.fillRect(a,b,1,1)}s.textures.addCanvas(k,c).setFilter(Phaser.Textures.FilterMode.NEAREST)};
 // 결정 조각 무더기: 가운데 큰 결정 + 둘레 작은 결정 (위에서 본 육각 단면)
 mk('mc_cry',['...ab.ab..','..abbcabb.','.abbbcbbc.','aabcbbcbc.','abbccbbbc.','.bccabcbcc','.abcabccc.','..bccbcc..','...ccbc...'],{a:'#e4fbff',b:'#6ad8f6',c:'#2a7ca8'});
 // 공명 조각: 큰 마름모 + 안쪽 빛
 mk('mc_res',['....a.....','...abb....','..abccb...','.abcddcb..','abcddddcb.','.bcddddcb.','..bcddcb..','...bccb...','....bb....'],{a:'#d8ccff',b:'#7a5ee0',c:'#a58cff',d:'#efe8ff'});
 // 이끼 덩이: 둥근 털뭉치
 mk('mc_moss',['..abaab...','.abbbbba..','abbcbbbba.','bbbbbcbbb.','abcbbbbbc.','bbbbbbcbb.','.bbcbbbb..','..bbbcb...','...bbb....'],{a:'#a8f4dc',b:'#3f9480',c:'#26605a'});
 // 균사 버섯: 위에서 본 둥근 갓 + 밝은 점
 mk('mc_mush',['...aaaa...','..abbbba..','.abcbbbba.','abbbbcbbb.','abbbbbbcb.','abcbbbbbb.','.bbbbcbbd.','..bbbbbd..','...dddd...'],{a:'#bfe8ff',b:'#4ab8ff',c:'#e6f6ff',d:'#1f4f7a'});
 // 돌멩이: 납작한 회색 돌
 mk('mc_peb',['...aabb...','..abbbbb..','.abbbbbbc.','abbbbbbbc.','bbbbbbbcc.','.bbbbbccc.','..bcccc...'],{a:'#b4acc8',b:'#6e6684',c:'#423c52'})}
