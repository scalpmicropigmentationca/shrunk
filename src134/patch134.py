# Home: pieces always answer a finger. Controls only. usage: patch134.py in.html out.html
import sys
s=open(sys.argv[1]).read()
if 'swp134' in s:sys.exit('already in')
k="// ======== IN YOUR HAND: pick anything up"
assert s.count(k)==1
s=s.replace(k,r"""// ======== A LOST FINGER (Joe, 31 Dec 2026): a phone can forget to say that a finger was lifted. The piece then stayed in that hand and nothing else could be picked up.
// Every finger on the glass is remembered here, and one that is really gone lets go of what it held, the same way as a cancelled touch
const FG134=new Map(),raw134=(e,k)=>Object.getOwnPropertyDescriptor(MouseEvent.prototype,k).get.call(e),
 swp134=f=>{for(const[id,q]of[...FG134])if(f(q,id)){FG134.delete(id);(q.el?.isConnected?q.el:dc).dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,cancelable:true,pointerId:id,pointerType:q.ty,clientX:q.x,clientY:q.y}))}};
addEventListener('pointerdown',e=>{if(!e.isTrusted)return;swp134((q,id)=>id===e.pointerId||e.isPrimary&&q.ty===e.pointerType);FG134.set(e.pointerId,{ty:e.pointerType,el:e.target,x:raw134(e,'clientX'),y:raw134(e,'clientY')});
 // your own plushie dozed off while friends play on: touching the screen wakes it, and the same touch already counts
 const g=game20();if((g==='tidy'||g==='walk')&&!e.target.closest?.('#zz20,#j9,#cb9')){const c=ld20();if(c!==undefined){NZ.id[c]=0;if(NZ.on[c]){wake20(c);g==='tidy'?crew46(TM):crew48(TM)}}}},true);
addEventListener('pointermove',e=>{const q=FG134.get(e.pointerId);if(!q||!e.isTrusted)return;if(q.ty==='mouse'&&!e.buttons)return swp134((_,id)=>id===e.pointerId);q.x=raw134(e,'clientX');q.y=raw134(e,'clientY')},true);
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.isTrusted)FG134.delete(e.pointerId)},true);
for(const n of['touchend','touchcancel'])addEventListener(n,e=>{if(e.touches.length)return;const old=new Set(FG134.values());setTimeout(()=>swp134(q=>q.ty!=='mouse'&&old.has(q)),80)},true);
addEventListener('visibilitychange',()=>{if(document.hidden)swp134(()=>1)},true);
"""+k)
open(sys.argv[2],'w').write(s)
