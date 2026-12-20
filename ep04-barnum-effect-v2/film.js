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
function readingBadge(i,u,sign="巨蟹座",symbol="♋"){
 const base=i?'#164946':'#192942';
 const foil=grad(c.createLinearGradient(-200,-190,188,190),'#83562a','#ffe9ae','#a67335','#f4ce7e');
 circle(0,0,228,grad(c.createRadialGradient(-60,-66,10,0,0,240),base,'#0f1116'),foil,10);
 circle(0,0,213,null,foil,2);
 group(0,0,1,u*.046,()=>{
  for(let j=0;j<96;j++)group(0,0,1,j*tau/96,()=>box(-1,-207,j%8?1:4,j%8?7:17,gold));
 });
 if(i){
  for(let j=0;j<4;j++)group(0,-51,1,Math.PI*.5*j,()=>{
   path([0,-6,-22,-48,0,-96,22,-48,0,-6],j%2?'#6eb8a1':'#aecbb6',gold,2);
   path([0,-6,0,-96],null,base,2);
  });
  txt('INFP',0,85,94,cream,700,'VK Latin');
 }else{
  for(let j=0;j<16;j++){
   const a=j*tau/16;
   star(153*Math.cos(a),147*Math.sin(a),j%2?3:6,gold)
  }
  txt(symbol,0,-61,143,gold,400,'Segoe UI Symbol');
  txt(sign,0,72,64,cream)
 }
}

