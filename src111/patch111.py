# The Sound Zipper in ABC Garden. usage: patch111.py in.html out.html (after patch110)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'SZ111=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
r("function R75(e,t,n,i,s,a){",open(H+'/gfx111.js').read()+"\nfunction R75(e,t,n,i,s,a){")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game111.js').read().replace('/*CLIPS*/',open(H+'/clips.json').read().strip())+k)
# ABC Garden: after every five letters the Rhyme Patch or the Sound Zipper, in turns. The zipper starts once ten letters are met
r("V.l104=V.ls;if(RH104.want())return RH104.open(S,V)}","V.l104=V.ls;const a=RH104.want(),b=(q.i>9||q.r>0)&&SZ111.want(),z=b&&(!a||g104('zt111',0)===1);if(a||b)p104('zt111',z?0:1);if(z)return SZ111.open(S,V);if(a)return RH104.open(S,V)}")
r("Object.assign(V,{q,rh:null,","Object.assign(V,{q,rh:null,zp:null,")
r("if(V.rh)RH104.tick(S,V,dt);","if(V.rh)RH104.tick(S,V,dt);else if(V.zp)SZ111.tick(S,V,dt);")
r("if(V.rh)return RH104.hud(x,w,h,S,V,u);","if(V.rh)return RH104.hud(x,w,h,S,V,u);if(V.zp)return SZ111.hud(x,w,h,S,V,u);")
r("||PZ9||TM.vs.rh)return;const V=TM.vs;","||PZ9||TM.vs.rh||TM.vs.zp)return;const V=TM.vs;")
r("if(e.repeat||V.ph87!=='ask')return;const b=V.B.find","if(V.zp&&!e.repeat)SZ111.key(S,V,c);if(e.repeat||V.ph87!=='ask')return;const b=V.B.find")
r("let k4=V.rh?(q=>q*q*(3-2*q))(V.rh.cm||0):0;","let k4=V.rh||V.zp?(q=>q*q*(3-2*q))((V.rh||V.zp).cm||0):0;")
r("V.go===q)K75.D(o.glow,q.x,.1,q.z+1,7,1,5,0,0,0,\"#ffe08a\")}","V.go===q)K75.D(o.glow,q.x,.1,q.z+1,7,1,5,0,0,0,\"#ffe08a\")}Z111(e,t,o,V,b);")
# the music steps back while a letter says its sound
r("if(speechSynthesis.speaking)v*=.4","if(speechSynthesis.speaking||performance.now()<tk111)v*=.4")
# the voice was allowed to speak only at the end of a game, so every learning game was silent. Now it reads out loud in the learning games, once sound is on. The old rule stays everywhere else
r("||read&&D?.home);","||read&&(D?.home||D?.team&&TM?.ph==='play'&&['abc','type','book','snip','mail','cook','corner','brawl','rush','globe','woods'].includes(TM.vs?.kd)));")
# the grown-ups page
r("ST104={","ST104={bln:3,")
r("{k:'bln',t:0,n:'Putting three sounds together: c, a, t is cat',nx:1,","{k:'bln',t:0,n:'Putting three sounds together: c, a, t is cat',g:'zip',w:'The Sound Zipper in ABC Garden, after ten letters',")
r("go14(l.q.g==='rhyme'?'abc':l.q.g);if(l.q.g==='rhyme')RH104.open(TM,TM.vs)","go14(l.q.g==='rhyme'||l.q.g==='zip'?'abc':l.q.g);if(l.q.g==='rhyme')RH104.open(TM,TM.vs);if(l.q.g==='zip')SZ111.open(TM,TM.vs)")
open(sys.argv[2],'w').write(s)
