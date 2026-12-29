# Boss fights: three strikes and he cries, a health bar with numbers, arms that come unstitched, and every whack counts.
# usage: patch85.py in.html out.html (after patch84)
import sys
s=open(sys.argv[1]).read()
if 'dmg85=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
k="// somebody punched him. Only the big button counts, and only while he is dizzy"
r(k,"""// ======== HOW A BOSS IS BEATEN (Joe, 29 Dec 2026). 100 points of health. Any whack takes some. Three strikes and he sits down and CRIES: then every whack takes a lot.
// At two thirds and at one third an arm comes unstitched and drops off. Nothing you did is ever taken back. When he gives up he is sewn together again, good as new
const HP85=100,dmg85=(F,n,big)=>{const S=TM;F.dm=Math.min(HP85,(F.dm||0)+n);(F.fl85??=[]).push({n,t:0,x:(R()-.5)*2.4,big});if(F.fl85.length>6)F.fl85.shift();F.dt85=S.t;if(F.dm>=HP85*(F.ph+1)/nn53()-.01){hurt53(F);return 1}return 0},
 arm85=(F,k)=>{const g=F.g,d=k?1:-1,q=1.4*Math.max(1,g.s*.5),c=Math.cos(F.yaw),n=Math.sin(F.yaw);(F.ar85??=[])[k]={x:F.x+c*d*q,y:F.y+2.4*Math.max(1,g.s*.5),z:F.z-n*d*q,vx:c*d*5+(R()-.5)*2,vy:10,vz:3.5-n*d*3,a:0,b:0,on:0};str52(F.x+c*d*q,F.y+2.6,F.z-n*d*q,F.c.c[0],14,1.2);[740,560,420,300].forEach((n,i)=>setTimeout(()=>note(n,.12,.06,'triangle'),i*60));nz52(.18,.12,2400);say85(k?'My other arm! Come back!':'Hey! My arm fell off!')},
 say85=(l,w=.35)=>{const S=TM;S.say=S.say.filter(m=>m.w>0||m.i!==2);talk(2,l,w)};
function fx85(F,g,dt){for(const f of F.fl85||[])f.t+=dt;if(F.fl85)F.fl85=F.fl85.filter(f=>f.t<1.15);F.sh85=(F.sh85??0)+((F.dm||0)-(F.sh85??0))*Math.min(1,dt*3.2);
 for(const a of F.ar85||[]){if(!a)continue;a.w=Math.max(0,(a.w||0)-dt);if(a.on){a.a=(a.a||0)+(Math.PI/2-a.a)*Math.min(1,dt*8);a.y=g.y+.55+Math.abs(Math.sin(TM.t*5+a.x))*.12;continue}a.vy-=24*dt;a.x=clamp(a.x+a.vx*dt,-6.8,6.8);a.y+=a.vy*dt;a.z=z53(a.z+a.vz*dt,g.z0-1.6,g.z1+2);a.a+=dt*8;a.b+=dt*5;if(a.y<g.y+.55&&a.vy<0){if(a.vy<-7){a.vy*=-.42;a.vx*=.6;a.vz*=.6;nz52(.12,.1,320);note(150,.1,.05,'triangle')}else{a.on=1;a.y=g.y+.55}}}
 // big blue wool tears, and a sob every second
 if(F.st==='open'&&(F.sb85=(F.sb85||0)-dt)<0){F.sb85=.95;[620,560,470].forEach((n,i)=>setTimeout(()=>TM.bf===F&&F.st==='open'&&note(n,.2,.045,'sine'),i*130))}}
"""+k)
# any whack: a strike. The third one makes him cry
r("if(F.st!=='open'){F.bo=.45;","if(F.st!=='open'){if(F.st!=='again'&&F.ld){F.wr=(F.wr||0)+1;F.sq=.8;S.hz=.05;S.k44=.7;str52(F.x,g.y+2.2,F.z+1.4,F.c.c[1],7,1.1);note(330+F.wr*90,.12,.07,'triangle');tStar(1);if(dmg85(F,yR()?8:6))return 1;if(F.wr>=3){dizzy53(F);return 1}F.hint=F.wr===2?'One more strike!':'Two more strikes!'}F.bo=.45;")
r("if((F.lt||0)<S.t){F.lt=S.t+2.6;say53(F,4)}return 1}","return 1}")
r("if(F.h>=(yR()?2:3))hurt53(F);return 1}","dmg85(F,yR()?20:15,1);return 1}")
r("function dizzy53(F){const S=TM;F.ms=0;","function dizzy53(F){const S=TM;F.ms=0;F.wr=0;F.sg=F.pp=F.rt=null;F.ry=0;F.nb=[];")
r("F.hint='Whack the button!';F.sq=1.4;","F.hint='He is crying! Whack him!';F.sq=1.4;")
r("setTimeout(()=>S.bf===F&&F.st==='open'&&say53(F,3),1300)","setTimeout(()=>S.bf===F&&F.st==='open'&&say85(pick(['Waaah! Boo hoo hoo!','Waaah! No fair!','Sniff... sniff... WAAAH!']),0),900)")
r("const T=yR()?6.5:4.2;const sj=","const T=yR()?11:9;const sj=")
r("if(F.t>T){if(!yR())F.h=0;F.st='rest'","if(F.t>T){F.st='rest'")
r("if(F.t>2.1){F.hp=hp53(F);F.i=0;F.h=0;","if(F.t>2.1){F.hp=hp53(F);F.i=0;")
r("nn53=()=>yR()?3:4,hp53=F=>(yR()?6:3)","nn53=()=>3,hp53=F=>(yR()?7:6)")
# one round done: an arm comes off
r("function hurt53(F){const S=TM;F.h=0;F.ph++;","function hurt53(F){const S=TM;F.h=0;F.ph++;F.wr=0;F.dm=Math.max(F.dm||0,HP85*F.ph/nn53());F.ry=0;F.pj=[];F.ring=[];F.hz=[];if(F.ph<nn53())setTimeout(()=>TM===S&&S.bf===F&&arm85(F,F.ph-1),260);else F.ar85=[];")
r("S.bsx=F.x;S.bsz=F.z;\n","S.bsx=F.x;S.bsz=F.z;fx85(F,g,dt);\n")
# the jetpack: any good jump into it counts, and after one miss the valve just keeps glowing
r("if(!yR()&&S.t-(p.f44?.pT??-9)>.45){if(p.y<F.y+1)return;p.vy=9;F.cd=.25;F.bo=.3;note(294,.12,.05,'sine');F.hint='Swing your needle up there!';return}","")
r("(F.ph<1||(F.t%2.5)<(yR()?2.1:1.85))","(F.ph<1||F.nt85||(F.t%2.5)<2.1)")
r("say53(F,2);if(F.h>=(yR()?1:2)){","say53(F,2);{")
r("if(F.t>T){F.sg=null;F.hint='';F.h=0;","if(F.t>T){F.sg=null;F.hint='';F.nt85=1;")
# the jet ram: miss the block once, and the next time he bonks himself anyway
r("const ok=blk72(p,F.x,F.z);","const ok=blk72(p,F.x,F.z)||F.rf85;")
r("if(F.st!=='ram')return;F.rs=2;F.t=0;F.ok=0}","F.rf85=1;if(F.st!=='ram')return;F.rs=2;F.t=0;F.ok=0}")
# no chest? You still get your needle and your shield when a boss drops in
r("S.W.d72&&!(S.kt72>0))return false;","S.W.d72&&!(S.kt72>0)&&!S.bf?.ld)return false;")
# Flying: later flights stop making the boss tougher and tougher
r("hp:k==='boss'?(SY.easy?34:55)+SY.lv*7:","hp:k==='boss'?(SY.easy?30:42)+Math.min(4,SY.lv)*5:")
# ---- the health bar: his face, how much is left, a number, and a mark where the next arm comes off
a=s.index(" for(let i=0;i<nn53();i++)b(S.W.d72?152");e=s.index("\n",a)
s=s[:a]+""" {const L=Math.max(0,HP85-(F.dm||0)),lag=Math.max(L,HP85-(F.sh85||0)),W=Math.min(300,w*.4),H=22,x0=X-W/2+16,y0=38,sh=S.t-(F.dt85??-9)<.25?Math.sin(S.t*70)*3:0,rr=(q,a1,b1,w1,h1)=>{c.fillStyle=q;c.beginPath();c.roundRect(a1,b1,Math.max(0,w1),h1,h1/2);c.fill()};c.save();c.translate(sh,0);rr('#3a243399',x0-4,y0-4,W+8,H+8);rr('#fff6e6',x0-2,y0-2,W+4,H+4);rr('#5a2f45',x0,y0,W,H);if(lag>0)rr('#ffe9a0',x0,y0,Math.max(H,W*lag/HP85),H);if(L>0){rr(L>66?'#5fd08a':L>33?'#ffb02e':'#ff4f6d',x0,y0,Math.max(H,W*L/HP85),H);rr('#ffffff50',x0+8,y0+4,Math.max(0,W*L/HP85-16),5)}c.strokeStyle='#fff6e6';c.lineWidth=2.5;for(let i=1;i<nn53();i++){const a1=x0+W*i/nn53();c.beginPath();c.moveTo(a1,y0+2);c.lineTo(a1,y0+H-2);c.stroke()}
  try{const q=GFX.bossPic(F.g.k);if(q&&!q.blank)c.drawImage(q,x0-40,y0-15,52,52)}catch{}c.textAlign='center';big2(String(Math.ceil(L)),x0+W/2,y0+H/2+7,19,'#fff');c.restore();
  // three strikes: one stitched star each
  if(F.st!=='open'&&F.st!=='fin'&&F.st!=='hurt')for(let i=0;i<3;i++){c.fillStyle=i<(F.wr||0)?'#ffd23d':'#fff6e650';c.strokeStyle='#5a2f45';c.lineWidth=2;c.beginPath();for(let j=0;j<10;j++){const a1=j*.6283-1.571,q=j&1?4.6:10;c.lineTo(x0+W+22+i*24+Math.cos(a1)*q,y0+H/2+Math.sin(a1)*q)}c.closePath();c.fill();c.stroke()}
  for(const f of F.fl85||[]){const q=GFX.spot(F.x+f.x,F.y+3.4+f.t*2.6,F.z+1.5);if(!q)continue;c.globalAlpha=Math.min(1,(1.15-f.t)*3);c.textAlign='center';big2('-'+f.n,q[0],q[1],(f.big?40:27)*(1+Math.max(0,.18-f.t)*3),f.big?'#ff4f6d':'#ffd23d');c.globalAlpha=1}}"""+s[e:]
