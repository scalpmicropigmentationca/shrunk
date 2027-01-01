# Simpler story levels, better cars everywhere, the charged spin. usage: patch141.py in.html out.html (after patch140)
import sys,os,re
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'function hop138(' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
# ---- cars
r("var K137V={};",open(H+'/gfx138.js').read()+"var K137V={};")
i=s.index('i("tx"+j,"taxi",()=>K75.I([');j=s.index(")),b=p.h>0?Math.sin(p.h*20)",i);s=s[:i]+'i("tx"+j,"taxi",()=>tax138()'+s[j+1:]
i=s.index(" m9car:()=>I([");s=s[:i]+" m9car_old:()=>I(["+s[i+len(" m9car:()=>I(["):]
i=s.index(" r_car:()=>I([");s=s[:i]+" r_car_old:()=>I(["+s[i+len(" r_car:()=>I(["):]
r("car:hm.car,","car:()=>mini138(\"#ff3d5a\",0),")
# ---- story rides wear the new cars, the jet and the helicopter
r('s.sk==="dragon"?"draghd":s.sk,a.x','s.sk==="dragon"?"draghd":({donk:"rc0",hauler:"rc1",tandem:"rc2",cape:"rc3",rocket:"rc4"})[s.sk]||s.sk,a.x')
r("dolphin:[[0,1.5,-.3],[0,1.2,3]]","dolphin:[[0,1.5,-.3],[0,1.2,3]]")
for a,b in [("donk:[[-.1,1.9,-.2],[0,2.5,1.7]]","donk:[[-.54,1.05,.45],[.54,1.05,.45]]"),("hauler:[[-1,1.9,1.6],[1,1.9,1.6]]","hauler:[[-.54,1.05,.45],[.54,1.05,.45]]"),("tandem:[[0,1.5,-1.1],[0,1.6,.9]]","tandem:[[-.52,1.05,.42],[.52,1.05,.42]]"),("rocket:[[0,1.7,-.9],[0,1.5,1]]","rocket:[[0,1.3,-1.05],[0,1.38,.15]]"),("cape:[[-1.1,1.4,0],[1.1,1.4,.8]]","cape:[[-.46,1.3,-.5],[.46,1.3,-.5]]")]:r(a,b)
# nothing to lift: a yellow pad you bounce over, never a bar that has to go up
r('I(["donk","pillow","sled"].includes(s.sk)?[','I(!["ship","paper","dolphin","rocket"].includes(s.sk)?[')
r('A=["donk","pillow","sled","rocket","dolphin","paper"].includes(s.sk);','A=!0;')
# a wall to steer around
r('snowr:"w8o5"}[s.ob]||"w8o1"','snowr:"w8o5",wall:"w8o6"}[s.ob]||"w8o1"')
r('w8o5:[d("#ffffff",0,1.1,0,1.15),','w8o6:[T("#ff8a5c",0,1.05,0,2.7,2.1,.9,[0,0,0],.16),T("#fff3d6",0,1.05,.03,2.74,.5,.92,[0,0,0],.08),...[-.8,0,.8].map(x=>T("#ffd23d",x,1.05,.47,.3,.34,.06,[0,0,.6],.03))],w8o5:[d("#ffffff",0,1.1,0,1.15),')
# ---- the walls of the hop course
r('if(t==="rb")return i(I(Array','if(t==="hp7")return i(I([T("#ffd23d",0,-.42,0,e.w,.86,e.d,[0,0,0],.28),...Array.from({length:Math.floor(e.w/2)},(_,u)=>T(u%2?"#ffffff":"#ff8a5c",-e.w/2+1+u*2,-.42,0,.8,.9,e.d+.06,[0,0,0],.2))]),V.toy,e.x,e.y,e.z);if(t==="wl7")return i(I([T("#8f6fd0",0,-1.55,0,e.w,3.1,e.d,[0,0,0],.22),T("#b49af0",0,-.1,0,e.w+.1,.34,e.d+.14,[0,0,0],.14),...[-1,0,1].map(u=>Bt("#fff3d6",u*e.w*.27,-1.5,.5).rotateY(0).translate(0,0,e.d/2-.44)),...Array.from({length:3},(_,u)=>T("#ffd23d",-e.s*(e.w/2-.5-u*.9),-2.5,e.d/2+.03,.5,.16,.08,[0,0,e.s*.8],.04))]),V.toy,e.x,e.y,e.z);if(t==="rb")return i(I(Array')
# ---- rules
r(" bits54(B);wrap53(B);return B}"," bits54(B);hop138(B);wrap53(B);return B}")
k="// ======== TUCKED IN: a cozy room"
src=open(H+'/game138.js').read();a=src.index("// ======== THE CHARGED SPIN")
# ride rules have to be there before the first ride is made
i=s.index("function posR(i){const g=gR();");s=s[:i]+src[:a]+s[i:]
r(k,src[a:]+k)
r("  R137(o,V,t,XX);S137(o,V,t,XX)}}","  R137(o,V,t,XX);S137(o,V,t,XX);L138(V,t,XX)}}")
r(" R137(o,V,t,XX);S137(o,V,t,XX)}"," R137(o,V,t,XX);S137(o,V,t,XX);L138(V,t,XX)}")
r("glowAt:(p,h,s,c)=>{let q=at(p,h);","led:(p,h,s,c)=>{let q=at(p,h);K75.D(o.led,q[0],q[1],q[2],s,s,s,0,0,0,c)},glowAt:(p,h,s,c)=>{let q=at(p,h);")
r("glowAt:(p,h,s,c)=>glow(p[0],h,p[1],s,c),","led:(p,h,s,c)=>K75.D(o.led,p[0],h,p[1],s,s,s,0,0,0,c),glowAt:(p,h,s,c)=>glow(p[0],h,p[1],s,c),")
# nothing to tap for on a ride, so no arrow either
r("if(g.ty==='ride'&&R.b){const k=RT.ride.nx(g,R),i=soloR()?S.me:1-R.dr","if(g.ty==='ride'&&R.b)return null;if(g.ty==='ride'&&R.b){const k=RT.ride.nx(g,R),i=soloR()?S.me:1-R.dr")
open(sys.argv[2],'w').write(s)
