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
const W=1920,H=1080, blue='#163347', jade='#114b42', white='#fff6de';
const E=ease, sin=Math.sin;
function round(x,y,w,h,r,f,b,l=2){
 c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);
 if(f){c.fillStyle=f;c.fill()}if(b){c.strokeStyle=b;c.lineWidth=l;c.stroke()}
}
function oval(x,y,rx,ry,f,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);c.fillStyle=f;c.fill()}
function line(a,f,w){c.save();c.lineCap='round';c.lineJoin='round';path(a,null,f,w);c.restore()}
function type(s,x,y,h,f=white,w=650){txt(s,x,y,h,f,w,'VK Sans')}
function foil(y,h){return grad(c.createLinearGradient(0,y-h*.5,0,y+h*.5),'#d29449','#fff1bc','#e9bb69','#a16630')}
function shade(fn){c.save();c.shadowOffsetY=12;c.shadowColor='#000b';c.shadowBlur=25;fn();c.restore()}
function series(y){
 label('七 大 认 知 陷 阱     05 / 07',960,y,32);
 for(let j=0;j<7;j++)box(764+j*57,y+42,49,4,j<5?gold:'#735338')
}
const clip=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);c.clip()};
function inkPath(d,fill,edge,w=1){
 const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}
 if(edge){c.lineWidth=w;c.strokeStyle=edge;c.stroke(p)}
}
function vertical(a,b,...colors){return grad(c.createLinearGradient(0,a,0,b),...colors)}
function ringText(s,x,y,size){txt(s,x,y,size,foil(y,size),850)}

// Original apparatus. Dimensions below are in the 1920 x 1080 film plane.
const mint='#97ffc0', rust='#ff8666', dark='#170f0d', lampX=410;
const sets=[[2,4,6],[4,6,8],[10,12,14],[20,22,24],[1,2,9]];
let background, cog, housing, slip, village, hillside, hollow, train, headset, archive, fibers;
const mix=(a,b,k)=>a+(b-a)*k;
const pulse=(t,n=.35)=>sin(Math.PI*E(t,0,n));
const horiz=(a,b,...colors)=>grad(c.createLinearGradient(a,0,b,0),...colors);
const splash=(x,y,r,color)=>circle(x,y,r,grad(c.createRadialGradient(x,y,0,x,y,r),color,color.slice(0,7)+'00'));
const num=(str,x,y,size,f=ink)=>txt(String(str),x,y,size,f,800,'VK Mono');
function sub(s,col=cream,h=67){
 const fs=Math.min(h,1670/s.length);
 txt(s,960,932,fs,'#000a',800);txt(s,960,927,fs,col,800)
}
function finish(s,col,h){
 box(0,806,W,274,vertical(806,1080,'#0e080500','#0e0908f5','#0c0706','#090605'));
 if(s)sub(s,col,h)
}
function cap(s,y=96,h=55){
 rule(960,y+58,Math.min(1150,s.length*h+140),'#e9bb6b8a');
 txt(s,960,y,h,cream,800)
}
function part(s,x,y,f='#835725',size=36){
 type(s,x,y,size,f,700)
}
function metal(x,y,w,h,r=18){
 const g=grad(c.createLinearGradient(x-w*.53,y-h*.45,x+w*.53,y+h*.45),'#62401d','#ecbd72','#fff0bb','#8f5f2f','#f3cd80','#77512b','#eec484');
 round(x,y+6,w,h,r,'#261004','#0e0a06',4);
 round(x,y,w,h,r,g,'#ebc284',2);
 round(x,y,w-9,h-9,r-2,null,'#381e11b5',2)
}
function screw(x,y,r=11,ang=.47){
 group(x,y,1,ang,()=>{
  circle(0,2,r+2,'#22150b');circle(0,0,r,foil(0,r*2),'#fcda92',1);
  box(-r+2,-2,r*2-4,3,'#482817');box(-r+2,1,r*2-4,1,'#ffedc7')
 })
}
function wheelArt(){
 const f=foil(0,670);
 for(let i=0;i<42;i++)group(0,0,1,tau*i/42,()=>path([-17,-302,-12,-336,12,-336,17,-302],f));
 for(let i=0;i<8;i++)group(0,0,1,tau*i/8,()=>{
  path([-38,-52,-23,-243,23,-243,38,-52],f);circle(0,-271,10,dark)
 });
 circle(0,0,276,null,f,62);circle(0,0,265,null,'#21140a',4);circle(0,0,66,dark,f,35);
 circle(0,0,26,null,f,12)
}
function desk(t){
 stamp(background,960,540);
 for(const d of [-1,1]){
  fade(.18,()=>group(960+d*952,450-185*d,1.15,d*(.045*t+.12),()=>stamp(cog)));
  fade(.1,()=>group(960+d*797,450+347*d,.52,-.1*t*d,()=>stamp(cog)))
 }
 glow(873+sin(.5*t)*150,285,960,'#f090331a')
}
function bezel(x,y,r){
 circle(x,y+7,r+6,'#120a06');
 circle(x,y,r,foil(y,2*r),'#e3bb74',3);circle(x,y,r-8,'#3e2618','#553419',4);
 circle(x,y,r-16,vertical(y-r,y+r,'#6f4929','#cca564','#fff3ba','#482914'));
 circle(x,y,r-24,'#100f0c','#241208',3)
}
function buildCase(){
 const width=1250, height=370;
 round(0,40,1260,365,54,'#100906');
 round(0,31,1255,height,55,vertical(-160,210,'#44200d','#5c2e18','#140b07','#562d15','#1b0d07'),'#88532a',5);
 c.save();clip(0,0,width,height,52);walnut(width,height);c.restore();
 round(0,0,width,height,52,null,'#4d2919',12);
 round(0,0,width-6,height-6,51,null,foil(0,375),6);
 round(0,0,width-27,height-27,40,null,'#a16d38',2);
 for(const d of [-1,1]){
  for(const e of [-1,1])screw(587*d,148*e,13,d*e*.45);
  metal(d*651,0,45,187,11);
  for(let j=-3;j<=3;j++)brass(d*651-20,j*23-9,40,16);
  metal(d*468,225,182,30,9)
 }
 metal(-173,0,794,301,32);
 round(-173,0,764,273,24,'#151410','#7b5226',4);
 for(const x of [-422,-173,76]){
  round(x,1,233,248,18,vertical(-130,135,'#140f0b','#906e4d','#21130b','#070708','#be8d4a'));
  round(x,0,216,228,11,'#090707')
 }
 bezel(lampX,0,148);
 for(let i=0;i<40;i++)group(lampX,0,1,i*tau/40,()=>box(-1.5,-144,3,6,'#4a2714'));
 for(const d of [-1,1])for(const e of [-1,1])screw(lampX+140*d,e*125,9,e*d)
}
function bulb(x,y,value,t){
 const v=Math.min(1,value),r=109;
 if(v>.01)fade(v,()=>splash(x,y,251+sin(t*6)*10,'#4bff928e'));
 circle(x,y,r,vertical(y-r,y+r,'#162220','#354744','#0b1413','#173c2e'),'#354335',4);
 if(v>0)fade(v,()=>{
  circle(x,y,r,grad(c.createRadialGradient(x,y+24,2,x,y+6,116),'#cdffa0','#69ff95','#20e47e','#047753','#79ffad'));
  circle(x,y,r,null,'#caffbc',4);splash(x,y,164+12*sin(6*t),'#7dff949e');
  line([x-50,y,x-14,y+37,x+58,y-40],'#054532',24);
  line([x-50,y-3,x-14,y+34,x+58,y-43],'#0d5834',13)
 });
 oval(x-29,y-68,51,14,'#fffff998',-.39);oval(x+72,y+44,25,7,'#fffede88',-1.05);
 circle(x,y,99,null,'#edfff539',2)
}
function machine(x,y,s,n,t,on=1,prev=n,roll=1){
 group(x,y,s,0,()=>{
  stamp(housing);
  for(let j=0;j<3;j++){
   const px=-422+j*249, k=E(roll,j*.12,.76+j*.12);
   c.save();clip(px,0,202,216,8);
   box(px-104,-110,208,220,vertical(-109,109,'#55361d','#ceb583','#fff0c6','#ffebbf','#d6b97e','#613716'));
   for(const [i,dy] of [[n,1-k],[prev,-k]])if(Math.abs(dy)<1){
    num(sets[i][j],px,dy*217-4,150,'#24190f');
    box(px-103,dy*217-2,206,4,'#46240955');box(px-103,dy*217+2,206,2,'#fffbef70')
   }
   box(px-103,-109,206,218,vertical(-109,109,'#120903b3','#fff8d51b','#ffffff00','#24150200','#15090285'));
   c.restore()
  }
  round(0,190,765,24,10,'#170a03','#c9934b',3);
  line([-370,186,370,186],'#090705',10);
  bulb(lampX,0,on,t)
 })
}
function slotArt(){
 paper(690,213);
 for(const d of [-1,1]){
  for(let y=-80;y<=80;y+=20)circle(324*d,y,5,'#502a1c');
  line([305*d,-95,305*d,95],'#ad8353',2)
 }
 round(0,0,607,180,5,null,'#8e693a',2);
 for(const d of [-1,1])for(const j of [-1,1])star(d*293,77*j,7,'#9c7644')
}
function check(x,y,s,col=jade,yes=true){
 group(x,y,s,-.14,()=>{
  circle(0,0,47,null,col,7);circle(0,0,37,null,col,1.7);
  if(yes)line([-23,-1,-6,17,24,-19],col,9);
  else {line([-16,-16,16,16],col,8);line([-16,16,16,-16],col,8)}
 })
}
function ticket(x,y,s,i,a=0,mode='choice',k=1){
 group(x,y,s,a,()=>{
  round(5,9,690,210,3,'#0e060695');stamp(slip);
  const choice=mode==='choice';
  if(choice){
   circle(-224,0,52,ink);num(i===3?'A':'B',-224,-3,68,cream);
   for(let h=-70;h<76;h+=14)box(-148,h,3,8,'#8a6743')
  }
  for(let j=0;j<3;j++)num(sets[i][j],choice?-67+j*147:-218+j*147,0,96);
  if(!choice){
   if(k>0)fade(k,()=>check(213,0,1.25+.55*(1-k),jade))
  }
 })
}
function shine(x,y,u,r=180){
 if(u<0||u>1)return;
 fade(1-E(u,.07,1),()=>{
  circle(x,y,r*(.6+u),null,'#baffcc',6);
  for(let i=0;i<12;i++)group(x,y,1,i*tau/12,()=>line([0,-r*(.7+u*.4),0,-r*(.8+u*.8)],'#fcf1ae',6))
 })
}