const W=1920,H=1080, blue='#163347', jade='#114b42', white='#fff6de';
const signs='白羊 金牛 双子 巨蟹 狮子 处女 天秤 天蝎 射手 摩羯 水瓶 双鱼'.split(' ');
const mbti='INTJ INTP ENTJ ENTP INFJ INFP ENFJ ENFP ISTJ ISFJ ESTJ ESFJ ISTP ISFP ESTP ESFP'.split(' ');
const motif='明明很在意，回的却是“没事”。';
let wheel,stationery,background,report,bar;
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
 bar=cache(1500,690,interior)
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
function question(t){
 const n=E(t,2.05,2.27);
 if(t<4.35){
  group(960,138,1,0,()=>{
   tag('星 座 帖',-276,0,370,110,blue,58);tag('MBTI 帖',276,0,370,110,jade,58);
   txt('？',12,0,77,gold)
  })
 }
 if(t<2.25){
  group(960,860+845*n,1+.012*t,0,()=>{
   phone(1250,1190);
   const msg=['没事，其实我等了你一整晚。','你知道我有多期待今天吗？','我只是想和你一起过生日。'];
   const cut=Math.round((msg.join('').length-2)*E(t,.21,1.72));
   let count=msg.join('').length-cut;
   const y=-279+75*E(t,.77,1.84),height=293-175*E(t,.9,1.83);
   round(-67,y,971,height,36,'#443c38','#7b6959',2);
   msg.forEach((s,i)=>{
    const part=s.slice(0,Math.max(0,count));
    const py=-357+i*78+150*E(t,.8,1.83);
    if(part){c.save();c.font='550 52px "VK Sans"';c.textAlign='left';c.textBaseline='middle';c.fillStyle=cream;
     c.fillText(part,-508,py);
     if(count<=s.length)box(-503+c.measureText(part).width,py-29,4,62,'#87f3c7');c.restore()}
    count-=s.length
   });
   group(485,-205,1-.16*sin(Math.PI*E(t,1.84,2.16)),0,()=>{
    circle(0,0,65,'#53c99c');line([0,29,0,-28,-25,-3,0,-28,25,-3],'#123d34',9)
   })
  });
  fade(1-n,()=>subtitle('猜猜，星座帖还是 MBTI 帖？'))
 }
 if(t<2.21)return;
 const z=E(t,6.27,6.92);
 const sy=E(t,2.24,2.64);
 group(960+360*(1-sy),455+115*(1-sy)-65*z,.8+.2*sy-.27*z,0,()=>{
  shade(()=>round(0,0,302+1146*sy,222,48,'#a8dec0','#f6e9c4',4));
  path([85+532*sy,96,157+532*sy,138,149+532*sy,77],'#a8dec0');
  if(t<2.52)type('没事',0,0,95,jade);else type(motif,0,0,Math.min(82,sy*94),'#163b34',750)
 });
 if(t>=4.34&&t<6.68){
  const step=(t-4.34)/.53142,i=Math.min(3,Math.floor(step));
  group(960,150,1+.08*sin(Math.PI*E(step-i,0,.62)),0,()=>{
   fade(1-z,()=>tag(['巨蟹座','INFP','狮子座','ESTJ'][i],0,0,540,143,i%2?jade:blue,76))
  })
 }
 if(t>=6.27){
  fade(z,()=>{
   for(let i=0;i<12;i++)tag(signs[i],960+(i%6-2.5)*216,109+Math.floor(i/6)*93,197,77,blue,38);
   for(let i=0;i<16;i++)tag(mbti[i],960+(i%8-3.5)*207,592+Math.floor(i/8)*97,191,80,jade,40)
  });
  if(t>=6.47)subtitle('28 份“专属解读”，我只写了一句。')
 }
}
function title(u){
 group(960,430,.75+.062*u,.13*u,()=>stamp(wheel));box(0,0,W,H,'#100907ac');
 glow(960,433,645,'#ad6a3070');series(129);
 group(960,405-112*E(u,1.9,3.25),1-.19*E(u,1.9,3.25),0,()=>{
  c.scale(1,.1+.9*E(u,0,.34));
  txt('巴纳姆效应',0,0,175,foil(0,175),900);
  rule(0,151,940)
 });
 const k=E(u,2.46,3.73);
 group(960,690-110*k,.17+.31*k,.5*(1-k),()=>fade(k,()=>readingBadge(false,u,'天蝎座','♏')));
 subtitle('明明那么多人都对得上，怎么偏偏像在说我？')
}
function astrology(u){
 group(960,437,.96+.019*u,-.016+.004*u,()=>{
  shade(()=>stamp(stationery));
  group(-448,0,1,0,()=>readingBadge(false,u,'天蝎座','♏'));
  const dim=1-.78*E(u,2.86,3.5);
  fade(dim,()=>{
   txt('天 蝎 座',219,-173,53,wine);rule(219,-116,726,wine);
   txt('嘴上说翻篇了，',219,-28,65,ink);
   txt('却还记得',-12,88,60,ink);
   txt('说过的话。',459,88,60,ink)
  });
  txt('那个人',204,88,60,wine,900);
  c.beginPath();c.ellipse(204,90,100,56,-.06,0,tau*E(u,2.9,3.95));c.strokeStyle=wine;c.lineWidth=6;c.stroke()
 })
}
function blank(u){
 const lift=E(u,0,.5),back=E(u,3.96,4.43);
 group(960,445,.94+.018*u,0,()=>{
  phone(1250,686);
  const yy=-175;
  circle(-420,yy,64,'#69605b');circle(-420,yy-15,20,'#dad2bd');
  oval(-420,yy+26,34,17,'#dad2bd');
  round(0,yy,604,121,23,'#171617','#967e5d');
  if(sin(u*8)>-.32)box(-236,yy-40,5,80,gold);
  fade(Math.max(1-lift,back),()=>txt('那个人',0,yy,72,gold));
  box(-540,-74,1080,2,'#6c5642');
  for(let i=0;i<3;i++){
   const d=i%2?-1:1, k=E(u,.2+i*.47,.58+i*.47);
   fade(.48*k,()=>{round(-282*d,-7+100*i+26*(1-k),457,78,23,d>0?'#655b51':'#327965');
    for(let j=0;j<9;j++)round(-464*d+40*j*d,-7+100*i+26*(1-k),27,12,4,'#fff3c896')
   })
  }
 });
 subtitle(u<2.13?'等一下。你想到谁了？':u<4.25?'我只写了“那个人”。':'名字，是你填的。')
}

