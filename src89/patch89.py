# Layers and finds, the treasure locker, a bigger bed, mermaids, Levels button, Invite everywhere, holo logo. usage: patch89.py in.html out.html (after patch88)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'mm89' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
# pictures
g=open(H+'/gfx89.js').read();i=g.index('/* ---- THE FINDS')
r("function me(e,t,n={}){qM(e,t,n),Lx(e,t,n),qv(e,t)}",g[:i]+"function me(e,t,n={}){qM(e,t,n),Lx(e,t,n),qv(e,t),mm89(e,t,n),dr89(e)}")
r("function Y_(e,t,n,i,s){let a=e.R.bed.bd",g[i:]+"function Y_(e,t,n,i,s){R89(e,t,n,Pt,s);let a=e.R.bed.bd")
# who has a tail
r("me(l,t+f*1.3,u?{hold:1,both:1","l.mm=o.mm,me(l,t+f*1.3,u?{hold:1,both:1")
r("me(ut,t+K*.7,","ut.mm=Q.mm,me(ut,t+K*.7,")
r("me(w,t+_*1.3,x.ch>0?{cheer:1}:x.on?x.run?","w.mm=x.mm,me(w,t+_*1.3,x.ch>0?{cheer:1}:x.on?x.run?")
r("K75.ye(m,t+g*1.3,pose);return m};\n if(V.kd===\"maze\")","m.mm=p.swm;K75.ye(m,t+g*1.3,pose);return m};\n if(V.kd===\"maze\")")
r("[p.x,p.y,p.z]=p.sf;p.y+=.5;p.vy=0;p.lk=null;p.tb=1.1;note(300,.2,.05,'triangle');note(600,.2,.05,'triangle');giggle(S.p.indexOf(p))}if(S.ch===14)","[p.x,p.y,p.z]=p.sf;p.y+=.5;p.vy=0;p.lk=null;p.tb=1.1;if(S.W.env.wat&&!p.gh)splash89(p,4);note(300,.2,.05,'triangle');note(600,.2,.05,'triangle');giggle(S.p.indexOf(p))}if(S.ch===14)")
r("tick52(dt);tick72(dt);tick73(dt)}team22(dt)}","tick52(dt);tick72(dt);tick73(dt)}tick89(dt);team22(dt)}")
r('Vn("f"+e+t+(n?JSON.stringify(n):""),()=>','Vn("f"+e+t+(n?JSON.stringify(n):"")+(window.wr89?.key(e)||""),()=>')
r("if(!l||(W_(r,l),!r.lt))return;","if(!l||(l.nw89=1,W_(r,l),!r.lt))return;")
# the big bed: wide enough for the whole crew
r("""T("#c98a5e",.35,-.6,-.15,1.95,.34,1,[0,0,0],.12),T("#c98a5e",1.28,-.28,-.15,.16,.9,1.05,[0,0,0],.07),T(Ii,.35,-.4,-.15,1.8,.22,.92,[0,0,0],.1),...Ht(pe.pil(Ii),.98,-.17,-.18,.5,-.4),T("#ff8fb8",.02,-.28,-.12,1.2,.24,1.02,[0,0,0],.11),...[-.4,-.1,.2].map(e=>T("#ffd0e0",e,-.27,-.12,.1,.26,1.04,[0,0,0],.05)),...Ht(pe.bear(),.62,.02,.02,.42)]""",
"""T("#c98a5e",.04,-.6,.05,2.57,.34,1.4,[0,0,0],.12),T("#c98a5e",1.28,-.18,.05,.18,1.16,1.5,[0,0,0],.08),T("#c98a5e",-1.2,-.5,.05,.14,.56,1.46,[0,0,0],.06),T(Ii,.04,-.4,.05,2.38,.22,1.3,[0,0,0],.1),...Ht(pe.pil(Ii),.94,-.17,-.3,.58,-.4),...Ht(pe.pil("#ffd0e8"),.94,-.17,.36,.58,-.4),T("#ff8fb8",-.32,-.28,.06,1.66,.24,1.42,[0,0,0],.11),...[-.95,-.63,-.31,.01,.33].map(e=>T("#ffd0e0",e,-.27,.06,.1,.26,1.44,[0,0,0],.05)),...Ht(pe.bear(),.52,.06,.04,.5)]""")
r("bed:[[-.65,1.35,-.65,.4,.74,1]]","bed:[[-1.28,1.35,-.65,.78,.74,1],[-2.83,-1.67,-.8,-.28,9]]")
r("a.z-(k==='wash'||k==='bed'||k==='claw'?.3:.9)]","a.z-(k==='bed'?-.5:k==='wash'||k==='claw'?.3:.9)]")
r("[a.x+.35+(j%4)*1.02,1.9+(j>>2)*.12,a.z-3.05+(j>>2)*.75]","[a.x-.7+(j%4)*1.32,1.9+(j>>2)*.12,a.z-3.05+(j>>2)*1.05]")
r("[r+.35+y.j%4*1.02,1.9+(y.j>>2)*.12,f-3.05+(y.j>>2)*.75]","[r-.7+y.j%4*1.32,1.9+(y.j>>2)*.12,f-3.05+(y.j>>2)*1.05]")
r("[a.x+2-c*1.35-k*.12,1.72+k*.4+c*.2,a.z-1.75-k*.5]","[a.x+2.1-c*1.75,1.72+(3-k)*.13,a.z-1.1-k*.72]")
r("M.position.set(r+.15+p*.57,1.78+","M.position.set(r-1.05+p*.76,1.78+");r("Math.sin(t*1.7)*.03:0),f-2.5),","Math.sin(t*1.7)*.03:0),f-2.2),")
r('M.scale.set(g,a.ph==="night"?1.5:1,1)','M.scale.set(g*1.32,a.ph==="night"?1.5:1,1.16)')
r("p.position.set(r-.05+h*3.45,2.05,f-2.55)","p.position.set(r-1.4+h*4.6,2.05,f-2.2)")
# the house: finds and the locker
r("function do48(p){const S=TM,T=S.wh,k=near48(p);NZ.id[p.c]=0;","function do48(p){const S=TM,T=S.wh,k=near48(p);NZ.id[p.c]=0;if(use89(p))return;")
r("k=p&&ic48(p);b.hidden=h||!!T.tb;","k=p&&(ic89(p)||ic48(p));b.hidden=h||!!T.tb;")
# digging
r("if(TL()){tlDug(i,t);lootDug(i)}","if(TL()){tlDug(i,t);lootDug(i);if(Y(i)>TOP)dig89(i)}")
r(" const tg=[];for(const p of N.pl)if(same69(p.c)){"," flock89(c,sx,sy,T);coins89(c,sx,sy,T);const tg=[];for(const p of N.pl)if(same69(p.c)){")
r("const sx=x=>(x-cam.x+.5)*T,sy=y=>(y-cam.y+.5)*T,on=(x,y)=>x>-T*2","const sx=x=>(x-cam.x+.5)*T,sy=y=>(y-cam.y+.5)*T;fort89(c,sx,sy,T,t);const on=(x,y)=>x>-T*2")
# a level you pick starts from the beginning, also the one you were in
r("S.pkd=+b.dataset.c===(PF.sh1||0)&&((PF.sk2||0)>0||PF.v9)?0:1;","S.pkd=1;")
r('<div class="ps9 lv"><div class="gr9">','<div class="ps9 lv"><p class="h89">Pick a level. It starts from the beginning!</p><div class="gr9">')
# invite in every game
r("can68=()=>!LK.g&&!!game20()&&","can68=()=>!LK.g&&(!!game20()||!!D?.sky&&SY?.ph==='play')&&")
r("function skyTick(dt,t){const S=SY,p=S.p;","function skyTick(dt,t){const S=SY,p=S.p;fly89(S,dt);")
end="window.waxhollow={startWk,"
r(end,open(H+'/game89.js').read()+"\n"+end)
open(sys.argv[2],'w').write(s)
