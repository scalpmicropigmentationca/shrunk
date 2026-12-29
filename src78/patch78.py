# One kid, one plushie: adding plushies never changes the controls. usage: patch78.py in.html out.html
import sys,os,re
s=open(sys.argv[1]).read();H=os.path.dirname(os.path.abspath(__file__))
if 'var TWO20=0' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
def fn(name,a,b):   # first match after a function's start
    global s
    i=s.index(name);k=s.index(a,i);assert k-i<4000,(name,a,k-i);s=s[:k]+b+s[k+len(a):]
r("const lull20=()=>",open(H+'/seats78.js').read()+"const lull20=()=>")
# seats
fn('function crew7(S)',"if(H.join()===V.hj)return;V.hj=H.join();","const hj=key20(H);if(hj===V.hj)return;V.hj=hj;")
fn('function crew7(S)',"const L=H.filter(c=>!rem21(c));S.loc=L.length>1?2:1;V.lc=L}","const L=held20(H);S.loc=L.length>1?2:1;V.lc=L;V.i0=V.i1=null}")
fn('function crew75(S)',"if(H.join()===V.hj)return;V.hj=H.join();","const hj=key20(H);if(hj===V.hj)return;V.hj=hj;")
fn('function crew75(S)',"const L=H.filter(c=>!rem21(c));S.loc=L.length>1?2:1;V.lc=L}","const L=held20(H);S.loc=L.length>1?2:1;V.lc=L;V.i0=V.i1=null}")
r("vHum=p=>TM.vs.hm.includes(p.c)","vHum=p=>TM.vs.hm.includes(p.c)&&!bt20(p.c)")
fn('function tick75(dt)',"in75(S);","in75(S);bots78(S,V,dt);")
r("function vsTick(dt){if(TM.vs.kd)return tick75(dt);const S=TM,V=S.vs;crew7(S);","function vsTick(dt){if(TM.vs.kd)return tick75(dt);const S=TM,V=S.vs;crew7(S);bots78(S,V,dt);")
# the bird puzzle remembers your steps for the echo birds, and never waits for them
fn('Q76.bird=',"p.H.push([p.b,p.m]);","if(p.c===ld20()){if(V.l78!==V.L){V.l78=V.L;V.lg78=[]}V.lg78.push({t:S.t,d:[dx,dy]})}p.H.push([p.b,p.m]);")
r("p.pr=p.b;[p.b,p.m]=h;p.k=0;","if(p.c===ld20()&&S.vs.l78===S.vs.L)S.vs.lg78.push({t:S.t});p.pr=p.b;[p.b,p.m]=h;p.k=0;")
r("A.length&&A.every(p=>p.hm76)","A.length&&A.every(p=>p.hm76||bt20(p.c))")
# floor is lava keeps its own computer players, with the shared switch
r("function crew74(S){const V=S.lv74,","function crew74(S){S.lv74.two=TWO20;const V=S.lv74,")
r("function kid74(S,V){k74.hidden=!(V.sm?.length>1);","function kid74(S,V){k74.hidden=true;")
# home and tidying
fn('function crew48(S,at)',"if(H.join()===T.hj)return;T.hj=H.join();","const hj=key20(H);if(hj===T.hj)return;T.hj=hj;for(const p of T.pl)if(p.ai===2)p.ai=0;")
fn('function crew48(S,at)',"T.pl.sort(","for(const p of T.pl)if(!p.ai&&bt20(p.c))p.ai=2;T.pl.sort(")
fn('function crew48(S,at)',"T.lc=H.filter(c=>!rem21(c));S.loc=T.lc.length>1?2:1}","T.lc=held20(H);S.loc=T.lc.length>1?2:1;T.i0=T.i1=null}")
fn('function step48(p,dt)',"if(p.ai){","if(p.ai===2)[x,z]=bH78(p,dt);else if(p.ai){")
fn('function crew46(S)',"if(H.join()===T.hj)return;T.hj=H.join();","const hj=key20(H);if(hj===T.hj)return;T.hj=hj;")
fn('function crew46(S)',"T.lc=H.filter(c=>!rem21(c));S.loc=T.lc.length>1?2:1}","T.lc=held20(H);S.loc=T.lc.length>1?2:1;T.i0=T.i1=null}")
fn('function tidyTick(dt)',"for(const p of T.pl)step46(p,dt);","for(const p of T.pl){if(bt20(p.c)){p.ix=p.iz=0;bT78(p,dt)}step46(p,dt)}")
r("for(const p of T.pl)if(!p.ai&&T.ph==='go'){","for(const p of T.pl)if(!p.ai&&!bt20(p.c)&&T.ph==='go'){")
# board games are pass and play: the stick follows whose turn it is
fn('function tick56(dt)',"T.lc.slice(0,2).forEach(","(TWO20?T.lc.slice(0,2):[who56(b)]).filter(c=>c!==undefined&&!rem21(c)).forEach(")
# the story
fn('function party9(',"S.loc=a&&b?2:1;S.me=!a&&b?1:0}","const i1=S.s2>=0?S.s2:1;S.loc=a&&b&&!bt20(S.sw)&&!bt20(i1)?2:1;S.me=!a&&b?1:0;if(a&&b&&S.loc===1)S.me=i1===ld20()||bt20(S.sw)&&rem21(i1)?1:0}")
r("cap9=()=>{const l=TM.hm.filter(c=>!rem21(c)),","cap9=()=>{const l0=TM.hm.filter(c=>!rem21(c)),l=TWO20?l0:l0.filter(c=>!bt20(c)),")
r("i=big4()?ix4(cap9()):h.length>1?ix4(h[0]):ix4(h[0]);","i=big4()?ix4(cap9()):ix4(h.find(c=>c===ld20())??h[0]);")
r("hum4=i=>{const S=TM,c=id4(i),h=S.hm||[S.me||0];","hum4=i=>{const S=TM,c=id4(i),h=S.hm||[S.me||0];if(bt20(c))return false;")
r("zone4=(u,q)=>{const h=(TM.hm||[0]).filter(c=>!rem21(c)),","zone4=(u,q)=>{const h=(TM.hm||[0]).filter(c=>!rem21(c)&&!bt20(c)),")
r("if(big4()){S.capN=","if(big4()&&TWO20){S.capN=")
r("show=on&&n>1&&h.some(c=>!mine(c));","show=on&&n>1&&h.some(c=>!mine(c)&&!bt20(c));");r("b.hidden=!h.includes(i)||mine(i);","b.hidden=!h.includes(i)||mine(i)||bt20(i);")
r("k=[on,h,S?.st,S?.capN,GFX.ok].join()","k=[on,h,S?.st,S?.capN,GFX.ok,TWO20].join()")
r("if(l.length>1&&S.st===4&&S.loc!==2&&!tnet&&i===1&&any){S.loc=2;teamUI()}if(S.st===10&&i===1&&any&&S.lv74?.sm?.length>1)S.lv74.two=1;","if(l.length>1&&S.loc!==2&&!tnet&&i===1&&any){if(loc20().length>1)two20(1);else if(S.st===4){S.loc=2;teamUI()}}")
# run: you are always the front runner
r("if(rem21(D.hm[D.cap])){const k=D.hm.findIndex(c=>!rem21(c));","if(rem21(D.hm[D.cap])||bt20(D.hm[D.cap])){const k=D.hm.findIndex(c=>!rem21(c)&&!bt20(c));")
r("if(D.hm.filter(c=>!rem21(c)).length>1&&D.x>D.tx15+26","if(TWO20&&held20(D.hm).length>1&&D.x>D.tx15+26")
r("while(rem21(D.hm[D.cap]));crew15()","while(rem21(D.hm[D.cap])||bt20(D.hm[D.cap]));crew15()")
r("window.bar15=(h,cap)=>{const k='r'+[h,cap,GFX.ok];","window.bar15=(h,cap)=>{if(!TWO20&&h.length)h=h.filter(c=>c===h[cap]||rem21(c)),cap=0;const k='r'+[h,cap,GFX.ok];")
# hide and seek: the others hide and look by themselves
fn('function seek20()',"S.loc=awake20().length;","S.loc=held20(awake20()).length;")
fn('function seek20()',"up=HM9.includes(c)&&!NZ.on[c];","up=HM9.includes(c)&&!NZ.on[c]&&!bt20(c);")
fn('function seek20()',"if(!up&&!HM9.includes(c))p.mark=null}","if(!up&&(!HM9.includes(c)||bt20(c)))p.mark=null}")
fn('function seek20()',"for(const c of awake20())if(","for(const c of awake20())if(!bt20(c)&&")
r("if(p.c[0]==='L'&&NZ.on[ci9(p)]){p.c0=p.c;p.c='ai'}","if(p.c[0]==='L'&&(NZ.on[ci9(p)]||bt20(ci9(p)))){if(bt20(ci9(p)))p.mark=null;p.c0=p.c;p.c='ai'}")
# only somebody who is really playing can fall asleep, and only when a friend is still up
fn('function tick20(dt)',"for(const c of[...HM9]){const l=lim20(g,c);","for(const c of[...HM9]){if(bt20(c)){NZ.id[c]=0;if(NZ.on[c]){delete NZ.on[c];apply20();return}continue}const l=lim20(g,c);")
fn('function tick20(dt)',"NZ.id[c]>l[0]&&awake20().length>1)","NZ.id[c]>l[0]&&awake20().some(q=>q!==c&&!bt20(q)))")
# the walking stick is always there to see, and jumps under your thumb
r("IN4[j].x=IN4[j].z=0;nub.hidden=true};","IN4[j].x=IN4[j].z=0;nub.style.left=nub.style.top='';nub.style.opacity='';nub.firstElementChild.style.transform=''};nub.hidden=false;")
r("ox=e.clientX;oy=e.clientY;nub.hidden=false;","ox=e.clientX;oy=e.clientY;nub.style.opacity=.8;")
open(sys.argv[2],'w').write(s)
