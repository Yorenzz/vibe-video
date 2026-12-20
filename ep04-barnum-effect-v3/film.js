(() => {
const tau=Math.PI*2, gold='#edcb86', ink='#38231b', cream='#fff0d0';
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
function glow(x,y,r,color){circle(x,y,r,grad(c.createRadialGradient(x,y,0,x,y,r),color,'#f5912e00'))}
function star(x,y,r,f,n=4){let p=[];for(let j=0;j<2*n;j++){let a=j*Math.PI/n,d=j%2?r*.34:r;p.push(x+Math.sin(a)*d,y-Math.cos(a)*d)}path(p,f)}
function cache(w,h,draw){
 let old=c,el=document.createElement('canvas');el.width=w;el.height=h;c=el.getContext('2d');c.translate(w/2,h/2);draw();c=old;return el
}
function stamp(img,x=0,y=0){c.drawImage(img,x-img.width/2,y-img.height/2)}
function paper(w,h){
 box(-w/2,-h/2,w,h,grad(c.createLinearGradient(-w/2,0,w/2,h/2),'#b28a55','#f4dfb4','#ffefcc','#e6ca96','#b78c59'));
 for(let i=0;i<w*h/22;i++)box((rand()-.5)*w,(rand()-.5)*h,rand()*4,1,rand()<.5?'#5d331124':'#ffffff50')
}
function dial(){
 const metal=grad(c.createLinearGradient(-650,-320,650,400),'#67421e','#fff0ac','#815222','#e1b566','#63401c','#ffe79d','#88582a');
 circle(0,0,718,'#130f0b',metal,14);
 for(let r of [710,701,667,660,570,565,540,533,474,404,398,315])circle(0,0,r,null,metal,r%2?2:5);
 for(let i=0;i<360;i++)group(0,0,1,i*tau/360,()=>{
   box(-1,-698,i%5?1:3,i%5?11:26,metal);
   box(-1,-559,2,i%5?6:16,metal);
   if(i%30===0){
     path([0,-661,0,-570],null,metal,3);
     path([0,-530,103,-386,-103,-386,0,-530],null,metal,2);
     star(0,-501,17,metal);
     c.rotate(tau/24);
     txt('♈♉♊♋♌♍♎♏♐♑♒♓'[i/30],0,-613,52,gold,400,'Segoe UI Symbol');
     txt(String(i+15)+'°',0,-442,30,gold,500,'VK Latin')
   }
 });
 for(let i=0;i<12;i++)group(0,0,1,i*tau/12,()=>circle(0,-198,198,null,'#c38c48',2))
}
const wine='#932e1e', dim='#be9158';
function fade(k,fn){c.save();c.globalAlpha*=k;fn();c.restore()}
function rule(x,y,len,col=gold){
 box(x-len/2,y,len,1.5,col);star(x-len/2,y,6,col);star(x+len/2,y,6,col)
}
function label(s,x,y,size=32){txt(s,x,y,size,gold,600)}
function brass(x,y,w,h){
 box(x,y,w,h,grad(c.createLinearGradient(x,y,x,y+h),'#4d2a15','#ebc481','#966334','#3e2211'))
}
function walnut(w,h){
 box(-w/2,-h/2,w,h,grad(c.createLinearGradient(0,-h/2,0,h/2),'#6d3b21','#371c12','#512916','#24140f'));
 for(let j=0;j<h*.95;j++){
  let y=rand()*h-h/2,p=[];
  for(let x=-w/2;x<=w/2;x+=20)p.push(x,y+3*Math.sin(y*.01+x*.01)+Math.sin(x*.04+y*.1));
  path(p,null,rand()<.5?'#11080435':'#f0b4601a',rand()*2)
 }
}
function profile(){
 paper(475,620);
 c.strokeStyle='#88613b';c.lineWidth=2;c.strokeRect(-218,-291,436,582);
 txt('人 格 分 析 报 告',0,-229,39,ink);
 rule(0,-184,358,ink);
 for(let i=0;i<13;i++){
  let y=-124+28*i;
  txt(String(i+1).padStart(2,'0'),-168,y,17,wine,700,'VK Mono');
  for(let j=0;j<18-(i*7)%6;j++)box(-139+j*17,y-4,13,7,'#5c4832c0')
 }
 star(0,253,13,wine,8)
}
const W=1920,H=1080, blue='#163347', jade='#114b42', white='#fff6de';
let wheel,stationery,background,report,scenes,faces,plates;
const E=ease, sin=Math.sin;
function round(x,y,w,h,r,f,b,l=2){
 c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);
 if(f){c.fillStyle=f;c.fill()}if(b){c.strokeStyle=b;c.lineWidth=l;c.stroke()}
}
function oval(x,y,rx,ry,f,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);c.fillStyle=f;c.fill()}
function line(a,f,w){c.save();c.lineCap='round';c.lineJoin='round';path(a,null,f,w);c.restore()}
function type(s,x,y,h,f=white,w=650){txt(s,x,y,h,f,w,'VK Sans')}
function foil(y,h){return grad(c.createLinearGradient(0,y-h*.5,0,y+h*.5),'#d29449','#fff1bc','#e9bb69','#a16630')}
function subtitle(s){txt(s,960,927,Math.min(68,1700/s.length),cream,750)}
function shade(fn){c.save();c.shadowOffsetY=12;c.shadowColor='#000b';c.shadowBlur=25;fn();c.restore()}
function init(){
 seed=17;
 wheel=cache(1460,1460,dial);
 background=cache(W,H,()=>{
  walnut(W,H);box(-960,-540,W,H,grad(c.createRadialGradient(0,-60,100,0,-60,1110),'#48241655','#180b08bb','#060709f9'))
 });
 stationery=cache(1510,580,()=>{
  paper(1510,580);
  for(const b of [21,28]){c.strokeStyle='#976333';c.lineWidth=b===21?3:1;c.strokeRect(-755+b,-290+b,1510-2*b,580-2*b)}
  for(const d of [-1,1])for(const j of [-1,1])star(727*d,262*j,13,ink,8);
 });
 report=cache(475,620,profile);
 prepareArt()
}
function stage(t,alpha=.15){
 stamp(background,960,540);
 fade(alpha,()=>group(960,448,1.04,.02*t,()=>stamp(wheel)));
 box(0,805,W,275,grad(c.createLinearGradient(0,805,0,1080),'#10090600','#0c0806eb','#0a0706'))
}
function series(y){
 label('七 大 认 知 陷 阱     04 / 07',960,y,32);
 for(let j=0;j<7;j++)box(764+j*57,y+42,49,4,j<4?gold:'#735338')
}
function tag(s,x,y,w,h,color,size){
 round(x,y,w,h,h*.27,color,gold,2.5);
 star(x-w*.41,y,9,gold);star(x+w*.41,y,9,gold);
 type(s,x,y-2,size,cream,700)
}
function phone(w,h){
 const rim=grad(c.createLinearGradient(-w/2,-h/2,w/2,h/2),'#633820','#fae3af','#4c3325','#d2aa6a','#70472a');
 shade(()=>round(0,0,w,h,75,'#09090b',rim,12));
 round(0,0,w-33,h-33,60,grad(c.createLinearGradient(0,-h/2,0,h/2),'#292624','#191719','#2c2420'),'#6a533e');
 round(0,-h/2+47,162,35,22,'#090809');
 circle(57,-h/2+47,9,'#293643');circle(54,-h/2+44,3,'#688595')
}

