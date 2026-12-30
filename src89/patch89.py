# Night Shift is back on its own planet, new toy zombies, new cover, airplane on Flying, star names, the seeker catches you. usage: patch89.py in.html out.html (after patch88)
import sys,re
s=open(sys.argv[1]).read()
if 'zom89' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
r("const NS72=0;","const NS72=1;")
# the Moon keeps Star Catchers. Night Shift gets Eris, right before the comet
r("NS72?['night','The Moon','Night Shift','night']:['night','The Moon','Star Catchers','moon']","['night','The Moon','Star Catchers','moon']")
r("['type','Makemake','Type Hop','type'],","['type','Makemake','Type Hop','type'],...(NS72?[['zomb','Eris','Night Shift','night']]:[]),")
r("gm==='team'&&NS72?","gm==='team'&&NS72>1?")
# ---- toy zombies: sage green wool, odd button eyes, patches, stitches and loose threads, arms out. Four of them, and their king
i=s.index("z0:()=>[...Bs(");s=s[:i]+"""...zom89,"""+s[i:]
for k in range(4):
    a="z%d:()=>[...Bs("%k
    assert s.count(a)==1,a
    s=s.replace(a,"y%d:()=>[...Bs("%k)
r("fb=[R(\"#ffffff\",0,2.7,0,.52,.5,.4)","""zm89=(sk,sh,pt,hr,x=[])=>{let dk="#5f8a5c";return[d(sk,0,2,0,.8,.74,.7),d(sk,0,1.62,.42,.4,.24,.3),
 T(sh,0,.98,0,1.2,1.15,.86,[0,0,0],.34),T(pt,-.3,.95,.42,.42,.42,.08,[0,0,.25],.05),T("#fff1dc",.34,.72,.42,.3,.34,.08,[0,0,-.3],.05),
 // odd button eyes: one big and yellow, one small and red
 R("#ffe27a",-.3,2.1,.62,.23,.23,.12,[P/2-.12,0,0]),R("#3a2430",-.3,2.1,.69,.09,.09,.08,[P/2-.12,0,0]),R("#ff7a6a",.3,2.06,.62,.17,.17,.12,[P/2-.12,0,0]),R("#3a2430",.3,2.06,.69,.06,.06,.08,[P/2-.12,0,0]),
 // a stitched smile with one soft tooth, and a seam on the head
 T("#3a2430",0,1.68,.72,.62,.055,.05,[0,0,0],.02),...[-.24,-.12,0,.12,.24].map(q=>T("#3a2430",q,1.68,.73,.035,.17,.05,[0,0,0],.015)),T("#ffffff",.16,1.6,.74,.1,.12,.05,[0,0,0],.03),
 T(dk,.42,2.44,.36,.5,.05,.05,[.5,.2,-.5],.02),...[-.15,0,.15].map(q=>T(dk,.42+q,2.44-q*.5,.39,.04,.17,.05,[.5,.2,-.5],.015)),
 // arms straight out, sleeves too long, floppy hands
 ...[-1,1].flatMap(q=>[R(sh,q*.62,1.3,.52,.21,.25,.8,[P/2-.12,0,0]),R(sk,q*.62,1.36,1.02,.15,.16,.42,[P/2-.12,0,0]),d(sk,q*.62,1.32,1.32,.22,.14,.24),R("#5a4a6a",q*.34,.32,0,.24,.26,.6),d(q>0?"#8a5a3a":sk,q*.34,.1,.14,.27,.16,.38)]),
 // a loose thread that never got tied
 ...Array.from({length:5},(_,j)=>d("#ff8fb8",.62+j*.1,.5-j*.09,.3+Math.sin(j)*.08,.055)),...hr,...x]},
 zom89={z0:()=>zm89("#9ac08a","#ff8fb8","#a98bff",[...[-.3,-.1,.12,.32].map((q,j)=>$("#6a4a8a",q,2.82+(j%2)*.08,0,.13,.42,[0,0,-q*1.2]))],[T("#ff5f8f",-.42,2.72,.2,.36,.22,.14,[0,0,.5],.08),d("#ffd23d",-.36,2.72,.28,.08)]),
 z1:()=>zm89("#8fb8a0","#5fa8e8","#ffd23d",[R("#e8563a",0,2.72,0,.5,.62,.3),T("#e8563a",0,2.62,.6,.7,.08,.5,[.1,0,0],.04)]),
 z2:()=>zm89("#a8c878","#ffb02e","#5fd08a",[N("#5a3a2a",0,2.6,0,.5,.13,[P/2,0,0]),...[0,1,2,3,4].map(j=>d("#5a3a2a",Math.cos(j*1.26)*.34,2.72,Math.sin(j*1.26)*.34,.2))],[T("#fff6e6",0,1.42,.47,.18,.5,.06,[0,0,.1],.03)]),
 z3:()=>zm89("#8cb494","#8a6ae0","#ff8f5a",[$("#ff5f7a",0,3.05,0,.42,.8,[0,0,-.2]),d("#ffffff",.16,3.46,0,.14),N("#ffffff",0,2.7,0,.46,.1,[P/2,0,0])])},fb=[R("#ffffff",0,2.7,0,.52,.5,.4)""")
