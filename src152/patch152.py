# Munch Maze is a hedge garden on real ground, seen low, the camera walks with you. usage: patch152.py in.html out.html (after patch148)
import sys
s=open(sys.argv[1]).read()
if 'hg152' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
r('maze:["#4a3a86","#5a4a9c"]','maze:["#8fd0f5","#c8ecfb"]')
r('flat("#5a4a9c",0,-1.1,0,w*C+3,1.4,h*C+3,.6);flat("#f4e6cf",0,-.42,0,w*C,.4,h*C,.18);','''flat("#86d184",0,-.95,-20,240,1,170,.1);flat("#f0d8a8",0,-.42,0,w*C,.4,h*C,.18);let hg152=[["#4fa860","#ff9fb8"],["#3f9a86","#8fc4ff"],["#7fae3f","#ffd23d"]][V.lv%3];cs=hg152[0];hi=mix76(cs,.2);''')
r('K75.w(cs,cx,.36,cz,W,1.15,D,[0,0,0],.45),K75.w(hi,cx,.93,cz,Math.max(.4,W-.6),.12,Math.max(.4,D-.6),[0,0,0],.05))};','''K75.w(cs,cx,.36,cz,W,1.2,D,[0,0,0],.45));let m=Math.max(1,Math.round(Math.max(W,D)/.95));for(let j=0;j<m;j++){let f=m>1?j/(m-1)-.5:0,x=cx+(W>D?f*(W-1):0),z=cz+(D>=W?f*(D-1):0),b=Math.sin(x*7+z*3);L.push(K75.u(b>0?hi:cs,x,.95+b*.07,z,.62,.42,.62));if(j%3===1)L.push(K75.u(hg152[1],x+.22,1.34+b*.07,z+.2,.17,.12,.17),K75.u("#fff6d8",x+.22,1.44+b*.07,z+.2,.07))}};''')
i=s.index('let s=sky75(new K75.le(160,100),"#2c2460"');j=s.index('return}\n if(V.kd==="worm")',i)
s=s[:i]+'''let s=sky75(new K75.le(420,130),"#7fc8f0","#bfe8f8","#fff2d8",0);s.position.set(0,22,-92);g.add(s);
  let T=[];for(let i=0;i<84;i++){let a=i*2.4,q=(i*37%64)/2,x=Math.cos(a)*(23+q),z=Math.sin(a)*(14.5+q*.8);if(Math.abs(x)<w*C/2+3&&Math.abs(z)<h*C/2+2.6||z>30)continue;let k=1+(i*29%10)/14;z<9&&i%3?T.push(K75.C("#a87450",x,1.2*k,z,.34*k,.48*k,3*k),K75.u(["#5fb870","#7fcc80","#4fa860"][i%3],x,3.9*k,z,2*k,1.9*k,2*k),K75.u("#9ade94",x+.8*k,4.9*k,z+.5*k,1.05*k)):T.push(K75.u("#6cc274",x,.1,z,1.7*k,1.2*k,1.5*k),K75.u("#ff9fc4",x+.5,1.1*k,z+.9,.26),K75.u("#ffe08a",x-.5,1*k,z+1,.24))}
  n(T);n([K75.u("#9fdc98",-60,-14,-78,46,26,16),K75.u("#8fd28c",20,-16,-82,56,28,16),K75.u("#a8e29f",78,-13,-76,38,25,16),...[[-34,26],[8,32],[44,25]].flatMap(([x,y])=>[K75.u("#ffffff",x,y,-74,6,2.6,2),K75.u("#ffffff",x+4.4,y-.6,-74,3.6,1.9,2),K75.u("#ffffff",x-4.6,y-.5,-74,3.8,2,2)])]);'''+s[j:]
r('cam.position.set(X+Math.sin(t*.13)*.4,d*.9,d*.44+zz);cam.lookAt(X,0,zz);o.l.position.set(-9,20,9);','''let w152=one&&A[e.me||0];if(w152&&w152.cx!=null){let q=V.c152||(V.c152={x:0,z:0}),D=Math.max(25,17/(.6115*a)),hx=Math.max(0,20-D*.6115*a*.5),c=(v,m)=>Math.max(-m,Math.min(m,v));q.x+=(c(w152.x,hx)-q.x)*.07;q.z+=(c(w152.z,7)*.7-q.z)*.07;cam.position.set(q.x,D*.68,D*.73+q.z);cam.lookAt(q.x,0,q.z-.6);let f=o.s.fog;if(f){f.near=D+30;f.far=D+130}}else{cam.position.set(X+Math.sin(t*.13)*.4,d*.9,d*.44+zz);cam.lookAt(X,0,zz)}o.l.position.set(-9,20,9);''')
open(sys.argv[2],'w').write(s)