// Cafe set. The red scarf stays on the same guest as the camera tracks to the second table.
function interior(){
 box(-750,-345,1500,690,grad(c.createLinearGradient(0,-345,0,346),'#201b1d','#603c2b','#241914'));
 for(let j=-1;j<=1;j++)group(j*443,0,1,0,()=>{
  round(0,45,380,630,[184,184,0,0],grad(c.createLinearGradient(0,-280,0,240),'#142233','#3c5361','#a56245'),'#b4844c',9);
  for(let i=0;i<50;i++)circle(rand()*284-142,rand()*194-171,rand()*2,gold);
  for(let k=0;k<12;k++){
   let x=-178+k*30,h=rand()*146;
   box(x,119-h,30,239,'#262626');
   for(let y=0;y<7;y++)if(rand()<.45)box(x+8,132-h+y*18,8,9,'#fec772')
  }
  box(-5,-267,10,490,'#50311e');box(-185,-15,370,12,'#50311e')
 });
 for(let j=-2;j<=2;j++){
  const x=j*296,y=-190+73*Math.sin(j*1.42);
  box(x,-350,4,y+350,'#1c1716');glow(x,y,195,'#ffb23d8a');
  circle(x,y,23,'#fff4be');path([x-78,y-2,x-29,y-65,x+29,y-65,x+78,y-2],'#c18b48','#f7d593',3);
  oval(x,y,78,6,'#ffe295')
 }
 for(let j=0;j<22;j++){
  let x=j*70-730,y=-308+85*(1-(x/730)**2);
  line([x,y,x+70,-308+85*(1-((x+70)/730)**2)],'#211918',3);circle(x,y,5,cream);glow(x,y,31,'#ffb3399c')
 }
}
function arm(x,y,ex,ey,px,py,color,skin){
 line([x,y,ex,ey,px,py],color,38);
 line([px,py,px+(px-ex)*.17,py+(py-ey)*.17],skin,21);
 oval(px+(px-ex)*.18,py+(py-ey)*.18,13,18,skin,.67)
}
function guest(id,t,quiet){
 const hero=id===0, d=id<0?1:-1;
 const stranger=Math.abs(id)>2;
 const coat=stranger?(id>0?'#323345':'#35616b'):hero?'#22434a':id===1?'#765040':id===-1?'#423544':'#584331';
 const hair=stranger?(id<0?'#231b20':'#894326'):hero?'#291811':id>0?'#251914':'#391f15';
 const skin=id===1||id===-4?'#bb754e':'#f3b581', glasses=id===1||hero||id===-3;
 const talk=sin(t*7+id),move=sin(t*3+id);
 const tilt=hero?(quiet?.30+.033*move:-.065+move*.13):.08*move+.13*d;
 if((!stranger&&id<0)||id===3){oval(0,-84,84,113,hair);circle(-29,-167,33,hair)}
 round(0,59,201,200,[76,76,24,24],coat,'#bd8c5640');
 box(-25,-69,50,60,skin);
 path([-40,-28,0,27,40,-28],'#e5c598');
 group(0,-98+(hero&&quiet?18:4*move),1,tilt,()=>{
  if(!hero)c.scale(d,1);
  oval(-5,-20,76,85,hair);oval(6,0,66,77,skin);
  oval(-57,10,14,19,skin);oval(-58,13,6,10,'#c47a50');
  if(hero){
   for(let j=0;j<6;j++)oval(-52+19*j,-61-9*sin(j),35,33,hair,.25);
   oval(-53,-30,18,41,hair,.17);oval(50,-57,21,34,hair,-.53)
  }else{oval(-19,-53,75,43,hair,-.43);oval(39,-66,43,22,hair,.55)}
  if(id===-3||id===4){
   oval(0,-85,75,43,id===4?'#5c3040':'#9b642c');
   round(2,-62,155,27,10,id===4?'#a56376':'#d9a055')
  }
  const blink=(t+id*.72+30)%3.1<.1;
  for(let j=0;j<2;j++){
   const x=-8+53*j,y=(quiet&&hero?15:-1);
   line([x-9,y-13,x+8,y-16],'#542f20',5);
   if(blink||hero&&quiet)line([x-6,y,x+2,y+2,x+7,y],'#41241b',4);
   else oval(x+3,y,4.6,7,'#241a15');
   if(glasses)circle(x,y,20,'#eac99518','#302626',3.3)
  }
  if(glasses)line([11,2+(quiet&&hero?16:0),24,2+(quiet&&hero?16:0)],'#36251c',3);
  path([21,8,30,23,19,24],'#c47a50');
  oval(-22,23,14,6,'#d47552a0');
  if(hero&&quiet)line([13,46,31,46],'#82391e',4);
  else{oval(20,39,17,8+6*talk,'#6e281b');line([7,34,20,36,34,34],'#fff5d9',4)}
 });
 if(hero){
  path([-70,-56,-75,6,26,27,78,-7,65,-58,1,-28],'#d6381a');
  path([-47,-5,-71,131,-23,137,-6,8],'#b32111');
  line([-61,-36,-8,-9,46,-21],'#ff8e4d',6);line([-56,89,-24,97],'#fc9159',8);
  if(quiet){
   arm(-82,19,-102,96,1,59,coat,skin);arm(82,19,105,100,73,55,coat,skin);
   group(40,36+move*3,1,.1,()=>{round(0,0,64,108,10,'#131e20','#b5c7b9',4);circle(-19,-37,6,'#6796a3')});
   glow(43,-25,137,'#a5f4ff77')
  }else{
   arm(-82,19,-126,71,-149,-41+37*move,coat,skin);
   arm(82,19,132,51,157,-48+49*sin(t*4),coat,skin);
   for(let j=0;j<3;j++)group(80,-120,1,-.56+j*.39,()=>line([20,0,45+7*talk,0],gold,5))
  }
 }else arm(d*80,10,d*114,88,d*124,4+29*move,coat,skin)
}
function gathering(t,i){
 c.save();c.beginPath();c.roundRect(-750,-345,1500,690,48);c.clip();
 stamp(bar);if(i)box(-750,-345,1500,690,'#05314b60');
 for(let j of [-2,-1,1,2])group(Math.sign(j)*(Math.abs(j)===1?337:597),52-35*(Math.abs(j+i)%2),1.04,j*.045,()=>guest(j+i*2*Math.sign(j),t+i*5,false));
 group(0,9,1.25,0,()=>guest(0,t,i));
 oval(0,326,827,182,'#361c10');oval(0,310,827,173,'#b27243');oval(0,308,803,162,'#774627');
 for(let j=-2;j<=2;j++)group(j*280,211+j*j*16,1,0,()=>{
  oval(0,16,77,17,'#4f2e1c');oval(0,10,76,17,cream);
  circle(43,-22,19,null,'#ddc797',10);
  round(0,-20,82,67,[5,5,25,25],'#e3cc99');oval(0,-50,41,11,'#f4e4c5');oval(0,-49,35,8,'#3e2114');
  for(let k=0;k<2;k++)line([k*15,-68,k*15+sin(t*4+j)*9,-93,k*13,-120+sin(t*3)*7],'#fff3d444',3)
 });
 c.restore(); round(0,0,1500,690,48,null,gold,4)
}
function tables(u){
 const slide=E(u,3.96,4.59), split=E(u,8.16,8.98);
 const hide=E(u,10.5,11.09),focus=E(u,11.6,13.09);
 for(let i=0;i<2;i++){
  const x=(960+1750*(i-slide))*(1-split)+(465+990*i)*split;
  if(x<-820||x>2740)continue;
  const y=482+split*11;
  group(x,y,(1-.435*split)*(1+.02*sin(u*1.25+i)),0,()=>{
   gathering(u,i);
   if(hide>0)box(-747,-339,1494,678,'rgba(16,12,15,'+hide*(i?1-focus:focus)*.44+')')
  });
  group(x,102+split*78,1-.14*split,0,()=>{
   if(hide<1)fade(1-hide,()=>tag(i?'MBTI 热帖  ·  E 人':'MBTI 热帖  ·  I 人',0,0,606,110,i?blue:jade,54));
   if(hide>0)fade(hide,()=>txt(i?'陌 生 局':'熟 人 局',0,0,59,gold))
  })
 }
 if(split>0)fade(split*(1-hide),()=>{
  const k=E(u,8.74,10.23);
  line([464,514,464,749,464+990*k,749,464+990*k,749-235*E(u,10.23,10.54)],'#e94729',8);
  circle(464,514,9,cream);circle(464+990*k,749-235*E(u,10.23,10.54),9,cream)
 });
 subtitle(u<4.25?'碰上熟人，你比谁都能聊。':u<8.5?'进了陌生局，你也会安静地看手机。':u<10.62?'两篇都说中了？':'换张桌子，同一个人就能对上两篇。')
}

