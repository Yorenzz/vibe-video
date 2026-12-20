(() => {
const tau=Math.PI*2, gold='#f4ca78', ink='#e8c170', cream='#fff3da';
let c, seed=8;
const rand=()=> (seed=seed*16807%2147483647)/2147483647;
function ease(t,a,b){let u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*(3-2*u)}
function group(x,y,s,r,fn){c.save();c.translate(x,y);c.scale(s,s);c.rotate(r);fn();c.restore()}
function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function path(points,f,l,w=1){
 c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
 if(f){c.fillStyle=f;c.fill()}if(l){c.strokeStyle=l;c.lineWidth=w;c.stroke()}
}
function circle(x,y,r,f,l,w=1){c.beginPath();c.arc(x,y,r,0,tau);if(f){c.fillStyle=f;c.fill()}if(l){c.lineWidth=w;c.strokeStyle=l;c.stroke()}}
function txt(str,x,y,size,color,weight=700,font='VK Serif'){
 c.fillStyle=color;c.font=weight+' '+size+'px "'+font+'"';c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y)
}
function grad(g,...colors){colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function star(x,y,r,f,n=4){let p=[];for(let j=0;j<2*n;j++){let a=j*Math.PI/n,d=j%2?r*.34:r;p.push(x+Math.sin(a)*d,y-Math.cos(a)*d)}path(p,f)}
function cache(w,h,draw){
 let old=c,el=document.createElement('canvas');el.width=w;el.height=h;c=el.getContext('2d');c.translate(w/2,h/2);draw();c=old;return el
}
function stamp(img,x=0,y=0){c.drawImage(img,x-img.width/2,y-img.height/2)}
function fade(k,fn){c.save();c.globalAlpha*=k;fn();c.restore()}
function rule(x,y,len,col=gold){
 box(x-len/2,y,len,1.5,col);star(x-len/2,y,6,col);star(x+len/2,y,6,col)
}
const W=1920,H=1080,  white='#fff6de';
const E=ease, sin=Math.sin;
function oval(x,y,rx,ry,f,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);c.fillStyle=f;c.fill()}
function line(a,f,w){c.save();c.lineCap='round';c.lineJoin='round';path(a,null,f,w);c.restore()}
function type(s,x,y,h,f=white,w=650){txt(s,x,y,h,f,w,'VK Sans')}
function foil(y,h){return grad(c.createLinearGradient(0,y-h*.5,0,y+h*.5),'#d29449','#fff1bc','#e9bb69','#a16630')}
function vertical(a,b,...colors){return grad(c.createLinearGradient(0,a,0,b),...colors)}
function ringText(s,x,y,size){txt(s,x,y,size,foil(y,size),850)}

// All diagram coordinates refer to the 1920 x 1080 film plane.
const red='#ff6758',ice='#7fd6ff',mint='#61ffbf',dark='#080a0f';
const cos=Math.cos, PI=Math.PI;
let city,vehicles,streetLights;
const mix=(a,b,k)=>a+(b-a)*k;
const splash=(x,y,r,color)=>circle(x,y,r,grad(c.createRadialGradient(x,y,0,x,y,r),color,color.slice(0,7)+'00'));
const num=(str,x,y,size,f=ink)=>txt(String(str),x,y,size,f,800,'VK Mono');
function sub(s,col=cream,h=67){
 const fs=Math.min(h,1670/s.length);
 txt(s,960,932,fs,'#000a',800);txt(s,960,927,fs,col,800)
}
function finish(s,col,h){
 box(0,796,W,284,vertical(796,1080,'#06091000','#060910fb','#05080d','#030508'));
 if(s)sub(s,col,h)
}

const horiz=(a,b,...colors)=>grad(c.createLinearGradient(a,0,b,0),...colors);
function round(x,y,w,h,r,f,b,l=2){
 c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);
 if(f){c.fillStyle=f;c.fill()}if(b){c.strokeStyle=b;c.lineWidth=l;c.stroke()}
}
function glowLine(points,col,w,blur){
 c.save();c.shadowColor=col;c.shadowBlur=blur;line(points,col,w);c.restore()
}
const clamp=x=>Math.max(0,Math.min(x,1));
const mod=(x,n)=>((x%n)+n)%n;
const pt=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
function bldg(x,y,w,h,z){
 const dx=z*.32,dy=-z*.57;
 group(x,y,1,0,()=>{
  path([0,0,0,h,-z*.58,h+z*.51,w-z*.58,h+z*.51,w,h,w,0],'#00071388');
  path([0,0,dx,dy,dx,dy+h,0,h],'#17293d');
  path([0,h,w,h,w+dx,h+dy,dx,h+dy],'#25374a');
  for(let j=4;j<z*.57-1;j+=5){
   const off=j*.32/.57;
   for(let i=2;i<w-3;i+=6)box(i+off,h-j,3,2,rand()<.17?'#ffdc89b4':'#102033');
   for(let i=4;i<h-2;i+=7)box(off-2,i-j,1.5,3,rand()<.13?'#74cdffbd':'#111e2c')
  }
  box(dx,dy,w,h,rand()<.5?'#23384c':'#1d3043');
  line([dx,dy+h,dx,dy,dx+w,dy],'#395771',1.5);
  line([dx+w,dy,dx+w,dy+h,dx,dy+h],'#0c1926',2);
  if(w>24&&h>27){
   const a=dx+w*.3,b=dy+h*.3;
   box(a,b,w*.41,h*.42,'#152539');
   box(a+4,b-2,w*.32,h*.34,'#2e475c');
   for(let k=0;k<3;k++)box(a+5,b+2+k*3,w*.27,1,'#17253a')
  }
  if(z>60){splash(dx,dy,11,'#ff645a9c');circle(dx,dy,1.8,'#ff7563')}
 })
}