// The same pass stamp is used for all five results, including the surprising one.
function guessPlate(y,scale=1){
 group(960,y,scale,0,()=>{
  txt('每次必须加 2',0,0,105,white,850);
 })
}
function firstFour(t){
 const a=t-8.59;
 for(let j=0;j<4;j++){
  const p=E(a,.07*j+.05,.07*j+.35);
  const x=310+j%2*537;
  const y=536+Math.floor(j/2)*164;
  fade(p,()=>ticket(x-84*(1-p),y,.7,j,0,'log',j===3?E(a,.5,.69):1))
 }
}
function start(t){
 if(t<4.34){
  const i=t<1.42?0:t<2.48?1:2, u=t-[0,1.42,2.48][i];
  const lit=i?1-E(u,0,.1)+E(u,.22,.34):1;
  const s=1.16-.17*E(t,0,2.91)+pulse(u-.22)*.022;
  cap('连亮四次绿灯，还能猜错？',84,74);
  machine(960,388,s,i,t,lit,Math.max(0,i-1),i?u*3.75:1);
  shine(960+s*410,388,(u-(i?.25:0))*1.8);
  for(let j=0;j<=i;j++){
   const k=E(t,[.03,1.67,2.74][j],[.4,1.99,3.06][j]);
   fade(k,()=>ticket(960+(j-1)*539,719-98*(1-k),.723,j,.015*(j-1),'log',k))
  }
  finish(t<2.38?'绿灯亮，说明这组数符合规则。':'你猜，规则是什么？')
 }else if(t<8.59){
  const a=t-4.34,p=E(a,0,4.19);
  cap('你的猜想',91,59);guessPlate(257,1.04);
  for(let j=0;j<2;j++){
   const u=E(a,0,.32);
   ticket(960+(j*2-1)*(434+(1-u)*84),517+6*sin(a*2),1.17,3+j,(j*2-1)*.021)
  }
  rule(960,750,850,'#795a3d');box(535,747,(1-p)*850,6,gold);
  for(let j=0;j<5;j++)star(535+j*212.5,750,10,j*.25<=1-p?gold:'#795a3d');
  finish(a<1.86?'想知道自己猜得对不对，':'你会先试 A，还是 B？')
 }else if(t<10.72){
  const a=t-8.59,s=.843+.038*E(a,0,2.13),on=E(a,.35,.5);
  machine(960,241,s,3,t,on,2,a*2.9);shine(960+s*410,241,(a-.37)*1.6);
  const b=E(a,1.40,1.85),feed=E(a,1.83,2.125),lip=241+190*s;
  fade(1-E(a,1.33,1.68),()=>firstFour(t));
  fade(1-b,()=>label('还没试过',1493,496,48));
  c.save();clip(960,lip+274,1900,548,0);
  ticket(mix(1493,960,b),mix(657,lip+120,b)-238*feed,.89-.035*b,4,.045*(1-b));
  c.restore();
  shine(996,700,(a-.54)*2,65);
  finish('先试 A。第四次绿灯！')
 }else if(t<14.97){
  const a=t-10.72,k=E(t,12.83,12.97),s=1.031+.052*E(a,0,2.13)+.058*pulse(t-12.84,.49);
  const x=960,y=368;
  round(588,91,102,85,8,cream);num('B',588,90,63);
  txt('猜想　每次必须加 2',1044,85,69,cream,750);
  machine(x,y,s,4,t,k,3,a*3.05);
  for(let j=0;j<2;j++){
   const xx=x+(-297.5+249*j)*s;
   fade(E(a,.14+.18*j,.42+.18*j),()=>{
    line([xx-110,644,xx-110,677,xx+110,677,xx+110,644],gold,4);
    num(j?'+7':'+1',xx,744,77,gold)
   })
  }
  fade(E(a,.44,.77)*(1-k),()=>{
   round(x+lampX*s,725,407,107,49,'#381511','#d76149',3);
   type('预测亮红灯',x+lampX*s,722,55,rust)
  });
  shine(x+lampX*s,y,(t-12.85)*1.33);
  fade(k,()=>{check(1303,721,.85,mint);type('也通过了',1513,716,59,mint)});
  finish(t<12.85?'如果必须加 2，B 就过不了。':'「等等，机器坏了吧？」',t<12.85?cream:gold,75)
 }else if(t<17.1){
  const a=t-14.97,p=E(a,0,.28);
  cap('同一台机器，五次绿灯',87,63);
  group(0,58,1,0,()=>{
   for(let j=0;j<4;j++){
    const x=310+531*(j%2),y=275+229*Math.floor(j/2);
    ticket(x,y,.71,j,0,'log')
   }
   group(1484,390,.86+.06*p,.035-.035*p,()=>{
    round(0,0,729,260,19,null,rust,6);
    ticket(0,0,1,4,0,'log')
   })
  });
  label('「果然猜对了」',575,724,62);
  txt('「机器坏了？」',1484,724,62,rust,800);
  finish('前四次，怎么没怀疑它坏了？')
 }
}
function openRule(t){
 const u=t-17.10,slide=E(u,0,.34);
 group(960,412,1+.022*E(u,0,4.25),0,()=>{
  metal(0,0,1528,702,47);
  round(0,0,1484,659,33,'#16362d','#2b1b0b',7);
  for(const d of [-1,1])for(const e of [-1,1])screw(d*699,285*e,14,d*e);
  label('机 内 预 设 规 则',0,-236,48);
  txt('三个数依次变大',0,-108,111,white,800);
  rule(0,-8,1261);
  for(let j=0;j<2;j++){
   const x=j?350:-350,b=E(u,.22+j*.55,.57+j*.55);
   fade(b,()=>{
    circle(x-239,107,47,cream);num(j?'B':'A',x-239,105,63);
    num(j?'1 < 2 < 9':'20 < 22 < 24',x+51,101,j?81:61,mint);
    const q=E(u,1.28+.59*j,1.57+.59*j);
    fade(q,()=>{type(j?'没加 2，也过了':'每次加 2，能过',x,239,51,j?gold:cream)})
   })
  }
  c.save();clip(0,0,1546,736,34);
  for(const d of [-1,1])group(d*(386+slide*797),0,1,0,()=>{
   metal(0,0,773,726,22);round(0,0,731,688,20,'#472918','#885121',6);
   group(0,0,.96,slide*d,()=>stamp(cog))
  });c.restore()
 });
 finish(u<1.94?'机器没坏。只要三个数依次变大。':'B 一过，就推翻了「必须加 2」。',u<1.94?cream:gold)
}
function tests(t){
 if(t<25.60){
  const u=t-21.35;
  group(960,417,1+.036*E(u,0,4.25),0,()=>{
   stamp(archive);
   txt('1960    /    P. C. Wason    /    2–4–6 实验',0,-262,50,ink,750);
   rule(0,-206,1204,ink);
   num('6',-122,-87,150,jade);num('/ 29',115,-74,98,'#50331d');
   for(let j=0;j<29;j++){
    const x=(j%10-(j<20?4.5:4))*116,y=54+Math.floor(j/10)*89;
    const k=E(u,.029*j,.029*j+.36),g=[1,3,9,12,15,22].indexOf(j),p=g<0?0:E(u,1.1+.095*g,1.36+.095*g);
    fade(k,()=>group(x,y+67*(1-k),.84+.08*p,0,()=>{
     circle(0,0,45,p?jade:'#82604236',p?'#b98941':'#a4875f',3);
     if(p)circle(0,0,39,null,gold,3);
     circle(0,-12,13,p?cream:'#997954');round(0,15,46,23,10,p?cream:'#997954')
    }))
   }
  });
  finish(u<2?'当年，29 人做了类似的实验。':'第一次说出规则就猜对的，只有 6 人。',cream,65)
 }else{
  const u=t-25.60,k=E(u,.28,1.11);
  const reject=E(u,1.73,2.54);
  ringText('证实偏差',960,157,144);
  rule(960,275,936);
  for(let j=0;j<4;j++){
   const q=E(u,.12*j,.12*j+.69);
   ticket(mix(383+j%2*514,640+j*11,q),mix(415+Math.floor(j/2)*195,390+j*55,q),.677+.18*q,j,.06*(j-1.5)*q,'log')
  }
  // Turn the first results into a file. The fifth stays outside and remains readable.
  group(665,703+19*(1-k),1,0,()=>{
   round(0,0,840,163,21,vertical(-87,94,'#efc989','#a16e39','#734628'),'#f7d494',4);
   round(0,0,816,139,16,'#402416',gold,3);
   txt('「果然猜对了」',0,-4,65,cream,800)
  });
  const bx=1454+52*reject;
  ticket(bx,480,.84,4,.1*reject,'log');
  fade(E(u,1.74,2),()=>group(bx,695,.92+.19*pulse(u-1.85,.31),.05,()=>{
   round(0,0,528,140,6,'#491c13',rust,5);
   round(0,0,509,120,5,null,rust,2);
   txt('「机器坏了？」',0,-3,63,rust,800)
  }));
  finish(u<1.88?'合心意的，马上就信。':'不合心意的，先挑毛病。')
 }
}

