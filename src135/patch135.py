# Everybody starts with a bow and arrows instead of the star wand (Joe, 31 Dec 2026). usage: patch135.py in.html out.html
import sys
s=open(sys.argv[1]).read()
if 'bow135' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
# ---- who holds it: everybody, from the first step. The chest is where the shield comes from
r("const arm72=p=>{const S=TM;if(WP72)return true;if(S?.st!==4||p.gh||S.W.d72&&!(S.kt72>0)&&!S.bf?.ld)return false;if(S.bf&&S.bf.ld&&S.bf.st!=='fin'||(S.bd72||[]).some(e=>bot72(e,p))){if(!(p.nd72>S.t)){p.np72=S.t;note(880,.07,.03,'triangle');note(1319,.12,.03,'triangle')}p.nd72=S.t+1}return p.nd72>S.t};",
"""const shd135=()=>{const S=TM;return!S.W?.d72||S.kt72>0||!!S.bf?.ld},
 // somebody to aim at close by? Then the bow button lights up and comes before waving and looking
 foe135=p=>{const S=TM;return S?.st===4&&!p.gh&&(!!(S.bf&&S.bf.ld&&S.bf.st!=='fin')||(S.bd72||[]).some(e=>bot72(e,p)))};
const arm72=p=>{const S=TM;if(WP72)return true;if(S?.st!==4||S.ngt||p.gh)return false;if(!(p.nd72>S.t)){p.np72=S.t;note(880,.07,.03,'triangle');note(1319,.12,.03,'triangle')}p.nd72=S.t+1;p.ns135=!shd135();return true};
// ======== BOW AND ARROWS (Joe, 31 Dec 2026): everybody starts with a bow. A tap lets an arrow fly, and it helps you aim. The star wand is on the shelf, not deleted: ls90h and ls90b still draw it
const aim135=p=>{const S=TM,sx=Math.sin(p.yaw),sz=Math.cos(p.yaw),F=S.bf;let b=null,m=1e9;const go=(e,x,y,z,R1,w)=>{const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz)||.01,c=(dx*sx+dz*sz)/d;if(d>R1||Math.abs(y-p.y-.9)>6||c<-.35&&d>5)return;const v=d*(1.7-c*.7)+w;if(v<m){m=v;b=[x,y,z]}};
 for(const e of S.bd72||[])if(e.st!=='off'&&!e.dm)go(e,e.x,e.y+.8,e.z,13,0);
 if(F&&F.ld&&F.g&&F.st!=='fin'&&F.st!=='in'){for(const e of F.pj||[])if(e.sp&&e.st===2)go(e,e.x,e.y+.5,e.z,12,-6);go(F,F.x,F.g.y+1.8,F.z,11,1)}
 if(!b){const e=aim44(p,8);if(e)b=[e.x,Math.max(e.y+.4,p.y+.5),e.z]}return b};
function shoot135(p,i){const S=TM,f=f44(p);if(S.t-f.pT<.24)return;if(!foe135(p)&&boop73(p)){f.pT=S.t;p.ch=Math.max(p.ch||0,.3);return}f.pn=0;f.pT=S.t;p.hmT=S.t;const a=aim135(p);if(a)p.yaw=Math.atan2(a[0]-p.x,a[2]-p.z);
 const x=p.x+Math.sin(p.yaw)*.45,y=p.y+.95,z=p.z+Math.cos(p.yaw)*.45,V=30;let dx=Math.sin(p.yaw),dy=.03,dz=Math.cos(p.yaw);if(a){const q=Math.hypot(a[0]-x,a[1]-y,a[2]-z)||1;if(q>.8){dx=(a[0]-x)/q;dy=(a[1]-y)/q;dz=(a[2]-z)/q}}
 (S.ar135??=[]).push({x,y,z,vx:dx*V,vy:dy*V,vz:dz*V,l:.46,i,c:CC4[id4(i)]||'#ffd23d'});if(S.ar135.length>18)S.ar135.shift();note(520,.09,.05,'triangle');note(260,.13,.045,'triangle');nz52(.07,.05,2600);say44(i,.25)}
// an arrow stops at the first thing it meets. Gold buttons and stars never get in its way
function fly135(dt){const S=TM;if(!S.ar135?.length)return;S.ar135=S.ar135.filter(q=>{q.l-=dt;const n=Math.max(1,Math.ceil(Math.hypot(q.vx,q.vy,q.vz)*dt/.8));for(let k=0;k<n;k++){q.x+=q.vx*dt/n;q.y+=q.vy*dt/n;q.z+=q.vz*dt/n;if(hit43(q.x,q.y,q.z,.85,1)){if(S.bf?.ld&&S.bf.cd>0)S.bf.cd=Math.max(S.bf.cd,.6);GFX.yarnFx?.('conf',q.x,q.y,q.z,'',1.1);GFX.yarnFx?.('puff',q.x,q.y,q.z,q.c,1);S.k44=Math.max(S.k44||0,.55);squeak9(id4(q.i),.05);say44(q.i,.5);return false}if(wall43({y:q.y-1},q.x,q.z)){GFX.yarnFx?.('puff',q.x,q.y,q.z,'#f2dfc6',.7);note(180,.06,.04,'triangle');return false}}return q.l>0})}""")
r("function hit43(x,y,z,r){const S=TM;let n=hit52(x,y,z,r)+bh53(x,y,z,r)+hitb72(x,y,z,r);for(const e of S.stl||[])","function hit43(x,y,z,r,ar){const S=TM;let n=hit52(x,y,z,r)+bh53(x,y,z,r)+hitb72(x,y,z,r);if(!ar)for(const e of S.stl||[])")
r("if(job&&!WP72||!arm72(p))return pat72(p,i,job);const S=TM","if(job&&!WP72||!arm72(p))return pat72(p,i,job);if(!WP72)return shoot135(p,i);const S=TM")
r("shld72(p,i,dt,hold&&arm72(p))","shld72(p,i,dt,hold&&arm72(p)&&shd135())")
r("hot:on44()&&!WP72&&arm72(p),","hot:on44()&&!WP72&&foe135(p),")
r("if(on44()&&!WP72&&!(c&&c.hot)&&arm72(p)){","if(on44()&&!WP72&&!(c&&c.hot)&&foe135(p)){")
# a bouncing thimble only shoves you back when you stand right beside it
r("p.f44&&(p.f44.lu={x:dx/d*7,z:dz/d*7,t:.14});note(1568","d<3.2&&p.f44&&(p.f44.lu={x:dx/d*7,z:dz/d*7,t:.14});note(1568")
# arrows fly, and everybody shows the bow, every frame. A new level starts with an empty sky and one short tip
r("S.nw72=!WP72;const H=hu72(),L=S.p[myI()];","S.nw72=!WP72;const H=hu72(),L=S.p[myI()];if(!WP72&&!S.ngt){for(const p of H)arm72(p);if(!S.cn&&!S.nx)fly135(dt);else S.ar135=[];if(!S.tp135&&S.t>8.2&&!(S.tip72?.t>0)&&!S.cn&&!S.nx){S.tp135=1;S.tip72={s:'Tap to shoot your bow!',t:3}}}")
r("S.ey72=[];S.tip72=null;S.kt72=undefined;","S.ey72=[];S.ar135=[];S.tip72=null;S.kt72=undefined;")
r("s:'Star wand and shield!'","s:'You got the shield!'")
r("s:'Tap to strike. Hold for the shield!'","s:'Tap to shoot. Hold for the shield!'")
r("the needle and the button are yours","the shield is yours")
r("One more strike!","One more hit!",2);r("Two more strikes!","Two more hits!")
r("He is crying! Whack him!","He is crying! Shoot!",1);r("Whack it back!","Shoot it back!",2)
# ---- the drawing: a curved wooden bow with a string, and an arrow with a star on the tip. Built pointing forward (+z)
r("ls90b=c=>[","bw135=()=>[...Array.from({length:17},(_,i)=>{const a=(i/16-.5)*2.5;return d(i%4===2?\"#ffd23d\":i%2?\"#b4713c\":\"#c98c5f\",0,Math.sin(a)*1.02,Math.cos(a)*.72-.23,.105,.115,.105)}),d(\"#ff5f7a\",0,0,.49,.15,.24,.15),...[-1,1].map(q=>d(\"#fff6e6\",0,q*.98,.02,.12)),...[-1,1].map(q=>R(\"#fff6e6\",0,q*.48,-.12,.022,.022,1.02,[q*.29,0,0]))],ar135=c=>[R(\"#e8cfa0\",0,0,.36,.045,.045,1.3,[P/2,0,0]),at(\"#ffe04d\",0,0,1.08,.24),d(\"#fffbe6\",0,0,1.14,.08),...[0,1,2,3].map(q=>d(c,Math.cos(q*1.571)*.1,Math.sin(q*1.571)*.1,-.2,q%2?.045:.12,q%2?.12:.045,.2))],ls90b=c=>[")
a='_=f("nd"+m,"ndl",()=>I(ls90h()));let _b=f("nb"+m,"nbl"+m%6,()=>I(ls90b(q9)),'
r(a,'_=f("nd"+m,"ndb",()=>I(bw135()));let _b=f("nb"+m,"nba"+m%6,()=>I(ar135(q9)),')
r("emissive:q9,emissiveIntensity:.6,","emissive:q9,emissiveIntensity:.18,")
i=s.index('let v=y.o.rotation.y;M&&p.pn===2?_.rotation.set(1.5');j=s.index('{let A=h.su72||0,S=y.o.matrixWorld',i)
s=s[:i]+'let v=y.o.rotation.y,u5=e.t-(p.pT??-9),k5=u5>=0&&u5<.16?1-u5/.16:0;let a5=u5>=0&&u5<.5?1:u5<.8&&u5>=0?(.8-u5)/.3:0;w.copy(Rn(.46-a5*.1,.42,.12+a5*.08-k5*.07).applyMatrix4(y.o.matrixWorld)),_.position.copy(w),_.rotation.set(-k5*.12,v+1.05*(1-a5)+.25*a5,-.3),_.scale.setScalar(1.02*x*(1+k5*.08)),_b.rotation.order="YXZ",_b.rotation.copy(_.rotation),_b.position.copy(_.position),_b.scale.copy(_.scale),_b.castShadow=!1,_b.visible=!(u5>=0&&u5<.2);if(!h.ns135)'+s[j:]
r('M&&g<.7&&Math.random()<.7&&Co("puff",h.x+Math.sin(_.rotation.y)*1.6,h.y+.9,h.z+Math.cos(_.rotation.y)*1.6,q9,.5)}),a){','}),e.st===4&&e.ph==="play"&&(e.ar135||[]).forEach((h,m)=>{let y=f("ar"+m,"arf"+h.c,()=>I(ar135(h.c)));y.position.set(h.x,h.y,h.z),y.rotation.order="YXZ",y.rotation.set(-Math.atan2(h.vy,Math.hypot(h.vx,h.vz)),Math.atan2(h.vx,h.vz),0),y.scale.setScalar(1.35),k(i.glow,h.x,h.y,h.z,1.5,1,1.5,1.57,0,0,h.c)}),a){')
# the chest: only the shield comes up
r('A.position.set(y[0]-.85,w-.7,y[2]),A.rotation.set(0,p*2.6,.18),A.scale.setScalar(1.15*v);','A.visible=!1;')
r('C.position.set(y[0]+.85,w+.2,y[2])','C.position.set(y[0],w+.2,y[2])')
# the button: a bow and an arrow
i=s.index('Object.assign(Nt,{ndl72:()=>I([');j=s.index('])});',i)
s=s[:i]+'Object.assign(Nt,{ndl72:()=>{let g=I([...bw135(),...ar135("#ff6ad5")]);return g.rotateY(P/2),g.rotateZ(P/4),g.scale(.95,.95,.95),g.translate(-.2,.76,.1),g}});'+s[j+5:]
open(sys.argv[2],'w').write(s)
