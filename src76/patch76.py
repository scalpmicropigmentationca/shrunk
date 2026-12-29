# joins Munch Maze, Wiggle Worms and Noodle Birds to any index.html that already has the src75 games: python3 patch76.py index.html index.html
import re,sys
p=sys.path[0];s=open(sys.argv[1]).read();g=open(p+'/gfx76.js').read();j=open(p+'/game76.js').read()
if 'Q76={}' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
r("function R75(e,t,n,i,s,a){",g+"\nfunction R75(e,t,n,i,s,a){if(N76[e.vs.kd])return R76(e,t,n,i,s,a);")
r("function B75(e,g,t){","function B75(e,g,t){if(N76[e.vs.kd])return B76(e,g,t);")
# planets: helper names of the page they go into, read from the page itself
L=re.search(r'lava:\{c:"#a2502f",l:\(\)=>\[([\w$]+)\(.*?,\.\.\.([\w$]+)\("#ffd3a0",-\.1\),([\w$]+)\("#6a4585",0,1\.5,0,\.72,1\.1\),([\w$]+)\(',s);J,G,K,N=L.groups();C=re.search(r',([\w$]+)\("#ffd9a8",0,1\.26,\.1,\.78,\.84,\.18\)',s)[1];B=re.search(r',([\w$]+)\("#ffffff",\.02,1\.42,\.55,\.15\)',s)[1]
pl='munch:{c:"#b9a88a",s:.8,l:()=>[%(J)s("#a08c6e",.4,-.5,.34,.26,.1),%(J)s("#a08c6e",-.45,.45,.28,.2,.1),%(J)s("#d6c8ac",-.1,-.9,.24,.2,.1),...%(G)s("#fff1dc",-.05),...["#ff5f7a","#ffb02e","#5fd08a","#5fb4ff","#b48aff"].map((c,i)=>%(C)s(c,Math.sin(-.9+i*.45)*1.32,.32+Math.cos(i*1.6)*.1,Math.cos(-.9+i*.45)*1.32,.13,.13,.07,[1.5,0,0])),%(B)s("#c9b6e8",.72,1.4,.2,.34,.31,.34),...[-1,1].flatMap(q=>[%(B)s("#fffaf0",.72+q*.12,1.46,.5,.09,.1,.06),%(B)s("#2a1a2c",.71+q*.12,1.45,.55,.045,.06,.03)])],w:[["kcz6",-.4,1.24,.35,.4,1]]},wigl:{c:"#dcecf6",s:.82,l:()=>[...[[.5,.5],[.12,-.4],[-.35,.6],[-.6,-.3],[.8,-.8]].map(([a,b],i)=>%(J)s(i%%2?"#d9a58a":"#b8d4ea",a,b,.62,.045,.07)),...%(G)s("#8fc4ff",.02),...Array.from({length:9},(_,i)=>%(B)s(["#ff9fb8","#fff6e6","#ffb02e"][i%%3],-1.05+i*.2,1.18+Math.sin(i*.8)*.16-Math.abs(i-3)*.03,.62,.19))],w:[["kcz4",.78,1.12,.6,-.2,1]]},noodl:{c:"#f0b050",s:.86,l:()=>[%(J)s("#e09a3c",.35,-.4,.7,.14,.08),%(J)s("#ffd08a",.05,.5,.8,.13,.08),%(J)s("#e09a3c",-.35,-.2,.8,.14,.08),...%(G)s("#fff1dc",.2),...Array.from({length:6},(_,i)=>%(B)s(i%%3===2?"#fff6e6":i%%2?"#8fe0c0":"#4fc0a0",-.95+i*.27,1.12+Math.sin(i*.6)*.3,.4,.22)),...[-1,1].map(q=>%(B)s("#8fe0c0",.62+q*.42,1.72,.2,.34,.09,.2,[0,0,q*.5]))],w:[["kcz8",.62,1.46,.42,-.1,1]]},'%dict(J=J,G=G,B=B,C=C)
i=L.start();s=s[:i]+pl+s[i:]
r("['fight','Mars','Plushie Versus','vs'],","['fight','Mars','Plushie Versus','vs'],['munch','Ceres','Munch Maze','maze'],")
r("['lava','Io','Floor is Lava','lava'],","['lava','Io','Floor is Lava','lava'],['wigl','Europa','Wiggle Worms','worm'],")
r("['drive','Saturn','Driving','drive'],","['drive','Saturn','Driving','drive'],['noodl','Titan','Noodle Birds','bird'],")
s,n=re.subn(r"sat9=8(?=;)","sat9=SP9.findIndex(q=>q[3]==='home')",s);assert n==3,n
r("k75?SP9.findIndex(q=>q[3]===k75):l?6:4;","SP9.findIndex(q=>q[3]===(k75||(l?'lava':'vs')));")
r("const X75={moon:3,sport:5,drive:6}","const X75={moon:3,sport:5,drive:6,maze:7,worm:8,bird:9}")
r("({moon:setM75,sport:setS75,drive:setD75})[k](S)","Q76[k]?Q76[k].set(S):({moon:setM75,sport:setS75,drive:setD75})[k](S)")
r("(V.kd==='moon'?seatM75:seatD75)(S,p,V.f.length)","Q76[V.kd]?Q76[V.kd].seat(S,p,V.f.length):(V.kd==='moon'?seatM75:seatD75)(S,p,V.f.length)")
r("({moon:tickM75,sport:tickS75,drive:tickD75})[V.kd](S,V,dt)","Q76[V.kd]?Q76[V.kd].tick(S,V,dt):({moon:tickM75,sport:tickS75,drive:tickD75})[V.kd](S,V,dt)")
r("A=V.f;drawBurst(x,w,h);x.save();\n if(V.kd==='moon')","A=V.f;drawBurst(x,w,h);x.save();\n if(Q76[V.kd])Q76[V.kd].hud(x,w,h,S,V,u,A);else if(V.kd==='moon')")
r("const ic75=()=>(","const ic75=()=>Q76[KD75()]?.ic||(")
k="// ======== TUCKED IN: a cozy room"
r(k,j+k)
open(sys.argv[2],'w').write(s)
