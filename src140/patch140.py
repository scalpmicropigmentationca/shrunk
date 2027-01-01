# The big map: pinch to zoom. usage: patch140.py in.html out.html (after patch137)
import sys
s=open(sys.argv[1]).read()
if 'const pt=new Map;let pz=null,pt0=0' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
# the big map zooms with two fingers, drags with one, and a wheel works too (Joe, 1 Jan 2027: "when I go to pinch to zoom it glitches out")
r(":Math.max(w/300,H/230)}",":Math.max(w/300,H/230)*zm}")
r("let md='near',ctr=null,","let zm=1,md='near',ctr=null,")
r("im={c:pc137(Math.ceil(w/k),Math.ceil(H/k)),y:0,P:ctr,k,s,pv:im&&!im.all?im:null}}","const pv=im&&!im.all?im.y>=im.c.height||!im.pv?im:im.pv:null;if(pv)pv.pv=null;im={c:pc137(Math.ceil(w/k),Math.ceil(H/k)),y:0,P:ctr,k,s,pv}}")
i=s.index(" c.addEventListener('pointerdown',e=>{e.preventDefault();dn=[e.offsetX");j=s.index(" function tap(a,b){const g=hunt()",i)
s=s[:i]+""" const pt=new Map;let pz=null,pt0=0;// fingers on the map; a pinch keeps the spot between them in place
 const two=()=>{const[a,b]=[...pt.values()];return[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.max(12,Math.hypot(a[0]-b[0],a[1]-b[1]))]},
  aim=(P,x,y)=>{ctr=W().at(P,(w/2-x)/s,(y-H/2)/s)},
  zoom=(z,x,y,P)=>{if(md==='all'){if(z<=1.04)return 0;md='near';ctr=P;zm=.3;z=.3;im=null;card(null);scale();aim(P,x,y);pic();head();return 1}zm=Math.max(.24,Math.min(3.2,z));scale();aim(P,x,y);return 1};
 // a finger that lands on the frame or the title counts too (upright phones turn the whole game a quarter, so its place is turned back)
 const loc=e=>{const q=c.getBoundingClientRect();return Math.abs(q.width-w)>2&&Math.abs(q.width-H)<3?[e.clientY-q.top,q.right-e.clientX]:[(e.clientX-q.left)*w/q.width,(e.clientY-q.top)*H/q.height]};
 o.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const on=e.target===c;if(!on&&!pt.size&&e.target===o)return;e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch{}pt.set(e.pointerId,loc(e));if(pt.size===1){dn=[...pt.get(e.pointerId),0,0,0];pz=null;pt0=on?0:1}else{dn=null;pt0=1;if(pt.size===2&&!hunt()){const[x,y,d]=two();pz={d,z:md==='all'?1:zm,P:inv(x,y)}}}});
 c.addEventListener('pointermove',e=>{if(!pt.has(e.pointerId))return;pt.set(e.pointerId,loc(e));if(hunt())return;if(pz&&pt.size>=2){const[x,y,d]=two(),a=md;zoom(pz.z*d/pz.d,x,y,pz.P);if(a==='all'&&md==='near'){pz.d=d;pz.z=zm}return}if(!dn)return;const q=pt.get(e.pointerId),a=q[0]-dn[0],b=q[1]-dn[1];if(!dn[4]&&Math.hypot(a,b)<9)return;dn[4]=1;if(md==='all')return;ctr=W().at(ctr,(dn[2]-a)/s,(b-dn[3])/s);dn[2]=a;dn[3]=b});
 const up=e=>{if(!pt.delete(e.pointerId))return;if(pz&&pt.size<2){pz=null;if(md==='near'&&zm<.27){md='all';zm=1;im=null;scale()}pic();head()}if(pt.size)return;const q=dn;dn=null;if(pt0){pt0=0;return}if(!q||e.type==='pointercancel')return;if(q[4]){if(md!=='all')pic();return}tap(q[0],q[1])};for(const n of['pointerup','pointercancel','lostpointercapture'])c.addEventListener(n,up);
 let wt=0;c.addEventListener('wheel',e=>{e.preventDefault();if(hunt())return;const x=e.offsetX,y=e.offsetY;if(zoom((md==='all'?1:zm)*Math.exp(-e.deltaY*.0022),x,y,inv(x,y))){clearTimeout(wt);wt=setTimeout(()=>{if(o.hidden)return;if(md==='near'&&zm<.27){md='all';zm=1;im=null;scale()}pic();head()},140)}},{passive:false});
"""+s[j:]
r("if(md!=='all'&&L.dist(a,ctr)>420)continue;","if(md!=='all'&&L.dist(a,ctr)>far)continue;");r("if(md!=='all'&&L.dist(p.P,ctr)>420)continue;","if(md!=='all'&&L.dist(p.P,ctr)>far)continue;")
r("const S0=md==='all'?clamp(Math.min(w,H)/17,15,24):34,","const S0=md==='all'?clamp(Math.min(w,H)/17,15,24):clamp(34*Math.sqrt(zm),17,46),")
r("  // roads\n  x.strokeStyle='#fff3d8c0'","  const far=Math.min(L.ball?1500:9999,Math.max(420,w/s));\n  // roads\n  x.strokeStyle='#fff3d8c0'")
s=s.replace("if(md!=='all')word87(x,p.n,","if(md!=='all'&&zm>.5)word87(x,p.n,")
r("md='near';ctr=P;im=null;scale();pic();head()}}\n function draw()","md='near';zm=1;ctr=P;im=null;scale();pic();head()}}\n function draw()")
r("md=md==='all'?'near':'all';ctr=","md=md==='all'?'near':'all';zm=1;ctr=")
r("md='near';bad=0;ctr=g?g.C:","md='near';zm=1;pt.clear();pz=dn=null;pt0=0;bad=0;ctr=g?g.C:")
r("x.beginPath();for(const[a,b]of L.LK){","x.beginPath();if(md==='all')for(const[a,b]of L.LK){")
open(sys.argv[2],'w').write(s)