function init(){
 seed=17;
 background=cache(W,H,()=>{
  walnut(W,H);
  box(-960,-540,W,H,grad(c.createRadialGradient(0,-25,100,0,-25,1140),'#48241644','#1a0c09ae','#060707fa'))
 });
 cog=cache(680,680,wheelArt);
 housing=cache(1410,497,buildCase);
 slip=cache(690,213,slotArt);
 archive=cache(1510,688,()=>{
  paper(1510,688);
  for(let j of [0,7])round(0,0,1472-j*2,655-j*2,6,null,'#91673c',j?1.5:3);
  for(const d of [-1,1])for(const e of [-1,1])star(d*695,e*285,15,'#896443',8)
 })
}
// Integer positions keep both takes of the child's walk frame-synchronous.
VK.film({dur:2044/30,theme:'flat',bloom:.09,grain:.039,meta:{title:'七大认知陷阱 · 05 证实偏差'},
 draw(fr,t){
  c=fr.x;
  if(!background)init();
  seed=11;
  if(t<29.85 || t>=59.61)desk(t);
  if(t<17.10)start(t);
  else if(t<21.35)openRule(t);
  else if(t<29.85)tests(t);
  else if(t<46.86)parable(t);
  else if(t<59.61)shopping(t);
  else ending(t);
  seed=11;
  for(let j=0;j<77;j++)circle(rand()*1920,(rand()*1080-t*13+1080)%1080,rand()*2.1,'#ffe5a944');
  for(const point of [12.85,17.10,38.35,40.48,46.86,59.61,65.99]){
   const v=E(t,point-.075,point)*(1-E(t,point,point+.24));
   if(v)box(0,0,W,H,'rgba(255,222,165,'+v*(point===12.85?.28:.15)+')')
  }
 }});