// Oblique night aerial. Cache the city, then project the live traffic on top.
function cityNight(){
 box(-1100,-700,2200,1400,'#0b1726');
 group(-281,-43,1,-.24,()=>{
  for(let i=-9;i<=11;i++)for(let j=-8;j<=8;j++){
   const x=i*139,y=j*102;
   box(x-6,y-6,132,96,'#24394a');
   box(x-4,y-4,128,92,'#112130');
   if(rand()<.09){
    for(let k=0;k<44;k++)circle(x+rand()*117,y+rand()*74,4+rand()*9,rand()<.4?'#103136':'#1c3840')
   }else{
    const split=rand()>.37?2:3;
    for(let k=0;k<split;k++)for(let v=0;v<2;v++){
     if(rand()<.13)continue;
     const z=rand()**3*82+9;
     bldg(x+3+k*118/split,y+v*40+2,115/split-7-rand()*9,34-rand()*9,z)
    }
   }
   for(let k=0;k<6;k++){
    const xx=x+k*22,yy=y-9;
    if(rand()<.67){oval(xx,yy,4,1.27,'#ffcb7a');splash(xx,yy,10,'#ffad4055')}
    if(rand()<.52)box(x-9,y+k*16,2.2,4.4,rand()<.6?'#f7d899':'#a4ceea')
   }
  }
 });
 const river=[];
 for(let y=-710;y<710;y+=18)river.push(-304+121*sin(.006*y+.64)-y*.26,y);
 line(river,'#05111b',137);line(river,'#32495c',125);line(river,'#edb8639b',118);
 line(river,'#08293c',115);line(river,'#0a2637',84);
 for(let j=0;j<river.length;j+=2){
  const x=river[j],y=river[j+1];
  for(let k=0;k<6;k++)box(x-32+rand()*68,y+15*rand(),rand()*13,1.4,'#5898b450');
  for(const d of [-1,1]){
   const xx=x+d*57;circle(xx,y,1.58,'#e8d08c');splash(xx,y,13,'#eeba5050')
  }
 }
 box(-1100,-720,2200,1440,grad(c.createRadialGradient(-342,-80,90,-342,-80,1250),'#01071035','#050e225f','#031326bd','#01040afb'));
}
const start=[172,455],north=[647,208],south=[647,696],end=[1122,455];
// Roads 0 and 3 share a flow-dependent travel time. Roads 1 and 2 are fixed.
// Road 4 is one-way, north to south. The classic model neglects its travel time.
function makeRoad(a,b,control){
 const points=[a],dist=[0],coords=[...a];
 for(let i=1;i<=60;i++){
  const u=i/60,p=control?pt(pt(a,control,u),pt(control,b,u),u):pt(a,b,u),prev=points.at(-1);
  points.push(p);dist.push(dist.at(-1)+Math.hypot(p[0]-prev[0],p[1]-prev[1]));coords.push(...p)
 }
 const len=dist.at(-1);
 function locate(u){
  const d=len*clamp(u);let j=Math.min(60,Math.max(1,Math.floor(u*60)));
  while(j>1&&dist[j-1]>d)j--;
  while(j<60&&dist[j]<d)j++;
  const v=points[j-1],w=points[j],p=pt(v,w,(d-dist[j-1])/(dist[j]-dist[j-1]));
  return [...p,Math.atan2(w[1]-v[1],w[0]-v[0])]
 }
 return {points,dist,coords,len,locate}
}
const roads=[makeRoad(start,north),makeRoad(north,end,[1114,143]),makeRoad(start,south,[179,750]),makeRoad(south,end),makeRoad(north,south)];
function carPaint(body){
 oval(1,0,25,10,'#030a1191');
 for(const d of [-1,1]){
  path([12,3.4*d,39,8*d,45,2*d,12,d],horiz(11,42,'#fff6cb88','#fff6cb00'));
  box(-30,4.7*d,16,1.6,horiz(-30,-14,'#ff3a1500','#fc4f22'))
 }
 round(0,0,33,15.5,4.5,vertical(-9,9,'#314455',body,body,'#20334b'),'#05101a',1.2);
 round(-1,0,21,13,3,'#081522');
 round(-2,0,12,12,2,body);box(-7,-6,10,1,'#ffffffe0');
 for(let d of [-1,1]){
  box(13,4.5*d-1.3,3.5,2.6,white);splash(16,4*d,9,'#ffe5b47a');
  box(-17,4.5*d-1.5,3,3,'#ff4a33');splash(-15,4*d,11,'#ff3a235e')
 }
}
function init(){
 seed=301;
 city=cache(2200,1400,cityNight);
 vehicles=['#e7dbbd','#7f99af','#c89d81','#d9efff','#ffbc23'].map(col=>cache(98,44,()=>carPaint(col)));
 streetLights=Array.from({length:105},()=>[rand()*1900,rand()*910,rand()*5])
}
function cityView(t){
 stamp(city,960,540);
 for(let [x,y,a] of streetLights)circle(x,y,1.28+sin(t*1.3+a),a>3?'#edaf52b3':'#c3edff92');
 box(0,0,W,163,vertical(0,163,'#030712e3','#020a1500'))
}

