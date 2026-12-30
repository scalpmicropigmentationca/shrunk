# The adventure engine, Adventure Village and Forest Nights. usage: patch101.py in.html out.html (after patch100)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'function mv101(' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
# ---- the picture
r('var N76={','var N76={ville:["#8fd0f5","#cdeafc"],woods:["#9fd8ea","#c4e4dc"],')
r("function R75(e,t,n,i,s,a){",rd('gfx101.js')+"\nfunction R75(e,t,n,i,s,a){")
r('if(V.kd==="kingd"){B98(e,g,t);return}','if(V.kd==="ville"||V.kd==="woods"){B101(e,g,t);return}if(V.kd==="kingd"){B98(e,g,t);return}')
r('else if(V.kd==="roam")R84(','else if(V.kd==="ville"||V.kd==="woods")R101(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="roam")R84(')
r('V.kd==="roam"?160:60,ball76)','V.kd==="roam"?160:V.kd==="woods"?420:V.kd==="ville"?160:60,ball76)')
r('function mist84(e){','function mist84(e){lite101(e);')
r('!(e.st===7&&e.vs?.kd==="roam")&&f.far===112)','!(e.st===7&&(e.vs?.kd==="roam"||e.vs?.W?.col))&&(f.far===112||e.f101)&&(e.f101=0,1))')
# ---- the rules
r("parad:22,kingd:23}","parad:22,kingd:23,ville:24,woods:25}");r("parad:bX95,kingd:bX98}","parad:bX95,kingd:bX98,ville:bW101,woods:bW101}")
r("SP9=[['fly','Mercury'","SP9=[['vill','Earth','Adventure Village','ville'],['fly','Mercury'");r("['roam','Haumea','Wander','roam'],","['roam','Haumea','Wander','roam'],['wood','Quaoar','Forest Nights','woods'],")
r("SP9.findIndex(q=>q[0]==='team'))","SP9.findIndex(q=>q[0]==='vill'))")
k="// ======== TUCKED IN: a cozy room"
r(k,rd('world101.js')+rd('woods101.js')+"window.pr101=pr101;window.gd101=()=>pr101().gd===day101();window.bc101=(k,l)=>BB1[k][1][l];\n"+k)
r("function tickFrame(ms){","function tickFrame(ms){try{see101(Math.min(.1,Math.max(0,(ms-last)/1000)))}catch{}")
r("S.st===7&&S.vs?.kd==='roam')&&!S.cn&&!S.ngt","S.st===7&&(S.vs?.kd==='roam'||wk101(S.vs?.kd)))&&!S.cn&&!S.ngt")
r("if(TM?.st===6&&TM.wh){const k=TM.wh.rm||'home',S0=TM;","if(BKV1&&TM?.st===6&&TM.wh){const S0=TM;return soft9('zoom',()=>{if(TM!==S0)return;BKV1=0;$('w4').hidden=true;wg48.hidden=true;start75('ville')})}if(TM?.st===6&&TM.wh){const k=TM.wh.rm||'home',S0=TM;")
r("openDash(hb9)})};","openDash(hb9);vill101()})};")
r("HK={kingd:","HK={ville:'<b>W</b><b>A</b><b>S</b><b>D</b> walk &nbsp; <b>Space</b> jump &nbsp; <b>Shift</b> roll &nbsp; <b>Q</b><b>R</b> look &nbsp; <b>Esc</b> planets',woods:'<b>W</b><b>A</b><b>S</b><b>D</b> walk &nbsp; <b>Space</b> jump &nbsp; <b>E</b> chop and bop &nbsp; <b>Shift</b> roll &nbsp; <b>Q</b><b>R</b> look &nbsp; <b>Esc</b> planets',kingd:")
# ---- the sound
r("parad:'blast',kingd:'castle'}","parad:'blast',kingd:'castle',ville:'castle',woods:'adv'}")
r("if(k==='kingd'&&S.vs.md!=='home')return'blast';","if(k==='kingd'&&S.vs.md!=='home')return'blast';if(k==='woods')return S.vs.bs?'boss':S.vs.md==='night'?'lava':'adv';")
# ---- the two new planets
i=s.index('roam:{c:"#7fd07a"')
s=s[:i]+'vill:{c:"#7fd0a0",s:.84,l:()=>[...hou101("#ffc9de","#ff7f9d").map(g=>g.scale(.2,.2,.2).translate(-.35,.86,.35)),...hou101("#c9e8ff","#5fa8ff").map(g=>g.scale(.17,.17,.17).translate(.42,.84,.4)),K75.C("#a8714a",.1,1.3,-.1,.03,.03,.8),K75.w("#ffd23d",.27,1.58,-.1,.34,.22,.05,[0,0,0],.02)]},wood:{c:"#4f8a5c",s:.8,l:()=>[...pi84.g101(),...tr101()]},'+s[i:]
r("var clamp101=","pi84.g101=()=>[[-.45,.8,.4],[.5,.82,.3],[.1,.98,-.1],[-.1,.7,.75]].flatMap(([x,y,z])=>[K75.C('#8a5f48',x,y+.1,z,.04,.05,.2),K75.$('#3f9a78',x,y+.38,z,.2,.36),K75.$('#5fb48a',x,y+.6,z,.14,.28)]);var tr101=()=>[so84('#ff9a3d',.35,.78,.8,.12,.16,.12),so84('#ffd23d',.35,.76,.88,.07,.09,.07)],clamp101=")
open(sys.argv[2],'w').write(s)
