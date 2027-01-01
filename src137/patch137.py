# The big land and the map. usage: patch137.py in.html out.html (after patch136)
import sys,os,re,math
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'function mk137(' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
RB=640
def cv(x):return repr(round(math.cos(math.acos(x)*64/RB),8))
def seg(a,b):
    i=s.index(a);return i,s.index(b,i+len(a))
# ======== 1. the round planet of Team Work, ten times as wide (a hundred times the land)
r("const R0108=64,","const R0108=%d,"%RB)
i,j=seg("W108=(()=>{","})(),\n DN108=")
s=s[:i]+open(H+'/globe137.js').read().strip()+s[j:]
# every "how near is that" in the old code was a cosine on the small ball
i,j=seg("DN108=['north'","{const c=document.createElement('style');c.textContent='body.gl108 #sw79");g=s[i:j];n=0
def sub(m):
    global n;n+=1;return m.group(1)+cv(float(m.group(2)))
g=re.sub(r"(v108\.dot\((?:b\.n,p\.n|q\.n,p\.n|q\.n,b\.n|p\.n,q\.n|n,q\.n|q\[0\],n|o\[0\],p|b\.n,c\.n)\)[<>])(\.\d+)",sub,g)
assert g.count("if(q<.9965)continue")==1;g=g.replace("if(q<.9965)continue","if(q<%s)continue"%cv(.9965))
print('near tests',n);assert n==6,n
s=s[:i]+g+s[j:]
i,j=seg("function B108(e,g,t){","function R75(e,t,n,i,s,a){");g=s[i:j]
a0=g.index(" ball(256,128,W.H,");a1=g.index(" let Y=new V3(0,1,0),put=");g=g[:a0]+g[a1:]
V=repr(round(math.cos(128/RB),6))
g=g.replace("s=1,vis=.45)","s=1,vis=%s)"%V);g,k=re.subn(r",(\d(?:\.\d+)?),\.[23]\)",lambda m:",%s,%s)"%(m.group(1),V),g);print('houses',k)
for a,b in [(".62",105),(".82",50),(".86",46),(".84",52),(".6",105),(".74",62),(".3",150)]:
    c=repr(round(math.cos(b/RB),6));g,k=re.subn(r"(see\((?:q|b)\.n,)%s\)"%re.escape(a),lambda m:m.group(1)+c+")",g);assert k,a