function state(t){
 const close=E(t,42.69,43.5);
 const bridge=t<8.59?E(t,.1,.91):E(t,21.35,22.1)*(1-close);
 const rush=t<8.59?E(t,.86,2.42):E(t,29.85,34.1)*(1-E(t,42.69,46.06));
 const detour=t>=38.35&&t<42.61;
 // Integrate the smooth ramp in density to slow the vehicles without jumps.
 function acc(t,a,b){const u=clamp((t-a)/(b-a));return (b-a)*(u**3-.5*u**4)+Math.max(t-b,0)}
 const offset=t<8.59?acc(t,.86,2.42):acc(t,29.85,34.1)-acc(t,42.69,46.06);
 return {t,rush,bridge,close,detour,offset,load:2000+Math.round(20*rush)*100,minutes:20+Math.round(20*rush)}
}
function avenue(i,S){
 const {t,bridge,rush,detour,offset}=S,road=roads[i];
 const express=i===4,fixed=i===1||i===2;
 if(express&&bridge<.01)return;
 let lit=1;
 if(t>=12.85&&t<17.1&&!fixed)lit=.47;
 if(t>=17.1&&t<21.35&&fixed)lit=.58;
 if(t>=21.35&&t<29.85&&fixed)lit=.43;
 if(detour&&(i===2||express||i===3))lit=.48;
 if(t>=4.34&&t<8.59&&fixed)lit=.66;
 let col=fixed?gold:ice;
 if(!fixed&&rush>.58)col=red;
 if(express)col=mint;
 if(detour&&(i===0||i===1))col=gold;
 const coords=express?road.coords.slice(0,2+2*Math.floor(60*bridge)):road.coords;
 const width=express?56:fixed?61:53;
 line(coords,'#030913',width+15);
 fade(lit,()=>{
  glowLine(coords,col,width+5,14);
  line(coords,'#112436',width);
  line(coords,express?'#114036':fixed?'#403930':rush>.58?'#651e23':'#164668',width-9);
  c.save();c.setLineDash([14,13]);line(coords,'#ffeccc8c',1.7);c.restore();
  for(let n=0;n<2;n++){
   const speed=express?t*.46:fixed?t*.204:(t-.67*offset)*.282;
   const count=express?11:fixed?11:10;
   const total=fixed?1-rush:express?rush:1;
   for(let j=0;j<count;j++){
    const u=mod((j+n*.33)/count+speed+n*.17,1);
    if(express&&u>bridge)continue;
    let opacity=clamp((total-(j*7%count)/count)*count);
    if(!opacity)continue;
    const [x,y,r]=road.locate(u);
    group(x,y,1,r,()=>{
     const off=(n?1:-1)*(fixed?14:12);
     c.save();c.globalAlpha*=opacity;c.translate(0,off);c.scale(.86,.86);
     stamp(vehicles[(i+n+j)%4]);c.restore()
    })
   }
   if(!fixed&&!express&&rush>.05)for(let j=0;j<10;j++){
    const u=mod((j+.5+n*.33)/10+speed+n*.17,1);
    const [x,y,r]=road.locate(u);
    fade(rush,()=>group(x,y,.73,r,()=>stamp(vehicles[(i+n+j+1)%4],0,(n?1:-1)*16)))
   }
  }
 })
}
function mark(x,y,txtValue,col=cream,w=151,h=61,fs=37){
 round(x,y,w,h,12,'#07101cf7',col,2.3);
 type(txtValue,x,y-1,fs,col,770)
}
function terminal(x,y,home){
 circle(x,y,50,'#081629',gold,4);circle(x,y,42,'#182536','#f5dca461',1.5);
 group(x,y,1,0,()=>{
  if(home){
   path([-27,0,0,-24,27,0,20,0,20,23,6,23,6,6,-6,6,-6,23,-20,23,-20,0],cream);
   line([-28,-2,0,-27,28,-2],gold,5)
  }else{
   box(-21,-26,25,50,cream);box(6,-12,15,36,gold);
   for(let i=0;i<3;i++)for(let k=0;k<5;k++)box(-17+i*7,-21+k*8,4,4,dark)
  }
 });
 const s=home?-1:1;
 type(home?'小区':'公司',x+s*53,y-92,41,white)
}
function arrowAt(i,u,col=white){
 let [x,y,a]=roads[i].locate(u);
 group(x,y,1,a,()=>{
  path([-16,-15,18,0,-16,15,-7,0],col,'#081121',2)
 })
}
function hero(t,pathIds,startTime,endTime){
 if(t<startTime||t>endTime)return;
 const q=(t-startTime)/(endTime-startTime),lens=pathIds.length;
 const d=clamp(q)*lens,j=Math.min(Math.floor(d),lens-1);
 const [x,y,a]=roads[pathIds[j]].locate(d-j),k=E(q,0,.06)*(1-E(q,.94,1));
 fade(k,()=>{
  splash(x,y,82,'#ffd532da');
  circle(x,y,36,'#050d1cc4','#ffdd55',4);
  group(x,y,1.66,a,()=>stamp(vehicles[4]));
  const road=pathIds[j],tagX=road===4?x-87:x;
  const yy=road===4?y:road===3?y-79:y+79;
  mark(tagX,yy,'你',gold,70,54,36)
 })
}
function barrier(t){
 const k=E(t,42.62,43.1);
 group(647,452,.74+.26*k,-.18*(1-k),()=>{
  round(0,0,123,34,6,white,dark,3);
  for(let n=-2;n<=2;n++)path([n*22-3,-14,n*22+10,-14,n*22+3,14,n*22-10,14],red);
  circle(0,-42,35,'#e14330',white,4);
  box(-22,-48,44,12,white)
 })
}