// Painted scenery for the fable. Sky, mountains, rooftops, road and foreground
// bamboo move by different amounts. The walk itself has a fixed local clock.
function mountain(y,amp,f,phase){
 const p=[-100,950];
 for(let x=-100;x<2090;x+=6){
  const a=x*.006+phase;
  p.push(x,y-amp*(.48+.28*sin(a)+.18*sin(2.4*a)+.09*sin(a*5.1)+.04*sin(12*a))+(rand()-.5)*9)
 }
 path([...p,2090,950],f)
}
function bamboo(x,y,d,s,angle,col){
 group(x,y,s,angle,()=>{
  c.scale(d,1);
  inkPath('M0 0 Q210 -150 574 -102 Q280 -130 32 25 Z',col);
  for(let j=0;j<7;j++){
   const xx=120+j*65, yy=-70-41*sin(j*.3);
   for(let k=0;k<3;k++)group(xx,yy,.73+.27*sin(j+1),.4*j+.69*k-1.66,()=>{
    inkPath('M0 0 Q94 -41 201 34 Q132 13 77 21 Q34 23 0 0Z',col)
   })
  }
 })
}
function house(x,y,s,f){
 group(x,y,s,0,()=>{
  box(-208,-180,416,186,f);box(-198,-160,390,160,'#d3ad74');
  for(let j=-2;j<3;j++){
   box(j*85-31,-134,66,134,f);
   for(let k=0;k<3;k++)box(j*85-23+k*18,-126,13,69,'#ab885c');
   for(let k=0;k<4;k++)box(j*85-30,-113+k*15,66,3,f)
  }
  inkPath('M-292 -218 Q-256 -175 -142 -165 L167 -165 Q251 -177 292 -211 Q193 -186 154 -267 L-165 -267 Q-201 -193 -292 -218 Z',f);
  inkPath('M-194 -285 Q-177 -266 -99 -270 L108 -270 Q173 -267 195 -285 L166 -256 L-167 -256 Z',f);
  for(let j=-10;j<=10;j++){
   line([j*15,-256,j*20,-207,j*24,-193-j*j*.1],'#f8d99f52',3);
   circle(j*23,-172-.18*j*j,7,f)
  }
  for(const d of [-1,1]){
   box(169*d,-282,6,26,f);
   circle(173*d,-279,8,f)
  }
 })
}
function scenery(){
 box(-70,-30,2060,992,vertical(0,785,'#b47641','#f0c384','#ffebb1','#b3935a'));
 splash(1290,210,417,'#fff4adc7');circle(1290,217,129,'#ffe7af');
 mountain(452,295,'#8d765a78',1.2);
 mountain(525,294,vertical(198,520,'#736844','#9d8b5b','#e2c082'),6);
 for(let j=0;j<41;j++)oval(rand()*1920,256+rand()*221,38+rand()*380,rand()*13,'#fff3bf48');
 mountain(596,186,vertical(331,584,'#565635','#7b713f','#bc9256'),3.7);
 for(const [x,y,s] of [[398,579,.73],[788,568,.66],[1265,565,.88],[1614,562,1.23]])house(x,y,s,'#594b33');
 box(0,451,W,171,vertical(451,620,'#ffd08a00','#e2a964'));
 for(let j=0;j<4700;j++){
  const x=rand()*1920,y=rand()*600;
  if(y<367 || rand()>.75)path([x,y,x+rand()*14,y-3],null,rand()>.5?'#ffd9a839':'#50341a1a',rand()*1.6)
 }
}
function road(){
 box(-65,549,2050,358,vertical(549,841,'#6c512f','#dfb06f','#8c5a32','#392514'));
 for(let y=561;y<950;y+=33+(y-561)/3){
  let h=33+(y-561)/3;
  for(let x=-440;x<2040;){
   const w=151+rand()*217;
   const shift=(x-800)*.134;
   path([x,y,x+w-8,y,x+w+shift,y+h-4,x+shift,y+h-4],rand()>.5?'#79583752':'#f7c27c46','#85502755',3);
   x+=w
  }
 }
 for(let j=0;j<630;j++)oval(rand()*1940,574+rand()*271,3+rand()*19,rand()*3,'#56381f37');
 for(const d of [-1,1]){
  group(960+d*965,0,1,0,()=>{
   c.scale(-d,1);
   box(-80,111,384,466,'#48341e');box(-80,190,376,370,'#c89552');
   box(-80,499,380,81,'#583b2a');
   for(let j=0;j<5;j++)box(j*58,226,46,205,'#845228');
   box(233,108,95,557,horiz(233,328,'#28190f','#653520','#9e4d28','#361b0d'));
   round(280,633,123,86,14,'#442f20','#241c13',5);
   inkPath('M-70 0 L520 0 Q483 172 199 202 L-70 213 Z','#302415');
   for(let j=0;j<13;j++){
    line([j*28,0,j*32-53,110,j*28-87,178-j*1.6],'#86522c',6);
    circle(j*29-92,190-j*.46-j*j*.31,16,'#56371c','#91603b',3)
   }
   box(382,104,5,83,'#552613');
   oval(385,229,47,60,vertical(175,290,'#812213','#d85020','#ee832c','#952411'));
   for(let j=-2;j<=2;j++)oval(385+j*14,229,3,49-Math.abs(j)*5,'#61251880');
   for(let j of [-1,1])round(385,229+56*j,56,11,4,'#462010',gold);
   box(383,287,5,47,'#a63819');round(385,333,10,44,5,'#a83c1b');
   for(let j=0;j<301;j++){
    let a=rand()*370,b=rand()*129;
    oval(a,616+b-a*.13,rand()*27+4,rand()*23+4,['#394026','#4a4823','#655725','#92813a'][j%4])
   }
  })
 }
}
function initFable(){
 if(village)return;
 seed=453;
 const layer=fn=>cache(2048,970,()=>group(-960,-450,1,0,fn));
 hillside=layer(scenery);
 village=layer(road);
 fibers=cache(1450,620,()=>{walnut(1450,620);for(let i=-2;i<=2;i++)box(-725,130*i,1450,5,'#160f09aa')});
 hollow=layer(ravine)
}
function backdrop(t,p){
 stamp(hillside,960-11*p,450);
 for(let j=0;j<4;j++)group(890+66*j+32*t,186-23*j+8*sin(j+t),1,0,()=>{
  const b=17*sin(t*4+j);line([-23,b,-9,b/2-2,0,5,11,b/2-2,23,b],'#685536',4)
 });
 stamp(village,960-46*p,450);
 box(0,0,W,849,grad(c.createRadialGradient(988,410,167,988,410,1144),'#21160200','#25160003','#0b0a08aa'));
 bamboo(-8,94,1,.73,.2+.021*sin(t*2),'#1e220feb');
 bamboo(1974,129,-1,.92,-.07+.032*sin(t*1.75),'#2c2a15ed')
}