g=g.replace("gv8.dot(p.n,q.n)>.9998","gv8.dot(p.n,q.n)>"+cv(.9998))
assert g.count("gv8.dot(n,cn)<.5")==1;g=g.replace("gv8.dot(n,cn)<.5","gv8.dot(n,cn)<"+V)
assert g.count("gv8.dot(n,cn)>.1)")==1;g=g.replace("gv8.dot(n,cn)>.1)","gv8.dot(n,cn)>%r)"%round(math.cos(220/RB),6))
# the new land is drawn here
k=" A.forEach((p,g)=>{let hop=p.wet";assert g.count(k)==1
g=g.replace(k,""" {let L=T137(G,W);if(L){let cut=(n,k)=>gv8.dot(n,cn)>Math.cos(k/gR8),CF=new Map,co=k=>{let v=CF.get(k);if(v==null)CF.set(k,v=Math.cos(k/gR8));return v};
  let XX={G,far:V.fl||V.ri?104:96,tile:p=>gv8.dot(p,F.b)*R<d+28,see:(q,k)=>gv8.dot(q.n,cn)>co(k)&&gv8.dot(q.n,F.b)*R<d+2,hide:q=>{let p=at(q.n,0);return p[2]>1.5&&Math.abs(p[0])<3.4?0:1},near:q=>A.some(p=>gv8.dot(p.n,q.n)>"""+cv(.9998)+"""),dist:p=>gv8.d(p,cn),ahead:p=>gv8.dot(p,F.b)*R<d+14,
   put:(I,q,s,c,w,k,y=0,up)=>{if(!up){PL(I,q,s,c,0,s*k);return}if(I.count>=I.mx)return;let D=I.d76,p=at(q.n,q.h+y);D.position.set(p[0],p[1],p[2]);D.rotation.set(P/2,0,t*1.4+q.r);D.scale.setScalar(s);D.updateMatrix();I.setMatrixAt(I.count,D.matrix);I.setColorAt(I.count,I.c76.set(c));I.count++},
   stand:(m,n,s)=>{let h=gH8(n)-.1;m.position.set(n[0]*(R+h),n[1]*(R+h),n[2]*(R+h));m.quaternion.copy(q108(n,Math.PI,Q4,M4));m.scale.setScalar(s)},
   item:(n,k,g,p,y,s)=>{let q=at(p,gH8(p)+y),m=i(n,n+k,g),S=[0,1,2].map(j=>-gv8.N(p)[j]);m.visible=!0;m.position.set(q[0],q[1],q[2]);m.rotation.set(0,Math.atan2(gv8.dot(S,F.r),gv8.dot(S,F.b)),0);tilt(m,p);m.scale.setScalar(s);return m},
   glow:(p,y,s,c)=>{let q=at(p,gH8(p)+y);K75.D(o.glow,q[0],q[1],q[2],s,1,s,P/2,0,0,c)},glowAt:(p,h,s,c)=>{let q=at(p,h);K75.D(o.glow,q[0],q[1],q[2],s,1,s,P/2,0,0,c)},
   lift:(m,p,h)=>{let q=at(p,h);m.position.set(q[0],q[1],q[2])},ball:(I,p,x,h,z,s,c)=>{let q=at(p,h);put76(I,q[0]+x,q[1],q[2]+z,s,c)},
   veh:(m,v)=>{let q=at(v.P,v.h);m.position.set(q[0],q[1],q[2]);m.rotation.set(-v.pi,Math.atan2(gv8.dot(v.f,F.r),gv8.dot(v.f,F.b)),v.ro,"YXZ");tilt(m,v.P)},
   fire:(v,s,z,y,k)=>{let r=gv8.x(v.f,v.P);for(let j=0;j<4;j++){let d=z-j*.75*k,w=(1-j*.2)*(.95+Math.sin(t*40+j)*.2)*k*2.1,q=at(gv8.go(gv8.go(v.P,v.f,d),r,s),v.h+y+v.pi*d);K75.D(o.glow,q[0],q[1],q[2],w,1,w,P/2,0,0,j?"#ff9a3d":"#fff0b0")}},
   ring:(p,r,f,g)=>{let m=prop("rg136",p,gH8(p)+.15,null,r/4.1*(1+Math.sin(t*3)*.03),"rg7"+(XX.n=(XX.n||0)+1));m.castShadow=!1;let q=at(p,gH8(p)+.25);K75.D(o.glow,q[0],q[1],q[2],r*2.1+f*4,1,r*2.1+f*4,0,0,0,"#ffe08a");if(g){let a=prop("ar7",p,gH8(p)+3.9+Math.abs(Math.sin(t*4))*.8,null,1,"ar7"+XX.n,()=>K75.I([K75.$("#ffd23d",0,0,0,.95,1.3,[P,0,0]),K75.C("#ffd23d",0,1.1,0,.36,.36,1.1)]));a.rotateY(t*2)}}};
  R137(o,V,t,XX);S137(o,V,t,XX)}}
"""+k)
k=" o.l.position.set(-9,22+hh,8)";assert g.count(k)==1;g=g.replace(k,' cam137(V,(n,h)=>gQ8.at(F,n,h),cam);'+k)
s=s[:i]+open(H+'/gfx137.js').read()+open(H+'/rides_gfx137.js').read()+g+s[j:]
# run into the new trees and houses, pick up the new buttons, farther steps for the balloon
r("for(const[c,r]of W.so){const q=v108.dot(p.n,c);","for(const[c,r]of[...W.so,...W.big.near(p.n)]){const q=v108.dot(p.n,c);")
r("   if(p!==V.pal&&!bt20(p.c))for(const b of V.bs)if(","   if(p!==V.pal&&!bt20(p.c)&&!V.fl)for(const b of W.big.objs(p.n,'C'))if(!b.off&&v108.d(b.n,p.n)<1.4&&Math.abs(b.h-p.h)<2.4){b.off=1;p.sr=(p.sr||0)+1;S.stars++;note(NOTES[p.sr%8],.12,.045);this.puff(V,b.n,b.h+.8,8,1)}\n   if(p!==V.pal&&!bt20(p.c))for(const b of V.bs)if(")
r("W108.so.every(q=>v108.dot(q[0],n)","W108.big.near(n,6).every(q=>v108.d(q[0],n)>q[1]+3)&&W108.so.every(q=>v108.dot(q[0],n)")
assert s.count("q*11*m*low")==1;s=s.replace("q*11*m*low","q*24*m*low");r("Math.min(11,l*1.6+.3)","Math.min(20,l*1.6+.3)")
r("v108.d(V.sn==='sq'?W108.O:W108.S[V.sn]||W108.O,b.n)>17","v108.d(V.sn==='sq'?W108.O:W108.S[V.sn]||W108.O,b.n)>24")
r("V.wt>24&&!V.h8","V.wt>38&&!V.h8")
# the compass moved to the rim of the round map
i=s.index("  // the compass turns with you: the way you look is always up");j=s.index("  for(const b of V.bl||[])if(b.c>0)",i);s=s[:i]+s[j:]
r("cam.lookAt(c.x,c.y+.4,c.z);","cam.lookAt(c.x,c.y+.4,c.z);cam137(V,(p,h)=>[p[0],h,p[1]],cam);")
r("cam.lookAt(c.x,c.y+1.1+lf*.06,c.z-3.4);","cam.lookAt(c.x,c.y+1.1+lf*.06,c.z-3.4);cam137(V,(p,h)=>[p[0],h,p[1]],cam);")
# rings and movies instead of the five old jobs, and rides
r("  const was=V.fl;if(was)B136.fly(S,V,all,me,dt,F0);else for(const p of all){","  const was=V.fl||V.ri||V.mv;if(V.mv)MV137.tick(S,V,all,dt);else if(V.ri)RI137.tick(S,V,V.W.big,all,dt);else if(was)B136.fly(S,V,all,me,dt,F0);else for(const p of all){")
r("B136.wait(S,V,all,me,dt);","V.m137?.rg||V.m137?.rv?0:B136.wait(S,V,all,me,dt);")
r("  if(go&&!V.fl){W.S.forEach((s,i)=>","  if(go&&V.ri&&l<11&&RK137[V.ri.k].t==='car'&&V.ri.t>1.5)RI137.out(S,V,W.big,all);\n  if(go&&!V.fl&&!V.ri){W.S.forEach((s,i)=>")
r("go=!V.tk&&!V.pop&&!V.pty;V.be=be;","go=!V.tk&&!V.pop&&!V.pty&&!V.mv;V.be=be;")
r("this.start(S,V,V.rt[V.q])}else{V.pty=13;","this.start(S,V,V.rt[V.q])}else if(!V.bs7){V.bs7=1;const O=W.O;MV137.go(S,V,W.big,(e,o)=>off108(O,e,o+2.5),0,null,1)}else{V.bs7=0;V.pty=13;")
i=s.index(" start(S,V,i){const n=W108.S[i],k=SN108[i][1],big=!yR();")
s=s[:i]+" start(S,V,i){const n=W108.S[i],c=sf108(n,0,-2);V.tk={k:'ring',i,n,t:0,p:0,c};V.trl=null;this.say(V,`${SN108[i][0]}! Stand in the gold ring.`)},\n // the old jobs for two, archived\n start108(S,V,i){"+s[i+len(" start(S,V,i){"):]
r(" job(S,V,T,all,me,dt){T.t+=dt;"," job(S,V,T,all,me,dt){T.t+=dt;if(T.k==='ring'){if(V.mv)return;const n=all.filter(p=>v108.d(p.n,T.c)<3).length;if(v108.d(me.n,T.c)<3){const o=T.p;T.p+=dt*(.7+.2*Math.min(4,n));if((o*5|0)<(T.p*5|0))note(440+T.p*330,.08,.04,'triangle');if(T.p>=1)MV137.go(S,V,V.W.big,(e,o)=>sf108(T.n,e,o+6),T.i,()=>this.done(S,V))}else T.p=Math.max(0,T.p-dt*2);if(T.t>9&&T.p===0){T.t=3;this.say(V,'Stand in the gold ring!')}return}")
r("  {const L=A.filter(p=>p===me||!bt20(p.c)&&!NZ.on[p.c]),k=c.go?","  if(!V.mv){const L=A.filter(p=>p===me||!bt20(p.c)&&!NZ.on[p.c]),k=c.go?")
r("this.say(V,'You did it together!')}","this.say(V,'The light is back!')}")
r("(V.fl?8.5:0))-c.d)","(V.fl?8.5:0)+(V.ri?(RK137[V.ri.k].t==='car'?4.5:9)+V.ri.sp*.16:0))-c.d)")
r("(V.fl?1:0)-(c.by||0)","(V.fl?1:V.ri?RK137[V.ri.k].t==='car'?.12:.5:0)-(c.by||0)")
# ======== 2. the flat worlds: no more edge
r("const e=clamp((r-53)/11,0,1);return h+(-3.6-h)*e*e*(3-2*e)}","return rim137('roam',x,z,r,h)}")
r("Math.hypot(x,z)>51?'sea'","Math.hypot(x,z)>51?(Math.hypot(x,z)>530?'sea':'far')")
r("if(h<.25||r>50.5)g=","if(h<.25)g=")
r("if(e>67){p.x*=67/e;p.z*=67/e}","if(e>545){p.x*=545/e;p.z*=545/e}")
r("gh101=(R0,R1,f)=>(x,z)=>{const r=Math.hypot(x,z),e=clamp((r-R0)/(R1-R0),0,1);const h=f(x,z,r);return h+(-3.6-h)*e*e*(3-2*e)}","gh101=(k,f)=>(x,z)=>{const r=Math.hypot(x,z);return rim137(k,x,z,r,f(x,z,r))}")
r("gh101(44,56,bump)","gh101('ville',bump)");r("gh101(92,104,","gh101('woods',")
r("return{H,wy:-.5,R:50,","return{H,wy:-.5,R:462,");r("wy:-.45,R:96,","wy:-.45,R:932,")
# the cave under the forest moves out of the way of the new land
r("const cx9=p.x>200?300:0","const cx9=p.x>1500?3000:0");r("p.x=300+(p.x-300)*18.6/e","p.x=3000+(p.x-3000)*18.6/e")
r("H:(x,z)=>x>200?1:H(x,z)","H:(x,z)=>x>1500?1:H(x,z)");r("bi110=(x,z)=>x>200?'cave'","bi110=(x,z)=>x>1500?'cave'")
exec(open(H+'/cave137.py').read())
# ground: squares instead of one sheet
r("W=V.W,H=W.H,n=(l,x=0,y=0,z=0,s=1,r=0)=>t(K75.I(l),K75.O.toy,x,y,z,s,r),C=new K75.O.toy.color.constructor(),N=108,S=140,","W=V.W,H=W.H,n=(l,x=0,y=0,z=0,s=1,r=0)=>t(K75.I(l),K75.O.toy,x,y,z,s,r),C=new K75.O.toy.color.constructor(),N=1,S=1,")
r("let gm=t(G,K75.O.toy,0,0,0);","let gm=t(G,K75.O.toy,0,-60,0);")
r("g.userData.w84=wm;","wm.visible=!1;")
r("S=(W.R+8)*2,N=Math.min(128,Math.round(S)),","S=1,N=1,");r("t(G,K75.O.toy,0,0,0);\n let w0=","t(G,K75.O.toy,0,-60,0);\n let w0=");r("wm.castShadow=!1;g.userData.w1=wm;","wm.visible=!1;")
r(" for(let q of W.T){if(!see(q,20,66,15))continue;let r="," F137(o,V,t,(q,k)=>{let dx=Math.abs(q.x-c.x),dz=c.z-q.z;return dz>-13&&dz<k&&dx<(k>60?20:17)+Math.max(0,dz)*.75},78,i,(x,y,z,s,l)=>K75.D(o.glow,x,y,z,s,1,s,P/2,0,0,l),A,cam,q=>q.z>c.z+2&&Math.abs(q.x-c.x)<5.5?0:1);\n for(let q of W.T){if(!see(q,20,66,15))continue;let r=")
r(" for(let q of W.T){if(q.g||!see(q,far))continue;/*"," if(!V.x9?.cave&&!(c.x>1500))F137(o,V,t,see,far,i,(x,y,z,s,l)=>gl(x,y,z,s,l),A,cam,q=>{let u=((q.x-X)*bx+(q.z-Z)*bz)/bl;return u>-.1&&u<.96&&Math.hypot(q.x-X-bx*u,q.z-Z-bz*u)<2.4?.2:1});\n for(let q of W.T){if(q.g||!see(q,far))continue;/*")
# legs: bump into the new things
r("for(const[x,z,r]of W84.so){","for(const[x,z,r]of[...W84.so,...big137('roam').near([p.x,p.z])]){")
r("if(!cl)for(const q of W.so){","if(!cl)for(const q of W.big&&p.x<1500?[...W.so,...W.big.near([p.x,p.z])]:W.so){")
r("for(const b of V.bs)if(!b.off&&Math.abs(b.x-p.x)<1.5&&","if(!bt20(p.c))for(const b of V.W.big?.objs([p.x,p.z],'C')||[])if(!b.off&&Math.hypot(b.x-p.x,b.z-p.z)<1.35&&Math.abs(b.y-p.y)<2.5){b.off=1;p.sr=(p.sr||0)+1;S.stars++;note(NOTES[p.sr%8],.12,.045);tPuff(b.x,b.y+.8,b.z,9,1)}\n   for(const b of V.bs)if(!b.off&&Math.abs(b.x-p.x)<1.5&&")
r("const g=Math.max(gnd101(W,p),W.wy!=null?W.wy-.95:-99);","if(hu&&W.big&&p.x<1500)for(const b of W.big.objs([p.x,p.z],'C'))if(!b.off&&Math.hypot(b.x-p.x,b.z-p.z)<1.4&&Math.abs(b.y-p.y)<2.5){b.off=1;S.stars++;fx100('coin',.45);tPuff(b.x,b.y+.8,b.z,7,1)}\n const g=Math.max(gnd101(W,p),W.wy!=null?W.wy-.95:-99);")
# the new trees and stones can be chopped too, and come back in the morning
r("for(const q of[...WW1.T,...WW1.K])if(!q.g){const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<m){m=d;t=q}}","const n7=WW1.big&&p.x<1500?WW1.big.objs([p.x,p.z],'T'):[];for(const q of[...WW1.T,...WW1.K,...n7,...(n7.length?WW1.big.objs([p.x,p.z],'K'):[])])if(!q.g){const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<m){m=d;t=q}}")
r("const tr=WW1.T.includes(t);","const tr=WW1.T.includes(t)||n7.includes(t);")
r("for(const t of[...W.T,...W.K])if(t.wb>0)t.wb-=dt;","for(const t of[...W.T,...W.K])if(t.wb>0)t.wb-=dt;if(W.big)for(const k of['T','K'])for(const t of W.big.objs([L.x,L.z],k,10))if(t.wb>0)t.wb-=dt;")
r("this.say(V,'Good morning! You lasted night '+n+'.');","WW1.big?.tiles.forEach(t=>{for(const k of['T','K'])for(const q of t.o[k]){q.g=0;q.hp=3;q.so[4]=0}});this.say(V,'Good morning! You lasted night '+n+'.');")
# far from camp when it gets dark? Say how to get home
r("if(n%3===0)V.kg=8}","if(n%3===0)V.kg=8;if(Math.hypot(V.L1?.x||0,V.L1?.z||0)>70&&!(V.L1.x>1500))setTimeout(()=>{if(TM===S){tell101('xAfla','Open the map and tap Camp');say87('Night is here! Open the map and tap the camp to fly home.')}},2600)}") if s.count("if(n%3===0)V.kg=8}")==1 else r("if(n%3===0)V.kg=8","if(n%3===0)V.kg=8;if(Math.hypot(V.L1?.x||0,V.L1?.z||0)>70&&!(V.L1.x>1500))setTimeout(()=>{if(TM===S){tell101('xAfla','Open the map and tap Camp');say87('Night is here! Open the map and tap the camp to fly home.')}},2600)")
# the mist in the forest still wants Tilly's wish when you walk, but a ride goes over it, and from outside you may come in
r("const b=bi110(p.x,p.z);if(op110(D,b))break;","const b=bi110(p.x,p.z);if(Math.hypot(p.x,p.z)>93)p.o7=1;else if(!b)p.o7=0;if(p.o7||op110(D,b))break;")
# ======== 3. the code itself
r("// ======== HAUMEA: WANDER",open(H+'/world137.js').read()+"// ======== HAUMEA: WANDER")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game137.js').read()+open(H+'/movie137.js').read()+open(H+'/ride137.js').read()+k)
r("'globe','woods'].includes(TM.vs?.kd)))","'globe','woods','roam','ville'].includes(TM.vs?.kd)))")
r("body.gl108 #sw79{top:112px!important}","body.gl108 #nil{top:0}");r("body.fo110 #dash #sw79{top:126px!important}","")
# ======== 4. the notebook, the grown-ups page, the certificates
r("ST104={","ST104={map:1,map2:1,")
r("PT104=[","PT104=[\n {k:'map',t:0,n:'Following a map',g:'globe',w:'Team Work, Wander, Adventure Village and Forest Nights',h:'Draw a map of one room together and mark an X. Hide a toy there and let your child find it with the map.'},\n {k:'map2',t:1,n:'Reading a map with a grid (D3)',g:'globe',w:'Team Work, Wander, Adventure Village and Forest Nights',h:'Look at a paper map or a mall map with letters and numbers. Ask: what is in square C2?'},")
r("dir1:['Compass Directions',","map0:['Following a Map','can follow a map to find a place'],map1:['Reading a Map Grid','can find a square on a map with a letter and a number'],dir1:['Compass Directions',")
open(sys.argv[2],'w').write(s)