function network(S,cover=false){
 const {t,bridge,rush,minutes,detour}=S;
 for(const i of [1,2,0,3,4])avenue(i,S);
 for(const y of [208,696]){
  circle(647,y,29,'#102337',gold,3);circle(647,y,12,gold)
 }
 for(let i=0;i<4;i++)arrowAt(i,(i===3||i===1) ? .65 : .35);
 terminal(...start,true);terminal(...end,false);
 if(bridge>.98){
  arrowAt(4,.26,mint);arrowAt(4,.72,mint);
  const col=mint;
  if(t<42.61)mark(801,451,'新捷径',col,169,66,38)
 }
 if(t>=42.61)barrier(t);
 if(cover)return;
 if(t>=8.59){
  const early=t<12.85,fixed=t<17.1&&!early,variable=t>=17.1&&t<21.35;
  const col=rush>.58?red:ice;
  if(!early){
   for(const [x,y] of [[945,109],[364,775]]){
    fade(variable?.55:1,()=>mark(x,y,fixed?'固定 45 分钟':'45 分钟',gold,fixed?285:184,65,39))
   }
  }
  if(!fixed){
   const textValue=early?'2000 辆':minutes+' 分钟';
   for(const [x,y] of [[372,254],[927,655]]){
    mark(x,y,textValue,col,204,66,39)
   }
  }
 }
 hero(t,[0,4,3],21.44,25.56);
 hero(t,[0,1],38.36,42.59)
}
function header(){
 type('布雷斯悖论',202,72,47,cream,780);
 box(350,50,2,45,'#d1af6c98');
 type('交通模型',465,73,37,gold,600);
 rule(334,122,490,'#f2bf706f')
}
function readout(title,big,units,note,foot,col=cream,top=''){
 const x=1550;
 box(1130,0,790,851,horiz(1130,1920,'#01071100','#040c19e8','#020913fa','#030811'));
 if(top)type(top,x,109,35,gold);
 txt(title,x,225,62,white,790);
 rule(x,300,419,'#d9b66ba8');
 const size=big.length>3?148:208;
 txt(big,x,438,size,col,810,'VK Mono');
 type(units,x,579,46,col,730);
 if(foot)type(foot,x,747,40,gold);
 if(note)type(note,x,668,46,cream,720)
}
function mapShot(t){
 const S=state(t),{rush,minutes,load}=S;
 network(S);header();
 if(t<4.34){
  readout('你的上班时间',String(65+Math.round(rush*15)),'分钟','修路前 65 分钟','',rush>.3?red:gold);
  finish(t<2.19?'上班路上，新修了一条捷径。':'结果，所有人都慢了 15 分钟。')
 }else if(t<12.85){
  readout('两条上班路','4000','辆车','每条路各 2000 辆','',ice,'修路前');
  finish('回到修路前，四千辆车分两路去上班。')
 }else if(t<17.1){
  readout('绕远的路段','45','分钟','不随车流量变化','',gold,'修路前');
  finish('每条路线都有一段远路，要开 45 分钟。',cream,62)
 }else if(t<21.35){
  if(t<19.31)readout('窄路用时','20','分钟','2000 辆车','每多 100 辆，多 1 分钟',ice,'修路前');
  else readout('原来每人都要','65','分钟','20 ＋ 45 ＝ 65','',gold,'修路前');
  finish(t<19.31?'另一段窄路，车越多就越慢。':'20 加 45，全程 65 分钟。')
 }else if(t<25.60){
  readout('按原车流估算','40','分钟','20 ＋ 20 ＝ 40','忽略新路本身用时',mint,'捷径通车');
  finish('捷径一通，两段 20 分钟的窄路连上了。',cream,64)
 }else if(t<34.1){
  readout('每段窄路',''+load,'辆车','原来只有 2000 辆','',rush>.36?red:ice,'大家都走捷径');
  finish('可另外 3999 个人，也看到了这条捷径。')
 }else if(t<38.35){
  readout('实际通勤','80','分钟','40 ＋ 40 ＝ 80','每段窄路各 4000 辆',red,'全部走捷径');
  finish('两段窄路都挤满了，各要 40 分钟。')
 }else if(t<42.61){
  readout('你单独改道','85','分钟','40 ＋ 45 ＝ 85','比走捷径还慢 5 分钟',gold,'其他人继续走捷径');
  finish('你想走老路？还得挤过其中一段窄路。')
 }else if(t<46.86){
  readout('重新分流',String(load),'辆 / 段','窄路上的车变少了','',ice,'封闭捷径');
  finish('现在，试着把捷径封上。')
 }else{
  readout('通勤时间','65','分钟','20 ＋ 45 ＝ 65','每人省下 15 分钟',mint,'车流重新平衡');
  finish('车流重新分开，大家又只要 65 分钟。')
 }
}

