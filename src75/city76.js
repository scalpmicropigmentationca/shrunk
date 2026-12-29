const RD75=[[-32,-12,30,-12],[-32,2,54,2],[-32,16,30,16],[-32,28,30,28],[-32,-12,-32,28],[-27,-36,-27,-12],[-27,-36,-18,-36],[-14,-12,-14,28],[2,-12,2,28],[16,-12,16,28],[30,-12,30,28],[54,2,54,14]],
 // numbered doors get parcels. The ones without a number are the sights of the city
 BL75=[{n:1,k:'ladies',x:-6,z:9,w:10,d:3.4,px:-6,pz:16,c:'#ff9fb8'},{n:2,k:'cuts',x:9,z:10,w:7,d:5,px:9,pz:16,c:'#fff8ee'},{n:3,k:'pizza',x:9,z:-4.4,w:7,d:5,px:9,pz:2,c:'#ff7a5c'},{n:4,k:'pyr',x:25,z:-5,w:4.4,d:4.4,px:25,pz:2,c:'#fff1dc',h:11.4},{n:5,k:'school',x:-23,z:22,w:7,d:5,px:-23,pz:28,c:'#ffd23d'},{n:6,k:'mart',x:23,z:10,w:6,d:5,px:23,pz:16,c:'#8fdcb4'},{n:7,k:'wheel',x:9,z:-19.6,w:6,d:2.4,px:9,pz:-12,c:'#d6c2ff',h:8},{n:8,k:'plane',x:23,z:22,w:9,d:4,px:23,pz:28,c:'#ffb84d'},{n:9,k:'cabin',x:-17.4,z:-42,w:6,d:4.4,px:-18,pz:-36,c:'#8fc87a',h:6},{n:10,k:'port',x:55,z:20,w:9,d:4,px:54,pz:14,c:'#5fb4ff',h:7},
 {n:0,k:'coit',x:20.2,z:-7.6,w:3,d:3},{n:0,k:'sale',x:20.6,z:-3,w:3.2,d:3},{n:0,k:'palace',x:-22.4,z:-5,w:8,d:5},{n:0,k:'mill',x:-23,z:8.4,w:4,d:3.6},{n:0,k:'sutro',x:-6,z:22,w:7,d:5.4},{n:0,k:'ball',x:9,z:22,w:8.6,d:5.6},{n:0,k:'ferry',x:35.4,z:-5,w:3,d:8.6}],
 CG75=['x7piz','x7gif','x7yrn','x7flo','x7bok','x7duk'],
 // dry land: the city, the wharf, Marin and Oakland, and the two bridges. Everything else is the Bay or the ocean
 wet75=(x,z)=>!(x>-36.4&&x<38&&z>-15.2||Math.abs(x-9)<5.2&&z>-22&&z<-14||Math.abs(x+27)<2.5&&z<-14||x>-44&&x<-10&&z<-31.4||Math.abs(z-2)<2.5&&x>30||x>47&&z>-11),
 rd75=(x,z)=>RD75.some(([a,b,c,d])=>x>a-2.3&&x<c+2.3&&z>b-2.3&&z<d+2.3),
 TX75=[[[-14,2],[2,2],[2,16],[-14,16]],[[16,16],[16,2],[30,2],[30,16]],[[-32,-12],[-14,-12],[-14,2],[-32,2]],[[2,-12],[2,28],[2,-12],[2,28]]];