const hair='#221a18', skin='#ffce93', robe='#126b69', outline='#28211a';
// The feet travel against the combined foreground and camera displacement in stance.
function footfall(f,side){
 const phase=(f+side*.5)%1,step=(578+46)/3;
 const x=(side?8:-8)+step*(phase<.5?.25-phase:E(phase,.5,1)*.5-.25);
 const y=phase<.5?0:sin((phase-.5)*tau)*45;
 return [x,y]
}
function child(t,x,y){
 const f=3*E(t,0,2.67),speed=Math.min(1,(3-f)*4,f*4);
 const bob=-Math.abs(sin(f*tau))*10;
 const wave=E(t,1.59,2.16), armMotion=sin(f*tau)*speed;
 group(x,y,1,0,()=>{
  oval(6,4,172,17,'#321b10a3');
  for(let leg=1;leg>=0;leg--){
   const [fx,lift]=footfall(f,leg),fy=-20-lift,off=leg?19:-19;
   let kx=(fx+off)*.5+23+(fy+20)*-.49,ky=(fy-176+bob)*.5;
   line([off,-183+bob,kx,ky,fx,fy-12],outline,66);
   line([off,-183+bob,kx,ky,fx,fy-12],leg?'#22383a':'#354d50',58);
   round(fx,fy-21,54,23,4,'#dec491',outline,3);
   group(fx,fy,1,Math.max(0,-20-fy)*.006,()=>{
    inkPath('M-33 -17 L2 -22 Q33 -10 44 -13 Q65 -15 58 15 Q37 25 -32 16 Z',hair,outline,4);
    line([-29,12,22,15,54,10],'#b38858',6)
   })
  }
  group(0,bob,1,speed*.068,()=>{
   // Far sleeve swings in opposition to the near arm.
   const bx=60-armMotion*64;
   line([27,-273,bx,-206,bx+7,-166],outline,67);
   line([27,-273,bx,-206,bx+7,-166],'#174541',58);
   oval(bx+9,-143,19,29,'#d89463',-.35);
   inkPath('M-69 -315 Q-28 -338 42 -313 Q68 -295 49 -230 L90 -145 Q25 -119 -116 -144 L-66 -226 Z',robe,outline,6);
   inkPath('M-70 -253 L-23 -206 L-60 -147 L-107 -151 Z','#0d4646');
   inkPath('M-22 -310 L26 -306 L39 -259 L27 -238 L-59 -303Z',cream,outline,4);
   line([41,-278,9,-225],'#a2c4a7',11);
   line([-64,-224,-6,-220,54,-225],'#612513',28);line([-64,-228,-4,-223,54,-228],'#e25927',16);
   inkPath('M-61 -232 Q-101 -209 -162 -232 Q-122 -192 -65 -210 L-106 -163 L-86 -170 L-72 -164 L-53 -222Z','#c44220','#52251a',3);
   round(3,-331,57,60,20,skin,outline,5);
   group(3,-401,1,-.075*wave+.022*armMotion,()=>{
    circle(-10,-5,89,hair,outline,4);
    circle(-28,-96,40,hair,'#24160f',4);
    inkPath('M-58 -105 Q-25 -144 1 -108 Q-32 -126 -58 -89 Z','#5e4638');
    line([-53,-77,9,-83],'#d45226',13);line([-50,-81,5,-87],gold,4);
    inkPath('M-47 -28 Q-23 -92 53 -58 Q82 -40 76 -8 L89 10 L78 16 Q79 66 24 70 Q-51 64 -57 21Z',skin,outline,5);
    inkPath('M-79 -16 Q-82 -79 -6 -84 Q55 -84 74 -49 Q23 -42 -17 -13 L-26 27 L-44 1Z',hair);
    inkPath('M-72 -26 Q-49 -70 31 -68 Q-34 -53 -72 -26Z','#514235');
    oval(-33,15,19,24,skin);line([-38,7,-26,13,-32,23],'#c5845d',4);
    line([34,-19,48,-24,62,-21],hair,6);
    if(t>2.57&&t<2.71)line([37,-1,48,3,60,-2],hair,4);
    else {oval(52,-1,8.6,12,hair);circle(55,-6,3,'#fff5cd')}
    oval(33,21,17,9,'#e073507f');line([43,35+wave*3,53,38+wave*3,64,33],hair,4)
   });
   const ex=mix(-51+56*armMotion,42,wave),ey=mix(-209,-232,wave);
   const wx=mix(-42+armMotion*88,128+sin(t*11)*12,wave),wy=mix(-165,-321,wave);
   line([-43,-279,ex,ey,wx,wy],outline,69);
   line([-43,-279,ex,ey,wx,wy],robe,59);
   line([-57,-274,ex-13,ey-6,wx-9,wy-9],'#34897a',11);
   group(wx,wy,1,mix(Math.PI-.32*armMotion,.3+sin(t*11)*.35,wave),()=>{
    round(0,-32,43,67,21,skin,outline,4);
    for(let j=-1;j<=1;j++)line([j*10-4,-53,j*10-4,-67+Math.abs(j)*5],skin,10);
    line([-11,-21,-31,-45],outline,16);line([-11,-21,-31,-45],skin,10);
    round(0,0,66,25,5,'#efcf93',outline,4)
   })
  })
 })
}
function note(label,x,y,tx,ty,k,good){
 if(k===0)return;
 const col=good?'#174c3b':'#922f1a';
 fade(k,()=>{
  line([x,y,mix(x,tx,k),mix(y,ty,k)],'#ffecd1',10);
  line([x,y,mix(x,tx,k),mix(y,ty,k)],col,5);
  circle(tx,ty,11,col,cream,3);
  group(x,y,.83+.17*k,good?-.035:.028,()=>{
   round(4,7,342,124,7,'#2c1a0fb3');round(0,0,342,124,7,col,'#ffefca',5);
   round(0,0,322,105,5,null,'#edca88');txt(label,0,-3,69,white,800)
  })
 })
}
function verdict(u,again,pair,x,y,tx,ty,when){
 const a=E(u,when,when+.29);
 const flip=again?E(u,when+.34,when+.73):0;
 const b=Math.abs(1-2*flip);
 if(b<.04)return;
 const good=flip>.5;
 note(pair[good?1:0],x,y,tx,ty,a*b,good)
}
function passing(u,again){
 const k=E(u,0,2.67),x=559+578*k;
 backdrop(u,k);
 child(u,x,748);
 const [fx,lift]=footfall(3*k,1);
 verdict(u,again,['心虚','赶路'],x-332,547,x+fx,731-lift,.32);
 verdict(u,again,['装镇定','有礼貌'],x+387,289,x+141+24*sin(u*11),389,2.06);
 round(960,98,626,117,8,again?'#14372bea':'#33170ee1','#edc579',3);
 txt(again?'斧子找到了':'他认定是孩子偷的',960,93,61,cream,800);
 finish(again?(u<1.88?'脚步还是那么快。':'招手的动作也一模一样。'):(u<2?'「走这么快，心虚吧？」':'「还敢跟我打招呼，真能装。」'))
}
// A matched pair of moving illustrations makes both interpretations visible at once.
function compareWalk(u){
 const s=E(u,0,.28);
 desk(u+45);
 for(const j of [0,1]){
  const x=j?1415:505,t=2.25+u*.7,col=j?'#174c3b':'#882916';
  group(x+(j?1:-1)*(1-s)*107,378,.99+.021*s,0,()=>{
   c.save();clip(0,0,827,568,11);
   group(-858,-398,.86,0,()=>{
    backdrop(t,1);
    child(t,941,763)
   });
   box(-414,-284,828,568,vertical(-280,285,'#40271022','#120e0600','#25130b08','#1d130b73'));
   round(194,-164,337,114,7,col,cream,4);
   txt(j?'有礼貌':'装镇定',194,-166,67,cream,850);
   c.restore();
   round(0,0,827,568,11,null,foil(0,559),7);
   round(-249,-214,276,91,10,'#27170edb',gold);
   type(j?'找回后':'丢斧后',-249,-219,50,white)
  })
 }
 txt('「其邻之子非变也，己则变矣。」',960,755,59,gold,700);
 finish('孩子没变，变的是失主的看法。')
}

