// v136 진드기 등짐 그림 (캔버스, 12x12, 어두운 테두리로 몸과 구별)
function v136Carry(s){const mk=(k,P)=>{if(s.textures.exists(k))return;const c=document.createElement('canvas');c.width=c.height=12;const x=c.getContext('2d'),on=new Set(P.map(([a,b])=>a+','+b));
  for(const[a,b]of P)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(!on.has((a+dx)+','+(b+dy))){x.fillStyle='#100a1a';x.fillRect(a+dx,b+dy,1,1)}
  for(const[a,b,c2]of P){x.fillStyle=c2;x.fillRect(a,b,1,1)}s.textures.addCanvas(k,c).setFilter(Phaser.Textures.FilterMode.NEAREST)};
 const F=(rows,pal)=>{const P=[];rows.forEach((r,y)=>[...r].forEach((ch,xx)=>{if(ch!='.')P.push([xx+1,y+1,pal[ch]])}));return P};
 mk('mc_cry',F(['....a....','...ab....','...abb...','..aabb...','..abbbc..','.aabbbc..','.abbbcc..','..bbccc..','...bcc...'],{a:'#e4fbff',b:'#5fd0f4',c:'#2a7ca8'}));
 mk('mc_res',F(['....a....','...aba...','..abcba..','.abcccba.','..abcba..','...aba...','....a....'],{a:'#6a50c8',b:'#a58cff',c:'#f2ecff'}));
 mk('mc_moss',F(['..a..a...','.abaaba..','abbbbbba.','bbcbbcbb.','.bbbbbb..','..cbbc...'],{a:'#9ff0d8',b:'#3c8c7a',c:'#245a50'}));
 mk('mc_mush',F(['..aaaa...','.abbbba..','abbbbbba.','cccccccc.','...dd....','...dd....','..dddd...'],{a:'#bfe8ff',b:'#4ab8ff',c:'#1a3a60',d:'#d8d0c0'}));
 mk('mc_peb',F(['..aab....','.abbbb...','abbbbbc..','bbbbbcc..','.bccc....'],{a:'#a8a0bc',b:'#6a6280',c:'#3e384c'}))}
