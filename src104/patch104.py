# The learning notebook, the Rhyme Patch in ABC Garden and the grown-ups page. usage: patch104.py in.html out.html (after patch103)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'RH104=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
r("function R75(e,t,n,i,s,a){",open(H+'/gfx104.js').read()+"\nfunction R75(e,t,n,i,s,a){")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game104.js').read()+k)
# progress belongs to each plushie, starting from what the device had
r("const q=PF.abc87||={i:0,r:0,m:{}},V=S.vs;Object.assign(V,{q,","const q=g104('abc87',{i:0,r:0,m:{}}),V=S.vs;Object.assign(V,{q,rh:null,rs:0,")
r("const q=PF.typ87||={l:0,b:{}},V=S.vs;","const q=g104('typ87',{l:0,b:{}}),V=S.vs;")
r("lv:PF.sky103||0,","lv:g104('sky103',0),");r("PF.sky103=V.lv;keep();","p104('sky103',V.lv);")
r("lv:PF.snp103||0,","lv:g104('snp103',0),");r("PF.snp103=V.lv;keep();","p104('snp103',V.lv);")
# Sky Mail and Snip & Bridge write in the notebook
r("b.p=0;b.h=1;V.gt.push(","if(V.m.a&&!yR())mark104('ang',on);b.p=0;b.h=1;V.gt.push(")
r("V.long=v>T.g;V.try++;","V.long=v>T.g;V.try++;if(V.try===1)mark104(T.nm==='blocks'?'blk':'cm',V.ok);")
# ABC Garden: letters come back after a day, 3 days, a week ... and each round knows its own kind (big, small, first sound)
r("show(S,V){const q=V.q,rv=this.pick(V);V.k++;V.L=rv??q.i%26;V.nw=rv==null;","show(S,V){const q=V.q;if(V.ls&&V.ls%5===0&&V.ls!==V.l104){V.l104=V.ls;if(RH104.want())return RH104.open(S,V)}let rv=this.pick(V);V.rs=q.r;if(rv==null&&V.k%2===1){const d=due4(q,V.L);if(d){V.rs=d[2];rv=d[3]}}V.k++;V.L=rv??q.i%26;V.nw=rv==null;")
r("c=q.r>0&&near.length&&R()<.5","c=V.rs>0&&near.length&&R()<.5")
r("say87(q.r===2?(V.L===23?'Which letter is at the end of fox?'","say87(V.rs===2?(V.L===23?'Which letter is at the end of fox?'")
r("V.ph87='yay';V.t=0;b.p=1;V.ls++;","let104(q,V.rs,V.L,!V.ms);mark104(V.rs>1?'snd':'let',!V.ms);V.ph87='yay';V.t=0;b.p=1;V.ls++;")
r("say87(V.q.r===2?`What does","say87(V.rs===2?`What does")
r("hud(x,w,h,S,V,u,A){const q=V.q,a=AB87[V.L],sm=q.r===1,done=q.i;","hud(x,w,h,S,V,u,A){if(V.rh)return RH104.hud(x,w,h,S,V,u);const q=V.q,a=AB87[V.L],sm=V.rs===1,done=q.i;")
r("(q.r===1?a[0]+a[0].toLowerCase():a[0]),w/2-W*.22,cy+z*.05,z*(q.r===1?.84:1.12)","(sm?a[0]+a[0].toLowerCase():a[0]),w/2-W*.22,cy+z*.05,z*(sm?.84:1.12)")
r("const z=h*.105;if(q.r===2){","const z=h*.105;if(V.rs===2){")
r("let87(x,(sm||q.r===2&&b.L%2)?","let87(x,(sm||V.rs===2&&b.L%2)?")
r("tick(S,V,dt){V.t+=dt;if(V.ph==='in')V.ph='go';const lead=V.f.find(p=>V.lc?.[0]===p.c)||V.f[0];for(const b of V.B)","tick(S,V,dt){V.t+=dt;if(V.ph==='in')V.ph='go';if(V.rh)RH104.tick(S,V,dt);const lead=V.f.find(p=>V.lc?.[0]===p.c)||V.f[0];for(const b of V.B)")
# letters on the left side can be tapped now: the walking stick lay over them
r("dc.addEventListener('pointerdown',e=>{if(!D?.team||KD75()!=='abc'||TM.ph!=='play'||PZ9)return;","addEventListener('pointerdown',e=>{if(e.target!==dc&&!e.target.closest?.('.fz')||!D?.team||KD75()!=='abc'||TM.ph!=='play'||PZ9||TM.vs.rh)return;")
r("if(b){e.preventDefault();V.go=b;b.w87=1;note(660,.08,.04,'triangle')}});","if(b){e.preventDefault();e.stopPropagation();V.go=b;b.w87=1;note(660,.08,.04,'triangle')}},true);")
# on the way to the letter you tapped, the plushie no longer bumps into a wrong one (that counted as a miss)
r("for(const b of V.B)if(!b.p&&Math.hypot(b.x-p.x,(b.z-p.z)*.9)<2)this.hit","for(const b of V.B)if(!b.p&&(p!==lead||!V.go||V.go===b)&&Math.hypot(b.x-p.x,(b.z-p.z)*.9)<2)this.hit")
# the picture looks down a little more on the Rhyme Patch, so there is room for big things
r("cam.position.set(Math.sin(t*.13)*.25,d*.36+1.4,d*.93);cam.lookAt(0,1.9+(a>1.7?.7:0),0);","let k4=V.rh?(q=>q*q*(3-2*q))(V.rh.cm||0):0;cam.position.set(Math.sin(t*.13)*.25,d*(.36+k4*.2)+1.4,d*(.93-k4*.1));cam.lookAt(0,1.9+(a>1.7?.7:0)-k4*.5,-k4*.6);")
# the grown-ups page sits behind the sun, under Little kid and Big kid
r('<button data-y="4">Big kid</button>\'','<button data-y="4">Big kid</button><button class="g104">Grown-ups</button>\'')
r("const f=()=>{for(const b of y.children)b.setAttribute('aria-pressed',(+b.dataset.y>2)===BG22())};","const f=()=>{for(const b of y.querySelectorAll('[data-y]'))b.setAttribute('aria-pressed',(+b.dataset.y>2)===BG22())};")
r("for(const b of y.children)b.onclick=tap14(()=>{setGrade(","y.querySelector('.g104').onclick=tap14(()=>{S.o22=0;y.hidden=true;page104()});for(const b of y.querySelectorAll('[data-y]'))b.onclick=tap14(()=>{setGrade(")
open(sys.argv[2],'w').write(s)