function study(u){
 if(u<4.26){
  group(960,430,.85+.16*E(u,0,.52)+u*.007,.05*(1-E(u,0,.52)),()=>{
   shade(()=>stamp(stationery));
   txt('福勒发给学生的报告  ·  第 11 条（意译）',0,-180,43,wine);
   rule(0,-112,970,ink);
   const s='有时外向合群，有时内向拘谨。';
   txt(s.slice(0,Math.floor(14*E(u,0,1.18))),0,1,80,ink);
   for(let i=0;i<2;i++)box(-556+i*562,68,476*E(u,1.24+i*.76,1.99+i*.76),5,wine);
   txt('1949 年发表',0,177,39,wine)
  });return
 }
 const v=u-4.26;
 const pile=E(v,4.86,6.4);
 group(960,420,1,0,()=>{
  fade(1-pile,()=>txt('人 格 测 试     ·     满 分  5  分',0,-313,45,gold));
  // Three rows of thirteen. The rightmost report in row three received 3.
  for(let j=0;j<39;j++){
   const p=Math.floor(j/13),v0=v-j*.031,d=E(v0,0,.4),g=E(v0,1.37,1.65);
   const q=E(v,4.47+j*.024,5.55+j*.022);
   const x=(j%13-6)*128*(1-q),y=(-145+p*178)*(1-q)+90*(1-d);
   group(x,y,.213+.86*q,.008*sin(v+j)*(1-q),()=>{
    fade(d,()=>{
     stamp(report);
     const names=['Bell','Chen','Green','Hill','Lee','Smith','Young','Allen','Scott','Gray','Mills','Hall','Park'];
     type('ABC'[p]+'. '+names[j%13],0,-157,26,wine);
     box(-108,-173,216*E(v,4.25,4.65),32,ink)
    })
   });
   if(j<38)fade(g*(1-q),()=>{glow(x,y+78,38,'#ffc047cc');circle(x,y+78,9,gold)})
  }
  fade(E(v,2.69,2.97)*(1-E(v,4,4.3)),()=>{
   round(0,6,651,192,22,'#201711f5',gold,3);
   txt('38 / 39',0,8,146,gold,700,'VK Latin')
  });
  const hit=E(v,6.39,6.57);
  if(hit)group(0,14,1+.61*(1-hit),-.106,()=>{
   fade(hit,()=>{
    round(0,0,845,182,8,wine,gold,4);round(0,0,821,158,2,null,gold,2);
    txt('13 条描述，一字不差',0,0,69,cream,900)
   })
  })
 });
 if(v<6.39)subtitle(v<4.25?'39 名学生里，38 人给测试打了 4 分或 5 分。':'可把名字遮住……')
}
function avatar(i){
 circle(0,0,77,i?'#263e52':'#8c4a36',gold,3);
 c.save();c.beginPath();c.arc(0,0,74,0,tau);c.clip();
 group(0,36,.388,0,()=>guest(i?-1:0,1,false));c.restore()
}
function trade(u){
 const swap=E(u,1.08,2.56),chats=E(u,3.88,4.5);
 fade(1-chats,()=>group(960,158,1,0,()=>{
  round(0,0,1322,148,39,'#a8dec0',gold);type(motif,0,0,68,jade,700)
 }));
 for(let i=0;i<2;i++){
  let d=i?1:-1,x=960+411*d;
  group(x,414-142*chats,1,0,()=>{
   if(chats)fade(chats,()=>group(0,162,1,0,()=>phone(739,684)));
   avatar(i);txt(i?'朋友':'你',0,124,44,cream);
   fade(chats,()=>{
    round(-75,238,460,90,28,'#534843');type(i?'我把票退了。':'今天来不了了。',-75,238,50);
    const k=E(u,4.61+i*.32,4.96+i*.32);
    group(151,378+34*(1-k),k,0,()=>{round(0,0,255,109,27,'#a8dec0');type('没事',0,-1,59,jade,700)})
   })
  })
 }
 for(let i=0;i<2;i++){
  const d=i?1:-1;
  group(960+411*d*(1-2*swap),677+d*92*sin(Math.PI*swap),1-.13*sin(Math.PI*swap),0,()=>{
   fade(1-chats,()=>tag(i?'双子座 · ENFP':'巨蟹座 · INFP',0,0,528,128,i?blue:jade,51))
  })
 }
 subtitle(u<4.25?'把你的星座或 MBTI，换成朋友的。':'换完，还准吗？')
}
function end(u){
 const k=E(u,0,.52),single=E(u,3.11,4.09);
 series(86);
 txt('巴纳姆效应',960,276-26*k,142,foil(262,154),900);
 rule(960,375,980);
 const who=['小满','南星','林舟','明月','你','阿和','知秋','子安','雨晴'];
 for(let i=0;i<9;i++){
  const a=E(u,.25+Math.abs(i-4)*.29,.87+Math.abs(i-4)*.29);
  const x=960+(i-4)*(179+22*single);
  fade(a*(i===4?1:1-.86*single),()=>group(x,530,1+.3*(i===4?single:0),0,()=>{
   circle(0,0,68,i===4?wine:'#3e291d',gold,2);
   txt(who[i],0,0,i===4?56:39,cream);
   if(i===4)glow(0,0,191,'rgba(255,174,63,'+single*.37+')')
  }))
 }
 group(960,732,1,0,()=>{
  round(0,0,1170+290*(1-k),138,43,'#a8dec0',gold);
  type(motif,0,0,62,jade,700)
 });
 subtitle(u<3.25?'一段模糊的描述，很多人都能对上。':'你却觉得，它是专门写给你的。')
}
VK.film({dur:1916/30,theme:'flat',bloom:.1,grain:.042,meta:{title:'七大认知陷阱 · 04 巴纳姆效应'},
 draw(fr,t){
  c=fr.x;
  if(!wheel)init();
  seed=117;
  stage(t,t<8.59?.28:.115);
  if(t<8.59)question(t);
  else if(t<12.85)title(t-8.59);
  else if(t<17.10)astrology(t-12.85);
  else if(t<23.48)blank(t-17.10);
  else if(t<38.35)tables(t-23.48);
  else if(t<51.11)study(t-38.35);
  else if(t<57.48)trade(t-51.11);
  else end(t-57.48);
  for(let j=0;j<77;j++)circle(rand()*1920,(rand()*1080-t*13+1080)%1080,rand()*2,'#ffe8b843');
  for(const point of [8.59,17.1,23.48,38.35,49,57.48]){
   const v=1-E(Math.abs(point-t),0,.24);
   if(v)box(0,0,W,H,'rgba(255,222,165,'+v*.42+')')
  }
  if(t>63.48)fade(E(t,63.48,63.84),()=>box(0,0,W,H,'#0f0907'))
 }});