// 小满 is always on the right (mint). 阿梨 is always on the left (apricot).
const tint=['#ade3ce','#ffbd8e'],dark=['#11493f','#822e1c'],who=['小满','阿梨'];
const clip=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);c.clip()};
function inkPath(d,fill,edge,w=1){
 const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}
 if(edge){c.lineWidth=w;c.strokeStyle=edge;c.stroke(p)}
}
function vertical(a,b,...colors){return grad(c.createLinearGradient(0,a,0,b),...colors)}
function ringText(s,x,y,size){txt(s,x,y,size,foil(y,size),850)}
function prepareArt(){
 faces=[0,1].map(i=>cache(420,420,()=>portrait(i)));
 scenes=[0,1].map(i=>cache(850,458,()=>interior(i)));
 plates=[0,1,2].map(i=>cache(468,636,()=>oracleCard(i)));
}
function portrait(i){
 const hair=i?'#6f2d1c':'#182024',body=i?'#b93d23':'#126555';
 circle(0,0,199,vertical(-200,190,i?'#ffd896':'#a4e4df',i?'#a64a30':'#154b49'),gold,6);
 c.save();c.beginPath();c.arc(0,0,193,0,tau);c.clip();
 for(let j=0;j<19;j++)star(167*sin(tau*j/19),167*Math.cos(tau*j/19),j%2?4:9,'#fff0aeaa');
 c.scale(i?1:-1,1);
 if(!i){circle(-73,-128,60,hair);oval(-79,-139,47,36,'#243137',-.5)}
 else oval(-18,-26,122,120,hair);
 inkPath('M-74 -91 Q-148 -34 -103 52 Q-93 89 -131 123 Q-66 189 56 122 Q118 78 98 -41 Z',hair);
 inkPath('M-171 223 Q-151 81 -40 70 L39 70 Q127 78 156 214Z',body);
 inkPath('M-29 18 L-35 74 Q6 130 46 75 L38 24Z','#eba375');
 inkPath('M-42 66 L6 99 L-37 135 L-67 80 Z M44 68 L7 98 L49 137 L70 78Z',i?'#ffcf84':'#fbefc9');
 circle(7,132,7,gold);circle(7,164,7,gold);
 group(5,-12,1,i?.09:-.09,()=>{
  oval(7,-13,87,100,vertical(-99,92,'#ffc58c','#ffe0b2','#ef9c70'));
  oval(-77,2,18,24,'#f8b085');circle(-80,25,7,gold);circle(-80,38,9,cream);
  if(i){
   inkPath('M-80 -3 Q-109 -66 -51 -112 Q13 -157 87 -94 Q120 -54 92 -6 L74 -51 Q60 -36 38 -30 L41 -63 Q11 -22 -54 -27 L-53 -7 L-64 24Z',hair);
   for(let k=0;k<4;k++)inkPath('M'+(-85+k*14)+' -51 Q-50 -130 56 -101',null,'#f39d525e',3)
  }else{
   inkPath('M-73 7 Q-125 -97 -32 -126 Q79 -152 102 -54 L91 -4 Q68 -77 33 -83 Q0 -34 -49 -24 L-59 29Z',hair);
   inkPath('M-79 -48 Q-44 -137 28 -112 M-74 -54 Q-46 -119 2 -110',null,'#85b2b290',3)
  }
  for(let k of [-1,1]){
   const x=17+39*k;
   oval(x+2,27,19,8,'#eb6d5c66');
   line([x-13,-13,x-2,-17,x+10,-15],hair,4);
   if(i)line([x-11,8,x-4,3,x+3,3,x+10,8],hair,5);
   else{oval(x+1,6,6,10,hair);circle(x,2,2,white);circle(x,8,27,'#ffeac322','#3d3b35',4)}
  }
  if(!i)line([5,6,29,6],'#3d3b35',4);
  line([20,11,24,23,18,23],'#c37455',3);
  inkPath(i?'M1 38 Q18 67 38 38 Z':'M6 41 Q19 54 33 40',i?'#a43d27':null,'#943626',4);
  group(-71,-66,.9,0,()=>{
   if(i){for(let k=0;k<6;k++)group(0,0,1,k*tau/6,()=>oval(0,-15,9,15,'#fff1d4'));circle(0,0,10,'#efa83d')}
   else{circle(0,0,20,gold);circle(8,-7,18,hair);star(17,-1,10,cream)}
  });
 });c.restore()
}
function head(i,x,y,r,name=false){
 group(x,y,r/200,0,()=>stamp(faces[i]));
 if(name)type(who[i],x,y+r+33,33,tint[i])
}
function bubble(i,x,y,w,h,s,sz){
 const d=i?-1:1;
 group(x,y,1,0,()=>{
  round(0,0,w,h,Math.min(41,h/3),tint[i]);
  path([d*(w/2-37),-23,d*(w/2+26),-24,d*(w/2-5),18],tint[i]);
  type(s,0,-4,sz,dark[i],750)
 })
}
function chatBack(){
 group(960,535,1,0,()=>phone(1572,962));
 type('情景演绎',323,118,29,'#c9b99e',500);
 for(let j=0;j<3;j++)circle(1589+j*24,118,5,'#e6d9bb');
 box(236,160,1448,2,'#ead0ad29')
}
function documentThumb(){
 round(0,0,723,220,23,vertical(-110,110,'#ffedc8','#d8b278'),gold);
 group(-253,0,.128,.25,()=>stamp(wheel));
 type('星座 × MBTI',76,-49,48,ink,800);
 txt('专 属 性 格 报 告',76,19,39,wine);
 rule(76,68,341,wine)
}
function opening(t){
 if(t<4.34){
  chatBack();
  const pop=E(t,2.12,2.44);
  group(0,54-65*pop,1,0,()=>{
   head(1,360,309,69,true);
   group(852,321,.98,0,documentThumb);
   head(0,1554,564,79,true);
   group(887,567,1+.042*sin(Math.PI*E(t,.02,.46)),0,()=>bubble(0,0,0,1050,160,'太准了！巨蟹果然念旧。',76));
   fade(pop,()=>group(0,39*(1-pop),1,0,()=>{
    head(1,360,815,79,true);
    bubble(1,1011,820,1030,162,'发错了！这份是我的。',76)
   }));
   for(let j=0;j<3;j++)fade(E(t,1.17+j*.18,1.42+j*.18)*(1-pop),()=>circle(353+j*32,786,10,tint[1]))
  });
  return
 }
 const u=t-4.34, annotated=E(u,1.98,2.34);
 label('星座 × MBTI   /   报告记录',960,97,42);
 for(let i of [0,1]){
  const d=i?-1:1;
  group(960+d*398,470-annotated*65+46*(1-E(u,0,.32)),1,.02*d*(1-E(u,0,1)),()=>{
   shade(()=>round(0,0,681,503,38,vertical(-235,254,i?'#632f22':'#183f3d','#1b1614'),tint[i],3));
   fade(.31,()=>group(0,-40,.324,u*.045,()=>stamp(wheel)));
   head(i,0,-87,111);
   type(who[i],0,83,48,tint[i]);
   txt(i?'狮子座':'巨蟹座',23,176,66,cream);
   txt(i?'♌':'♋',-119,175,59,gold,400,'Segoe UI Symbol');
   if(i){
    const hit=E(u,.54,.83);
    fade(hit,()=>group(203,-160,1+.64*(1-hit),.17,()=>{
     round(0,0,203,83,8,'#a52d1b',gold,3);type('已发送',0,-3,45,cream)
    }))
   }
  })
 }
 fade(annotated,()=>{
  head(1,402,815,71);
  bubble(1,1055,818,1080,141,'巧了，我也觉得这句最准。',63)
 })
}
function circ(x,y,w,h,k,color){
 c.beginPath();c.ellipse(x,y,w,h,-.045,.36,.36+tau*k);c.strokeStyle=color;c.lineWidth=6;c.stroke()
}
function pageAt(x,y,scale,angle,fn){
 group(x,y,scale,angle,()=>{shade(()=>stamp(stationery));fn()})
}
function privateLine(u){
 label('七大认知陷阱   04 / 07     ·     巴纳姆效应',960,75,35);
 const hold=E(u,3.91,4.52);
 pageAt(960,461,1+.012*u,-.022+.022*hold,()=>{
  fade(1-hold,()=>{
   txt('阿梨的报告   ·   感情',0,-188,46,wine);
   rule(0,-131,912,ink);
   txt('你说早就翻篇了，',0,-36,80,ink);
   txt('却还记得',-292,94,72,ink);
  txt('说过的话。',259,94,72,ink)
  });
  const x=-36*(1-hold),y=94-89*hold;
  group(x,y,1+.32*hold,0,()=>{
   txt('那个人',0,0,72,wine,850);
   circ(0,4,118,65,E(u,2.54,3.77),'#aa341e')
  });
  fade(hold,()=>{
   type('联 系 人',-172,-148,34,'#694633');
   box(5,-171,4,46,sin(u*9)>-.1?'#842618':'#84261800');box(-24,-122,264,2,ink);
   for(let j=0;j<3;j++)circle(-40+j*40,179,8,sin(u*5-j)>.1?wine:'#8b42174d')
  })
 });
 if(u>=4.26)subtitle('你刚才想到谁了？')
}

