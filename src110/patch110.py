# Forest Nights, the big one. usage: patch110.py in.html out.html (after patch109)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'RO110=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
i=s.index('const WW1=(');j=s.index('const BB1=',i);w=s[i:j]
def q(a,b,n=1):
    global w
    assert w.count(a)==n,(w.count(a),a[:90]);w=w.replace(a,b)
# ---- a forest four times as big: snow in the north, mushrooms in the east, a swamp in the south, maples in the west
q('gh101(58,70,','gh101(92,104,');q('[-30,33,4,7]]','[-30,33,4,7],[-20,-66,7,8],[30,-74,8,9],[62,-30,5,7],[60,44,4,7],[-62,30,5,8],[-60,-44,6,8]]')
q('i<2600&&T.length<135','i<9000&&T.length<300');q('q=14.5+Math.sqrt(r())*42','q=14.5+Math.sqrt(r())*75')
q("if(H(x,z)<.2||T.some(t=>Math.hypot(t.x-x,t.z-z)<3.2)","if(H(x,z)<.2||nw110(x,z)||T.some(t=>Math.hypot(t.x-x,t.z-z)<3.4)")
q("k:i%3===0?1:0,","k:bw110(x,z)==='snow'?1:bw110(x,z)?0:i%3===0?1:0,")
q("c:['#4f9f5c','#5fb46a','#3f8a58','#7fbf5c'][Math.floor(r()*4)]","c:({mush:['#8fd8c8','#b8a0e8','#7fc8b8','#c8b0f0'],swamp:['#5a8a4a','#6f9a55','#4a7a44','#80a05a'],leaf:['#ff8a3d','#f0603f','#ffb02e','#e0703a']}[bw110(x,z)]||['#4f9f5c','#5fb46a','#3f8a58','#7fbf5c'])[Math.floor(r()*4)]")
q('i<900&&K.length<30','i<3000&&K.length<60');q('i<900&&B.length<22','i<3000&&B.length<48');q('q=12+r()*42','q=12+r()*74');q('q=11+r()*42','q=11+r()*74')
q("if(H(x,z)<.3||T.some(","if(H(x,z)<.3||nw110(x,z)||T.some(");q("if(H(x,z)<.3||[...T,","if(H(x,z)<.3||nw110(x,z)||[...T,")
q('i<650;i++','i<1500;i++');q('q=10+Math.sqrt(r())*46','q=10+Math.sqrt(r())*80');q('R:63,','R:96,');q("if(q>61)return","if(q>94)return")
q("return j>.3?'#6fb86a'","const b=bw110(x,z);if(b==='snow')return j>.2?'#f4f9ff':'#dbe8f8';if(b==='mush')return j>.2?'#8fc8b0':j<-.3?'#a898d0':'#7fb8a8';if(b==='swamp')return j>.2?'#7a8a52':'#66784a';if(b==='leaf')return j>.2?'#d99a4e':j<-.3?'#c07a40':'#b8a04e';return j>.3?'#6fb86a'")
# hills must not swallow the four far places
q("const d=Math.hypot(x-po[0],z-po[1]);if(d<9)","{const n=ns110.reduce((a,p)=>Math.min(a,Math.hypot(x-p[0],z-p[1])),99);if(n<13)h=.9+(h-.9)*clamp((n-6)/7,0,1)}const d=Math.hypot(x-po[0],z-po[1]);if(d<9)")
q('return{H,wy','return{H:(x,z)=>x>200?1:H(x,z),wy')
s=s[:i]+"""const ns110=[[7,-72],[72,7],[-5,73],[-72,-5],[42,-42]],bw110=(x,z)=>z<-50+Math.sin(x*.12)*4?'snow':x>52+Math.sin(z*.12)*4?'mush':z>52+Math.sin(x*.12)*4?'swamp':x<-52+Math.sin(z*.12)*4?'leaf':'',
 nw110=(x,z)=>[[12.5,9,5.5],[-12.4,5.6,3],[-12.4,-5,3],[5.5,-14.6,5],[13,-8,4],[22,-30,3],[-34,-40,3],[44,34,3],[-46,38,3],...ns110.map(p=>[...p,8.5])].some(q=>Math.hypot(q[0]-x,q[1]-z)<q[2]);
"""+w+s[j:]
# ---- small hooks in the old rules
r("cost=o=>BB1[o.k][1][this.lvl(V,o.id)];","cost=o=>cs110(V,BB1[o.k][1][this.lvl(V,o.id)]);")
r("const l=this.lvl(V,n.id),c=BB1[n.k][1][l];if(c){const[a,b]=GFX.spot(n.x,3.4,n.z)","const l=this.lvl(V,n.id),c=cs110(V,BB1[n.k][1][l]);if(c){const[a,b]=GFX.spot(n.x,3.4,n.z)")
r("V.ft=.38;D.wo--;V.fl=Math.min(100,V.fl+9);","V.ft=.38;D.wo--;V.fl=Math.min(100,V.fl+9);fw110(S,V);")
r("V.fl-=dt*(e0?.55:.95);if(V.left>0","V.fl-=dt*(e0?.55:.95)*fb110(V);if(V.left>0")
r("for(const b of W.B)if(!b.g&&hum101(p)&&p.ht<this.mh(V,p)&&Math.hypot(b.x-p.x,b.z-p.z)<1.5){b.g=1;p.ht++;","for(const b of W.B)if(!b.g&&hum101(p)&&Math.hypot(b.x-p.x,b.z-p.z)<1.5){b.g=1;p.ht=Math.min(this.mh(V,p),p.ht+1);D.fo=Math.min(99,(D.fo||0)+1);")
r("window.bc101?.(q.k,l)","window.bc101?.(q.k,l,V)") if s.count("window.bc101?.(q.k,l)")==1 else None
# ---- drawing
# the shiny-smooth mark is any stitch place under -5, so the whole west half of every big ground was shiny and bare. Moved well above it
import re
n0=len(re.findall(r'setXY\(i,x\*\.62,z\*\.62\)',s));assert n0>1,n0;s=s.replace('setXY(i,x*.62,z*.62)','setXY(i,x*.62+90,z*.62)')
n1=s.count('setXY(i,p.getX(i)*.4,p.getZ(i)*.4)');s=s.replace('setXY(i,p.getX(i)*.4,p.getZ(i)*.4)','setXY(i,p.getX(i)*.4+130,p.getZ(i)*.4)');print('grounds',n0,'waters',n1)
# nights used to shine white where the grass caught the sky lamp: the sky lamp goes down with the sun now
r('o.l.position.set(c.x-9,c.y+20,c.z+9);o.l.target.position.set(c.x,c.y,c.z-2);o.l.target.updateMatrixWorld();let bg=V.kd==="ville"','o.s.userData.ei??=o.s.environmentIntensity;o.s.environmentIntensity=o.s.userData.ei*(1-dk*.62);o.l.position.set(c.x-9,c.y+20,c.z+9);o.l.target.position.set(c.x,c.y,c.z-2);o.l.target.updateMatrixWorld();let bg=V.kd==="ville"')
r('if(p.at>0){let u=1-p.at/.34,sw=','if(p.at>0&&!(p.wt>0)){let u=1-p.at/.34,sw=')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx110.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r("({fen:fen101,ten:ten101,ben:ben101,tow:tow101}[q.k](l))","({fen:fen101,ten:ten101,ben:ben101,tow:tow101,pot:pot110,gar:gar110,she:she110}[q.k](l))")
r('for(let q of V.en){let hc=q.hit>0','for(let q of V.en){if(q.k==="beet"||q.k==="rac")continue;let hc=q.hit>0')
r('{let s=.35+V.fl/100,m=i("fire"','{let s=(.35+V.fl/100)*(1+(V.D.fv||0)*.11),m=i("fire"')
a=s.index('function R101(');b=s.index('{',a);k=b;d=0
while 1:
    d+={'{':1,'}':-1}.get(s[k],0)
    if d==0:break
    k+=1
