// ======== A REAL UKULELE SOUND (Joe, 1 Jan 2027: "The ukelele isn't giving me ukelele vibes"). Soft nylon strings, a small wooden body, and a little strum under every note. Same notes, same melodies
// the chord that lies under each of the five strings, tuned high like a ukulele: G, C, E, A
const CH191=[[392,261.63,329.63,523.25],[392,293.66,392,493.88],[392,329.63,392,523.25],[392,293.66,392,493.88],[440,261.63,349.23,440]],BU191={};
function nyl191(f,a){const k=Math.round(f*10)+'|'+a.sampleRate;if(BU191[k])return BU191[k];const R0=a.sampleRate,n=Math.floor(R0*1.5),N=R0/f-.5,p=Math.floor(N),fr=N-p,b=a.createBuffer(1,n,R0),d=b.getChannelData(0),s=new Float32Array(p+1);
 // a fingertip near the hole: a rounded corner, hardly any noise
 const pk=.27;for(let i=0;i<=p;i++){const u=i/p;s[i]=(u<pk?u/pk:(1-u)/(1-pk))*2-1+(Math.random()-.5)*.35}let m=0;for(let i=0;i<=p;i++)m+=s[i];m/=p+1;for(let i=0;i<=p;i++)s[i]-=m;
 let j=0,l=0;const g=Math.pow(.001,1/(f*(f>420?.95:1.25)));for(let i=0;i<n;i++){const q=(j+1)%(p+1),v=s[j]*(1-fr)+s[q]*fr;d[i]=s[j];const w=g*(v*.72+l*.28);l=v;s[j]=w;j=q}
 // the wooden box: two warm bumps and a soft knock
 const res=(hz,r,am)=>{const c=2*r*Math.cos(2*Math.PI*hz/R0),e=r*r;let y1=0,y2=0;const o=new Float32Array(n);for(let i=0;i<n;i++){const y=d[i]*(1-r)+c*y1-e*y2;y2=y1;y1=y;o[i]=y*am}return o},A=res(430,.988,2.2),B=res(980,.985,1.3);let M=0;for(let i=0;i<n;i++){const t=i/R0;d[i]=(d[i]*.75+A[i]+B[i]+Math.sin(2*Math.PI*210*t)*Math.exp(-t*60)*.25)*Math.min(1,i/40)*Math.min(1,(n-i)/2000);M=Math.max(M,Math.abs(d[i]))}for(let i=0;i<n;i++)d[i]/=M;return BU191[k]=b}
const one191=(f,v,w=0)=>{const s=ac.createBufferSource(),g=ac.createGain(),l=ac.createBiquadFilter();s.buffer=nyl191(f,ac);l.type='lowpass';l.frequency.value=4200;g.gain.value=v;s.connect(l).connect(g).connect(mainBus());s.start(ac.currentTime+w);return s};
pl139=function(i,v=1,oct=1){if(!ac||mute||!window.SND?.on)return null;try{CH191[i].forEach((f,k)=>one191(f*oct,.1*v,.02+k*.021));return one191(N139[i]*oct,.6*v)}catch{return null}};
Object.assign(window,{nyl191});
