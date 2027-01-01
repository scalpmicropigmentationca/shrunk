// the gold ring under the arrow
var rin147=(i,c,t)=>{let y=c.y,g=i("hring","hring147",()=>I([N("#ffc93a",0,.1,0,1.75,.13,[P/2,0,0]),N("#fff3c0",0,.13,0,1.75,.05,[P/2,0,0]),N("#ffb02e",0,.07,0,1.35,.05,[P/2,0,0])]));g.position.set(c.x,y,c.z);g.castShadow=!1;let s=1+Math.sin(t*5)*.05;g.scale.set(s,1,s);k(Pt.glow,c.x,y+.14,c.z,6.4,1,6.4,0,0,0,"#ffc75a");for(let n=0;n<12;n++){let a=n*.5236+t*1.4;k(Pt.led,c.x+Math.cos(a)*1.75,y+.3+Math.sin(t*3+n)*.12,c.z+Math.sin(a)*1.75,1.1,1.1,1.1,0,0,0,"#ffe98a")}},
// the arrow in front of you in Team Work
arw147=()=>K75.I([K75.w("#ff5f9d",0,0,.5,.44,.2,1.1,[0,0,0],.09),K75.$("#ff5f9d",0,0,-.5,.66,1.05,[-Math.PI/2,0,0]).scale(1,.34,1),K75.w("#ffd0e4",0,.1,.5,.2,.06,.9,[0,0,0],.03)]);