s=s[:k]+';if(V.kd==="woods")R110(e,t,o,V,A,i,gl,see,dk,BL,cam,P)'+s[k:]
r('const e=Math.hypot(p.x,p.z);if(e>W.R)','const cx9=p.x>200?300:0,e=Math.hypot(p.x-cx9,p.z);if(cx9){if(e>18.6){p.x=300+(p.x-300)*18.6/e;p.z*=18.6/e}}else if(e>W.R)')
# ---- rules
q9=0;k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game110.js').read()+open(H+'/hud110.js').read()+open(H+'/cave110.js').read()+k)
r("woods:bW101}","woods:(S,V,p,dt,L)=>V.x9?.ps||V.x9?.pn||V.x9?.cp?0:bW101(S,V,p,dt,L)}")
# ---- friends tell each other how many nights they lasted
r("f:all77(i)}).catch(()=>{})","f:all77(i),w:nt110(i)}).catch(()=>{})",2)
r("if(L83(v.f))q.f=v.f;","if(L83(v.f))q.f=v.f;if(Number.isFinite(v.w))q.w=clamp(v.w|0,0,9999);")
r("{4:['team','tidy','walk'].includes(game20())?1:0})","{4:['team','tidy','walk'].includes(game20())?1:0,5:q.nw|0})")
r("const v=h.presence.cr?.[me];","const v=h.presence.cr?.[me];if(Array.isArray(v)&&v[5])got110(g,v[5]);")
r("ST104={","ST104={per:1,are:1,sub:1,skp:1,")
r("PT104=[","PT104=[\n {k:'sub',t:0,n:'How many more? (up to 10)',g:'woods',w:'the garden in Forest Nights, on Quaoar',h:'Set the table for the family with a few plates missing. Ask: how many more do we need?'},\n {k:'per',t:1,n:'All the way around (perimeter)',g:'woods',w:'the garden in Forest Nights, on Quaoar',h:'Walk around a rug and count the steps on every side. Add them up together.'},\n {k:'are',t:1,n:'How much fits inside (area)',g:'woods',w:'the garden in Forest Nights, on Quaoar',h:'Count the tiles on a floor: how many rows, how many in each row?'},\n {k:'skp',t:1,n:'Counting by twos, threes, fours...',g:'woods',w:'the cave in Forest Nights, on Quaoar',h:'Count the stairs by twos, or a pile of coins by fives.'},")
open(sys.argv[2],'w').write(s)