// Painted recollections are cached at their native aspect ratio; rain and steam run live.
function interior(i){
 if(!i){
  box(-430,-230,860,460,vertical(-230,220,'#122032','#31566a','#de9664','#161e29'));
  glow(149,-36,226,'#ffc77b80');circle(149,-36,39,'#ffe3ab');
  for(let j=0;j<35;j++){
   const x=-433+j*26,h=rand()*78+9;
   box(x,66-h,28,145,'#1b3542');
   for(let k=0;k<5;k++)if(rand()<.5)box(x+9,72-h+k*13,5,6,'#e4b470')
  }
  box(-430,76,860,160,vertical(76,230,'#162c39','#45727c','#202732'));
  for(let j=0;j<495;j++){
   let x=rand()*860-430;
   box(x,78+rand()*152,rand()*36,rand()*2.7,Math.abs(x-150)<rand()*97?'#faca8699':'#86ced043')
  }
  for(let j=0;j<9;j++)box(-400+j*104,56,7,122,'#141a20');
  box(-430,54,860,8,'#141a20');
  path([-425,190,425,165,425,229,-425,229],'#0d131a');
  box(-302,-222,12,398,'#121923');line([-297,-170,-250,-196,-198,-167],'#121923',9);
  glow(-198,-139,113,'#ffbd5499');circle(-198,-149,16,'#fff0b8');
  path([-232,-155,-199,-193,-163,-155],'#121923')
 }else{
  box(-430,-230,860,460,vertical(-228,228,'#834124','#c68149','#442014'));
  for(let j=0;j<26;j++)box(-422+j*35,-234,2,440,'#2a0c0a24');
  box(-377,-193,254,238,'#4f291b');box(-368,-184,236,219,vertical(-184,23,'#263444','#8b7470'));
  for(let j=0;j<9;j++){box(-362+j*25,-45+sin(j)*28,30,84,'#39292a');box(-356+j*25,-25+sin(j)*28,7,10,gold)}
  box(-256,-184,12,218,'#392016');box(-368,-99,236,10,'#392016');
  box(160,-148,252,15,'#582618');
  for(let j=0;j<6;j++){let x=189+38*j;round(x,-169,25,41,4,['#68231c','#d1ad77','#766241'][j%3]);box(x-9,-195,18,8,ink)}
  box(0,-230,7,101,ink);glow(0,-34,273,'#ffbd57');circle(0,-100,29,'#ffe9af');
  path([-103,-109,-41,-174,41,-174,103,-109],'#783423',gold,2);oval(0,-108,105,8,gold);
  for(let d of [-1,1])group(d*221,3,d===1?1.11:.94,0,()=>{
   c.scale(-d,1);
   inkPath('M-97 171 Q-108 5 -32 -2 L13 7 Q51 15 67 172Z',d===1?'#912d18':'#1b4844');
   oval(-14,-52,55,72,'#301b16');if(d>0)circle(-59,-94,31,'#301b16');
   inkPath('M4 -94 Q36 -87 41 -59 L57 -45 L42 -42 Q43 -14 12 -9 L-1 7 L-23 -9 L-23 -44Z','#f7b775');
   line([24,-62,34,-60],'#602117',3);line([34,-31,41,-32],ink,3);
   oval(-29,-81,35,56,'#301b16',.68);
   line([-21,56,26,99,107,81],d>0?'#722216':'#163a39',31);
   line([100,81,125,78],'#f7b775',19)
  });
  oval(0,187,442,76,'#542717');oval(0,165,435,64,'#d39655');
  for(let j of [-1,0,1])group(j*146,132+Math.abs(j)*15,j?.78:1.13,0,()=>{
   inkPath('M-59 -4 Q-47 45 0 42 Q49 44 59 -4Z','#f4dfb5');oval(0,-3,59,12,'#fdebb6');
   oval(0,-4,48,8,'#ba5623');line([-47,14,46,14],'#43706c',4)
  })
 }
}
function recollection(i,u){
 stamp(scenes[i]);
 if(!i){
  for(let j=0;j<165;j++){
   const y=(j*51.31+u*510)%505-259, x=(j*231.26+951-u*53)%900-450;
   line([x,y,x-2.6,y+16],'#e1edef5d',1.5)
  }
  group(-74+15*u,24,1,0,()=>{
   const k=sin(u*4);
   for(const d of [-1,1])line([d*10,67,d*(14+14*k),154],'#101924',16);
   path([-41,119,-27,-21,21,-25,49,110],'#121b25');
   circle(-3,-39,25,'#181820');line([24,8,45,37,61,21],'#215653',14);
   line([61,25,49,-93],'#11171d',4);
   inkPath('M-98 -59 Q-66 -137 46 -136 Q156 -136 194 -80 Q145 -93 101 -71 Q48 -87 0 -63 Q-42 -80 -98 -59Z','#bd4328','#ffc47e',2);
   inkPath('M0 -64 Q8 -116 46 -136 Q98 -103 101 -71',null,'#792819',3);
   line([-24,-14,15,-23],'#4db1a2',12);
   path([-25,-19,-107,-12+6*k,-98,1,-16,-11],'#4db1a2')
  })
 }else{
  for(let j=-2;j<=2;j++){
   let p=[];for(let k=0;k<29;k++)p.push(j*16+9*sin(u*3+k*.27+j),112-k*4);
   line(p,'#fff6c255',3)
  }
 }
}
function memoryPanel(i,x,y,s,u){
 group(x,y,s,0,()=>{
  shade(()=>round(0,0,864,472,25,tint[i]));
  c.save();clip(0,0,850,458,21);recollection(i,u);c.restore();
  const near=i?'阿梨想起了妈妈':'小满想起了前任';
  tag(near,0,-236,513,82,dark[i],48);
  head(i,-345,-216,62)
 })
}
function memories(u){
 const split=E(u,3.97,4.68);
 const name=E(u,4.44,5.34);
 const last=E(u,6.18,6.9);
 for(let i=0;i<2;i++){
  const isCurrent=i===Number(u>=2.13);
  const weight=isCurrent?1:split;
  if(!weight)continue;
  const s=(1.29+.023*u)*(1-split)+.894*split;
  const x=960+(i?1:-1)*(465*split+(isCurrent?0:880*(1-split)));
  fade(weight,()=>memoryPanel(i,x,461-12*split,s,u))
 }
 if(u<4.26)subtitle(u<2.13?'“我们还是做朋友吧。”':'“你看你姐，多让人省心。”');
 else{
  for(let d of [-1,1]){
   const endX=960+d*(454-414*name+395*last);
   line([960+d*465,682,960+d*465,754,endX,754],tint[d===1?1:0],3);
   star(endX,754,13,gold)
  }
  fade(name*(1-last),()=>tag('那个人',960,754,357,97,wine,51));
  subtitle(u<6.38?'报告里只写了「那个人」。':'那些往事，是她俩补的。')
 }
}
function identity(i,x,y,k){
 group(x,y,k,0,()=>{
  const d=i?1:-1;
  head(i,0,0,91);
  type(who[i],0,128,41,tint[i]);
  round(0,221,206,84,23,dark[i],tint[i]);
  type(i?'E':'I',-61,220,53,gold,900);type(i?'STJ':'NFP',22,221,47,cream,720)
 })
}
function invitesIcon(i,u){
 if(i===0){
  for(let j=0;j<3;j++)line([-24+24*j,-32,-24+24*j+8*sin(u*6),-56,-24+24*j,-80],'#fff2beaf',5);
  for(let d of [-1,1])circle(67*d,4,16,null,gold,8);
  path([-65,-16,-49,44,49,44,65,-16],'#d5471c',gold,4);oval(0,-16,65,16,gold);oval(0,-16,55,10,'#9a2c12');
  for(let j=0;j<5;j++)oval(-40+j*20,-17,7,5,j%2?'#85b876':cream)
 }else if(i===1){
  group(0,0,1,.57+.13*sin(u*4),()=>{
   path([-21,-22,21,-22,12,73,-12,73],'#c68b47',gold,3);
   circle(0,-36,38,'#68888f',cream,4);
   for(let j=-2;j<=2;j++)box(-29,j*10-36,58,3,blue);
   box(-18,1,36,12,wine)
  })
 }else{
  path([-81,47,-16,-56,37,-61,86,39,18,57],'#ae6428',gold,4);
  path([-81,47,-16,-56,25,55],'#f5ae48');
  path([-50,49,-17,-27,-4,52],'#3b2016');
  star(72,-55,18,gold);star(56,-27,8,cream)
 }
}
function social(u){
 if(u<4.25){
  group(960,445,.806+.032*E(u,0,2),-.012,()=>{
   shade(()=>stamp(stationery));
   txt('MBTI   ·   社交',0,-192,47,wine);rule(0,-134,840,ink);
   txt('你是 E 人，我是 I 人。',0,-39,79,ink);
   fade(E(u,1.45,1.75),()=>txt('怎么连这条也像我？',0,82,78,jade,800));
   type('小满',0,200,40,jade)
  })
 }else if(u<8.5||u>=12.75){
  const finish=u>=12.75;
  pageAt(960,413,.84+.015*sin(u*1.52),.012*sin(u),()=>{
   txt('阿梨的报告   ·   社交',0,-181,48,wine);
   rule(0,-126,843,ink);
   txt('有时你特别爱热闹，',0,-23,84,ink);
   txt('有时又只想一个人待着。',0,119,84,ink);
   circ(168,-20,137,61,finish?1:E(u,6.27,7.07),wine);
   circ(168,119,219,59,finish?1:E(u,7.19,7.94),jade)
  });
  if(finish)subtitle('一人认领了半句。')
 }else{
  for(let k=0;k<3;k++){
   const y=229+k*211;
   const a=E(u,8.5+k*.48,8.84+k*.48), b=E(u,10.62+k*.48,10.96+k*.48);
   fade(a,()=>group(0,44*(1-a),1,0,()=>{
    bubble(1,621,y,436,127,['吃火锅？','唱歌去？','去露营？'][k],55);
    group(961,y+8,.84,0,()=>invitesIcon(k,u))
   }));
   fade(b,()=>bubble(0,1299+55*(1-b),y,436,127,['今晚不去啦','想在家歇歇','下次吧'][k],54))
  }
  subtitle(u<10.62?'阿梨：“上周我约了你三次。”':'小满：“我也拒绝了你三次。”')
 }
 const k=u>=8.5&&u<12.75?1:.89;
 for(let i of [0,1])identity(i,i?174:1746,335,k)
}

