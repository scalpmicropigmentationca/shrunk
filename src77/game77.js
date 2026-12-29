// ======== FRUIT AND VEGGIE FAIRIES (Joe, 29 Dec 2026): every plushie has its own living fruit or vegetable fairy, and can swap it any time ========
// Jade's first fairy is shelved, not deleted: OLD77=1 brings her back
const OLD77=0,FZ77=[['straw','Strawberry'],['blue','Blueberry'],['carrot','Carrot'],['apple','Apple'],['pea','Pea pod'],['banana','Banana'],['peach','Peach'],['pump','Pumpkin'],['grape','Grapes'],['broc','Broccoli'],['corn','Corn'],['dragon','Dragon fruit'],['pine','Pineapple'],['melon','Watermelon'],['tomato','Tomato'],['egg','Eggplant'],['avo','Avocado'],['orange','Orange'],['bok','Bok choy'],['chili','Chili pepper'],['radish','Radish'],['lemon','Lemon']],
 // who starts with what: the first twelve, one each. An extra seat of the same plushie keeps its own pick until the game closes
 X77={},ok77=v=>Number.isInteger(v)&&v>=0&&v<FZ77.length,
 fz77=c=>{const q=Object.values(LK.pl).find(q=>q.c===c);if(q)return ok77(q.f)?q.f:ch9(c)%12;const v=X77[c]??PF.fz?.[ch9(c)];return ok77(v)?v:ch9(c)%12};
function set77(c,k){if(!ok77(k))return;if(LK.g||Number.isInteger(c)){PF.fz={...(PF.fz||{}),[ch9(c)]:k};keep()}else X77[c]=k;const g=LK.g;if(g?.sv)g.rm.presence({f:k}).catch(()=>{});[784,988,1319].forEach((n,i)=>setTimeout(()=>note(n*(1+(k%5)*.03),.12,.035,'triangle'),i*60));draw77()}
// whose fairy? The plushie on the title stage, the friend's own plushie, or everybody playing on this very phone
const who77=()=>{if(LK.g)return LK.g.sv&&LK.g.z77?[LK.g.c??LK.g.k]:[];if(!TM||PZ9||sn9)return[];if(who9())return[TM.pk??0];if(D?.home||TM.wh?.tb||!TM.fy||tnet)return[];return[...new Set(TM.fy.filter(Boolean).map(f=>f.ci))].filter(c=>!rem21(c)&&!NZ.on[c])},
 pic77=(k,z=132)=>{const c=document.createElement('canvas');c.width=c.height=z;try{c.getContext('2d').drawImage(GFX.fruit77(FZ77[k][0]),0,0,z,z)}catch{}return c},
 nx77=(i=0)=>{const l=who77(),c=l[i]??l[0];if(c!==undefined)set77(c,(fz77(c)+1)%FZ77.length)};
const fb77=document.createElement('button'),ft77=document.createElement('div');fb77.id='fb77';fb77.hidden=true;fb77.setAttribute('aria-label','Change your fairy');ft77.id='ft77';ft77.hidden=true;$('dash').append(fb77,ft77);
let W77=0,k77='';
function draw77(){const l=who77();if(!l.length)return;if(!l.includes(W77))W77=l[0];const f=fz77(W77),s=f+'|'+GFX.ok;if(fb77.dataset.s!==s){fb77.dataset.s=s;fb77.replaceChildren(pic77(f))}if(ft77.hidden)return;
 for(const b of ft77.querySelectorAll('[data-f]')){const on=+b.dataset.f===f;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}for(const b of ft77.querySelectorAll('[data-c]'))b.classList.toggle('on',+b.dataset.c===W77);const n=ft77.querySelector('b');if(n&&n.textContent!==FZ77[f][1])n.textContent=FZ77[f][1]}
function open77(){const l=who77();if(!l.length)return;if(!l.includes(W77))W77=l[0];k77=l.join();note(660,.1,.04,'triangle');const mk=(t,c,a)=>{const e=document.createElement(t);if(c)e.className=c;if(a)e.setAttribute('aria-label',a);return e},hd=mk('div','h77'),row=mk('div','r77'),x=mk('button','x77','Close');x.textContent='✕';x.onclick=shut77;hd.append(mk('b'));
 if(l.length>1)for(const c of l){const b=mk('button','c77',nm9(c)+"'s fairy");b.dataset.c=c;b.append(cp20(c));b.onclick=()=>{W77=c;squeak9(c,.05);draw77()};hd.append(b)}hd.append(x);
 FZ77.forEach(([,n],i)=>{const b=mk('button','',n);b.dataset.f=i;b.style.setProperty('--i',i);b.onclick=()=>set77(W77,i);row.append(b);setTimeout(()=>{if(b.isConnected)b.append(pic77(i))},i*24)});ft77.replaceChildren(hd,row);ft77.hidden=false;draw77();requestAnimationFrame(()=>{const b=row.querySelector('.on');if(b)row.scrollLeft=b.offsetLeft-(row.clientWidth-b.offsetWidth)/2})}
function shut77(){if(ft77.hidden)return;ft77.hidden=true;ft77.replaceChildren();note(420,.08,.03,'triangle')}
fb77.addEventListener('pointerdown',e=>e.stopPropagation());ft77.addEventListener('pointerdown',e=>e.stopPropagation());fb77.addEventListener('contextmenu',e=>e.preventDefault());ft77.addEventListener('contextmenu',e=>e.preventDefault());fb77.onclick=e=>{e.stopPropagation();ft77.hidden?open77():shut77()};
// touch anywhere else and the tray steps aside, so it is never in the way of playing
addEventListener('pointerdown',e=>{if(!ft77.hidden&&!e.target.closest?.('#ft77,#fb77'))shut77()},true);
// pull one up out of the tray and let go over your plushie, or just tap it
setTimeout(()=>DG60.push({sel:'#ft77 [data-f]',pic:pic60,z:96,drop(x,y,b){if(y>boxOf(ft77).top-4)return 0;set77(W77,+b.dataset.f);return 1}}),0);
setInterval(()=>{const l=who77(),on=l.length>0;if(fb77.hidden===on)fb77.hidden=!on;if(!on){if(!ft77.hidden)shut77();return}fb77.classList.toggle('pl',!who9()&&!LK.g);if(!ft77.hidden&&k77!==l.join()&&!(l.length===1&&k77.split(',').length===1))open77();else if(!l.includes(W77)||l.length===1)W77=l[0];draw77()},200);
// the little life in them: a wave, a twirl, a hop, and a cheer whenever their plushie cheers
function live77(f,p,c,dt){const k=FZ77[fz77(c)][0];if(f.k!==k){if(f.k){f.sw=.6;GFX.yarnFx?.('puff',f.x,f.y,f.z,FC45[ch9(c)%12],.7)}f.k=k}f.sw=Math.max(0,(f.sw||0)-dt);f.joy=p.ch>0?.4:Math.max(0,(f.joy||0)-dt);if(f.an){f.at+=dt;if(f.at>1.1){f.an=0;f.at=0}}else if((f.aw=(f.aw??2+Math.random()*2)-dt)<0){f.aw=3.5+Math.random()*4;f.an=1+Math.floor(Math.random()*3);f.at=0}}
