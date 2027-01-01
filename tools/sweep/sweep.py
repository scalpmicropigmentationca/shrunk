#!/usr/bin/env python3
"""Kidmade bug sweep: opens every game, house room and table game on a simulated phone, plays with random moves,
and lists crashes, drawing errors (they freeze the picture without a message) and games that stand still.
  pip install playwright --break-system-packages && playwright install chromium
  python3 tools/sweep/sweep.py            everything, sideways
  python3 tools/sweep/sweep.py --up       everything, upright
  python3 tools/sweep/sweep.py vs,w:bed,t:chess,d:run   only these
Pictures and report.json land in /tmp/sweep. A clean line is no promise: look at the pictures too."""
import asyncio,sys,json,os,threading,http.server,functools,random
from playwright.async_api import async_playwright
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));OUT='/tmp/sweep';os.makedirs(OUT,exist_ok=True)
HOOK="const wg48=document.createElement('button')"
page=open(ROOT+'/index.html',encoding='utf8').read();assert page.count(HOOK)==1,'the line the sweep hooks into is gone, pick another one'
page=page.replace(HOOK,'window.__e=x=>eval(x);'+HOOK).encode()
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def do_GET(s):
        if s.path.split('?')[0] in('/','/index.html'):
            s.send_response(200);s.send_header('content-type','text/html; charset=utf-8');s.send_header('content-length',str(len(page)));s.end_headers();s.wfile.write(page)
        else:super().do_GET()
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT));threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{srv.server_port}/index.html'
args=[a for a in sys.argv[1:] if not a.startswith('--')];up='--up' in sys.argv;VW,VH=(390,844) if up else (844,390)
GUARD="""(()=>{window.GE=[];window.DR=0;const o=GFX.team3;GFX.team3=(...a)=>{try{const r=o(...a);DR++;return r}catch(e){if(GE.length<5)GE.push('DRAW '+String(e.stack).slice(0,500));throw e}};return 1})()"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader'])
    res=[]
    async def fresh():
        c=await b.new_context(viewport={'width':VW,'height':VH},has_touch=True,is_mobile=True,device_scale_factor=1);g=await c.new_page();g.er=[]
        g.on('pageerror',lambda e:g.er.append('PAGE '+(getattr(e,'stack',None) or str(e))[:500]))
        g.on('console',lambda m:g.er.append('LOG '+m.text[:300]) if m.type in('error','warning') and not any(k in m.text for k in('ERR_','GPU','GL Driver','WebGL','net::','autoplay','AudioContext','CORS','preload','vibrate')) else None)
        await g.goto(URL);await g.wait_for_timeout(7000)
        E=lambda x:g.evaluate('x=>{try{const r=__e(x);return r&&typeof r==="object"?JSON.stringify(r):r}catch(e){return "ERR "+e.stack}}',x)
        await E(GUARD);return c,g,E
    c,g,E=await fresh()
    G=json.loads(await E("[...new Set(SP9.map(q=>q[3]).filter(k=>k&&k!=='home'))]"));W=json.loads(await E("Object.keys(TH48)"));TB=json.loads(await E("Object.keys(GM56)"))
    todo=args[0].split(',') if args else [*G,*['w:'+k for k in W],*['t:'+k for k in TB]]
    print(len(todo),'places',flush=True)
    for n,k in enumerate(todo):
        if n and n%8==0:await c.close();c,g,E=await fresh()
        g.er.clear();await E("window.GE=[];window.DR=0");bad=[];random.seed(k)
        r=await E("HM9=[2,1];PF.hm9=HM9;openDash(1)");await g.wait_for_timeout(900)
        r=await E({'w':f"startWk('{k[2:]}')",'t':f"startWk('games');setTimeout(()=>open56('{k[2:]}'),500)",'d':f"go14('{k[2:]}')"}[k[0]] if k[1:2]==':' else f"(OLD9['{k}']||(()=>go14('{k}')))()")
        if str(r).startswith('ERR'):bad.append('OPEN '+r[:500])
        await g.wait_for_timeout(3000)
        try:
            await g.screenshot(path=f'{OUT}/{k.replace(":","_")}_a.jpg',type='jpeg',timeout=60000)
            cd=await c.new_cdp_session(g)
            for _ in range(10):
                x,y=random.uniform(.15,.85)*VW,random.uniform(.25,.8)*VH;x2,y2=x+random.uniform(-150,150),y+random.uniform(-90,90);x2=min(VW-5,max(5,x2));y2=min(VH-5,max(5,y2))
                await cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y,'id':1}]})
                for i in range(1,5):await cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+(x2-x)*i/4,'y':y+(y2-y)*i/4,'id':1}]});await g.wait_for_timeout(40)
                await g.wait_for_timeout(random.choice([0,350]));await cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
            for key in['ArrowUp','ArrowRight',' ','ArrowLeft','Enter','ArrowDown',' ']:
                await g.keyboard.down(key);await g.wait_for_timeout(260);await g.keyboard.up(key)
            # a minute of play in a moment, without drawing
            r=await E("(()=>{if(!TM||TM.hub===1)return 0;const o=GFX.team3;GFX.team3=()=>{};try{for(let i=0;i<1800;i++)teamTick(1/30,performance.now()/1000+i/30)}finally{GFX.team3=o}return 1})()")
            if str(r).startswith('ERR'):bad.append('TICK '+r[:500])
            a=await E("[TM?.t,DR]");await g.wait_for_timeout(1500);z=await E("[TM?.t,DR]");await g.screenshot(path=f'{OUT}/{k.replace(":","_")}_b.jpg',type='jpeg',timeout=60000)
            if a==z and await E("!!(TM&&TM.hub!==1)"):bad.append('STILL '+str(a))
        except Exception as e:bad.append('TEST '+str(e)[:200])
        bad+=json.loads(await E("GE") or '[]')+list(dict.fromkeys(g.er))[:6];res.append([k,bad]);print('ok ' if not bad else 'BAD',k,*[('\n    '+x) for x in bad],flush=True)
    json.dump(res,open(OUT+'/report.json','w'),indent=1);print('bad:',[k for k,q in res if q]);await b.close()
asyncio.run(main())
