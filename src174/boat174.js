// ======== PARTY BOATS (Joe, 1 Jan 2027: "if there's party boats in the water I want it to have LED on the bottom and top")
// A small round boat with a disco ball, on the lakes and the sea of the four big lands. Lights run around it under the water line and along the roof, day and night, slowly, never flashing
// Swim up to one and everybody hops on, like the cars (RI137). The stick steers, the up arrow is turbo, the down arrow is out, right into the water. It stays on the water: a beach pushes it back softly
const BT174=RK137.length;RK137.push({n:'Party Boat',t:'car',v:30,bt:1,s:'boat'});
ST137.boat=[[0,1.5,1.35],[-1,1.35,.2],[1,1.35,.2],[-1,1.35,-1.1],[1,1.35,-1.1],[0,1.35,-.5],[0,1.35,-1.9],[-.9,1.35,1.3],[.9,1.35,1.3],[0,1.35,.5]];
const P174={
 wet:(W,P)=>RI137.H(W,P)<W.o.wy-.75,
 // open water all around
 ok(W,P){if(!W.ball&&Math.hypot(...P)>W.o.RN+20)return 0;return this.wet(W,P)&&[[5,0],[-5,0],[0,5],[0,-5],[3.5,3.5],[-3.5,-3.5]].every(q=>this.wet(W,W.at(P,...q)))},
 find(W,P,r0,r1,l){for(let r=r0;r<r1;r+=5)for(let i=0;i<12;i++){const a=i*.5236+r*.13,T=W.at(P,Math.cos(a)*r,Math.sin(a)*r);if(l.every(q=>W.dist(q,T)>60)&&this.ok(W,T))return T}return null},
 // three near home, then one by the places that stand near water. The same every time
 spots(W){if(W.bt174)return W.bt174;const l=[];for(let i=0;i<3;i++){const T=this.find(W,W.home,18,190,l);if(T)l.push(T)}for(const p of W.PL){if(l.length>=22)break;if(p.old)continue;const T=this.find(W,p.P,14,44,l);if(T)l.push(T)}return W.bt174=l},
 y:W=>W.o.wy-.35};
{const s0=RI137.set,t0=RI137.tick,o0=RI137.out,b0=RI137.board;
 RI137.set=function(V,W){s0.call(this,V,W);P174.spots(W).forEach((P,i)=>{const v=this.mk(W,'bt'+i,BT174,P);v.h=P174.y(W);v.hu=i;V.vh.push(v)})};
 RI137.board=function(S,V,W,v,all){b0.call(this,S,V,W,v,all);if(v.k===BT174){for(const p of all)p.ch=1.4;v.sg=0}};
 RI137.out=function(S,V,W,all){const v=V.ri;o0.call(this,S,V,W,all);if(v?.k===BT174){v.h=P174.y(W);for(const p of all){if(W.ball)p.h=Math.max(p.h,W.o.wy+.6);else p.y=Math.max(p.y,W.o.wy+.6)}}};
 RI137.tick=function(S,V,W,all,dt){const v=V.ri;if(!v||v.k!==BT174)return t0.call(this,S,V,W,all,dt);
  // out: into the water, wherever you are
  if(v.t>.7&&all.some(p=>p!==V.pal&&!bt20(p.c)&&!NZ.on[p.c]&&p.bo)){this.out(S,V,W,all);return}for(const p of all)p.bo=0;
  const P=v.P;t0.call(this,S,V,W,all,dt);if(V.ri!==v)return;
  const nose=this.go(W,v.P,v.f,2.2)[0];if(!P174.wet(W,v.P)||!P174.wet(W,nose)){if(P174.wet(W,P)){v.P=P;v.f=this.nor(W,P,v.f)}if(v.sp>5&&!(v.b9>0)){v.b9=.8;fx100('bonk',.35);if(!W.ball)V.sh98=.08}v.sp*=.5}v.b9=Math.max(0,(v.b9||0)-dt);v.h=P174.y(W);
  // from a bit farther and higher, so the roof never fills the picture
  if(!W.ball&&V.kd!=='roam'){const c=V.c,k=1-Math.exp(-dt*3);if(c.d<19)c.d+=(19-c.d)*k;if(c.pt<.36)c.pt+=(.36-c.pt)*k}
  // the music of the boat, soft and slow, and everybody sways
  v.sg=(v.sg||0)+dt;if(v.sg>.42){v.sg=0;const n=v.nt=((v.nt??-1)+1)%16;if(!mute){note([262,330,392,523,440,392,330,392,294,349,440,587,523,440,392,294][n],.16,.028,'triangle');if(n%4===0)note(98,.2,.05,'sine')}if(n%8===0)for(const p of all)p.ch=.5}}}
