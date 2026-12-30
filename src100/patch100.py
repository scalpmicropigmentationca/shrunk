# Music and sound effects for every game. usage: patch100.py in.html out.html (after patch99)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'function aud100(' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
J=open(H+'/audio100.js').read().replace('/*FX*/{}',open(H+'/fx.json').read()).replace('/*LEN*/{}',open(H+'/len.json').read())
r("// sound: made in the browser, no files\n",J+"// sound: the first, plain version, made in the browser. Still here for when the files cannot load\n")
r("function note(q,l,v,ty){if(!ac||mute||ac.state!=='running')return;","function note(q,l,v,ty){if(!ac||mute||ac.state!=='running')return;if(A100.fx)return sig100(q,l)?0:ins100(q,l,v,ty);")
r("nt75=(l,v=.05,g=80,ty='triangle')=>l.forEach(","nt75=(l,v=.05,g=80,ty='triangle')=>run100(l)||l.forEach(")
r("nz52=(v,l,hz)=>{if(ac&&!mute&&ac.state==='running')","nz52=(v,l,hz)=>{if(!air100(l,hz)&&ac&&!mute&&ac.state==='running')")
r("const fanfare=()=>[","const fanfare=()=>fx100('win',.6)?void(A100.duck=2.4,fx100('cheer',.4)):[")
r("function music(dt){","function music(dt){if(A100.mus)return;")
r("function tickFrame(ms){","function tickFrame(ms){try{aud100(Math.min(.1,Math.max(0,(ms-last)/1000)))}catch{}")
# the story: the new tunes take over from the thin live one. The dubstep in the machine world and the dance-off stay just as they were
r("key9=()=>KEY9[TM?.ch]||0;","key9=()=>A100.mus?0:KEY9[TM?.ch]||0;")
r("if(m<.5&&s%ng===0","if(!A100.mus&&m<.5&&s%ng===0");r("if(s%32===0&&!S.cn&&!bus9().tq)","if(!A100.mus&&s%32===0&&!S.cn&&!bus9().tq)")
r("sq=1.4;S.hz=.12;S.k44=1.2;say53(F,2);","sq=1.4;S.hz=.12;S.k44=1.2;fx100('cry',.7);say53(F,2);")
r(" boing74=(k=1)=>{"," boing74=(k=1)=>{if(fx100('boing',.65,k))return;")
r("t.k==='bl'||t.h==='dino'?note(300,.03,.018,'square'):nz52(.07,.03,300)","gun100(t.k==='hero'&&t.h==='dino'?'dino':t.k)")
r("else V.pr.push({x:b.x+Math.sin(b.a)*.8","else gun100(b.k),V.pr.push({x:b.x+Math.sin(b.a)*.8")
r("const sign=q=>{const i=md(Math.round(Hq.to));if(i===cur)return;","const sign=q=>{const i=md(Math.round(Hq.to));if(i===cur)return;if(!q)fx100('swipe',.35);")
open(sys.argv[2],'w').write(s)
