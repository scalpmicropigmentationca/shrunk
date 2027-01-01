import sys,os
a,b=sys.argv[1:3];s=open(a,encoding='utf8').read();here=os.path.dirname(os.path.abspath(__file__))
def r(x,y,n=1):
    global s
    assert s.count(x)==n,(s.count(x),x[:90]);s=s.replace(x,y)
# story time starts with one plushie too
r("if(T.hm.length>1){if(k==='bed')return bed63(p);if(k==='wash')","if(k==='bed')return bed63(p);if(T.hm.length>1){if(k==='wash')")
# Shadows and Find the same: no more hopping in place at the end. The lights go down and the LEDs come on
r("b.nt=.24;b.ni=(b.ni||0)+1;note([523,659,784,1047,880,1047,1175,1319][b.ni%8],.2,.045,'triangle');const q=b.it[b.ni*3%b.it.length];q.vy=6.5;q.hy=.01;all56(.6);b.fx.push({x:(R()-.5)*8,z:(R()-.5)*6,t:0,k:'conf'})}",
  "b.nt=.24;b.ni=(b.ni||0)+1;note([523,659,784,1047,880,1047,1175,1319][b.ni%8],.2,.045,'triangle')}")
r("""let D=o.t-o.t0,B=o.g==="pair";o.sh&&o.sh.forEach((G,J)=>{""",
  """let D=o.t-o.t0,B=o.g==="pair";{let on=o.done||o.gap>0?1:0;o.ld=(o.ld||0)+(on-(o.ld||0))*.1;let v=o.ld;if(v>.02){r.hemi.intensity*=1-.66*v;r.l.intensity*=1-.74*v;r.s.environmentIntensity*=1-.5*v;let C5=["#ff2f86","#ffa51f","#ffe23a","#2fe58a","#24b4ff","#a04dff"];for(let J=0;J<68;J++){let Z=J/68*34,X,Y;Z<9.1?(X=Z-4.55,Y=-3.95):Z<17?(X=4.55,Y=Z-9.1-3.95):Z<26.1?(X=4.55-(Z-17),Y=3.95):(X=-4.55,Y=3.95-(Z-26.1));let w=.5+.5*Math.sin(J*.55-t*7),S=(.75+w*.95)*v;k(r.glow,X,.06,Y,S,1,S,0,0,0,C5[(J/4+t*1.6|0)%6])}o.it.forEach((G,J)=>{if(!G.ok)return;let S=(2.7+Math.sin(t*3.2+J*1.3)*.35)*v;k(r.glow,G.X,.05,G.Z,S,1,S,0,0,0,C5[(J+(t*.9|0))%6])})}}o.sh&&o.sh.forEach((G,J)=>{""")