r("y=S.W.d72?27:74,r=i===n","y=76,r=i===n");r("x=S.W.d72?150+i*17:X+(i-(q-1)/2)*17","x=X+(i-(q-1)/2)*17")
r("F.hint==='Whack it back!'||","F.hint==='Whack it back!'||F.hint==='One more strike!'||")
# the camera steps back: the whole boss fits under the bar
r("d:g.s>3?28.5:27,x:0,y:g.y+2.6,z:g.zc+1.4,f:.72}","d:g.s>3?35:31.5,x:0,y:g.y+(g.s>3?4.6:3.9),z:g.zc+1.4,f:.72}")
# ---- the picture: the arms are their own pieces. A boss without arms gets two big wool mitts
r("function Ux(e,t,n,i,s,a,o,r,f){","""var ap85={},parts85=(nm,col)=>ap85[nm]||=(()=>{let l=(Hn[nm]||Nt[nm])(),q=l.map(g=>{g.computeBoundingBox();let b=g.boundingBox;return[g,(b.min.x+b.max.x)/2,(b.min.y+b.max.y)/2,b]}),W=Math.max(...q.map(o=>Math.max(-o[3].min.x,o[3].max.x))),H0=Math.max(...q.map(o=>o[3].max.y)),A=[[],[]],C=[];for(let[g,x,y,b]of q)Math.abs(x)>W*.46&&y>H0*.2&&y<H0*.82&&b.max.x-b.min.x<W*1.1?A[x>0?1:0].push(g):C.push(g);
 for(let k of[0,1])if(!A[k].length||!A[1-k].length||C.length<3){if(k===0){C=l;A=[[],[]]}let d0=k?1:-1,X=d0*(W+.45);A[k]=[d(col,X,H0*.42,.35,.5,.55,.5),d(col,X-d0*.38,H0*.46,.6,.2,.3,.2,[0,0,d0*.5]),R("#fff6e6",X,H0*.42-.5,.3,.36,.4,.26)]}
 return{C,A,m:A.map(l=>{let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(let g of l){g.computeBoundingBox();["x","y","z"].forEach((k,i)=>{a[i]=Math.min(a[i],g.boundingBox.min[k]);b[i]=Math.max(b[i],g.boundingBox.max[k])})}return a.map((v,i)=>(v+b[i])/2)})}})(),
 body85=(nm,col,off)=>{let k=nm+"~"+off;Hn[k]||=()=>{let p=parts85(nm,col);return[...p.C,...off<1?p.A[0]:[],...off<2?p.A[1]:[]].map(g=>g.clone())};return k};
function Ux(e,t,n,i,s,a,o,r,f){""")
r('f("bs"+r,Gd(e,u,s,a,o),c.x,','f("bs"+r,body85(Gd(e,u,s,a,o),h[0],c.st==="fin"?0:(c.ar85?.[0]?1:0)+(c.ar85?.[1]?1:0)),c.x,')
r('if(c.st==="tell"||c.st==="atk"){if(c.a==="slam"','''if(c.st!=="fin")for(let q of[0,1]){let A=c.ar85?.[q];if(!A)continue;let nm=Gd(e,u,s,a,o),P0=parts85(nm,h[0]),X=i("ar85"+q,"ar85"+nm+q,()=>I(P0.A[q].map(g=>g.clone().translate(-P0.m[q][0],-P0.m[q][1],-P0.m[q][2]))));X.position.set(A.x,A.y,A.z);X.rotation.set(0,A.b,A.a+(A.on?Math.sin(t*3+q)*.12:0));X.scale.setScalar(m)}
if(c.st==="open"){let bh=x85(e,t,m),fx=Math.sin(c.yaw),fz=Math.cos(c.yaw);for(let q of[-1,1])for(let j=0;j<9;j++){let v=(t*1.25+j/9+(q>0?.05:0))%1,o0=.45*m*.7+v*1.9*m*.6,Y=s.y+bh*.64+Math.sin(v*2.6)*1.1-v*v*bh*.95;if(Y<s.y)continue;let zf=.95*m*.7+v*.5;k(l.led,c.x+fz*q*o0+fx*zf,Y,c.z-fx*q*o0+fz*zf,5.2-v*1.6,6.4-v*1.6,5.2,0,0,0,"#5fb8ff")}k(l.glow,c.x,s.y+.14,c.z,8*m*.6+Math.sin(t*3)*.4,1,7*m*.6,0,0,0,"#5fb8ff")}
if(c.st==="tell"||c.st==="atk"){if(c.a==="slam"''')
r("function Ux(e,t,n,i,s,a,o,r,f){","var x85=(e,t,m)=>{let g=Pt.m?.bs85h;return 3.6*m};\nfunction Ux(e,t,n,i,s,a,o,r,f){")
r("var x85=(e,t,m)=>{let g=Pt.m?.bs85h;return 3.6*m};","var x85=(e,t,m)=>3.4*m;")
open(sys.argv[2],'w').write(s)
