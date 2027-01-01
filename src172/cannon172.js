// ======== THE BIG CANNON (Joe, 1 Jan 2027: "instead of a party bus let's do a cannon that shoots us in the air and then we glide down with a fidget spinner")
// Everybody hops into a big knitted cannon. The stick turns it, the names of the towns stand ahead. Everybody taps: that lights the fuse, and BOOM, the whole crew flies high over the land. Then the dive and the spinner, as before (src160, src169)
// Two or more with their own controls: all of them tap. Nobody waits forever: five seconds after the first tap it goes anyway. Alone, your partner lights the other half
// Afterwards the cannon stands where it was: hop in again any time. The flying ride over the map is archived: BUS172=1 brings it back
const BUS172=window.BUS172=0,CN172={up:92,far:125,T:2.5,
 hu:(V,all)=>all.filter(p=>p!==V.pal&&!bt20(p.c)&&!NZ.on[p.c]),
 // where the nose points first: the nearest town you have not found yet
 aim(V,W,v){const F=fd137(V.kd);let b=null,m=1e9;for(const p of C159.pls(V,W)){if(p.home)continue;const d=W.dist(p.P,v.P)+(F[p.id]?200:0);if(d>45&&d<m){m=d;b=p}}if(b){const[R,F2]=C159.way(V,W,b.P);C159.turn(W,v,Math.atan2(R,F2))}},
 tick(S,V,W,v,all,dt,x,A){const c=v.cn;c.t+=dt;v.pi=v.ro=0;const H=this.hu(V,all);
  if(c.ph<3){v.P=c.P;v.h=c.h;v.cs=Math.min(.74,.45+v.t*.4);v.sp=x;if(c.ph<2)C159.turn(W,v,x*.85*dt);if(Math.abs(x)>.2&&(c.k=(c.k||0)-dt)<0){c.k=.16;note(150,.03,.03,'square')}}
  if(c.ph===0){if(c.t>1.1){c.ph=1;c.t=0}}
  else if(c.ph===1){for(const q of A)if(!c.lit.includes(q)){c.lit.push(q);c.w=c.w??c.t;nt75([523,784],.05,60);nz52(.2,.05,3600)}
   if(c.lit.length&&(H.every(p=>c.lit.includes(p.c))||c.t-c.w>5)||c.t>40){c.ph=2;c.t=0;c.n=0}}
  else if(c.ph===2){v.cs=.74-.1*Math.min(1,c.t/.9);const n=Math.floor(c.t/.3);if(n>=c.n&&n<3){c.n++;note(392+n*130,.1,.06,'triangle');nz52(.16,.04,4200);if(!mute)say87(['Three!','Two!','One!'][n])}
   if(c.t>.95)this.boom(S,V,W,v,all)}
  else{const u=Math.min(1,c.t/this.T),e=1-(1-u)*(1-u);const d=this.far*(.25*u+.75*e);C159.go(W,v,v.f,d-c.d);c.d=d;C159.turn(W,v,x*.35*dt);v.cs=.74+.15*Math.exp(-c.t*5)*Math.cos(c.t*22);v.h=Math.max(c.h+8+this.up*e,C159.gr(W,v.P)+8);
   if(u>=1){v.st=1;v.vy=3;v.gt=0;v.bt=0;v.cs=.74;nt75([880,784,659,523],.05,60);fx100('swish',.6);for(const p of all){p.rl=-.3;p.ch=.4}}}},
 boom(S,V,W,v,all){const c=v.cn;c.ph=3;c.t=0;c.d=0;v.B={P:c.P,h:c.h,f:v.f,pi:0,ro:0};const M=RI137.go(W,c.P,v.f,3.4)[0];A137.puff(V,W,M,8,46);A137.puff(V,W,M,6,20);nz52(.55,.16,260);note(82,.5,.14,'sine');note(55,.7,.12,'sine');fx100('boomS',.8);V.sh98=Math.max(V.sh98||0,.2);if(!mute)say87('Boom!');for(const p of all){p.ch=1;squeak9(p.c,.05)}},
 // where somebody sits: heads out of the barrel, then all together through the air
 seat(W,V,v,p,i,n,rt){const c=v.cn,a=i/n*6.283+.5,r=n<2?0:n<4?1.05:1.5,G=(z,x)=>RI137.go(W,RI137.go(W,v.P,v.f,z)[0],RI137.nor(W,v.P,rt),x)[0];
  if(c.ph<3){const s=v.cs||1;return[G((3.7+Math.cos(a)*r*.8)*s,Math.sin(a)*r*s),v.h+(10.7-Math.cos(a)*r*.45)*s+Math.abs(Math.sin(v.t*3+i*1.3))*.25-(c.ph===2?c.t*1.1:0)]}
  const k=Math.min(1,c.t/this.T),X=(i-(n-1)/2);return[G((Math.cos(a)*r)*(1-k)-Math.abs(X)*1.2*k,Math.sin(a)*r*(1-k)+X*3*k),v.h+Math.sin(c.t*5+i*2)*.5*(1-k)]},
 cam:v=>!BUS172&&v.st===0&&v.cn?v.cn.ph<3?[20,15.5,28,2]:[15,7,15,-7]:D160.c[v.st],
 tip(V,v){const c=v.cn;if(!c||c.ph!==1)return'';const l=c.lit.length;if(l)return'Now everybody: tap!';return(PF.sp9||0)<4?'Turn it with the stick. Tap: BOOM!':''}};
{const b0=C159.board;C159.board=function(S,V,W,v){b0.call(this,S,V,W,v);if(BUS172)return;v.P=v.pk;v.h=this.gr(W,v.P);v.f=RI137.nor(W,v.P,v.f);v.cs=.45;v.cn={ph:0,t:0,lit:[],P:v.P,h:v.h};v.B=null;CN172.aim(V,W,v);if(W.ball)V.c.f=v.f;else V.c.yw=Math.atan2(-v.f[0],-v.f[1]);V.cm159.q=[...CN172.cam(v)]}}
window.CN172=CN172;if(!BUS172)RK137[CL159].n='Big Cannon';
