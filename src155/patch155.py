# Night Shift: every job takes two. usage: patch155.py in.html out.html (after patch154)
import sys
s=open(sys.argv[1]).read()
if 'hold155' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
# ---- lights for the lantern instead of batteries (the battery stays in the other levels)
r('batt:()=>I([R("#5fd07a"','ljar:()=>I([d("#ffdf6e",0,.78,0,.5),d("#ffd23d",.36,1,.2,.15),d("#ffb84d",-.38,.6,.24,.14),d("#ffffff",.1,1.1,.34,.12),d("#ffd23d",0,.36,.36,.13),R("#b4532c",0,1.34,0,.2,.26,.2),d("#ffd98a",0,1.52,0,.13)]),batt:()=>I([R("#5fd07a"')
r("S0('get',{m:'batt',at:[[-15,2],[15,4],[-12,-12],[13,-13]],hi:[[2,'Day one! Find batteries!']],by:[[1,'The lantern is hungry!']]})","S0('get',{m:'ljar',at:[[-15,2],[15,4],[-12,-12],[13,-13]],hi:[[2,'Day one! Find lights for the lantern!'],[1,'They are big. We lift together!']],by:[[1,'The lantern is full of light!']]})")
r("ms:['batt','batt','batt','batt'],at:[[-15,3]","ms:['ljar','ljar','ljar','ljar'],at:[[-15,3]")
r("ms:['batt','blockw',PF.cos","ms:['ljar','blockw',PF.cos")
r("each:['Batteries!','A big block!'","each:['Light!','A big block!'")
# ---- a light is too big for one: both stand at it, then it flies to the lantern. Counted out loud
r("get:{pos(i,g){const S=TM,R=S.R,p=S.p[i];let b=null,m=1e9;const n=g.at.length;","get:{pos(i,g){const S=TM,R=S.R,p=S.p[i];let b=null,m=1e9;const n=g.at.length;if(S.ch===14){const L=S.p[soloR()?S.me:0];for(let k=0;k<n;k++)if(!(R.m>>k&1)){const a=g.at[k],d=Math.hypot(L.x-a[0],L.z-a[1]);if(d<m){m=d;b=[a[0]+(i?.9:-.9),a[1]]}}m=-1}")
r("b=a}}if(S.ch===14&&b){const s","b=a}}if(S.ch===14&&b){if(Math.hypot(p.x-b[0],p.z-b[1])<3)return b;const s")
r("tick(g){const S=TM,R=S.R;g.at.forEach((a,k)=>{if(!(R.m>>k&1)&&S.p.some(p=>Math.hypot(p.x-a[0],p.z-a[1])<1.5&&Math.abs(p.y-g.y)<2.4)){R.m|=1<<k;","tick(g){const S=TM,R=S.R;g.at.forEach((a,k)=>{if(!(R.m>>k&1)&&(S.ch===14?two155(a):S.p.some(p=>Math.hypot(p.x-a[0],p.z-a[1])<1.5&&Math.abs(p.y-g.y)<2.4))){R.m|=1<<k;if(S.ch===14)fly155(a,R.m);")
# ---- the lantern: one holds, one winds. Nobody can do it alone
r("// ======== NIGHT SHIFT RIDES","""// ======== NIGHT SHIFT, every job takes two (Joe, 1 Jan 2027). Whoever is awake counts: a friend, or the helper when you play alone
const up155=()=>all4().filter(p=>p&&!p.gh&&!p.cz&&!p.fort&&p.x>-100),
 // somebody else at the lantern, holding it still
 hold155=i=>up155().some(p=>p!==all4()[i]&&Math.hypot(p.x,p.z+3)<4.8),
 // somebody at the lantern while somebody else is out there
 team155=()=>{const A=up155(),h=A.filter(p=>Math.hypot(p.x,p.z+3)<4.8).length;return h>0&&h<A.length},
 two155=a=>{const S=TM,n=up155().filter(p=>Math.hypot(p.x-a[0],p.z-a[1])<2.4).length;if(n===1&&!(S.w155>S.t)){S.w155=S.t+5;talk(0,'Big light! Lift it with me!')}return n>1},
 fly155=(a,m)=>{const S=TM,n=m.toString(2).replace(/0/g,'').length;S.p.forEach(p=>p.ch=.6);for(let k=0;k<9;k++)setTimeout(()=>{if(TM!==S)return;const u=k/8;tPuff(a[0]*(1-u),1.4+Math.sin(u*Math.PI)*4+u*1.4,a[1]+(-3-a[1])*u,k===8?40:9,1);if(k===8)note(523*Math.pow(1.19,n),.3,.07,'triangle')},k*70);talk(1,n+(n>1?' lights!':' light!'))};
// ======== NIGHT SHIFT RIDES""")
r("if(i===me)return R.a<.4||S.p[1-i]&&!soloR()&&i===1?lan:hunt();return S.p[me]&&Math.hypot(S.p[me].x,S.p[me].z+3)<4.4?hunt():lan}","if(i===me)return R.a<(R.o?.58:.4)||R.k155||S.p[1-i]&&!soloR()&&i===1?lan:hunt();return S.p[me]&&Math.hypot(S.p[me].x,S.p[me].z+3)<4.4&&R.a>.62&&!R.o&&!R.k155?hunt():lan}")
r("return R.a<.93?{k:'wkey3',hot:R.a<.6,f:()=>{RT.night.wind(i)}}:null;const kg=R.o&&g.king&&R.h<3&&","return R.a<.93?hold155(i)?{k:'wkey3',hot:R.a<.6||!!R.k155,f:()=>{RT.night.wind(i)}}:{k:'wkey3',hot:false,f:()=>{if(!(S.w155>S.t)){S.w155=S.t+3;talk(i,'Hold it for me!')}}}:null;const kg=R.o&&g.king&&R.h<3&&team155()&&")
r("hit(g,n){const S=TM,R=S.R;R.h+=n;","hit(g,n){const S=TM,R=S.R;if(!team155()){R.m=.9;if(!(S.w155>S.t)){S.w155=S.t+5;talk(1,'One of us holds the lantern!')}return}R.h+=n;")
r("if(!(g.food&&R.t<14))R.a=Math.max","if(!(g.food&&R.t<14)&&!R.k155)R.a=Math.max")
r("{R.w=6;talk(1,'Wind the lantern!')}if(soloR()){const o=1-S.me,p=S.p[o];if(Math.hypot(p.x,p.z+3)<4&&R.a<.55&&(R.ps-=dt)<0)","{R.w=6;talk(1,'One holds it, one winds it!')}if(soloR()){const o=1-S.me,p=S.p[o];if(Math.hypot(p.x,p.z+3)<4&&hold155(o)&&(R.a<.55||R.k155&&R.a<.93)&&(R.ps-=dt)<0)")
r('night={init(g,R){R.a=1;','night={init(g,R){R.k155=0;R.ps=1;R.a=1;')
# ---- the night is over when two of you wake the sun
r("if(!g.king&&R.t>g.T&&!S.ob.some(e=>!e.pop))nxt()}};","if(!g.king&&R.t>g.T&&!S.ob.some(e=>!e.pop)){if(!R.k155){R.k155=1;R.a=Math.min(R.a,.5);R.ps=1.2;talk(2,'Wake the sun! One holds, one winds!')}else if(R.a>=.93){fanfare();tPuff(0,5,-3,90,1);nxt()}}}};")
# ---- alone, your helper is always there to see, never hidden inside you
r("const g7=W.steps?.[S.R?.s],need=!!g7&&!S.cn&&!S.nx&&!['go'","const g7=W.steps?.[S.R?.s],need=!!g7&&!S.cn&&!S.nx&&(S.ngt&&g7.ty!=='dawn'||!['go'")
r("'bf','hall','cavein'].includes(g7.ty);","'bf','hall','cavein'].includes(g7.ty));")
r("here=need&&Math.abs(","here=need&&S.ngt||need&&Math.abs(")
open(sys.argv[2],'w').write(s)
