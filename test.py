import os,time,zlib,json
from playwright.sync_api import sync_playwright
G,N,S,R=(os.environ[k] for k in('GAME','NET','SIDE','RUN'))
h=zlib.crc32((G+N+R).encode());u0,u1=h%20,(h//20)%9000
W=['STAR','MOON','DUCK','FROG','BEAR','LION','CAKE','BOAT','KITE','DRUM','SNOW','LEAF','FISH','BIRD','TREE','GIFT','YARN','LAMB','PLUM','SOCK'];CODE=W[u0]+str(1000+u1)
INIT="""window.PCS=[];window.JUMP=0;{const O=RTCPeerConnection;window.RTCPeerConnection=function(...a){const p=new O(...a);PCS.push(p);return p};RTCPeerConnection.prototype=O.prototype;
const J=JSON.parse;JSON.parse=function(s,...r){if(typeof s==='string'&&s.length<400&&/"p":\\{/.test(s)&&/"r":"g"/.test(s)&&(/"a":[1-9]/.test(s)||/"x":-?(0?\\.[1-9]|1)/.test(s)))JUMP++;return J.call(this,s,...r)};
const Q=crypto.getRandomValues.bind(crypto);crypto.getRandomValues=a=>{Q(a);if(a instanceof Uint32Array&&a.length===2){a[0]=%d;a[1]=%d}return a}}"""%(u0,u1)
STAT="""async()=>{const o=[];for(const p of PCS){if(p.connectionState==='closed')continue;const s=await p.getStats();s.forEach(x=>{if(x.type==='candidate-pair'&&x.nominated){const l=s.get(x.localCandidateId),r=s.get(x.remoteCandidateId);o.push(l.candidateType+'('+(l.relayProtocol||l.protocol)+')>'+r.candidateType+' '+Math.round((x.bytesReceived+x.bytesSent)/1024)+'KB '+Math.round((x.currentRoundTripTime||0)*1000)+'ms')}})}return o}"""
def waxst(g):return g.evaluate("waxhollow.D?.team?waxhollow.TM?.st:0")
def say(k,t):print('::%s title=%s %s %s::%s'%(k,G,N,S,t),flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
    g=b.new_context(viewport={'width':740,'height':340},has_touch=True,is_mobile=True).new_page();g.add_init_script(INIT);html=open('index.html').read()
    g.route('https://play.smpcaacademy.com/',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
    g.on('pageerror',lambda e:say('warning','page error '+str(e)[:150]))
    g.goto('https://play.smpcaacademy.com/',timeout=120000);g.wait_for_timeout(5000)
    def tap(js,t=60):
        for i in range(t):
            if g.evaluate("(()=>{const b=[...document.querySelectorAll('button')].find(b=>%s);if(b)b.click();return !!b})()"%js):return 1
            g.wait_for_timeout(1000)
        say('error','no button '+js);raise SystemExit(1)
    if not g.evaluate("!!document.querySelector('.c14')"):g.evaluate("document.querySelector('.ps9.wh .pl9')?.click()")
    tap("b.classList.contains('c14')&&b.textContent===%s"%json.dumps(G));g.wait_for_timeout(2500)
    if S=='host':
        tap("b.textContent.trim()==='Start'");t=time.time()
        g.wait_for_function("document.querySelector('.cz22')?.getAttribute('aria-label')",timeout=40000);c=g.evaluate("[...document.querySelectorAll('.cz22')].map(e=>e.getAttribute('aria-label'))")
        say('notice','code shown in %.1fs, as planned: %s'%(time.time()-t,c==[CODE]))
        
        for i in range(480):
            if g.evaluate(r"[...document.querySelectorAll('button')].some(b=>/^Go! · 2/.test(b.textContent.trim()))"):break
            g.wait_for_timeout(1000)
        say('notice','friend is in');g.wait_for_timeout(8000);tap(r"/^Go!/.test(b.textContent.trim())")
        g.evaluate('''()=>{window.SEE={x:0,up:0,act:0};let p0=null;setInterval(()=>{const W=waxhollow,D=W.D,S=W.TM,K=W.SK;let p=null,up=0,act=0;try{if(D?.team&&S?.st>3&&S.st!==9){p=[...S.p,...(S.c4||[])].find(p=>p.k==='kcz6');if(p){up=p.y;act=S.t-(p.hmT??-99)<.5}}else if(D?.seek&&K){p=K.pl.find(p=>p.k==='kcz6');if(p){up=p.jh||0;act=p.cheer||p.hid}}else if(D?.cw){p=D.cw.find(c=>c.k==='kcz6');if(p){up=-p.y;act=p.sw>0}}}catch{}if(p){if(p0){SEE.x+=Math.min(1,Math.abs(p.x-p0.x)+Math.abs((p.z||0)-(p0.z||0)));SEE.up=Math.max(SEE.up,up-p0.up);if(act)SEE.act=1}if(!p0||up<=p0.up)p0={x:p.x,z:p.z,up};else p0={x:p.x,z:p.z,up:p0.up}}},60)}''')
        g.wait_for_timeout(3000);g.evaluate("[...document.querySelectorAll('button')].find(b=>/^(START|Start|Continue)/.test(b.textContent.trim())&&b.offsetWidth)?.click()")
        for i in range(9):
            for _ in range(5):
                g.wait_for_timeout(2000)
                if waxst(g)==9:g.evaluate("document.getElementById('dc').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:300,clientY:150,pointerId:1}))")
            if i in(2,8):say('notice','after %ds: friend moves felt %d, routes %s'%(i*10+10,g.evaluate('JUMP'),g.evaluate(STAT)))
        v=g.evaluate('SEE');ok=v['x']>.5 and v['up']>.25 and v['act'];say('notice' if ok else 'error','HOST '+('PASS' if ok else 'FAIL')+' friend walked %.1f, jumped %.1f, action %s'%(v['x'],v['up'],bool(v['act'])))
    else:
        tap("/Type your friend.s code/.test(b.textContent)");ok=0;end=time.time()+420
        while time.time()<end:
            g.wait_for_selector('#ty18 input',timeout=20000);g.fill('#ty18 input',CODE);t=time.time();g.evaluate("document.querySelector('.go18').click()");m=''
            while time.time()-t<60:
                g.wait_for_timeout(250);m,on,txt=g.evaluate("[document.getElementById('pad21').dataset.m+(document.getElementById('pad21').hidden?'-':'+'),document.getElementById('nt20').classList.contains('on'),document.getElementById('nt20').textContent]")
                if m=='p+' or(on and time.time()-t>1):break
            if m=='p+':ok=1;break
            if 'No game' not in txt:say('warning','try failed after %.0fs: %s'%(time.time()-t,txt))
            g.wait_for_timeout(5000)
            if g.evaluate("!!document.querySelector('.c14')?.offsetWidth"):tap("b.classList.contains('c14')&&b.textContent===%s"%json.dumps(G));g.wait_for_timeout(2500)
            tap("/Type your friend.s code/.test(b.textContent)",20)
        if not ok:say('error','JOIN FAIL');raise SystemExit(1)
        T=time.time()-t;g.wait_for_timeout(1500);l=g.evaluate("[...document.querySelectorAll('#pk28 button')].filter(b=>b.disabled).map(b=>b.textContent)");g.evaluate("[...document.querySelectorAll('#pk28 button')].find(b=>b.textContent==='Dog').click()")
        say('notice','joined in %.1fs, locked %s, %s'%(T,l,g.evaluate(STAT)));v=[]
        for i in range(8):
            g.wait_for_timeout(9000);v.append(round(g.evaluate("document.querySelector('#pad21 video')?.currentTime||0"),1))
            for s,x in(('.a21',0),('.st21',40 if i%2 else -40),('.b21',0)):
                e=g.query_selector(s);q=e and e.bounding_box()
                if q:
                    g.evaluate("""async([s,x])=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),X=r.x+r.width/2,Y=r.y+r.height/2,f=(t,x)=>e.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,pointerId:1,isPrimary:true,pointerType:'touch',clientX:x,clientY:Y,buttons:1}));f('pointerdown',X);for(let i=0;i<12;i++){if(x)f('pointermove',X+x);await new Promise(z=>setTimeout(z,90))}f('pointerup',X+x)}""",[s,x])
        st=g.evaluate(STAT);good=v[-1]-v[2]>25 and all('relay(' in q for q in st) and len(st)>=2
        say('notice' if good else 'error',('JOIN PASS ' if good else 'JOIN FAIL ')+'picture seconds %s of 72, size %s, routes %s, at end %s'%(v,g.evaluate("(()=>{const v=document.querySelector('#pad21 video');return v?v.videoWidth+'x'+v.videoHeight:0})()"),st,g.evaluate("document.getElementById('pad21').dataset.m")))
        if not good:raise SystemExit(1)
