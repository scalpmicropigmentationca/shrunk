# A place to type a friend's code, wherever the code is talked about. usage: patch199.py in.html out.html (after patch198)
# Joe, 2 Jan 2027: "if I have a code it doesn't let me put it in to join them where does that go"
import sys
s=open(sys.argv[1],encoding='utf8').read()
if 'hc199' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
# the card with your own code, inside every game: below it, the other way round
r("b.append(x,h,c,m);ic68.replaceChildren(b)}","const o=document.createElement('button');o.className='m80 hc199';o.textContent='I have a code';o.onclick=()=>{note(784,.1,.04);shut68();ask18(t=>{const k=t[0];if(!k)return;HM9=[HM9.find(c=>!rem21(c))??HM9[0]];openDash(1);setTimeout(()=>join21(k),700)})};const w9=document.createElement('div');w9.className='w199';w9.append(m,o);b.append(x,h,c,w9);ic68.replaceChildren(b)}")
r("'On their phone: tap Join, then type it'","'On their phone: tap Enter code, then type it'")
# on the planets the button says what it is for
r("E('button','jo9','Join')","E('button','jo9','Enter code')")
i=s.rindex('}\n</script></body></html>');s=s[:i]+"""// ======== two buttons side by side under the code: one more plushie here, or a friend's code
{const c=document.createElement('style');c.textContent='body:has(#dash #sk .jo9) #snd65{translate:-52px 0}#dash #ic68 .w199{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:10px}#dash #ic68 .w199 .m80{margin:0;padding:0 16px}#dash #ic68 .hc199{background:#ffd23d!important;color:#5a2f58!important;box-shadow:0 4px 0 #d99a1e!important}';document.head.append(c)}
"""+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s)