function axe(missing=false){
 const handle='M-495 -27 Q-417 -69 -354 -45 Q-109 1 345 -51 L366 23 Q-76 68 -385 40 Q-449 34 -481 61 Z';
 const head='M222 -111 L355 -111 L375 -22 Q410 59 527 99 Q459 207 277 180 Q245 78 218 34 Z';
 if(missing){
  c.save();c.setLineDash([19,12]);
  for(const d of [handle,head])inkPath(d,'#110b0877','#f4cc85',6);
  c.restore();return
 }
 inkPath(handle,vertical(-52,60,'#4a1c0d','#e4a450','#a05520','#37180e'),'#341b0a',6);
 for(let j=0;j<6;j++)inkPath('M-484 '+(-18+11*j)+' Q-323 '+(-46+11*j)+' -183 '+(15+4*j)+' Q81 '+(-5+9*j)+' 255 '+(-34+9*j),null,j%2?'#fbd27a81':'#5e290f9a',3);
 for(let j=0;j<11;j++){
  let a=-356+j*16;line([a+15,-35+.72*j,a,30+.77*j],'#432113',16);
  line([a+12,-35+.72*j,a-3,30+.77*j],'#bd7741',8)
 }
 inkPath(head,horiz(202,496,'#211c19','#7d7970','#463f37','#1e2325','#a19b8d'),'#281c12',7);
 inkPath('M222 -111 L355 -111 L376 -24 L221 -3Z',vertical(-114,1,'#918979','#353633','#252723','#6e695f'),'#241f1c',4);
 inkPath('M258 121 Q387 142 484 77 L527 99 Q459 207 277 180Z',horiz(255,530,'#716e66','#fef1c8','#8a9697','#fff9ca','#afa995'),'#423a2e',3);
 inkPath('M277 179 Q444 202 526 98',null,'#ffffe1',5);
 for(let j=0;j<90;j++){
  const x=241+(j*127%122),y=-90+(j*47%184);
  line([x,y,x+3+j%14,y-4],j%3?'#e7d6af35':'#0c0a0855',2)
 }
 screw(292,-55,12)
}
function ravine(){
 box(-64,-20,2060,958,vertical(0,820,'#f8d291','#9c8752','#282e26','#6d512d','#2a1e16'));
 mountain(389,318,'#61563298',2);
 mountain(505,340,'#4b4c309f',4.7);
 for(const d of [-1,1])group(960+1000*d,0,1,0,()=>{
  c.scale(-d,1);
  for(let j=0;j<18;j++){
   let x=rand()*591, y=rand()*639-109;
   path([x-124,y+165,x-94,y,x,y-58,x+106,y+71,x+180,y+420,x-210,y+420],vertical(y,y+332,'#646544','#3e432b','#262b21'),'#20231991',3);
   path([x-94,y,x,y-58,x+106,y+71,x+85,y+127,x-16,y+12],'#7d724251')
  }
  bamboo(-5,210,1,1,.04,'#242910');bamboo(105,53,1,.95,.85,'#353e22')
 });
 path([886,245,1087,245,978,469,1334,576,921,635,1554,910,192,910,547,650,1005,565,817,441],vertical(287,840,'#afa570','#b3a56c','#514228'));
 for(let j=0;j<486;j++){
  const x=rand()*2020,y=440+rand()*459;
  oval(x,y,rand()*55,rand()*5,'#ffebb32e');
  if(Math.abs(x-1000)>238 || j%4===0){
   const r=4+rand()*76;oval(x,y,r,r*.47,vertical(y-r*.47,y+r*.47,'#837247','#2e281e','#17190f'),rand()*.7-.33)
  }
 }
 for(let j=0;j<6;j++){
  let x=1005+j*68;
  path([x,0,x+31,0,x-385,717,x-604,717],vertical(0,714,'#ffe7a63b','#fff9d500'))
 }
}
function parable(t){
 initFable();
 if(t<34.10){
  const u=t-29.85,b=E(u,.23,1.35);
  backdrop(u,0);
  group(960,449-784*E(u,3.90,4.25),.878+.04*E(u,0,4),0,()=>{
   shade(()=>stamp(fibers));
   round(0,0,1448,616,8,null,foil(0,610),10);round(0,0,1416,587,6,null,'#a97440',3);
   for(let d of [-1,1])for(let e of [-1,1])screw(d*669,262*e,15);
   label('《吕氏春秋 · 去尤》寓言改编',0,-228,48);rule(0,-162,900);
   group(-58,41,1.08,-.13,()=>{
    axe(true);if(b<1)fade(1-b,()=>axe());
    for(let j of [-256,108])screw(j,53,24)
   })
  });
  finish(u<1.78?'有人丢了斧子，':'怀疑是邻居家的孩子偷的。')
 }else if(t<38.35)passing((Math.round(t*30)-1023)/30,false);
 else if(t<40.48){
  const u=(t-38.35)*1.77,b=E(u,.28,2.29),x=822+95*b,y=604-227*b;
  stamp(hollow,960,450+12*b);
  glow(1201,305,552,'#fba13942');
  group(x,y,1.08+b*.27,.17-.52*b,()=>{
   // The sleeve and thumb leave the blade exposed as the axe rises.
   inkPath('M-900 -201 L-430 -91 L-495 102 L-978 66Z',vertical(-157,53,'#9d6138','#542c1e','#291717'),outline,6);
   round(-477,-4,61,204,15,'#b88754',ink,5);
   round(-404,-6,146,137,51,'#b96e3e',ink,5);
   axe();
   for(let j=0;j<4;j++)round(-427+j*28,22-j*3,34,61,15,'#d99257',ink,3);
   round(-386,-38,143,44,21,'#edaf6b',ink,4);
   for(let j=0;j<11;j++){
    let a=E(u,.87+j*.117,1.6+j*.117);
    if(a<1)oval(292+18*j-106*a,110+42*sin(j*.41)+515*a*a,11+j%4,10+17*a,'#54341b')
   }
   const v=pulse(u-1.8,.91);
   if(v>0)star(420,154,72*v,'#fff6d0')
  });
  for(let j=0;j<19;j++)oval(817+44*j,797+35*sin(2*j),99,66+19*sin(j),vertical(705,840,'#674623','#24170f'));
  finish('后来，他在山沟里找到了斧子。')
 }else if(t<44.73)passing((Math.round(t*30)-1215)/30,true);
 else compareWalk(t-44.73)
}

