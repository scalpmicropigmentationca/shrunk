# The beach resort, steering the ship, and the red bridge over real water. usage: patch194.py in.html out.html (after patch193)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'S194' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
# drawing
r('// the picture while the ship comes in: from the beach',rd('gfx194.js')+'K75.Nt.rsdrk=()=>K75.I(PL194.drk()).scale(1.3,1.3,1.3);\n// the picture while the ship comes in: from the beach')
r("if(!c||!b||!c.sea||c.ph>1","if(1||!c||!b||!c.sea||c.ph>1")
r('S193(o,V,t,X);S163','S193(o,V,t,X);S194(o,V,t,X);S163')
r('window.CAN192?ridev172():shp193()','window.CAN192?ridev172():shp194()')
r('+(y.y||0)','+(y.y||0)+(y.pl||0)',2)
r('else m.o.rotation.x=0;if(p.sp1','else m.o.rotation.x=p.ly?-1.3:0;if(p.sp1')
r('for(let p of L.PL){if(p.old)continue;let d=X.dist(p.P),m=M.get(p.id)','for(let p of L.PL){if(p.old||p.brg)continue;let d=X.dist(p.P),m=M.get(p.id)')
# the bay is chosen before the towns are linked: right behind the old middle, where it costs the fewest towns
r(" const LK=[],has=new Set,link=",''' let bay=null;{const b0=B?84:o.R0,d=b0+74,su=(c,P)=>{const[e,n]=rel(c.C,P),x=Math.sin(c.th),y=Math.cos(c.th);return[e*x+n*y,e*y-n*x]};let m=1e9;for(let i=0;i<48;i++){const a=i*.1309,C=at(home,Math.cos(a)*d,Math.sin(a)*d),F=at(home,Math.cos(a)*(d+10),Math.sin(a)*(d+10)),[e,n]=rel(C,F),th=Math.atan2(e,n),x=Math.sin(th),y=Math.cos(th),c={C,th,at:(s,u)=>at(C,s*x+u*y,s*y-u*x)};let v=0;for(const p of PL){const[s,u]=su(c,p.P),r=p.r+(p.k===8&&!p.old?24:4);if(s>-68-r&&s<112+r&&Math.abs(u)<46+r)v+=p.old?50:1}for(const h of[...(o.keep||[]),...(o.hills||[])]){const[s,u]=su(c,h[0]);if(s>-68&&s<112&&Math.abs(u)<46)v+=4}for(const g of o.roads||[])for(let t=0;t<1;t+=.1){const[e,n]=rel(g[0],g[1]),[s,u]=su(c,at(g[0],e*t,n*t));if(s>-68&&s<112&&Math.abs(u)<46)v+=3}v-=vn137(...Q(c.at(40,0)).map((q,i)=>q/70+(i===0?31:i===1&&!B?sd:0)))<.34?.5:0;if(v<m){m=v;bay=c;bay.su=su}}
  for(let i=PL.length;i--;){const p=PL[i];if(p.old)continue;const[s,u]=su(bay,p.P),r=p.r+(p.k===8?24:4);if(s>-68-r&&s<112+r&&Math.abs(u)<46+r)PL.splice(i,1)}}
 const LK=[],has=new Set,link=''')
r("const W={sb193:null,","const W={bay,sb193:null,")
r(" for(const[a,b]of[...LK,...(o.roads||[])]){const[e,n]=rel(a,b)"," for(let i=LK.length;i--;){const[a,b]=LK[i],[e,n]=rel(a,b);for(let t=0;t<=1;t+=.05){const[s,u]=bay.su(bay,at(a,e*t,n*t));if(s>-64&&s<112&&Math.abs(u)<50){LK.splice(i,1);break}}}\n for(const[a,b]of[...LK,...(o.roads||[])]){const[e,n]=rel(a,b)")
# the little messages: no big word for it, and said as a question a child likes (Joe, 1 Jan 2027)
for a,b in[("`Happy New Year! The Year of the ${Y} is here!`:d===a?`Today is","`Did you know? The Year of the ${Y} is here!`:d===a?`Did you know? Today is"),("f.includes(d)?`Today is","f.includes(d)?`Did you know? Today is"),("d===CL138(a)?`Today is","d===CL138(a)?`Did you know? Today is"),("extra kind.`:`Today is","extra kind.`:`Did you know? Today is"),
 ("yr=y===a?`It is","yr=y===a?`Did you know? It is"),("f.includes(y)?`It is","f.includes(y)?`Did you know? It is"),("6 lucky stars!`:`It is","6 lucky stars!`:`Did you know? It is"),("`The ${A} hours are ${z.o}. Your sign is ${z.e}.`","`Did you know? The ${A} hours are ${z.o}.`"),
 ("'Happy Lunar New Year! Chúc mừng năm mới!':`${left138()} until Lunar New Year, the Year of the ${","'Did you know? It is Lunar New Year! Chúc mừng năm mới!':`Did you know? Lunar New Year is in ${left138()}! It starts the Year of the ${"),
 ("'A zodiac friend comes to help!'","'A friend comes to help!'"),("'Calls a zodiac friend to your side'","'Calls a friend to your side'")]:r(a,b)