// Close view of the traffic queue. Geometry is drawn at camera resolution.
function closeCar(id,light){
 const body=['#c8d6e5','#6789ae','#d78351','#efeee6','#ffb516'][id];
 round(0,10,190,94,25,'#0009');
 for(const d of [-1,1]){
  path([79,d*33,154,d*56,145,d*8,79,d*15],horiz(79,146,'#ffe4a296','#fff9b200'));
  for(let a of [-1,1])round(a*55,d*38,32,13,5,'#03060a')
 }
 round(0,0,174,82,20,vertical(-40,40,'#25313e',body,body,body,'#28405a'),'#111624',2);
 round(-7,0,119,74,17,'#071525',body,1);
 path([43,-29,29,-24,29,24,43,29,53,19,53,-19],vertical(-30,30,'#537e92','#132235','#355168'));
 path([-60,-26,-42,-22,-42,22,-60,26,-64,12,-64,-12],vertical(-30,30,'#273d54','#0c192d','#3c5568'));
 round(-7,0,71,57,8,vertical(-30,30,white,body,body,body,'#705d44'));
 if(id===1||id===3)round(4,0,35,47,5,'#182939');
 for(const d of [-1,1]){
  line([58,d*28,76,d*22],body,3);line([-30,d*32,19,d*32],'#657584',2);
  round(34,d*45,15,10,4,body);
  round(80,25*d,7,17,3,'#fff8cc');splash(83,25*d,26,'#ffe7aaad');
  round(-83,25*d,8,20,3,'#ff462e');splash(-86,25*d,light?49:28,light?'#ff3820bd':'#ff3a1a76')
 }
}
function motorway(t){
 group(960,414,1,-.085,()=>{
  round(0,20,2350,540,1,'#050c14','#3d5260',4);
  for(const d of [-1,1]){
   box(-1200,20+d*241,2400,7,'#cdad74');
   for(let j=-8;j<=8;j++){
    const x=j*166;
    box(x,20+d*264,134,5,'#435360');
    splash(x,20+d*260,91,'#f5a94b5a');
    oval(x,20+d*261,8,4,white)
   }
  }
  for(let j=-8;j<=8;j++)for(let d of [-1,1])box(j*152,d*78+20,88,5,'#cbced1a4');
  for(let lane=0;lane<3;lane++){
   const offset=lane===1?0:lane*109;
   for(let j=-8;j<8;j++){
    const xx=232*j+offset+Math.sin(t*1.7+lane)*16+t*33-366;
    const yy=(lane-1)*159+20;
    const special=lane===1&&j===0;
    if(Math.abs(xx)<1180)group(xx,yy,1,0,()=>closeCar(special?4:mod(j+lane,4),sin(t*3+lane+.3*j)>.2));
    if(special){
     orbitFocus(xx,yy,105,t);
     mark(xx,yy-93,'你',gold,77,60,43)
    }
   }
  }
 });
 box(0,0,W,169,vertical(0,169,'#01060afa','#01060a3a'));
 header();type('4000 辆车，全选了捷径',1332,83,54,cream);
 finish('更奇怪的是，谁也不愿意换回老路。')
}
function orbitFocus(x,y,r,t){
 circle(x,y,r,null,gold,3);circle(x,y,r+8,null,'#fbd58370',2);
 const a=t;star(x+r*cos(a),y+r*sin(a),13,white)
}
function compare(t){
 const q=t-25.6;
 fade(.39,()=>network(state(t),true));
 box(0,0,W,873,'#010816ac');
 txt('导航给你两个选择',960,142,81,cream,850);
 rule(960,229,826);
 for(let i=0;i<2;i++){
  const x=578+i*764,col=i?mint:gold;
  group(x,504,1+(i ? .035*sin(PI*E(q,.35,1.4)):0),0,()=>{
   round(0,0,621,395,32,i?'#092423f7':'#101a28fc',col,3);
   type(i?'新捷径':'原路线',0,-109,54,col,770);
   num(i?'40':'65',-54,27,137,white);type('分钟',111,52,42,white);
   type(i?'按原车流预计':'原来用时',0,141,36,col,640)
  })
 }
 finish('预计省下 25 分钟。换你，你走哪条？')
}
function endShot(t){
 const q=t-51.11;
 fade(.64,()=>group(960,433,1.04+.19*E(q,0,6.4),0,()=>group(-647,-452,1,0,()=>network(state(34.8+.51*q),true))));
 box(0,0,W,H,'#050b169d');
 ringText('布雷斯悖论',960,321,161+8*E(q,0,5.8));
 rule(960,458,841);
 const starX=540+840*E(q,.02,5.64);
 splash(starX,458,87,'#f2cc8177');star(starX,458,13,white);
 type('每个人都选了最快的路',960,565,65,white,740);
 fade(E(q,.58,1.24),()=>txt('大家却一起慢了下来。',960,701,86,gold,830));
 finish('夜航船 · 数学反常识',cream,47)
}
VK.film({dur:1725/30,theme:'flat',bloom:.078,grain:.03,meta:{title:'数学反常识 · 布雷斯悖论'},
 draw(fr,t){
  c=fr.x;if(!city)init();
  cityView(t);
  if(t>=4.34&&t<8.59)motorway(t);
  else if(t>=25.60&&t<29.85)compare(t);
  else if(t>=51.11)endShot(t);
  else mapShot(t);
  for(const at of [4.34,8.59,17.1,21.35,25.60,29.85,34.1,38.35,42.61,46.86]){
   const v=E(t,at-.06,at)*(1-E(t,at,at+.23));
   if(v>0)fade(v*.1,()=>box(0,0,W,H,'#f7ddab'))
  }
  if(t>=56.08)fade(E(t,56.08,57.47),()=>box(0,0,W,H,'#000'))
 }});


window.paintCover=(canvas,w,h)=>{
 canvas.width=w;canvas.height=h;c=canvas.getContext('2d');
 if(!city)init();
 const tall=h>w;
 group(w/2,h/2,Math.max(w/W,h/H),0,()=>stamp(city));
 box(0,0,w,h,'#04091363');
 group(w/2,h/2,tall ? .98 : 1,0,()=>{
  group(0,tall?111:60,tall ? .85 : .94,0,()=>group(-647,-452,1,0,()=>network(state(36.5),true)));
  const y=tall?-573:-455;
  txt('夜航船 · 数学反常识',0,y,41,gold,750);
  rule(-356,y,209);rule(356,y,209);
  if(tall){
   ringText('修了近路',0,-427,146);
   txt('反而更堵？',29,-262,143,white,870)
  }else ringText('修了近路，反而更堵？',20,-318,118);
  txt('布雷斯悖论',0,tall?532:434,65,gold,800);
  rule(-300,tall?532:434,188);rule(300,tall?532:434,188)
 })
};
})();