// Commuter carriage, a moving station behind the glass, and a pair of headphones.
function station(){
 box(-1150,-510,2300,1090,vertical(-475,420,'#231c1c','#333747','#274046','#8a6c53','#152224'));
 for(let j=0;j<12;j++){
  const x=-1095+j*190,h=170+rand()*316;
  box(x,187-h,208,h+170,'#152022');
  for(let a=0;a<4;a++)for(let b=0;b<7;b++){
   const lit=rand()>.6;box(x+15+a*45,217-h+42*b,34,13,lit?'#dbb677':'#334145')
  }
 }
 for(let j=0;j<75;j++){
  let x=rand()*2270-1135,y=90+rand()*275;
  round(x,y,117+rand()*184,4+rand()*5,6,j%4?'#f8c78060':'#d4ffff5e')
 }
 for(let j=0;j<4;j++)box(-1135+j*570,-470,29,965,'#121719');
 brass(-1155,265,2310,24)
}
function carriage(t){
 if(!train){
  seed=29;train=cache(2280,1080,station);headset=cache(878,841,headphones)
 }
 const offset=(t*353)%2280;stamp(train,1140-offset,506);stamp(train,3420-offset,506);
 box(0,0,1920,1080,vertical(0,949,'#130e0ddd','#17201d80','#131510b6','#0f0a08'));
 for(let d of [-1,1]){
  group(960-887*d,0,1,0,()=>{
   box(-30,-20,60,898,horiz(-30,30,'#0e0e0e','#80705d','#433b33','#121312'));
   for(let j=0;j<2;j++)group(d*(116+460*j),0,1,.083*sin(2*t+j),()=>{
    box(-21,0,42,138,'#242522');
    line([0,121,-53,215,53,215,0,121],'#a39073',18);
    round(0,113,66,51,16,'#6f6658')
   })
  })
 }
 box(0,0,1920,844,grad(c.createRadialGradient(850,350,65,850,350,1000),'#1d161277','#16120a90','#0b0908b3'));
 glow(554,391,648,'#ba823f37')
}
function headphones(){
 const metalRim=()=>grad(c.createLinearGradient(-74,-150,104,180),'#342622','#ffe2a8','#ad7235','#fff0b6','#76532e','#ffedbf');
 const band='M-299 109 C-369 -112 -269 -345 0 -345 C277 -345 361 -109 299 109';
 c.lineCap='round';
 for(let [th,col] of [[88,'#090907'],[80,metalRim()],[71,horiz(-359,360,'#4a443c','#161412','#535251','#191818','#555047','#1c1917')],[46,'#211f1e']])inkPath(band,null,col,th);
 const cushion='M-288 -132 C-213 -382 208 -399 287 -132';
 inkPath(cushion,null,'#131311',109);
 inkPath(cushion,null,vertical(-369,-100,'#655c50','#201d1b','#514e49','#131312'),99);
 inkPath('M-285 -172 C-174 -402 203 -380 284 -172',null,'#c9b18b7e',4);
 c.setLineDash([4,8]);inkPath('M-264 -127 C-186 -355 188 -355 264 -127',null,'#dbc5968f',3);c.setLineDash([]);
 for(const d of [-1,1])group(241*d,151,1,d*.25,()=>{
  c.scale(d,1);
  const leather=horiz(-191,-20,'#0a0907','#695f54','#282521','#141210','#383632','#090908');
  round(-65,13,217,400,107,'#110e0d','#755d3b',3);
  round(-82,13,207,398,103,leather,'#0c0a09',7);
  oval(-134,6,51,147,'#171411');oval(-137,5,36,121,'#080705');
  for(let i=0;i<130;i++){
   const a=i*tau/130;
   line([-90+sin(a)*92,8+Math.cos(a)*192,-90+sin(a)*(88-rand()*9),9+Math.cos(a)*(171+rand()*13)],'#faf1cd1a',1.8)
  }
  round(38,9,181,381,84,horiz(-61,115,'#161513','#575043','#111110','#292928','#090907'),metalRim(),6);
  round(84,11,140,339,72,metalRim(),'#181410',5);
  round(88,11,123,322,60,horiz(21,151,'#121312','#62574a','#413d34','#191917'),'#443c2e',4);
  oval(93,16,47,130,vertical(-115,151,'#514b43','#171713','#242520','#403c36'));
  for(let i=0;i<23;i++)oval(93,14,46-1.87*i,125-i*5,'#0d0b0911');
  for(let j=-2;j<=2;j++)round(93+j*10,12,4,65-18*Math.abs(j),3,foil(7,76));
  for(let j=-1;j<=1;j++)circle(54+j*13,120,3,'#10100f');
  round(3,-212,72,157,26,horiz(-32,37,'#101211','#aea089','#4b4943','#272320','#090808'),'#080806',5);
  round(3,-255,76,29,6,metalRim(),ink,2);screw(4,-158,21)
 })
}
function heart(x,y,s,active){
 group(x,y,s,0,()=>{
  inkPath('M0 34 C-16 19 -54 -4 -37 -29 Q-20 -48 0 -26 Q23 -50 39 -26 C54 -2 17 22 0 34Z',active?'#bd402b':'#fff1d686',active?'#842914':'#774b33',4)
 })
}
function touch(x,y,t,origin){
 if(t<-.58||t>.64)return;
 const q=E(t,0,.64);
 const travel=E(-t,0,.58);
 fade((1-q)*E(t,-.58,-.43),()=>{
  if(t>0)circle(x,y,29+99*q,null,'#9c4925',7);
  group(x+9+(origin?origin[0]-x:92)*travel,y+8+(origin?origin[1]-y:81)*travel,.82-.16*pulse(t,.3),-.22,()=>{
   inkPath('M0 0 L0 84 L20 65 L37 100 L55 91 L39 56 L70 56Z','#fff7e7','#251909',5)
  })
 })
}
function portraitIcon(x,y,j,s=1){
 group(x,y,s,0,()=>{
  circle(0,0,58,j?'#183d47':'#813623',cream,4);
  c.save();c.beginPath();c.arc(0,0,55,0,tau);c.clip();
  circle(j?-22:21,-10,21,j?'#f0d48e':'#ffe18d');
  for(let i=0;i<3;i++)path([-60,55,-60,8+10*i,-22*i+25,-12+21*i,61,20+10*i,61,70],['#efb159','#ba6236','#662e1f','#274d55','#498e86','#112d37'][i+j*3]);
  c.restore()
 })
}
function review(x,y,s,j,u,dual=false){
 const like=!j&&(dual||u>=1.27);
 group(x,y,s,0,()=>{
  shade(()=>round(0,0,951,520,29,vertical(-260,260,'#ffe9c5','#fff3da','#dbc099'),'#b78145',5));
  round(0,0,925,494,21,null,'#af8155');
  portraitIcon(-351,-147,j);
  type(j?'松间':'阿秋',-199,-153,53,ink);
  type('地铁通勤',269,-151,43,'#705232');
  rule(0,-57,796,'#98734a');
  txt(j?'地铁上，还是很吵。':'地铁上，安静多了。',27,34,77,ink,800);
  if(!dual){
   // Hold both targets constant. Only the cursor's destination changes.
   round(-260,165,291,85,43,j&&u>1.27?'#bd9b6e':'#f7deb4','#906239',3);
   type('作者主页',-278,161,46,ink);line([-160,149,-145,163,-160,176],ink,5);
   heart(225,165,.91+.32*pulse(u-1.27,.45)*Number(!j),like);
   type(like?'已赞':'点赞',337,163,48,like?wine:ink);
   touch(j?-238:224,162,u-1.27,[0,210]);
   if(like&&u>1.42)fade(1-E(u,1.42,1.93),()=>heart(243,91-45*E(u,1.42,1.87),.45,true))
  }else{
   const a=E(u,.16+.41*j,.48+.41*j);
   const q=E(u,2.03,2.43);
   fade(a*(1-q),()=>{
    if(like)heart(-225,168,.75,true);
    else check(-229,167,.72,jade);
    type(j?'先查主页':'直接点赞',20,163,59,j?jade:wine)
   });
   fade(q,()=>{
    round(0,161,767,114,12,'#16463e');
    type('真的用过吗？',8,157,59,cream)
   })
  }
 })
}

