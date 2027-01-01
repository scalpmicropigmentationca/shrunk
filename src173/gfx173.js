// ======== SMALL AND CHUBBY (Joe, 1 Jan 2027, with a picture: "I didn't want the cars to be that big, I like small cars and jets like this, and helicopters")
// The same five rides, squeezed short like a toy: big wheels close together, round hips, a roll bar. Our own shapes, no real car. BIG173=1 brings the long ones back
window.BIG173=0;
// push every point of a part through f
var wrp173=(g,f)=>{let p=g.attributes.position;for(let i=0;i<p.count;i++){let q=f(p.getX(i),p.getY(i),p.getZ(i));p.setXYZ(i,q[0],q[1],q[2])}p.needsUpdate=!0;return g},
 car173=[[36,"#fff6ee"],[40,"#33283c"],[48,"#fff6ee"]].map(([n,d],k)=>c=>{let F=car137[k];if(window.BIG173)return c?F(c):F();let{u,C,N,w,P}=K75,cc=c||["#e5303f","#f7dc2e","#35b9d6"][k],R=[1.02,1.06,1][k],L=(c?F(c):F()).slice(0,-n).map(g=>wrp173(g,(x,y,z)=>[x*.9,y<.3?y+.14:.44+(y-.3)*1.12,z*.6]));
  return[...L,...[-1,1].flatMap(s=>[-1,1].flatMap(f=>[u(cc,s*1.38,1.18,f*1.38,.52,1.16-(f>0?.08:0),1.2),...wl7(s*1.66,f*1.38,R,.62,["#dfe3ee","#4a4458","#f2f4fa"][k],[5,6,8][k])])),N(d,0,1.72,-.98,.78,.12,[0,0,0],P),...[-.6,.6].map(x=>u("#fff8dc",x*1.75,1.2,2.16,.3,.26,.16)),w(cc,0,.5,2.2,2.5,.3,.3,[0,0,0],.14),w(cc,0,.5,-2.2,2.5,.3,.3,[0,0,0],.14)]}),
 hw173=(x,y,z)=>[x*1.02,y*1.06,z<-1.6?-1.28+(z+1.6)*.5:z*.8],
 hel173=()=>window.BIG173?hel137():hel137().map(g=>wrp173(g,hw173)),
 rot173=()=>window.BIG173?rot137():rot137().map(g=>wrp173(g,(x,y,z)=>[x*.66,y*1.2,z*.66])),
 tro173=()=>window.BIG173?tro137():tro137().map(g=>g.scale(1,.9,.9)),
 // where the two rotors sit
 rp173=()=>window.BIG173?[0,4.75,-.95]:[0,5.03,-.76],tp173=()=>window.BIG173?[.2,2.3,-6.5]:[.2,2.44,-3.73],
 jw173=(x,y,z)=>{let a=Math.abs(x),s=Math.sign(x);return[s*(a<1.3?a*1.14:1.48+(a-1.3)*.5),y*1.1,z>0?z*.46:z*.62]},
 jet173=()=>window.BIG173?jet137():jet137().map(g=>wrp173(g,jw173));
