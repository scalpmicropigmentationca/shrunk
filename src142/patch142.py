# Boss Fights: the Zodiac Hall is a hidden cave now. usage: patch142.py in.html out.html (after patch141)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'cv142=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
# ---- drawing
r("var Gd=(e,t,n,i,s)=>{{let z=zk138(t)",open(H+'/gfx142.js').read()+"var Gd=(e,t,n,i,s)=>{{let z=zk138(t)")
r("a.d72?Vm86(t,n,a):Yr(","a.d72?Vm86(t,n,a):a.hall?gr142(t):Yr(")
r("const p=KD26[name];if(!p||W?.d72)return;","const p=KD26[name];if(!p||W?.d72||W?.hall)return;")
r("((o.nt&&r.s>=o.nt?1:0)-(c.nt||0))","((a.hall?.75:o.nt&&r.s>=o.nt?1:0)-(c.nt||0))")
r('lerp(l.set("#232a72"),p),s.s.fog','lerp(l.set(a.hall?"#2a2150":"#232a72"),p),s.s.fog')
r("hl138=(e,t,m,i)=>{let W=e.W,g=W.steps[0];if(e.R.s!==0)return;","hl138=(e,t,m,i)=>{let W=e.W,g=W.steps[0];cv142(e,t,m);if(e.R.s!==0)return;")
# the stands are stone, the clock is laid in the cave floor
r('Hn.zpd138||=()=>[R("#b9aede",0,.4,0,2,2.3,.8),N("#ffd23d",0,.78,0,2.02,.13,[P/2,0,0]),R("#efe8ff",0,.82,0,1.9,1.9,.1)]','Hn.zpd138||=()=>[R("#8478b0",0,.4,0,2,2.4,.8),...[0,1,2,3,4,5,6].map(i=>d(RC142[i%4],Math.cos(i*.9)*2.1,.22,Math.sin(i*.9)*2.1,.72,.46,.62)),N("#ffd23d",0,.78,0,1.96,.1,[P/2,0,0]),R("#b9aede",0,.82,0,1.86,1.86,.1)]')
r('m("ln"+j,"zln138",x,y+4.6','m("ln"+j,"zln138",x,y+6.6')
i=s.index('zhall:{c:"#3b3f86"');j=s.index('},wood:{c:"#4f8a5c"',i);assert j-i<420
s=s[:i]+'zhall:{c:"#6a5f9a",s:.82,l:()=>pla142()'+s[j:]
r('s>0?"zfo1":"zfo2",s*5.4,y,-27.4,1)','s>0?"zfo1":"zfo2",s*9,y,-27.6,1.1)')
# ---- the game
i=s.index("const B=mkR({...RENV[6],n:'cost'");j=s.index("B.bsl=[{k:'mel',f:1,e:2,s:1.5}]",i);assert j-i<520
s=s[:i]+"const B=mkR({...RENV[6],n:'cave',cl:['#6a5f8f','#7a6ea3'],tr:['#ffd23d'],pr:['gift'],cam:[0,.6,33],sky:'#2a2150',hall:1});B.w=22;B.box.push(WB(0,0,10,240,220,1.2,'rx'));B.s('hall',{zc:-12,z0:6,z1:-30,bz:6});B.s('bf',{ty:'bf',k:'mel',n:3,s:2.6,zc:-40.5,z0:-30,z1:-51,bz:-30,boss:1,rs:[],by:[]});B.s('cavein',{zc:75,z0:90,z1:58,bz:88});B.z=-51;"+s[j:]
r("B.bsl=[{k:'mel',f:1,e:2,s:1.5}]","B.bsl=[{k:'mel',f:1,e:1,s:1.5}]")
r("B.rt=[[0,14,0,0,.5,26],[0,-70,0,0,.5,26]]","B.rt=[[0,90,0,0,.5,26],[0,-70,0,0,.5,26]]")
r("TTL[15]=['Zodiac Hall','mel']","TTL[15]=['Boss Fights','mel']")
r("loc:1,np:1});PF.lg='hall';keep();teamStage(4,1+ri(9e5),0);teamUI()}","loc:1,np:1,ir142:null});PF.lg='hall';keep();teamStage(4,1+ri(9e5),0);goR(2,1);for(const p of S.c4||[])if(p){p.x=(Math.random()-.5)*7;p.z=89;p.y=0;p.vy=0;p.sf=[p.x,0,p.z]}teamUI()}")
r('#hb138{top:calc(env(safe-area-inset-top,0px) + 74px);left:12px}','#hb138{top:calc(env(safe-area-inset-top,0px) + 74px);left:156px}')
r("hb138.textContent='Back to the hall'","hb138.textContent='Back to the cave'")
r("if(g.ty==='hall')return{yw:0,pit:.6,","if(g.ty==='cavein'){const p=S.p[myI()];return{yw:0,pit:.27,d:DV.w<DV.h?22:20,x:p.x*.55,y:3.1,z:Math.max(60,p.z-3),f:1}}if(g.ty==='hall'){const p=S.p[myI()];return{yw:0,pit:.3,d:DV.w<DV.h?25:22,x:p.x*.7,y:3.4,z:p.z-4,f:1}}if(g.ty==='hallold')return{yw:0,pit:.6,")
# a low camera in the den too, and the dark closes before a fight
r("pit:g.k==='gus'?.3:.52,","pit:S.W.hall?.34:g.k==='gus'?.3:.52,")
r("  fight138(j)}};\n// after three wins","  ir142(()=>fight138(j))}};\n// after three wins")
r("if(j===12){S.say=[];fight138(12);return}","if(j===12){S.say=[];ir142(()=>fight138(12));return}")
# the clock hangs on the cave wall, facing you
r('m("hck","zck138",0,g.y,-12);','{let v=m("hck","zck138",0,7.4,-30.6,.84);v.rotation.set(P/2,0,0)}')
r('m("hhs","zhs138",0,g.y,-12,1,e.ha138);m("hhl","zhl138",0,g.y,-12,1,b)','m("hhs","zhs138",0,7.4,-30.5,.84).rotation.set(P/2,e.ha138,0);m("hhl","zhl138",0,7.4,-30.5,.84).rotation.set(P/2,b,0)')
r("if(g.ty==='hall')hud138(x,w,h);","if(g.ty==='hall')hud138(x,w,h);if(S.ir142)hud142(x,w,h);")
r("SF52={doll:'felt',","SF52={cave:'hard',doll:'felt',")
i=s.rindex('}\n</script></body></html>');s=s[:i]+open(H+'/game142.js').read()+s[i:]
r("S.ch===3||S.ch===14||S.ch===0&&!S.from","S.ch===15||S.ch===3||S.ch===14||S.ch===0&&!S.from")
r("if(e.W?.d72&&e.st===4)return void(Pt.ln17","if((e.W?.d72||e.W?.hall)&&e.st===4)return void(Pt.ln17")
# ---- Forest Nights: weapons on the cards
r("src7('h9'+r[0])","src7('w9'+r[0])")
# ---- the ukulele: softer nylon strings that ring a little shorter
r('z9139("zit139",zit139),me.x+s*.95,me.y+.75','z9139("uke142",uke142),me.x+s*.85,me.y+.85');r('K("zit","zit139",zit139,','K("zit","uke142",uke142,')
r('new q0139(I(zit139()),V.toy);q.scale.setScalar(.34);q.position.y=.42;q.rotation.set(.75,.4,0)','new q0139(I(uke142()),V.toy);q.scale.setScalar(.33);q.position.y=.46;q.rotation.set(0,-.25,.45)')
r("z=z*.35+(Math.random()*2-1)*.65","z=z*.62+(Math.random()*2-1)*.38");r("*(low?.9975:.9968)","*(low?.9955:.994)");r("f.type='peaking';f.frequency.value=1500;f.gain.value=4","f.type='peaking';f.frequency.value=620;f.gain.value=5")
r("'Play the magic zither'","'Play the magic ukulele'");r("The Monkey King gives you his magic zither!","The Monkey King gives you his magic ukulele!");r("The magic zither is yours!","The magic ukulele is yours!");r("Open your zither.","Open your ukulele.")
# ---- the name
r("['zhall','Gonggong','Zodiac Hall','hall']","['zhall','Gonggong','Boss Fights','hall']")
r("w:'The Zodiac Hall, on Gonggong'","w:'The clock in Boss Fights, on Gonggong'",2)
open(sys.argv[2],'w').write(s)