r('king:()=>[...Bs("#9fc48a",{head:"#b8d8a0",hand:"#b8d8a0",bel:"#d8c8ff",w:.95,d:.8}),T("#8a6fd0",-.35,1.05,.6,.5,.45,.12,[0,0,.2],.05),T("#ff8fb8",.3,.6,.62,.4,.4,.12,[0,0,-.3],.05),','king:()=>[...zm89("#8fbf80","#7a4fd0","#ffb02e",[]),')
# ---- a real night: the lamp makes one warm pool, everything outside it is blue and dark
a='s.pl.intensity=g*(20+M*70)'
r(a,'(g>.3&&(s.hemi.intensity=h(1,u?.42:.34,g),s.l.intensity=h(2.2,.42,g),s.s.environmentIntensity=h(.6,.1,g))),s.pl.intensity=g*(4+M*24)')
# the thumbs law: the switch button steps out of the way here, it hid the kids and the zombies
r("else if(S.ch===14){PF.nsk=s;keep()}","else if(S.ch===14){PF.nsk=s;keep()}")
# the planet: midnight purple, a lantern, a little patchwork house and two green heads peeking over the edge
m=re.search(r'noodl:\{c:"#f0b050",s:\.86,l:\(\)=>\[([\w$]+)\(.*?\.\.\.([\w$]+)\("#fff1dc",\.2\)',s);G=m.group(2)
pl='zomb:{c:"#4a3f8a",s:.82,l:()=>[...[[-.62,.42,.72],[.66,.36,.7]].flatMap(([x,y,z],i)=>[K75.u("#9ac08a",x,y,z,.24,.23,.2),K75.u("#ffe27a",x-.08,y+.04,z+.18,.07,.07,.04),K75.u("#ff7a6a",x+.09,y+.03,z+.18,.05,.05,.04),K75.w("#3a2430",x,y-.09,z+.19,.16,.02,.02,[0,0,0],.008),K75.w(["#ff8fb8","#5fa8e8"][i],x,y-.26,z,.34,.2,.24,[0,0,0],.08)]),K75.w("#ffd98a",0,.12,.98,.3,.36,.22,[0,0,0],.08),K75.u("#fff6c0",0,.12,1.08,.1,.13,.06),K75.$("#c98a3a",0,.38,.96,.2,.16),K75.w("#c98a3a",0,-.1,.98,.36,.07,.26,[0,0,0],.03),...Array.from({length:14},(_,i)=>{let a=i*2.4,y=.8-i*.115,q=Math.sqrt(1-y*y);return K75.u("#ffe9a0",Math.cos(a)*q*1.01,y*1.01,Math.sin(a)*q*1.01,.035)}),...%s("#ff8fb8",.12)],w:[["kcz1",.1,1.55,.24,.05,.9]]},'%G
i=s.index('noodl:{c:"#f0b050"');s=s[:i]+pl+s[i:]
# ---- the planets: decorations sit on the wool, not inside it
def up89(key,f):
    global s
    i=s.index(key+':{c:"');a=s.index('l:()=>[',i)+6;b=s.index('],w:[',a)+1
    s=s[:a]+'pl89('+s[a:b]+','+f+')'+s[b:]
