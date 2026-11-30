
 // ===================== v141 동굴 분위기: 천장에서 물방울 =====================
 v141U(dt){if(!this.cur||this.boss||this.mbOn)return;for(const m of this.cur.en)if(m.eyeG&&(!m.on||!m.spr||!m.hid)){if(m.eyeG.scene)m.eyeG.destroy();m.eyeG=null}
  this.drT=(this.drT??2)-dt;if(this.drT>0)return;this.drT=1.6+Math.random()*3.2;let x=0,y=0;for(let j=0;j<8;j++){x=70+Math.random()*660;y=70+Math.random()*220;if(!this.blk(x,y,22))break}
  const dr=this.add.rectangle(x,y-46,1,4,0xbfe8ff,.75).setDepth(39);this.dec.push(dr);
  this.tweens.add({targets:dr,y:y,duration:420,ease:'Quad.in',onComplete:()=>{dr.destroy();for(const k of[0,1]){const r=this.add.ellipse(x,y,4,2).setStrokeStyle(1,0x9fd8f0,.55-k*.2).setDepth(.62);r.isFilled=false;this.dec.push(r);const o={t:0};this.tweens.add({targets:o,t:1,delay:k*160,duration:700,onUpdate:()=>{if(r.scene){r.setSize(4+o.t*(14+k*8),2+o.t*(7+k*4));r.setAlpha(1-o.t)}},onComplete:()=>r.destroy()})}
   for(let i=0;i<3;i++){const b=this.add.rectangle(x,y,1,1,0xbfe8ff,.8).setDepth(12);this.dec.push(b);const a=-Math.PI/2+(Math.random()-.5)*1.6;this.tweens.add({targets:b,x:x+Math.cos(a)*6,y:y+Math.sin(a)*5,alpha:0,duration:300,onComplete:()=>b.destroy()})}}})}
