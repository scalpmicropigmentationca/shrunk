// ======== BUTTERFLIES AND FLOWERS (Jade, 2 Jan 2027). In the four big lands gardens grow, each in one color, and butterflies flutter about
// Walk up to a butterfly and it comes along with you. Bring it to the garden of its own color: the flowers open wide. Little: matching colors. Big: what a butterfly does for a flower
// Nothing to lose, no clock. A wrong garden only says the color again. JADE201=0 sends them away
window.JADE201??=1;
const JF201={N:['pink','yellow','blue','purple','orange','white'],
 FA:['Butterflies taste with their feet!','A butterfly carries pollen from flower to flower. Then seeds can grow!','A butterfly drinks nectar through a long, curly tongue!','A caterpillar turns into a butterfly inside a chrysalis!'],
 up(W,p){return W.ball?p.h:p.y},
 tick(S,V,W,me,dt){const q=V.q191;if(!q||!window.JADE201)return;const F=q.ja201||={g:[],b:[],gt:.4,bt:.8,n:0},E=EE191,P=A137.P(W,me),free=!V.mv&&!V.cm159&&!V.x9?.ps&&V.ph!=='in',foot=free&&!V.ri;
  if(free&&F.g.length<3&&(F.gt-=dt)<0){const n=F.g.length,T=E.spot(V,W,P,n?16:10,n?42:20,4);F.gt=T?.5:.6;if(T&&!F.g.some(g=>W.dist(g.P,T)<11)){const l=[0,1,2,3,4,5].filter(c=>!F.g.some(g=>g.c===c));F.g.push({P:T,h:RI137.H(W,T),f:E.f0(W,T),c:l[ri(l.length)],t:0,bl:0})}}
  if(free&&F.g.length&&F.b.filter(b=>!b.sit).length<6&&(F.bt-=dt)<0){F.bt=1;const a=R()*6.283,d=7+R()*12,T=W.at(P,Math.cos(a)*d,Math.sin(a)*d),l=F.g.filter(g=>!g.bl),g=l.length?l[ri(l.length)]:null;if(g)F.b.push({P:T,h:RI137.H(W,T)+5,f:E.f0(W,T),c:g.c,t:R()*3,cd:0})}
  for(const g of F.g){g.t+=dt;if(g.bl)g.bl+=dt;if(W.dist(g.P,P)>95||g.bl>45&&W.dist(g.P,P)>30)g.x=1}
  const hu=foot?V.f.filter(p=>!bt20(p.c)&&!NZ.on[p.c]&&!(p.dn>0)):[];
  for(const b of F.b){b.t+=dt;b.cd=Math.max(0,b.cd-dt);const d0=W.dist(b.P,P);if(d0>80||b.sit&&!F.g.includes(b.sit)){b.x=1;continue}
   if(b.sit){const a=b.t*.35+b.o,T=W.at(b.sit.P,Math.cos(a)*b.r,Math.sin(a)*b.r);b.f=E.to(W,b.P,T);b.P=T;b.h+=(RI137.H(W,T)+1.9+Math.sin(b.t*1.7+b.o)*.5-b.h)*Math.min(1,dt*3);continue}
   if(b.by!=null){const p=V.f.find(p=>p.c===b.by);if(!p||V.ri||V.mv){b.by=null;b.cd=3;continue}
    // it floats around your head
    const i=F.b.filter(k=>k.by===b.by).indexOf(b),a=b.t*1.3+i*2.1,T=W.at(A137.P(W,p),Math.cos(a)*1.15,Math.sin(a)*1.15),T2=W.at(A137.P(W,p),Math.cos(a+.3)*1.15,Math.sin(a+.3)*1.15);b.P=T;b.f=E.to(W,T,T2);b.h+=(this.up(W,p)+2.5+i*.3+Math.sin(b.t*3)*.15-b.h)*Math.min(1,dt*6);
    const g=F.g.find(g=>W.dist(g.P,A137.P(W,p))<3.4);if(g&&g.c===b.c){b.by=null;b.sit=g;b.o=R()*6;b.r=.8+R()*1.5;this.bloom(S,V,W,g,p)}else if(g&&!g.no&&!(F.say>S.t)){g.no=1;F.say=S.t+4;const n=this.N[b.c];tell101('bf201'+b.c,`This one is ${n}. Find the ${n} flowers!`);if(!mute)say87(`These are ${this.N[g.c]}. Find the ${n} flowers!`)}continue}
   const gd=F.g.find(g=>g.c===b.c);if(b.t>1.4){b.t=0;const l=gd&&W.dist(gd.P,b.P)>16&&R()<.6?E.to(W,b.P,gd.P):E.f0(W,b.P);b.to=l}if(b.to)E.turn(W,b,b.to,1-Math.exp(-dt*2));b.P=RI137.go(W,b.P,b.f,1.7*dt)[0];b.f=RI137.nor(W,b.P,b.f);b.h+=(Math.max(W.o.wy,RI137.H(W,b.P))+1.7+Math.sin(S.t*2.3+b.c*2)*.45-b.h)*Math.min(1,dt*2);
   if(b.cd<=0){const p=hu.find(p=>W.dist(A137.P(W,p),b.P)<2.1&&Math.abs(this.up(W,p)+1-b.h)<4&&F.b.filter(k=>k.by===p.c).length<3);if(p){b.by=p.c;b.t=0;p.ch=.35;for(const g of F.g)g.no=0;nt75([784,988,1319],.045,70);if(!(F.say>S.t)){F.say=S.t+2.5;const n=this.N[b.c];tell101('bf201'+b.c,`A ${n} butterfly! Take it to the ${n} flowers`);if(!mute)say87(`A ${n} butterfly! Take it to the ${n} flowers.`)}}}}
  F.b=F.b.filter(b=>!b.x);F.g=F.g.filter(g=>!g.x);if(free&&!F.hi&&F.g.length){F.hi=1;A137.say?.(V,'Butterflies! Walk up to one, it will come with you.')}},
 bloom(S,V,W,g,p){if(g.bl){nt75([659,880],.05,70);S.stars++;return}g.bl=.01;const n=V.jn201=(V.jn201||0)+1,N=this.N[g.c];S.stars+=3;p.ch=1;fx100('win',.5);A137.puff(V,W,g.P,1.4,8);
  if(yR()){tell101('bf201'+g.c,`${N[0].toUpperCase()+N.slice(1)} and ${N}!`);if(!mute)say87(`Yes! ${N} and ${N}!`)}else{const t=this.FA[(n-1)%this.FA.length];tell101('bf201'+g.c,t);if(!mute)say87(t)}}};
window.JF201=JF201;
{const a0=EE191.tick;EE191.tick=function(S,V,W,me,dt){a0.call(this,S,V,W,me,dt);if(!V.mv&&S.vs===V)JF201.tick(S,V,W,me,dt)}}
