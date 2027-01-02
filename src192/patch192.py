# Pirate ship, mask shop, flower shop, living off grid. usage: patch192.py in.html out.html (after patch191)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'S192' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r('Object.assign(K75.Nt,{hq9:()=>qh191(1)',rd('gfx192.js')+'''window.FL192=FL192;Object.assign(K75.Nt,{...Object.fromEntries(Object.keys(WG192).map(k=>["wg"+k,()=>K75.I(WG192[k]()).rotateY(-.25).scale(1.5,1.5,1.5).translate(0,k.slice(0,2)==="cr"?.35:.95,0)])),...Object.fromEntries(Object.keys(GT192).map(k=>["gt"+k,()=>K75.I(GT192[k]()).rotateX(.25).scale(1.6,1.6,1.6).translate(0,.1,0)])),...Object.fromEntries(["sol","bar","gar","pot","fir"].map(k=>["bk192"+k,()=>K75.I([...BB191[k](),...(k==="fir"?[K75.$("#ff7a2e",0,.9,0,.45,1.3),K75.$("#ffe04d",0,.7,.15,.25,.8)]:[])]).rotateY(.6).rotateX(.35).scale(.9,.9,.9).translate(0,.1,0)])),...Object.fromEntries(FL192.map(([k])=>["fl192"+k,()=>K75.I(BB191[k]()).rotateY(.3).rotateX(.2).scale(1,1,1)]))});
Object.assign(K75.Nt,{hq9:()=>qh191(1)''')
r('S191(o,V,t,X);S163','S191(o,V,t,X);S192(o,V,t,X);S163')
r('ridev172,boat174,...db190]','rid192,boat174,...db190]')
r('["rk5",ridev172]','["rk5",rid192]')
r('if(v.k===5){z.b.scale.setScalar(','if(v.k===5){if(!window.CAN192&&!window.BUS172){z.b.translateZ(on&&window.shpz192?window.shpz192(v):0);z.b.position.y+=Math.sin(t*1.6)*.12;z.b.rotateZ(Math.sin(t*1.1)*.035);z.b.rotateX(Math.sin(t*.9)*.025)}z.b.scale.setScalar(')
r("say87(BUS172?'Pick a town, then jump!':'Turn the cannon, then boom!')","say87(BUS172?'Pick a town, then jump!':window.CAN192?'Turn the cannon, then boom!':'Here comes our pirate ship!')")
r("'Turn it with the stick. Tap: BOOM!'","window.CAN192?'Turn it with the stick. Tap: BOOM!':'Turn the ship. Tap: BOOM!'")
r("KB9.map(([k,c],i)=>{const b","KB9.map(([k,c,ic,ok],i)=>{if(ok&&!ok())return null;const b")
r("b.append(cvs191('bk9'+i))","b.append(cvs191(ic||'bk9'+(i-K0192)))")
r("return b}))}\n// doors and windows","return b}).filter(Boolean))}\nconst K0192=5;\n// doors and windows")
r("b.k,b.c,b.r]);keep()}","b.k,b.c,b.r,b.e||0]);keep()}")
r(".map(([x,z,y,k,c,r])=>({x,z,y,k,c,r}))",".map(([x,z,y,k,c,r,e])=>({x,z,y,k,c,r,e:e||0}))")
r("BL9.put(V,g,d.k,d.c,d.r)}BL9.save(V);return}","BL9.put(V,g,d.k,d.c,d.r)}const nb=V.q191.blk.at(-1);if(nb&&d.b.e&&nb!==d.b&&nb.k===d.k)nb.e=d.b.e;BL9.save(V);return}")
r("&&BM137.o.hidden&&wm143.hidden,","&&BM137.o.hidden&&wm143.hidden&&!document.body.classList.contains('sp192'),")
r('look190(V,cam);return}','if(!shop192c(V,cam))look190(V,cam);return}')
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('home192.js')+s[i:]
open(sys.argv[2],'w').write(s)