function profile(u){
 const k=E(u,1.60,1.94);if(!k)return;
 fade(k,()=>group(1315,465,.94+.06*k,0,()=>{
  round(0,0,956,529,28,'#f3e1bc','#b8854d',6);
  portraitIcon(-344,-148,1);
  txt('松间的主页',-86,-154,56,ink,800);rule(0,-52,792,ink);
  function photos(){
   for(let j=0;j<3;j++){
   let x=(j-1)*265;
   c.save();clip(x,81,241,195,13);
   group(x,81,1,0,()=>{
    box(-121,-99,242,198,j===0?'#c37948':j===1?'#8baba6':'#bea881');
    if(j===0){
     circle(36,-23,41,'#ffebaa');
     path([-139,102,-125,-6,-76,46,-34,18,45,41,121,-20,138,107],'#66422d');
     path([-137,37,-54,65,121,31,127,70,127,103,-142,112],'#3c3225')
    }else if(j===1){
     oval(0,42,89,31,'#67543b');oval(0,34,83,26,'#ddd4ae');
     circle(55,-6,27,null,'#f3e0b4',13);
     round(0,-2,113,88,27,'#ffedc4');oval(0,-36,57,20,'#fff4d7');oval(0,-36,50,15,'#502e14')
    }else{
     box(-140,-118,280,228,'#e1b77e');
     for(let k=0;k<9;k++){
      let x=-119+k*30;box(x,13-42*(k%3),31,173,k%2?'#364341':'#23575a');
      for(let m=0;m<3;m++)box(x+7,21-32*(k%3)+25*m,11,17,gold)
     }
    }
   });c.restore()
  }
  }
  photos();
  const p=E(u,2.04,3.86),lx=-290+561*p,ly=64+16*sin(u*6);
  c.save();c.beginPath();c.arc(lx,ly,82,0,tau);c.clip();
  group(lx,ly,1.56,0,()=>{c.translate(-lx,-ly);photos()});c.restore();
  group(lx,ly,1,-.32,()=>{
   line([55,55,114,114],'#342116',33);line([55,55,113,113],'#755037',18);
   circle(0,0,82,'#f9ffff44',ink,17);circle(0,0,85,null,gold,4);oval(-36,-38,25,10,'#fffddb99',-.7)
  })
 }))
}
function shopping(t){
 const u=t-46.86;
 carriage(u);
 if(t<55.36){
  const p=E(u,0,.5);
  group(446+91*(1-p),414+8*sin(u*2.5),.925+.012*sin(u*1.3),-.14+.049*sin(.9*u),()=>{
   fade(.63,()=>oval(20,363,260,36,'#0e0a08'));stamp(headset)
  });
  if(t<48.98){
   group(1330,399,1,0,()=>{
    ringText('降噪耳机',0,-184,112);rule(0,-94,655);
    heart(-116,3,1.15+.3*pulse(u,.6),true);type('已收藏',57,2,55,white);
    const k=E(u,.34,.64);
    round(0,199+26*(1-k),728,136,18,vertical(130,254,'#fff0c9','#d8af76'),gold,3);
    txt('地铁通勤评价',-44,198+26*(1-k),60,ink,800);
    line([241,178+26*(1-k),263,200+26*(1-k),241,222+26*(1-k)],ink,7);
    touch(231,199,u-1.66)
   });
   finish('这副降噪耳机，你已经想买了。')
  }else{
   const j=t<51.11?0:1,b=t-(j?51.11:48.98);
   txt(j&&b>=1.65?'他晒过实物吗？':'地铁通勤评价',1315,106,64,white,700);
   rule(1315,161,693);
   review(1315,465+30*(1-E(b,0,.21)),1,j,b);
   if(j)profile(b);
   finish(j?(b<1.8?'「这人真用过吗？」':'你点进他的主页，翻起了照片。'):'「看吧，我就知道没选错。」')
  }
 }else{
  const b=t-55.36;
  cap('同一副耳机，同样坐地铁',105,65);
  for(let j=0;j<2;j++)review(j?1410:510,475+65*(1-E(b,0,.3)),.89,j,b,true);
  finish(b<2.1?'那条好评，你查过吗？':'同一个问题，两边都问一遍。',b<2.1?white:gold,73)
 }
}
// What changes across the three stories is the object, not the question.
function vignette(j,x,u){
 const k=E(u,j*.27,.36+j*.27);
 if(!k)return;
 group(x,556+(1-k)*64,.85+.15*k,(j-1)*.041,()=>{
  round(0,11,521,428,18,'#140906af');
  round(0,0,521,428,18,vertical(-207,199,'#fff0cf','#ebce92','#c19761'),'#966835',5);
  round(0,0,491,397,11,null,'#68431f');
  c.save();clip(0,-38,490,313,9);
  if(j===0){
   group(0,-34,1,0,()=>{
    glow(87,0,391,'#fff3d199');
    machine(0,0,.35,4,u,1)
   })
  }else if(j===1){
   group(-501,-205,.46,0,()=>{backdrop(u,.51);child(2.5+u*.75,1050,702)})
  }else{
   box(-250,-196,500,309,vertical(-190,115,'#4e4b43','#161817'));
   glow(80,-40,313,'#b8883d8e');
   group(-4,-48,.354,-.12+.045*sin(u*2),()=>stamp(headset))
  }
  c.restore();
  round(0,-42,490,307,12,null,'#916432',3);
  txt(['「机器坏了？」','「他心虚」','「他用过吗？」'][j],0,154,j===2?56:59,ink,850)
 })
}
function ending(t){
 const u=t-59.61;
 series(61);
 ringText('证实偏差',960,205,119);
 if(t<63.86){
  initFable();
  if(!headset){seed=29;headset=cache(878,841,headphones)}
  for(let j=0;j<3;j++)vignette(j,960+(j-1)*566,u);
  finish(u<1.78?'心里先有了答案，':'就更容易相信支持它的证据。',cream,72)
 }else{
  const a=t-63.86,k=E(a,2.09,2.25),q=E(a,2.19,2.46);
  const s=.89+.06*E(a,0,2.19)+pulse(a-2.13,.57)*.038;
  const y=573;
  const words=['每次','必须','加 2'];
  for(let j=0;j<words.length;j++)txt(words[j],960+(j-1)*154,326,65,j===1?rust:cream,800);
  if(q)line([884,337,884+153*q,337-27*q],'#eb5a36',10);
  machine(960,y,s,4,t,k,3,(a+.01)*2.4);
  shine(960+lampX*s,y,(a-2.13)*1.35);
  finish(a<1.9?'越觉得自己对，越该问一句。':'什么结果，会让我改主意？',a<1.9?cream:mint,a<1.9?68:81)
 }
}

// Dedicated compositions for the profile grid and landscape cards.
window.paintCover=(canvas,w,h)=>{
 canvas.width=w;canvas.height=h;c=canvas.getContext('2d');
 if(!background)init();
 seed=25;
 const tall=h>w,full=w>1440,m=w/2, cy=tall?887:full?701:672;
 box(0,0,w,h,dark);
 group(m,h/2,tall?1.35:1,0,()=>stamp(background));
 for(const d of [-1,1]){
  fade(.225,()=>group(m+d*(m-39),cy-211*d,tall?.98:1.22,.09*d,()=>stamp(cog)));
  fade(.095,()=>group(m+d*(m-12),cy-642,tall?.67:.44,.17*d,()=>stamp(cog)))
 }
 glow(m,cy-145,800,'#db84304d');
 for(let j=0;j<199;j++)circle(rand()*w,rand()*h,rand()*2,'#ffdd9188');
 group(m-960,0,1,0,()=>series(tall?113:65));
 const ty=tall?337:235, fs=tall?204:171;
 txt('证实偏差',m,ty+9,fs,'#160901',900);
 c.shadowColor='#f0bd673d';c.shadowBlur=28;
 ringText('证实偏差',m,ty,fs);
 c.shadowBlur=0;
 if(tall){
  txt('连亮四次',m-83,529,83,cream,800);
  txt('绿灯',m+166,529,83,mint,800);
  txt('怎么还猜错了？',m+22,633,83,white,800)
 }else{
  txt('连亮四次',m-310,389,69,white,800);
  txt('绿灯',m-103,389,69,mint,800);
  txt('，怎么还猜错了？',m+242,389,69,white,800)
 }
 const s=tall?.68:full?1.176:.903;
 fade(.88,()=>splash(m+s*410,cy,396*s,'#33ee9942'));
 machine(m,cy,s,0,0,1);
 shine(m+s*410,cy,.22,189*s);
 if(tall){
  ticket(m-241,1196,.635,3,-.058);
  ticket(m+241,1196,.635,4,.058)
 }else if(!full){
  ticket(m-244,964,.569,3,-.035);
  ticket(m+244,964,.569,4,.035)
 }
};
})();
