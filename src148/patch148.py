# New places in Snip & Bridge, fortune cookies, new music and sounds. usage: patch148.py in.html out.html (after patch147)
import sys,os,json,re
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'SC148=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
r("var Gd=(e,t,n,i,s)=>{{let z=zk138(t)",open(H+'/gfx148.js').read()+"var Gd=(e,t,n,i,s)=>{{let z=zk138(t)")
# ---- Snip & Bridge
i=s.index('cl=(k,x,q)=>{let m=i(k,"clf103"');j=s.index('K75.D(o.star,x1+1.4,1.5',i);assert j-i<2600
s=s[:i]+'z9=0;set148(o,V,i,t,x0,x1);'+s[j:]
r('else{let T=V.K9;n([K75.w("#5fc0d8",0,-7.6,-2,70,3,16,[0,0,0],.3),K75.u("#8fd49a",-26,-3,-24,16,10,7),K75.u("#7fc98e",25,-3,-25,18,11,7)])}}','}')
r("for(const[c,l]of[['#c93f6f',15],['#ff7fa8',11]])","const y8=[['#c93f6f','#ff7fa8','#ffd0e0'],['#3f86c9','#6fc0ff','#dff4ff'],['#c98a2a','#ffd23d','#fff6c0'],['#5a3fc0','#a98bff','#e4dcff'],['#a82f2f','#ff6a4a','#ffd0a8'],['#1f8f7a','#4fe0b8','#d8fff0']][(V.lv||0)%6];for(const[c,l]of[[y8[0],15],[y8[1],11]])")
r("x.stroke()}x.strokeStyle='#ffd0e0';x.lineWidth=2.5*u;","x.stroke()}x.strokeStyle=y8[2];x.lineWidth=2.5*u;")
# ---- cookies
r("me139(e,t,m);pl145(e,t,m);","me139(e,t,m);pl145(e,t,m);ck148(e,t,m);")
r(' bg139(V,t,X,L);if(!m&&!V.ri)',' bg139(V,t,X,L);if(!m&&!V.ri)(V.ck148||[]).forEach((g,j)=>{let z=X.item("ck8"+j,"zck148",()=>K75.I(cok148()),g.P,.55+Math.sin(t*2.4+j)*.14,1.25);z.rotateY(t*1.1);z.visible=!0;X.glowAt(g.P,H(g.P)+1,4.6,"#ffd27a")});if(!m&&!V.ri)')
# ---- music and sounds: new files beside the old ones (archived: music/*.mp3 without p-, kidmade-fx.mp3)
L=json.load(open(H+'/make/len.json'));m=re.search(r'ML100=\{[^}]*\}',s);s=s[:m.start()]+'ML100='+json.dumps(L,separators=(',',':'))+s[m.end():]
r("fetch('music/'+k+'.mp3')","fetch('music/p-'+k+'.mp3')");r("kidmade-fx.mp3')","kidmade-fx2.mp3')")
i=s.rindex('}\n</script></body></html>');s=s[:i]+open(H+'/game148.js').read()+s[i:]
open(sys.argv[2],'w').write(s)
