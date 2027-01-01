W108=(()=>{const A=84/R0108,S=[[1,0],[1,1.13],[0,1],[-1,1.13],[-1,0],[-1,-1.13],[0,-1],[1,-1.13]].map(q=>v108.ll(q[0]*A,q[1]*A)),O=[0,1,0];let s=1081;const r=()=>(s=s*16807%2147483647)/2147483647,WY=-.75;
  // the square in the middle and the eight places with their jobs are as they were, with more land between them. Everything else is made by mk137
  const hl=[[off108(S[6],-15,4),10,6],[off108(S[2],15,-3),-5,7],[off108(S[4],12,-17),-4.6,6],[off108(O,-40,36),3.4,8],[off108(O,44,-34),3,8],[off108(S[0],-22,-16),5,7]],roads=[];
  for(const i of[0,2,4,6])roads.push([O,S[i]]);for(let i=0;i<8;i++)roads.push([S[i],S[(i+1)%8]]);
  const K=[[-16,24],[22,16],[19,-22],[-23,-18],[46,40],[-48,38],[40,-50],[-50,-44],[104,30],[-108,-26]].map(([e,o])=>({n:off108(O,e,o),w:0})),ba=off108(O,5.8,11.8),
   big=mk137({k:'globe',ball:R0108,R0:84,N:116,sd:0,calm:150,wy:WY,home:S.map((n,i)=>({P:n,k:i,n:SN108[i][0],r:8})),roads,hills:hl,keep:[[O,12.8,1],[ba,5.5],...K.map(k=>[k.n,3]),...S.map(n=>[n,9.5,1])],col:(n,q)=>v108.d(n,O)<12.6?'#a99a92':v108.d(n,S[6])<24?(vn137(q[0]/6,q[1]/6,q[2]/6)>.5?'#eef4ff':'#d3e2f5'):v108.d(n,S[3])<20?(vn137(q[0]/6,q[1]/6,q[2]/6)>.5?'#d9b45e':'#c9c25a'):null});
  const H=n=>big.H(n),T=[],F=[],G=[],B=[],St=[];for(const k of K)k.h=H(k.n);
  for(let i=0;i<4;i++){const a=i*Math.PI/2;for(let q=0;q<70;q++){const l=13+r()*15,e=(q%2?1:-1)*(2.3+r()*2.6),n=off108(O,Math.cos(a)*l-Math.sin(a)*e,Math.sin(a)*l+Math.cos(a)*e);F.push({n,h:H(n)-.03,s:.95+r()*.45,r:r()*6.28,c:(i%2?['#ff8fb8','#fff6e6','#b9a5ff']:['#ffd23d','#fff6e6','#8fb8ff'])[q%3]})}}
  for(let q=0;q<7;q++){const R=4.3+q*1.12,c=Math.round(R*5.1);for(let i=0;i<c;i++){const a=(i+(q%2)*.5)/c*6.283;St.push({n:off108(O,Math.cos(a)*R,Math.sin(a)*R),s:.6+r()*.1,r:-a,c:['#d9cfc2','#bdb0a8','#e8dfd3','#b3a8ac'][Math.floor(r()*4)]})}}for(const q of St)q.h=H(q.n)-.05;
  for(const[a,b]of roads){const l=v108.d(a,b),d=v108.to(a,b);for(let q=14;q<l-9;q+=6){const p=v108.go(a,d,q);if(v108.d(p,O)>14)B.push({n:p,h:H(p)+.8})}}for(const k of K)B.push({n:k.n,h:k.h+7.4,big:1});for(const h of hl)if(h[1]>2.5)B.push({n:h[0],h:H(h[0])+.95,big:1});
  const lp=[45,135,225,315].map(a=>off108(O,Math.cos(a*.01745)*9.9,Math.sin(a*.01745)*9.9));
  return{O,S,H,WY,T,F,G,K,B,St,lp,hl,big,so:[[O,3],...lp.map(q=>[q,.6]),...S.map(q=>[sf108(q,0,6),3])]}
