// ======== THE FIDGET SPINNER (Joe, 1 Jan 2027: "I didn't like the cloud concept for the glider, can we try fidget spinning")
// The same drop: a giant spinner carries everybody over the land, you jump, you dive. Then your own spinner comes out under your feet, and the button is what you do with a real one: flick it
// Every flick makes it faster, and a fast one floats longer and flies farther. It slows down by itself. Pull the stick down to put it away and dive
// Two friends who flick at the same moment get a super spin for the whole crew. Alone, three flicks in a row do it. It always comes down, and low over the ground it always comes out: every landing is soft
// The clouds are archived: CLD169=1 brings them back, with the old button
const CLD169=window.CLD169=0,
 P169={
  // 0 to 2: how fast it turns
  tick(S,V,v,all,dt,z,up,A){v.sn=Math.max(.3,(v.sn||0)-dt*.26);v.an=(v.an||0)+dt*(1.2+v.sn*4.6);if(v.wd&&(v.wd.t-=dt)<=0)v.wd=null;
   const hi=up>D160.low+4;
   if(v.st===1){if(A.length&&hi){this.out(v);return}}
   else if(v.st===2){v.dh=z>.6&&hi?(v.dh||0)+dt:0;if(v.dh>.4){v.st=1;v.gt=0;v.dh=0;v.sn=.3;nt75([784,587],.05,50);fx100('swish',.6);return}
    for(const c of A)this.flick(S,V,v,c,all)}},
  out(v){v.st=2;v.gt=0;v.sn=1;v.fl=[];v.dh=0;nt75([523,659,784],.05,50);fx100('ready',.3)},
  flick(S,V,v,c,all){const t=v.t,l=v.fl=(v.fl||[]).filter(q=>t-q.t<1.7);l.push({c,t});v.sn=Math.min(1.5,v.sn+.4);v.vy=Math.max(v.vy,-2.5);v.fk=(v.fk||0)+1;note(440+v.sn*260,.1,.05,'triangle');fx100('swish',.3);
   const hu=all.filter(p=>p!==V.pal&&!bt20(p.c)&&!NZ.on[p.c]).length,two=l.some(q=>q.c!==c&&t-q.t<.7),sup=hu>1?two:l.length>=3;if(sup&&!(v.su>t)){v.su=t+2.6;v.sn=2;v.fl=[];v.wd={s:hu>1?'Super spin together!':'Super spin!',t:1.6};for(const p of all)p.ch=.9;S.stars+=2;nt75([523,659,784,1047,1319],.05,60);say87('Super spin!')}},
  hud(x,w,h,v,u){if(!v.wd)return;const k=Math.min(1,v.wd.t*3,(1.6-v.wd.t)*6);x.globalAlpha=Math.max(0,k);word87(x,v.wd.s,w/2,h*.2,30*u,'#ffd23d','#1b3b63');x.globalAlpha=1}};
window.P169=P169;if(!CLD169)RK137[CL159].n='Big Spinner';