function experiment(u){
 if(u<4.26){
  pageAt(960,430,.91+.025*u,.012-.005*u,()=>{
   txt('福勒课堂实验   ·   1949 年发表',0,-179,48,wine);
   rule(0,-108,928,ink);
   txt('有时外向合群，有时内向拘谨。',0,2,82,ink);
   for(let i=0;i<2;i++)box(-571+i*573,68,490*E(u,.36+i*1.29,1.4+i*1.29),5,i?jade:wine);
   txt('报告第 11 条（意译）',0,176,38,wine)
  });
  subtitle('类似的描述，也出现在福勒的实验里。');
  return
 }
 const v=u-4.26, pile=E(v,8.43,8.76);
 const names=['Bell','Chen','Green','Hill','Lee','Smith','Young','Allen','Scott','Gray','Mills','Hall','Park'];
 group(960,421,1,0,()=>{
  fade(1-pile,()=>{
   if(v<4.25)txt('人 格 测 试    ·    39 名 学 生',0,-320,52,gold);
   else txt('给测试打分    /    满分 5 分',0,-320,50,gold)
  });
  const zoom=1-E(v,1.03,3.75);
  c.save();
  c.beginPath();c.rect(-960,-268,1920,656);c.clip();
  for(let j=0;j<39;j++){
   const row=Math.floor(j/13),col=j%13-6;
   const q=E(v,8.88+j*.021,9.81+j*.016);
   const g=E(v,4.26+j*.042,4.59+j*.042);
   const x=col*127*(1-q)*(1+zoom*4),y=((-155+row*180)*(1+zoom*4)-69*zoom)*(1-q)+56*q;
   if(Math.abs(x)>1310||Math.abs(y)>784)continue;
   group(x,y,.215+.799*(q+zoom),.016*sin(v+j)*(1-q),()=>{
     stamp(report);
     txt('ABC'[row]+'. '+names[j%13],0,-157,28,wine,600,'VK Latin');
     box(-108,-173,216*E(v,8.5,8.87),32,ink)
   });
   if(j<38)fade(g*(1-q),()=>{glow(x,y+78,44,'#ffc047cc');circle(x,y+78,10,gold)})
  }
  c.restore();
  fade(E(v,6.17,6.51)*(1-E(v,8,8.35)),()=>{
   round(0,6,651,192,22,'#201711f5',gold,3);
   txt('38 / 39',0,8,146,gold,700,'VK Latin')
  });
  const hit=E(v,10.63,10.82);
  if(hit)group(0,56,1+.61*(1-hit),-.106,()=>{
   fade(hit,()=>{
    round(0,0,845,182,8,wine,gold,4);round(0,0,821,158,2,null,gold,2);
    txt('13 条描述，一字不差',0,0,69,cream,900)
   })
  })
 });
 if(v<10.63)subtitle(v<4.25?'每份报告都写着学生自己的名字。':v<8.50?'38 人给测试打了 4 分或 5 分。':'可把名字一遮……')
}

