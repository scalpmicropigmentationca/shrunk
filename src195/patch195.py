# The big park, playgrounds and toy shops. usage: patch195.py in.html out.html (after patch194)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'S195' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
# drawing. It stands after the other camera helpers, so the shop has the last word
r('window.FL192=FL192;',rd('gfx195.js')+rd('ship195.js')+'window.FL192=FL192;')
r('S194(o,V,t,X);','S194(o,V,t,X);S195(o,V,t,X);')
r('window.CAN192?ridev172():shp194()','window.CAN192?ridev172():shp195()')
r('V.c.yw=W.bch.th+Math.PI/2;hb','V.c.yw=Math.PI-W.bch.th;hb')
# the land: a big flat round place, straight across from the bay
r("  for(let i=PL.length;i--;){const p=PL[i];if(p.old)continue;const[s,u]=su(bay,p.P)","""  {let m=1e9;const dd=b0+100;for(let i=0;i<48;i++){const a=i*.1309,C=at(home,Math.cos(a)*dd,Math.sin(a)*dd),F=at(home,Math.cos(a)*(dd+10),Math.sin(a)*(dd+10)),[e,n]=rel(C,F),th=Math.atan2(e,n),x=Math.sin(th),y=Math.cos(th),c={C,th,at:(s,u)=>at(C,s*x+u*y,s*y-u*x)},[s0,u0]=su(bay,C);if(s0>-160&&s0<205&&Math.abs(u0)<142)continue;let v=0;for(const p of PL){const d=dist(p.P,C);if(d<90+p.r+(p.k===8&&!p.old?22:0))v+=p.old?50:1}for(const h of[...(o.keep||[]),...(o.hills||[])])if(dist(h[0],C)<88)v+=4;for(const g of o.roads||[])for(let t=0;t<1;t+=.1){const[e,n]=rel(g[0],g[1]);if(dist(at(g[0],e*t,n*t),C)<84)v+=3}const[s1,u1]=su(bay,C);v-=(s1<-150?.6:0);if(v<m){m=v;pkb=c}}if(pkb){pkb.su=su;for(let i=PL.length;i--;){const p=PL[i];if(!p.old&&dist(p.P,pkb.C)<90+p.r+(p.k===8?22:0))PL.splice(i,1)}}}
  for(let i=PL.length;i--;){const p=PL[i];if(p.old)continue;const[s,u]=su(bay,p.P)""")
r("let bay=null;{const b0=","let bay=null,pkb=null;{const b0=")
r("if(s>-64&&s<112&&Math.abs(u)<50){LK.splice(i,1);break}}}","if(s>-64&&s<112&&Math.abs(u)<50||pkb&&dist(pkb.C,at(a,e*t,n*t))<82){LK.splice(i,1);break}}}if(pkb){const[e,n]=rel(home,pkb.C),l=Math.hypot(e,n),q=B?84:o.R0;LK.push([at(home,e/l*(q-4),n/l*(q-4)),pkb.at(-80,0)])}")
r("const W={bay,sb193:null,","const W={bay,pkb,sb193:null,")
r("return S.h=be193(h,q)}","S.pk=0;const pk=W.pkq;if(pk){const x=q[0]-pk.q[0],y=q[1]-pk.q[1],z=q[2]-pk.q[2],d=Math.sqrt(x*x+y*y+z*z);if(d<102){const k=sm137((101-d)/17);h+=(o.wy+1.7-h)*k;if(d<84)S.kp=1;if(d<81){S.pk=1;S.ps=x*pk.a[0]+y*pk.a[1]+z*pk.a[2];S.pu=x*pk.b[0]+y*pk.b[1]+z*pk.b[2];S.pd=d;S.rd=99}}}return S.h=be193(h,q)}")
r("if(S.be===2)return","if(S.pk){const d=S.pd,a=Math.abs(S.pu),j=vn137(q[0]/2.5,q[1]/2.5+5,q[2]/2.5)>.5;if(d<15||Math.abs(d-27)<3.4||Math.abs(d-62)<2.6||a<4.4&&S.ps<-12||a<2.6&&S.ps>12&&S.ps<24||Math.abs(S.ps)<2.4&&d>15&&d<60)return d<13?(j?'#ffe6f2':'#fff2f8'):j?'#ffe3c2':'#ffedd4';const s=((Math.atan2(S.pu,S.ps)/1.5708+4.5)|0)%4;return[['#a8e39a','#b8ecaa'],['#bfe8d0','#cdf2dc'],['#d6eaa0','#e2f2b4'],['#d8ccf4','#e4daf9']][s][j?0:1]}if(S.be===2)return")
r("sb193:null,probe:","sb193:null,pkq:null,addP(p){const d=(a,b)=>{const u=Q(a),v=Q(b),w=v.map((n,i)=>n-u[i]),l=Math.hypot(...w);return w.map(n=>n/l)};W.pkq={q:Q(p.C),a:d(p.C,p.at(6,0)),b:d(p.C,p.at(0,6))}},probe:")
r("if(H192.p&&H192.p.k!=='cook'){const h=q.sho","if(H192.p&&H192.p.k!=='cook'&&H192.p.k!=='toy'){const h=q.sho")
# the cards at the bottom stay open in every land while you shop
r("if(!vil192()||!TM?.vs?.q191||","if(!vil192()&&H192.p?.k!=='toy'||!TM?.vs?.q191||")
r("if(!p||window.H192.p.k===\"cook\"","if(!p||window.H192.p.k===\"cook\"||window.H192.p.k===\"toy\"")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('park195.js').replace("W.pkc=b;","W.pkc=b;W.addP(b);")+s[i:]
open(sys.argv[2],'w').write(s)