r("""it.castShadow=!1,G.ok||k(r.glow,G.x,0,G.z""","""it.castShadow=!1,it.visible=!G.ok,G.ok||k(r.glow,G.x,0,G.z""")
e="const wg48=document.createElement('button');wg48.id='wg48'"
r(e,open(here+'/how152.js',encoding='utf8').read().rstrip('\n')+'\n'+e)
# no intro movie any more, only its poster while the game loads. AD152=1 brings the movie back (data-src below)
r('<video muted autoplay playsinline disableremoteplayback preload="auto" src="kidmade-movie.mp4">','<video muted playsinline disableremoteplayback preload="none" data-src="kidmade-movie.mp4">')
r("(()=>{const o=document.getElementById('ad9'),$=s=>o.querySelector(s)","(()=>{const AD152=0,o=document.getElementById('ad9'),$=s=>o.querySelector(s)")
r("if(over&&!bad)p=1;else if(d>0","if(!AD152)p=Math.max(p,Math.min(1,p+.02,real()));else if(over&&!bad)p=1;else if(d>0")
r("ready=1;sk.hidden=false;if(hold)leave()","ready=1;sk.hidden=!AD152;if(hold)leave()")
r("let over=0,bad=0,hold=0;","let over=0,bad=0,hold=AD152?0:1;if(AD152)v.src=v.dataset.src;else{su.hidden=sk.hidden=true}")
r("if(!over&&(!SND.on||v.paused))loud()","if(!AD152)return SND.set(1);if(!over&&(!SND.on||v.paused))loud()")
r("quiet();setTimeout(()=>{if(!end&&!over&&v.paused)quiet()},1800)","if(AD152){quiet();setTimeout(()=>{if(!end&&!over&&v.paused)quiet()},1800)}")
r("else if(!end&&!over&&v.paused&&o.isConnected)v.play()","else if(AD152&&!end&&!over&&v.paused&&o.isConnected)v.play()")
# the copycat: the game starts with its sound off, and then it could not play your voice back. On a phone with the silent switch on it stayed quiet too
i=s.index("let rec2=null;function talkUI(){");j=s.index("function squeak(b){",i);s=s[:i]+open(here+'/cat152.js',encoding='utf8').read().rstrip('\n')+'\n'+s[j:]
r("S.set=v=>{","S.pol=pol;S.set=v=>{")
# the first tap after the start was lost: the page drew its buttons again under the finger
r("if(D&&sig!==layIt.s){layIt.s=sig;dSize();dUI()}}","if(sig!==layIt.s){const f=layIt.s;layIt.s=sig;if(D){dSize();if(f)dUI()}}}")
r("const bye=()=>{try{v.pause()}catch(e){}o.remove()}","const bye=()=>{try{v.pause()}catch(e){}o.remove();dispatchEvent(new Event('resize'))}")
# never straight into a boss: coming back starts a little walk before it
r("S.rs9=!S.ngt&&!S.pkd&&!S.old&&PF.v9?.ch===S.ch?PF.v9:null;","S.rs9=!S.ngt&&!S.pkd&&!S.old&&PF.v9?.ch===S.ch?PF.v9:null;if(!S.ngt&&!S.old&&S.from>0&&!tnet)S.from=walk152(S.ch,S.from);")
r("\nfunction chapter(n){","\n// a boss in the next steps with nothing to do before it? Then back to the last flag that has some path in front of it\nfunction walk152(c,f){try{if(c===2||c===3)return f;const l=lvlR(c<2?11+c:c-4).steps,n=i=>{let k=0;for(;i<l.length;i++){if(l[i].ty==='bf')return k;if(l[i].ty!=='say')k++}return 9};let j=f;while(j>0&&n(j)<1){j--;while(j>0&&!l[j].ck)j--}return n(j)?j:f}catch{return f}}\nfunction chapter(n){")
r("const L=v.L[0],rs=S.rs9;S.rs9=null;","const L=v.L[0];let rs=S.rs9;S.rs9=null;if(rs?.b){const x=rs.x-55,g=L.gr.filter(g=>g.b-g.a>8&&g.a+5<rs.x-22).sort((p,q)=>Math.abs(p.a+5-x)-Math.abs(q.a+5-x))[0];rs=g?{x:Math.max(g.a+4,Math.min(g.b-4,x)),b:0}:{x:0,b:0}}")
# Sky Trail is called Adventure now (Joe)
r("['team','💞','Sky Trail','m5 m6']","['team','💞','Adventure','m5 m6']")
r("'Proteus','Sky Trail','team'","'Proteus','Adventure','team'")
# the magic ukulele: it turns the sound on, says every number, shows the numbers in order, and closes by itself after the tune
r("L139=['1','2','3','5','6']","L139=['1','2','3','4','5'],W152=[['one','red'],['two','orange'],['three','green'],['four','blue'],['five','purple']],wd152=(i,c)=>{if(SND.on){const o=talkNow;talkNow=1;try{say(W152[i][c])}finally{talkNow=o}}}")
r("if(!q139().has||!w139())return;if(!ac)try{ac=new AudioContext()}catch{}","if(!q139().has||!w139())return;if(!SND.on)SND.set(1);SND.pol?.('playback');if(!ac)try{ac=new AudioContext()}catch{}try{ac?.resume()}catch{}")
r("function shut139(){clr139();","function shut139(){SND.pol?.('ambient');clr139();")
r("""style="--c:${C139[s]}"></i>`).join('')}""","""style="--c:${C139[s]}">${s+1}</i>`).join('');sb139.forEach((b,i)=>b.classList.toggle('nx152',X139.md!=='play'&&!X139.wait&&n[on]===i))}""")
r("#zp139 .ds i{width:18px;height:18px;border-radius:50%;border:3px solid var(--c);opacity:.5}","#zp139 .ds i{width:30px;height:30px;box-sizing:border-box;border-radius:50%;border:3px solid var(--c);opacity:.62;font:800 17px/25px \"Baloo 2\",sans-serif;text-align:center;color:#fff6e6}#zp139 .st button.nx152{background:radial-gradient(closest-side,#fff6e6aa,transparent)}#zp139 .st button.nx152 span{outline:4px solid #fff6e6;animation:nx152 .5s infinite alternate}@keyframes nx152{to{outline-offset:5px}}")
r("#zp139 .ds i.on{background:var(--c);opacity:1}","#zp139 .ds i.on{background:var(--c);opacity:1;color:#2a1038}")
r("n.forEach((s,j)=>{later139(()=>{pl139(s);glow139(s);dots139(n,j+1)},t);t+=(r?.[j]||1)*bt139*1000*(yR()&&TM.st!==4?1.25:1.1)})","n.forEach((s,j)=>{later139(()=>{pl139(s,.75);glow139(s);dots139(n,j+1);wd152(s,0)},t);t+=Math.max(640,(r?.[j]||1)*bt139*1000*(yR()&&TM.st!==4?1.25:1.1))})")
r("function hit139(i){const s=pl139(i);glow139(i);if(X139.wait)return s;","function hit139(i){const s=pl139(i);glow139(i);if(X139.wait)return s;wd152(i,X139.md==='play'?1:0);")
r("chord139();later139(()=>cast139(a),500)}else","chord139();X139.wait=1;later139(()=>cast139(a),500);later139(()=>{X139.wait=0;shut139()},1700)}else")
r("later139(()=>{X139.wait=0;X139.md='play';X139.buf=[];tt139.textContent='Play it any time. Try it now!'},3600)","later139(()=>{X139.wait=0;shut139()},3600)")
r("later139(()=>{X139.wait=0;echo139(1)},2400)","later139(()=>{X139.wait=0;shut139()},2400)")
open(b,'w',encoding='utf8').write(s);print('ok')