// The three picture cards share a single reverse design.
function oracleCard(i){
 const skies=[['#0f2132','#236579','#c99255'],['#172234','#604557','#faa260'],['#092a2f','#2d6963','#cfab64']];
 round(0,0,451,619,26,vertical(-306,240,...skies[i]),gold,5);
 c.save();clip(0,0,436,600,20);
 for(let j=0;j<140;j++)circle(rand()*430-215,rand()*360-300,rand()*1.8,gold);
 for(let j=0;j<14;j++)star(rand()*417-208,rand()*277-268,3+rand()*9,cream);
 const mx=[99,0,-50][i],my=[-128,-100,-95][i];
 glow(mx,my,144,'#ffe6a999');circle(mx,my,i===1?93:53,'#ffde91');
 if(i===1)circle(mx+32,my-28,85,'#493849');
 for(let k=0;k<3;k++){
  let p=[-225,300];for(let x=-225;x<=225;x+=5)p.push(x,50+k*47-Math.abs(x)*.41+sin(x/42+k*3+i)*36+rand()*9);
  path([...p,225,300],['#987654','#514340','#122f34'][k],'#f9cf84a8',1)
 }
 if(i!==2){
  box(-226,69,452,266,vertical(69,259,'#2d414c','#111e2c'));
  for(let j=0;j<370;j++){
   let x=rand()*450-225;
   box(x,70+rand()*173,rand()*21+2,rand()*2+1,Math.abs(x-mx)<rand()*58?'#ffd48e':'#92a9bd65')
  }
 }else{
  for(let j=0;j<23;j++){
   let x=rand()*430-215,h=rand()*132+62,y=160+rand()*57;
   for(let g=0;g<4;g++)path([x,y-h+g*.16*h,x-20-g*5,y-.57*h+g*.19*h,x+20+g*5,y-.57*h+g*.19*h],'#0f2724')
  }
  path([-44,229,-9,146,78,54,9,151,37,229],'#dfa960');
  path([-6,169,-34,113,-122,48,-44,119,-26,181],'#dfa960')
 }
 if(!i){
  path([-220,115,-146,49,-55,50,16,119],'#0d1e22');
  path([-131,80,-116,-81,-73,-81,-58,80],'#f2cc92');
  for(let k=0;k<3;k++)box(-117-4*k,-53+44*k,46+8*k,19,'#a6341c');
  box(-123,-108,58,30,gold);path([-133,-107,-94,-140,-56,-107],ink);
  path([-93,-94,230,-60,230,22],'#ffdf9344');glow(-94,-98,77,'#fff9cc')
 }
 if(i===1){
  path([-94,128,92,128,69,155,-67,155],'#1b1420',gold,3);
  path([-5,-12,-5,117,-82,117],'#f9daa3');path([5,4,66,117,5,117],'#cc7938')
 }
 box(-226,209,452,111,'#15191bee');c.restore();
 round(0,0,426,592,20,null,gold,2);
 txt(['灯 塔','孤 舟','岔 路'][i],0,252,43,cream);
 circle(0,-229,37,'#14161c',gold,2);txt('ABC'[i],0,-225,46,gold,700,'VK Latin')
}
function reverse(){
 round(0,0,451,619,26,vertical(-310,300,'#cb9b63','#ffefc9','#dfb67e'),gold,5);
 round(0,0,418,586,19,null,'#856036',3);
 star(0,-202,32,wine,8);rule(0,-131,302,wine);
 txt('你很会安慰别人，',0,-55,45,ink);
 txt('轮到自己，',0,17,45,ink);
 txt('却习惯了硬撑。',0,91,46,wine,800);
 rule(0,155,302,wine);star(0,228,17,ink)
}
function cards(u){
 const merge=E(u,3.69,4.31), spread=E(u,9.99,10.83);
 const flip=E(u,4.03,4.62), expand=E(u,4.49,4.97)*(1-E(u,9.37,10.05));
 // The chosen face is never guessed: all three turn together as a stack.
 for(let i of [0,2,1]){
  let k=1-merge+spread;
  group(960+(i-1)*535*k,437+k*6*sin(u*3+i),1,(i-1)*.048*k,()=>{
   c.scale(Math.max(.006,Math.abs(Math.cos(flip*Math.PI))),1);
   if(flip<=.5)shade(()=>stamp(plates[i]));
   else if(!expand)reverse()
  })
 }
 if(expand>0){
  const w=451+847*expand;
  round(960,437,w,619,26,vertical(120,738,'#d2ae79','#ffefc9','#dfb67e'),gold,4);
  round(960,437,w-32,586,20,null,'#845634',3);
  group(960,437,.35+.65*expand,0,()=>{
   star(0,-205,33,wine,8);rule(0,-131,835,wine);
   txt('你很会安慰别人，',0,-43,83,ink);
   txt('轮到自己，却习惯了硬撑。',0,84,83,wine);
   rule(0,169,835,wine);star(0,231,17,ink)
  })
 }
 if(u<4.25)subtitle('轮到你了，凭直觉选一张。');
 else if(u>=8.50)subtitle(u<10.63?'你觉得准吗？':'三张牌，背面写的都是这句话。')
}
function ending(u){
 const back=E(u,4.98,5.46);
 group(960,432,.91+.06*sin(u),.045*u,()=>stamp(wheel));
 box(0,0,W,H,'#0f0907ce');
 series(91);
 ringText('巴纳姆效应',960,332-91*back,155-34*back);
 rule(960,469-133*back,914);
 fade(1-back,()=>{
  txt('一段笼统的描述，很多人都符合。',960,607,69,cream);
  const k=E(u,2.08,2.56);
  fade(k,()=>txt('你却觉得，它是专门写给你的。',960,747+24*(1-k),73,gold,850))
 });
 fade(back,()=>{
  head(1,345,485,69,true);
  bubble(1,992,489,1018,137,'巧了，我也觉得这句最准。',59);
  const k=E(u,5.94,6.28);
  fade(k,()=>{
   head(0,1542,748,78,true);
   bubble(0,913,748+55*(1-k),977,159,'那你刚才想到谁了？',72)
  })
 })
}
VK.film({dur:2299/30,theme:'flat',bloom:.1,grain:.042,meta:{title:'七大认知陷阱 · 04 巴纳姆效应'},
 draw(fr,t){
  c=fr.x;
  if(!wheel)init();
  seed=11;
  stage(t,t<4.34?.36:.175);
  if(t<8.59)opening(t);
  else if(t<14.97)privateLine(t-8.59);
  else if(t<23.48)memories(t-14.97);
  else if(t<38.35)social(t-23.48);
  else if(t<55.36)experiment(t-38.35);
  else if(t<68.12)cards(t-55.36);
  else ending(t-68.12);
  for(let j=0;j<87;j++)circle(rand()*1920,(rand()*1080-t*13+1080)%1080,rand()*2.1,'#ffe5a948');
  for(const point of [4.34,8.59,17.10,23.48,38.35,53.24,55.36,68.12]){
   const v=1-E(Math.abs(point-t),0,.23);
   if(v)box(0,0,W,H,'rgba(255,222,165,'+v*.38+')')
  }
 }});