window.paintCover=(canvas,w,h)=>{
 canvas.width=w;canvas.height=h;
 c=canvas.getContext('2d');
 const tall=h>w,m=w/2;
 box(0,0,w,h,'#120e0c');
 glow(m,h*.56,h*.72,'#65351f');
 group(m,tall?958:733,tall?.595:.432,-.11,()=>stamp(wheel));
 fade(.19,()=>box(0,0,w,h,'#0c0401'));
 group(m-960,0,1,0,()=>series(tall?98:62));
 const y=tall?298:226;
 c.shadowBlur=28;c.shadowColor='#f3b25475';
 txt('巴纳姆效应',m,y,tall?174:162,foil(y,178),900);
 c.shadowBlur=0;
 txt('星座和 MBTI，怎么都像我？',m,tall?470:370,tall?63:65,white,800);
 const cy=tall?886:700;
 for(let i=0;i<2;i++){
  const side=i?1:-1;
  group(m+side*(tall?244:328),cy,tall?.96:1.03,side*.094,()=>{
   c.shadowBlur=30;c.shadowColor='#090706';circle(0,0,230,'#201616');c.shadowBlur=0;
   readingBadge(i,0)
  })
 }
 group(m,tall?1162:917,1,0,()=>{
  shade(()=>round(0,0,363,151,47,'#a8dec0','#e0ffe8',4));
  path([116,71,177,108,158,55],'#a8dec0');
  type('没事',0,-2,99,jade,850)
 })
};
})();
