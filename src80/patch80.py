# Straight into the game (Joe, 29 Dec 2026): pick your plushie, pick a planet, play. usage: patch80.py in.html out.html (after patch79)
import sys
s=open(sys.argv[1]).read()
if 'FAST80' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
# the movie: all of it the first time. After that it is only the loading screen, and it leaves by itself the moment the game is ready
r("let over=0,bad=0,hold=0;requestAnimationFrame(tick);","let over=0,bad=0,hold=0;try{if(localStorage.getItem('kd80'))hold=1}catch(e){}requestAnimationFrame(tick);")
r("leave=()=>{if(end)return;end=1;","leave=()=>{if(end)return;end=1;try{localStorage.setItem('kd80','1')}catch(e){}")
# a planet opens its game at once. FAST80=0 brings the old Start / Join / Just me screens back
r("function hubUI(o,S){","const FAST80=1;\nfunction lv80(S,k){HM9=HM9.length?HM9:[S.pk??0];S.gm=k;S.pk=HM9[0];S.cr28=1;soft9('up',()=>{if(TM!==S)return;if(k==='run'){S.hub='run';S.rp=PF.rl||PF.lv||1}else{S.hub=0;S.lv9=1}teamUI()})}\nfunction hubUI(o,S){")
r("if(S.wr!=='home'||!LK.can||LK.host)return soft9(","if(FAST80||S.wr!=='home'||!LK.can||LK.host)return soft9(")
r("startWk(S.wr)});k='walk'}if(OLD9[k]","startWk(S.wr)});k='walk'}if(FAST80&&(!OLD9[k]||k==='town'&&LK.can)){S.gm=k;S.pk=HM9[0];S.cr28=1;PF.hm9=HM9;keep();return soft9(k==='team'?'up':'zoom',()=>{if(TM===S)go14(k)})}if(OLD9[k]")
r("const ask15=(S,gm)=>{if(S.cr28)return go14(gm);","const ask15=(S,gm)=>{if(FAST80||S.cr28)return go14(gm);")
# you land on Multiplayer first, then swipe either way
r("let sat9=0,","let sat9=Math.max(0,SP9.findIndex(q=>q[0]==='team')),")
# old levels are one small button on the planet itself
r("s2.hidden=!g2;w.classList.toggle('two9',!!g2);","s2.hidden=!g2;l80.hidden=!(g==='team'&&(PF.sh1||done14(0))||g==='run'&&(PF.lv||1)>1);w.classList.toggle('two9',!!g2);")
r("const tL=E('button','pk9 l')","const l80=E('button','lv80','Levels');l80.hidden=true;l80.onclick=tap14(()=>{if(!busy&&!Hq.goT)lv80(S,Lq[md(Hq.to)][3])});const tL=E('button','pk9 l')")
r("w.prepend(L,Rr,sg,s2,bd);","w.prepend(L,Rr,sg,s2,bd,l80);")
r(".sg9,.pk9,.up9'))return;if(!ac)",".sg9,.pk9,.up9,.lv80'))return;if(!ac)")
r("tap('.bk9',()=>{S.lv9=0;teamUI()});","tap('.bk9',()=>{S.lv9=0;if(FAST80)S.hub=1;teamUI()});")
# the little story play at the start: once. Later it goes right to the level, and a tap skips it the first time too
r("else cutStart('in');teamUI()},S.from||S.ch||S.rs9?THM[S.ch]:'star')}","else if(PF.in80)teamStage(CHS[S.ch].st,1+ri(9e5),0);else{PF.in80=1;keep();cutStart('in')}teamUI()},S.from||S.ch||S.rs9?THM[S.ch]:'star')}\naddEventListener('pointerdown',e=>{const S=TM;if(D?.team&&S?.st===9&&S.cut==='in'&&S.ph==='play'&&S.t>.7&&!S.sk80&&!tnet&&!e.target.closest?.('button')){S.sk80=1;setTimeout(()=>{S.sk80=0},3000);cutEnd()}});")
# friends: one Invite button inside every game. The card has your code, and plushies on this phone
r("can68=()=>LK.can&&!LK.g&&D?.team&&TM?.ph==='play'&&(TM.st===6&&!!TM.wh||TM.st===10&&!!TM.lv74&&!TM.lv74.men)&&!PZ9&&!sn9;","can68=()=>!LK.g&&!!game20()&&!PZ9&&!sn9&&$('vs7').hidden&&!(TM?.cn||TM?.nx);")
r("h.textContent='Invite a friend';","h.textContent='Play with friends';")
r("b.append(x,h,c);ic68.replaceChildren(b)}","const m=document.createElement('button');m.className='m80';m.textContent='+ Plushie on this phone';m.onclick=()=>{note(620,.1,.04);shut68();$('j9').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))};b.append(x,h,c,m);ic68.replaceChildren(b)}")
r("for(const p of TM.st===10?TM.lv74.f:TM.wh.pl)if(!p.ai)p.ch=1.4}","for(const p of TM?.p||[])if(!p.ai)p.ch=1.4}")
r("if(iv68.hidden===on)iv68.hidden=!on;","if(iv68.hidden===on)iv68.hidden=!on;document.body.classList.toggle('iv80',on);")
i=s.index("function draw68(){");s=s[:i]+"""{const c=document.createElement('style');c.textContent="body.iv80 #dash #j9{display:none!important}#dash #ic68 .m80{position:static;display:block;width:auto;margin:12px auto 0;height:48px;padding:0 20px;border:0;border-radius:24px;background:#8fc8ff;color:#24407c;font:700 18px 'Baloo 2',ui-rounded,sans-serif;outline:2px dashed #fff6e6;outline-offset:-5px;box-shadow:0 4px 0 #4f86c8}#dash #sk .ps9 .lv80{position:absolute;right:max(16px,var(--sr));bottom:max(16px,var(--sb));width:auto;height:44px;min-height:0;padding:0 18px;border:0;border-radius:22px;background:#fff1dc;color:#5b2a52;font:700 17px 'Baloo 2',ui-rounded,sans-serif;outline:2px dashed #d98a6e;outline-offset:-5px;z-index:6;pointer-events:auto}#dash #sk .ps9 .lv80[hidden]{display:none}";document.head.append(c)}\n"""+s[i:]
# the home button is the gold SMP logo from scalpmicropigmentationca.com. It still takes you home
import base64,os
L=base64.b64encode(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'smp-logo.webp'),'rb').read()).decode()
r("id=\"hm\" aria-label=\"Home\"><svg","id=\"hm\" aria-label=\"SMP logo. Home\"><svg")
i=s.index("function draw68(){");s=s[:i]+"{const c=document.createElement('style');c.textContent='#dash #hm{width:58px;height:58px;padding:0;border:2px solid #ffd76a!important;outline:0!important;opacity:1!important;background:#000 url(data:image/webp;base64,"+L+") center/100% 100% no-repeat!important;border-radius:50%;box-shadow:0 3px 10px #0007}#dash #hm svg,#dash #hm canvas{display:none!important}#dash #hm.sure{box-shadow:0 0 0 6px #ffd35c!important}';document.head.append(c)}\n"+s[i:]
open(sys.argv[2],'w').write(s)
