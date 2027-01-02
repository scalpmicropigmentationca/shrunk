# The ship on the water with its cannon, and a beach with toys. usage: patch193.py in.html out.html (after patch192)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'S193' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
# drawing
r('window.FL192=FL192;',rd('gfx193.js')+'Object.assign(K75.Nt,Object.fromEntries(["buc","she","sta","coi","bon","umb"].map(k=>["bc"+k,()=>K75.I(PL193[k]()).rotateY(.3).rotateX(.2).scale(k==="umb"?.55:1.6,k==="umb"?.55:1.6,k==="umb"?.55:1.6).translate(0,.1,0)])));window.FL192=FL192;')
r('S192(o,V,t,X);S163','S192(o,V,t,X);S193(o,V,t,X);S163')
r('window.CAN192?ridev172():shp192()','window.CAN192?ridev172():shp193()')
r('z.b.scale.setScalar(window.BUS172?on?1.7:window.CLD169?1:.5:on?v.cs||.74:.45)','z.b.scale.setScalar(window.BUS172?on?1.7:window.CLD169?1:.5:on?v.cs||.74:v.sea?.72:.45)')
r('X.ring(v.P,v.k>6?7.4:4.9,v.c,0)','X.ring(v.bp||v.P,v.k>6?7.4:4.9,v.c,0)')
r('!v.lk&&d<26){','!v.lk&&d<(v.bp?34:26)){')
# hop on from the sand
r('const d=W.dist(v.P,P),K7=RK137[v.k].r','const d=W.dist(v.bp||v.P,P),K7=RK137[v.k].r')
# the land: a beach is a slope of sand into the sea
r("S={h:0,rd:99,pl:99,kp:0},out=q=>{","S={h:0,rd:99,pl:99,kp:0,be:0},be193=(h,q)=>{S.be=0;const b=W.sb193;if(!b)return h;const x=q[0]-b.q[0],y=q[1]-b.q[1],z=q[2]-b.q[2];if(x*x+y*y+z*z>4200)return h;const s=x*b.a[0]+y*b.a[1]+z*b.a[2],u=Math.abs(x*b.b[0]+y*b.b[1]+z*b.b[2]),hw=s>2?34:21+Math.max(0,s+4)*1.6,k=sm137((hw+9-u)/9)*sm137((s+27)/9)*sm137((52-s)/12);if(k<=0)return h;const t=s<0?o.wy+.32+Math.min(1.35,-s*.085):Math.max(o.wy-3,o.wy+.32-s*.36);if(k>.5&&s>-19)S.be=1;if(k>.4)S.kp=1;return h+(t-h)*k},out=q=>{")
r("if(i.t!==3)h=.55+(h-.55)*sm137((d-i.r)/9)}return S.h=h}","if(i.t!==3)h=.55+(h-.55)*sm137((d-i.r)/9)}return S.h=be193(h,q)}")
r("if(S.rd<1.35)return'#ecd2a0';","if(S.be)return h<o.wy-1.6?'#d8c69a':vn137(q[0]/3,q[1]/3+5,q[2]/3)>.5?'#f8e6b8':'#f3dca6';if(S.rd<1.35)return'#ecd2a0';")
r("const W={o,ball:B,PL,LK,pal,","const W={sb193:null,probe:P=>{const h=out(Q(P));return{h,rd:S.rd,pl:S.pl}},addB({C,at:f}){const d=(a,b)=>{const p=Q(a),q=Q(b),v=q.map((n,i)=>n-p[i]),l=Math.hypot(...v);return v.map(n=>n/l)};W.sb193={q:Q(C),a:d(C,f(6,0)),b:d(C,f(0,6))};tiles.clear();W.lp=null},o,ball:B,PL,LK,pal,")
# the purple mist of Forest Nights only stands where it closes the old woods, not out over the sea
r('F=(x,z)=>{if(Math.hypot(x-c.x,z-c.z)<46','F=(x,z)=>{if(Math.hypot(x,z)<93&&Math.hypot(x-c.x,z-c.z)<46')
# nobody below deck: into the cannon
r("say87('Everybody below!')","say87('Everybody in the cannon!')")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('beach193.js')+s[i:]
open(sys.argv[2],'w').write(s)