for k in('abc','type','zomb'):up89(k,'1.24')
# Flying gets its airplane: big, red and yellow, looping round the planet with a stitched trail
i=s.index('fly:{c:"#d9b08c",l:()=>[')+len('fly:{c:"#d9b08c",l:()=>[');s=s[:i]+'...air89(),'+s[i:]
k="function mist84(e){"
r(k,'''var pl89=(l,f)=>l.map((g,i)=>{if(i>=l.length)return g;g.computeBoundingBox();let b=g.boundingBox,x=(b.min.x+b.max.x)/2,y=(b.min.y+b.max.y)/2,z=(b.min.z+b.max.z)/2,q=Math.hypot(x,y,z);return b.max.x-b.min.x>1.6||q<.5||q>1.2?g:g.translate(x*(f-1),y*(f-1),z*(f-1))}),
 air89=()=>{let u=K75.u,w=K75.w,P=K75.P,L=[u("#ff5a5f",0,0,0,.62,.23,.24),u("#fff6e6",.02,-.09,.02,.5,.15,.2),u("#ffd23d",.56,0,0,.13,.17,.17),w("#ffd23d",.06,.02,0,.34,.07,1.7,[0,0,0],.03),w("#fff6e6",.06,.065,.62,.36,.03,.16,[0,0,0],.01),w("#fff6e6",.06,.065,-.62,.36,.03,.16,[0,0,0],.01),w("#ffd23d",-.54,.05,0,.2,.05,.62,[0,0,0],.02),w("#ff5a5f",-.56,.2,0,.2,.34,.06,[0,0,.35],.03),u("#8fdcff",.2,.17,0,.2,.14,.15),w("#8a5a3a",.71,0,0,.05,.62,.09,[.5,0,0],.02),u("#fff6e6",.73,0,0,.07),...[-1,1].map(q=>K75.C("#3a3050",.16,-.26,q*.16,.08,.08,.06,[P/2,0,0])),u("#fff6e6",-.12,.06,.225,.08,.08,.03),u("#ff5a5f",-.12,.06,.245,.045,.045,.02)];
  // nose up and a gentle bank, so both wings show
  for(let g of L){g.rotateX(.55);g.rotateY(-.35);g.rotateZ(.3);g.scale(1.08,1.08,1.08);g.translate(.12,.86,1.2)}
  return[...L,...Array.from({length:15},(_,i)=>{let a=.95+i*.13;return u(i%2?"#ffffff":"#ffe3a0",-Math.sin(a-.55)*1.42,.72-i*.03-Math.sin(i*.42)*.1,Math.cos(a-.55)*1.38,.055,.04,.05)})]};
'''+k)
# ---- Hide & Seek: walk up to the seeker and you are caught. No turning into a flower right under his nose
r("if(p.run)p.still=0;else if(!p.star&&(p.still+=dt)>.45)hideAt(p)}","if(p.run)p.still=0;else if(S.tot>1&&out(p)<3.4)p.still=0;else if(!p.star&&(p.still+=dt)>.45)hideAt(p)}")
r("for(const p of run)if(out(p)<1.25&&S.tot>1){","for(const p of run)if(out(p)<1.9&&S.tot>1){")
# ---- the new cover, under a new name so phones do not show the old one from memory
s=s.replace("kidmade-cover.jpg","kidmade-cover2.jpg").replace("kidmade-cover-full.jpg","kidmade-cover-full2.jpg")
# ---- Star Catchers: the picture's name and every star's own real name, the whole time (Joe: "at all time showing, not after")
r("{n:'Cassiopeia',","{n:'Cassiopeia',w:[['Segin',0,-1],['Ruchbah',0,1],['Navi',0,-1],['Schedar',0,1],['Caph',0,-1]],")
r("{n:'Big Dipper',","{n:'Big Dipper',w:[['Alkaid',0,-1],['Mizar',0,-1],['Alioth',0,-1],['Megrez',0,-1],['Phecda',0,1],['Merak',0,1],['Dubhe',0,-1]],")
r("{n:'Orion',","{n:'Orion',w:[['Betelgeuse',-1,0],['Bellatrix',1,0],['Alnitak',-1,0],['Alnilam',0,1],['Mintaka',1,0],['Saiph',-1,0],['Rigel',1,0]],")
r("W=n*f*1.1+14*u;pill75(x,w/2-W/2,6*u,W,f+10*u);for(let i=0;i<n;i++){x.globalAlpha=i<V.lit?1:.28;dr7(x,src7('x7str'),w/2-W/2+7*u+i*f*1.1,11*u,f)}x.globalAlpha=1;if(V.ph==='pic')","F9=z=>`700 ${z*u}px 'Baloo 2',ui-rounded,sans-serif`,N9=(x.font=F9(19),x.measureText(C.n).width+12*u),W=N9+n*f*1.1+18*u,X9=w/2-W/2;pill75(x,X9,6*u,W,f+10*u);x.fillStyle='#ffe9a8';x.textBaseline='middle';x.textAlign='start';x.fillText(C.n,X9+13*u,12*u+f/2);for(let i=0;i<n;i++){x.globalAlpha=i<V.lit?1:.28;dr7(x,src7('x7str'),X9+N9+9*u+i*f*1.1,11*u,f)}x.globalAlpha=1;if(V.ph!=='end'){x.font=F9(12.5);x.lineJoin='round';C.s.forEach((q,i)=>{const[X,Y]=spot75(V,i),[a,b]=GFX.spot(X,Y,-5),[t,dx,dy]=C.w[i],on=i<V.lit;x.textAlign=dx<0?'end':dx>0?'start':'center';x.lineWidth=4*u;x.strokeStyle='#1c1450';x.fillStyle=on?'#ffd95e':'#e2dcff';const A9=a+dx*15*u,B9=b+dy*19*u;x.strokeText(t,A9,B9);x.fillText(t,A9,B9)})}x.textBaseline='alphabetic';x.textAlign='start';if(V.ph==='pic')")
open(sys.argv[2],'w').write(s)
