# Wiggle Worms on ten times more ice, with the star and three lives. usage: patch200.py in.html out.html (after patch199)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1],encoding='utf8').read()
if 'WM200' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f,encoding='utf8').read()
# ten times the ice: 3.16 times wider and 3.16 times deeper
r('const RX76=21,RZ76=12.5,','const RX76=66.4,RZ76=39.5,')
r('if(V.kd==="worm"){let X=21,Zz=12.5;n([K75.C("#cfe6f5",0,-.6,0,12.9,13.6,1.2)],0,0,0,[X/12.5,1,1]);n([K75.C("#e6f4fb",0,.0,0,12.2,12.2,.06)],0,0,0,[X/12.5,1,1]);','''if(V.kd==="worm"){let X=66.4,Zz=39.5;let rd=(c,y,r0,r1,h)=>[0,1,2,3,4].map(q=>K75.C(c,0,y-q*.03,0,r0,r1,h,[0,q*.0785,0]));n(rd("#cfe6f5",-.6,40.6,41.8,1.2),0,0,0,[X/Zz,1,1]);n(rd("#e6f4fb",0,40.2,40.2,.06),0,0,0,[X/Zz,1,1]);
  /* frozen ponds in soft colors, so you can tell where you are */
  n(Array.from({length:66},(_,k)=>{let i=k%22,a=i*2.4,r=Math.sqrt((i+.6)/22)*.86;return K75.C(["#d4ecdc","#f3dce6","#dfe0f8","#f6ead0","#cfe4f6"][i%5],Math.cos(a)*r*X,.035,Math.sin(a)*r*Zz,3+i*7%5,3+i*7%5,.04,[0,(k/22|0)*.13,0])}));''')
r('Array.from({length:9},(_,i)=>{let a=i*2.1,r=3+(i*37%60)/10,l=5+(i*13%50)/10;return K75.w(i%2?"#d9a58a":"#b8d4ea",Math.cos(a)*r*1.5,.04,Math.sin(a)*r,l,.05,','Array.from({length:60},(_,i)=>{let a=i*2.1,r=3+Math.sqrt(i/60)*33,l=5+(i*13%50)/10;return K75.w(i%2?"#d9a58a":"#b8d4ea",Math.cos(a)*r*1.68,.04,Math.sin(a)*r,l,.05,')
r('n(Array.from({length:58},(_,i)=>{let a=i/58*6.283;return K75.u(["#ff9fb8","#ffe08a","#a8dc9a","#8fc4ff","#d6c2ff"][i%5],Math.cos(a)*(X+.7),.35,Math.sin(a)*(Zz+.7),.72,.7,.72)}))','n(Array.from({length:168},(_,i)=>{let a=i/168*6.283;return K75.u(["#ff9fb8","#ffe08a","#a8dc9a","#8fc4ff","#d6c2ff"][i%5],Math.cos(a)*(X+.9),.45,Math.sin(a)*(Zz+.9),1,.95,1)}))')
r('V.kd==="worm"?760','V.kd==="worm"?1500')
# only what is in the picture is knitted, the star runner is a rainbow, popped worms are away
r('let skin=(p,g)=>{let c=p.col||"#ff9fb8",','let see=(x,z)=>Math.abs(x-c.x)<c.d*.3057*a*1.7+5&&Math.abs(z-c.z)<c.d*.8+5,rb=["#ff5f7a","#ffb02e","#ffe04d","#5fd08a","#5fb4ff","#b48aff"];if(V.su){let s=V.su,m=i("su2","su200",()=>K75.I([K75.at("#ffd23d",0,0,0,1.25)])),k=Math.min(1,s.t*2);m.position.set(s.x,1.9+Math.sin(t*3)*.25+(1-k)*14,s.z);m.rotation.set(0,t*2.2,0);m.scale.setScalar(1+Math.sin(t*6)*.07);K75.D(o.glow,s.x,.15,s.z,8+Math.sin(t*5),1,8,0,0,0,"#ffe04d");for(let j=0;j<5;j++){let z=t*2+j*1.257;K75.D(o.star,s.x+Math.cos(z)*2,1.6+Math.sin(t*3+j)*.6,s.z+Math.sin(z)*2,.6,.6,.6,0,z,0)}}\n  let skin=(p,g)=>{let c=p.col||"#ff9fb8",')
r('let q=p.sg[j],w=1-Math.max(0,(j-N+5)/5)*.45,bl=','let q=p.sg[j];if(!see(q[0],q[2]))continue;let w=1-Math.max(0,(j-N+5)/5)*.45,bl=')
r('j%4===3?"#fff6e6":K[j%2],t*.2+j)}};\n  A.forEach((p,g)=>{if(!p.sg)return;skin(p,g);','p.sw9>0?rb[(j+Math.floor(t*9))%6]:j%4===3?"#fff6e6":K[j%2],t*.2+j)}};\n  A.forEach((p,g)=>{if(!p.sg)return;if(p.dd>0||p.out){let m=s(g);m.o.visible=!1;return}skin(p,g);if(p.sw9>0){K75.D(o.glow,p.x,.3,p.z,8+Math.sin(t*12),1,8,0,0,0,rb[Math.floor(t*9)%6]);for(let U=0;U<5;U++){let z=t*6+U*1.257;K75.D(o.star,p.x+Math.cos(z)*1.5,p.y+1.2+Math.sin(z*2)*.5,p.z+Math.sin(z)*1.5,.7,.7,.7,0,z,0)}}')
r('V.cr.forEach((p,j)=>{skin(p,j);','V.cr.forEach((p,j)=>{if(p.dd>0)return;skin(p,j);if(!see(p.x,p.z))return;')
r('let h=b.c===V.cc,k=Math.min(1,b.t*4);','if(!see(b.x,b.z))continue;let h=b.c===V.cc,k=Math.min(1,b.t*4)*(b.b?1.25:1);')
# friends by code: their own picture
r("{vsurv(q,e,dt,t);continue}","{vsurv(q,e,dt,t);continue}if(g==='vs'&&TM.vs?.kd==='worm'&&!q.nap&&!NZ.on[q.c]){vworm200(q,e,dt,t);continue}")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('worm200.js')+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s)
