# The Dollhouse (Adventure level 3): the hop courses take two. usage: patch157.py in.html out.html (after patch156)
import sys
s=open(sys.argv[1]).read()
if 'hide157' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
# everything a piece builds stays folded away until the step before it is done, and that step always needs two
r("const RL=[\n","const hide157=(B,f,bank=1)=>{const n=B.box.length,k=B.steps.length-1;f();for(const b of B.box.slice(n+bank)){b.nk72=k;b.m72=1}},\n // who counts on the gold rings in the Dollhouse: anybody awake, so a third friend can do it too\n ring157=()=>TM.ch===4?all4().filter(p=>p&&!p.gh&&!p.cz&&!p.fort&&p.x>-100):TM.p;\nconst RL=[\n")
i=s.index("hi:[[0,'A dollhouse!'],[1,'It is HUGE!']]");a=s.rindex('\n',0,i)+1;e=s.index('\n',i);L=s[a:e]
def q(x,y):
    global L
    assert L.count(x)==1,(L.count(x),x);L=L.replace(x,y)
# the doorbell brings out the stairs
q("B.boost(4.4,{by:[[1,'Thanks, Jade.']]});","hide157(B,()=>B.boost(4.4));")
# new: a second bell, and the stepping stones come up
q("B.hold(1,12,{hi:[[0,'Hold it for me?'],[1,'I got you.']]});","B.pair({m:'bell2',hi:[[1,'Where are the stones?'],[0,'Ring it with me!']],by:[[0,'Up they come!']]});hide157(B,()=>B.hold(1,12));")
# catch up with the rabbit together: the next stairs, and then the rug rolls out
q("B.ck();B.chase([[-4,7],[4,13],[-3,19],[3,23]]);B.boost(4.4);","B.ck();B.chase([[-4,7],[4,13],[-3,19],[3,23]]);hide157(B,()=>B.boost(4.4));")
q("B.carry('thimble',{hx:2.7,hi:[[1,'It is a giant hat!']]});","hide157(B,()=>B.carry('thimble',{hx:2.7}),0);")
# the flag stands before the big thimble, not on the rug that is still rolled up
q("B.ck();hide157(","hide157(");q("B.pair({m:'thimble',T:2.6","B.ck();B.pair({m:'thimble',T:2.6")

s=s[:a]+L+s[e:]
r("on=[g.A,g.B].map(a=>S.p.some(p=>nearR(p,a,1.6)))","on=[g.A,g.B].map(a=>ring157().some(p=>nearR(p,a,1.6)))")
# and they are really out of sight until then
r("for(let p of e.box)if(p.hk!==void 0){let g=s.bm[e.box.indexOf(p)];","if(!a.d72&&s.ms7)e.box.forEach((p,j)=>{if(s.ms7[j])for(let[m,y]of s.ms7[j]){m.position.y=y+p.cy-p.y;m.visible=p.cy>p.y-30}});for(let p of e.box)if(p.hk!==void 0){let g=s.bm[e.box.indexOf(p)];")
r("let s=Pt;s.bm=[];let a=(f,l,c,u,h=1,m=0)","let s=Pt;s.bm=[];s.ms7={};let kp=(F,j)=>(...q)=>{let m=F(...q);m&&(s.ms7[j]||(s.ms7[j]=[])).push([m,m.position.y]);return m};let a=(f,l,c,u,h=1,m=0)")
r("c=cb(f,h,e,n,i);","{let z=f.nk72!==void 0&&!e.W?.d72;c=cb(f,h,e,z?kp(n,l):n,z?kp(i,l):i)}")
r("if(e.w<8||e.d<9||e.mv||","if(e.w<8||e.d<9||e.nk72!==undefined||e.mv||")
# the word card said MOUSE under a rabbit: the word is the animal that really stands there, in every story level
r("zk138=k=>{let o=zo138(k)","zw157=window.zw157=k=>{let o=zo138(k);return o&&window.Z138?.(o)||''},\nzk138=k=>{let o=zo138(k)")
r("const WD22={","const wd157=w=>(window.zw157?.(w)||'').toUpperCase().replace(/^KING$/,'MONKEY')||WD22[w];\nconst WD22={")
r("word22(WD22[L.boss],","word22(wd157(L.boss),");r("word22(WD22[w],()","word22(wd157(w),()")
# a friend with the same plushie as you (number 100.5) had no weapon, and the page kept stumbling over it
r("K143[(Number(k)||0)*3%8]","K143[Math.floor(Number(k)||0)*3%8]")
open(sys.argv[2],'w').write(s)