// Covers keep the same speakers, colours and direction of the first exchange.
window.paintCover=(canvas,w,h)=>{
 canvas.width=w;canvas.height=h;c=canvas.getContext('2d');
 const tall=h>w,m=w/2;
 box(0,0,w,h,'#100b09');glow(m,h*.6,h*.8,'#76401b');
 group(m,tall?964:733,tall?.56:.415,-.14,()=>stamp(wheel));
 box(0,0,w,h,'#100b084a');
 group(m-960,0,1,0,()=>series(tall?102:65));
 c.shadowBlur=28;c.shadowColor='#f3b2546a';
 ringText('巴纳姆效应',m,tall?299:220,tall?173:155);
 c.shadowBlur=0;
 txt('报告发错了，怎么还这么准？',m,tall?464:366,tall?65:61,white,800);
 const s=tall?.78:w===1440?1.02:1.09;
 group(m,tall?942:688,s,0,()=>{
  const y=tall?203:135;
  for(let i of [0,1]){
   const d=i?-1:1;
   head(i,d*446,-d*y,tall?147:114);
   tag(i?'狮子座':'巨蟹座',d*446,-d*y+(tall?174:132),232,72,dark[i],39);
   bubble(i,-d*126,-d*y,747,tall?186:155,i?'发错了！这份是我的。':'巨蟹也太准了！',i?67:82)
  }
 })
};
})();
