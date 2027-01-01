let rec2=null,cat152=null;
// your voice, high and squeaky, as often as you like. It stays on this phone and is gone when you leave
const meow152=()=>{const q=cat152;if(!q||!ac)return;SND.pol?.('playback');const go=()=>{try{q.s?.stop()}catch{}const s=q.s=ac.createBufferSource(),g=ac.createGain();s.buffer=q.b;s.playbackRate.value=1.55;g.gain.value=q.g;s.connect(g).connect(ac.destination);s.onended=()=>setTimeout(()=>{if(!rec2)SND.pol?.('ambient')},200);s.start();HS.talk=q.b.duration/1.55;q.n=(q.n||0)+1};ac.state==='running'?go():ac.resume().then(go,go)},
 cards152=(h,p,b)=>card(`<h2>${h}</h2><p>${p}</p>${b?`<div class="row">${b}</div>`:''}`),btn152=a=>(a?kBtn('again','🔊','Hear it again'):'')+kBtn('rec','🎤','Talk');
function talkUI(){HS.on=async a=>{if(a==='again')return meow152();if(a!=='rec'||rec2)return;rec2=1;let st;
  // the game's sound has to be on to talk back. This tap turns it on
  try{if(!SND.on)SND.set(1);ac||=new AudioContext();ac.resume?.()}catch{}
  try{if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw 0;st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){rec2=null;cards152('🎤',e?.name==='NotAllowedError'?'The microphone is off for this page. A grown-up can turn it on in the browser settings for this website, then try again.':'There is no microphone here. It works in Safari or Chrome on a phone.',btn152());return}
  const ch=[],m=rec2=new MediaRecorder(st);m.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
  m.onstop=async()=>{st.getTracks().forEach(q=>q.stop());rec2=null;try{const b=await ac.decodeAudioData(await new Blob(ch,{type:m.mimeType}).arrayBuffer()),d=b.getChannelData(0);let k=0;for(let i=0;i<d.length;i+=8)k=Math.max(k,Math.abs(d[i]));if(k<.012){cards152('👂','I did not hear anything. Talk a little louder!',btn152());return}cat152={b:squeak(b),g:Math.min(6,.85/k)};cards152('😺','That was you!',btn152(1));setTimeout(meow152,260)}catch{cards152('🎤','Oops, that got lost. One more time!',btn152())}};
  m.start(250);cards152('👂','I am listening! Say something.',kBtn('stop','⏹️','Done'));HS.on2=0;setTimeout(()=>m.state==='recording'&&m.stop(),4200)};
 const on=HS.on;HS.on=a=>a==='stop'?rec2?.state==='recording'&&rec2.stop():on(a);cards152('😺','Tap, then talk. I will say it back!',btn152())}
