# Giant dinosaurs that walk through the four big lands. usage: patch190.py in.html out.html (after patch176)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'D190' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
# drawing
r('Object.assign(K75.Nt,Object.fromEntries([...car173.map',rd('gfx190.js')+'Object.assign(K75.Nt,Object.fromEntries([...car173.map')
r('[...car173,hel173,jet173,ridev172,boat174][v.k]()','[...car173,hel173,jet173,ridev172,boat174,...db190][v.k]()')
r('["rk6",()=>boat174()]','["rk6",()=>boat174()],...[0,1,2,3].map(i=>["rkd"+i,()=>st190(i)])')
r('M.set(v.id,z)}let on=V.ri===v;','if(v.k>6)mk190(z,v);M.set(v.id,z)}let on=V.ri===v;')
r('X.veh(z.b,on&&v.B||v);','X.veh(z.b,on&&v.B||v);if(v.k>6){an190(z,v,t);th190(z,V)}')
r('X.ring(v.P,4.9,v.c,0)','X.ring(v.P,v.k>6?7.4:4.9,v.c,0)')
r('if(V.W?.big)orb145(cam,0,V.c.d*1.05+1);return}','if(V.W?.big)orb145(cam,0,V.c.d*1.05+1);look190(V,cam);return}')
# hopping on: a bigger ring, and a little longer, so nobody climbs on by accident
r('on=d<3.5&&Math.abs(mh-v.h)<3;if(d>6)v.lk=0;','K7=RK137[v.k].r,on=d<(K7||3.5)&&Math.abs(mh-v.h)<3;if(d>(K7?K7+3:6))v.lk=0;')
r('v.c+=dt/.85;','v.c+=dt/(K7?1.6:.85);')
r("say87(K.bt?'Party time!':","say87(K.dn?K.n+'! Hold on tight!':K.bt?'Party time!':")
r('W.vk=V.vh.map(v=>v.P);','W.vk=[...V.vh.filter(v=>!D190.on(v)).map(v=>v.P),...D190.trail(W)];')
# the maps
r("dr7(x,src7('rk'+v.k),-8*u,-9*u,16*u)","v.k>6?dr7(x,src7('rkd'+(v.k-7)),-13*u,-15*u+Math.abs(Math.sin(S.t*3.2+v.k))*-1.6*u,26*u):dr7(x,src7('rk'+v.k),-8*u,-9*u,16*u)")
r("  for(const p of[...v.f.filter(p=>p!==me),me]){const a=proj(A137.P(L,p))","  if(!g)D190.map(x,v,L,proj,see,S0,md==='all');\n  for(const p of[...v.f.filter(p=>p!==me),me]){const a=proj(A137.P(L,p))")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('dino190.js')+s[i:]
open(sys.argv[2],'w').write(s)