a=s.index("return[[today],[z.q[0]]");b=s.index("[i%12]}",a);t=s[a:b];k=t.index(",[Q.n<15?'Did");e=t.index("!`]",k)+3;L=t[k+1:e];t=t[:k]+",[today]"+t[e:];t=t.replace("return[[today],","return["+L+",",1);s=s[:a]+t+s[b:]
# Forest Nights: the camper cards are gone once you sail, so they no longer catch the thumb on the stick
r("const V=TM.vs,X=V.x9;if(!X)return;const[x,y]=pt46(e);","const V=TM.vs,X=V.x9;if(!X||V.ri&&!X.ps&&!X.pn&&!X.cp)return;const[x,y]=pt46(e);")
# a tap on the two new floats
r("case'flo':note(480","case'fla':case'tur':case'flo':note(480")
r("if(t.k==='flo'||","if(t.k==='flo'||t.k==='fla'||t.k==='tur'||")
# the stick also says how fast
r("CN172.tick(S,V,W,v,all,dt,x,A169)","CN172.tick(S,V,W,v,all,dt,x,A169,z)")
r("'Turn the ship. Tap: BOOM!'","'Steer with the stick. Tap: BOOM!'")
# the land: a whole bay, and a river under every red bridge
a=s.index("if(x*x+y*y+z*z>4200)return h;");b=s.index("if(k>.5&&s>-19)S.be=1;if(k>.4)S.kp=1;return h+(t-h)*k}",a)
s=s[:a]+"if(x*x+y*y+z*z>15200)return h;const s=x*b.a[0]+y*b.a[1]+z*b.a[2],u=Math.abs(x*b.b[0]+y*b.b[1]+z*b.b[2]),hw=s>0?Math.min(46,34+s*.5):34,k=sm137((hw+9-u)/9)*sm137((s+66)/9)*sm137((112-s)/10);if(k<=0)return h;const t=s<0?o.wy+.32+Math.min(1.35,-s*.085):Math.max(o.wy-3,o.wy+.32-s*.36);if(k>.5)S.be=s<-31||s<-15&&u<15.5&&s<-16?2:1;if(k>.4)S.kp=1;return h+(t-h)*k}"+s[b+len("if(k>.5&&s>-19)S.be=1;if(k>.4)S.kp=1;return h+(t-h)*k}"):]
r("if(S.be)return","if(S.be===2)return vn137(q[0]/2,q[1]/2+5,q[2]/2)>.5?'#fff0d8':'#f7dfc4';if(S.be)return")
r("return S.h=be193(h,q)}","for(const i of L)if(i.p&&i.p.brg){const g=i.p.brg,x=q[0]-i.q[0],y=q[1]-i.q[1],z=q[2]-i.q[2],c=Math.abs(x*g.a[0]+y*g.a[1]+z*g.a[2]),l=Math.abs(x*g.c[0]+y*g.c[1]+z*g.c[2]),k=sm137((11.3-c)/3.4)*sm137((38-l)/9);if(k>0){h+=(o.wy-2.2-h)*k;if(k>.3)S.kp=1}if(!S.nd&&l<2.3&&c<25.4){const d=c<12.35?g.y:g.y-(c-12.35)*.3277;if(d>h)h=d}}return S.h=be193(h,q)}")
r("for(const p of PL){p.q=Q(p.P);put(p.q,p.r+11,{t:0,q:p.q,r:p.r,p})}","for(const p of PL){p.q=Q(p.P);if(p.k===8&&!p.old&&!window.BRG0){let A=[0,0];for(const[a,b]of LK){const T=a===p.P?b:b===p.P?a:null;if(!T)continue;let[e,n]=rel(p.P,T);const l=Math.hypot(e,n)||1;e/=l;n/=l;if(A[0]*e+A[1]*n<0){e=-e;n=-n}A=[A[0]+e,A[1]+n]}const l=Math.hypot(...A);A=l>.1?[A[0]/l,A[1]/l]:[1,0];const d=(e,n)=>{const v=Q(at(p.P,e,n)).map((v,i)=>v-p.q[i]),l=Math.hypot(...v);return v.map(v=>v/l)},c=d(-A[1],A[0]);p.brg={a:d(...A),c,f:B?c:[c[0],c[2]],y:o.wy-.25+2.28*1.9,at:(x,z)=>at(p.P,A[0]*x-A[1]*z,A[1]*x+A[0]*z)}}put(p.q,p.brg?50:p.r+11,{t:0,q:p.q,r:p.brg?27:p.r,p})}")
r("sm137((d-i.r)/9)}","sm137((d-i.r)/(i.r>20?16:9))}")
r("function build(id){const[f,I,J]=un(id)","function build(id){S.nd=1;try{return bu194(id)}finally{S.nd=0}}\n function bu194(id){const[f,I,J]=un(id)")
r("probe:P=>{const h=out(Q(P));","probe:P=>{S.nd=1;const h=out(Q(P));S.nd=0;")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('resort194.js')+s[i:]
open(sys.argv[2],'w').write(s)
