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
function round(x,y,w,h,r,f,b,l=2){
 c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);
 if(f){c.fillStyle=f;c.fill()}if(b){c.strokeStyle=b;c.lineWidth=l;c.stroke()}
}
function oval(x,y,rx,ry,f,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);c.fillStyle=f;c.fill()}
function line(a,f,w){c.save();c.lineCap='round';c.lineJoin='round';path(a,null,f,w);c.restore()}
function type(s,x,y,h,f=white,w=650){txt(s,x,y,h,f,w,'VK Sans')}
function foil(y,h){return grad(c.createLinearGradient(0,y-h*.5,0,y+h*.5),'#d29449','#fff1bc','#e9bb69','#a16630')}
function vertical(a,b,...colors){return grad(c.createLinearGradient(0,a,0,b),...colors)}
function ringText(s,x,y,size){txt(s,x,y,size,foil(y,size),850)}

// All diagram coordinates refer to the 1920 x 1080 film plane.
const red='#ff6548',ice='#7edcff',mint='#68ebba',dark='#080a0f';
const colors=[red,gold,ice,mint];
const cos=Math.cos, PI=Math.PI;
let background,bezel,ball,slices,particles;
const mix=(a,b,k)=>a+(b-a)*k;
const horiz=(a,b,...colors)=>grad(c.createLinearGradient(a,0,b,0),...colors);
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


// Orthographic ray intersections. All five caps use the same tilted cutting axis.
function castGold(part=-1){
 const n=800,r=396,lo=(part-2.5)*.4,hi=lo+.4;
 const a=.932,b=Math.sqrt(1-a*a);
 return cache(n,n,()=>{
  const image=c.createImageData(n,n),raw=image.data;
  const sq=x=>x*x;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const x=(i+.5-n/2)/r,y=(j+.5-n/2)/r,z2=1-x*x-y*y;
   if(z2<0)continue;
   const z=Math.sqrt(z2),d=a*x+b*z;
   let l,spec,grain=rand()-.5;
   if(part>=0&&(d<lo||a*x-b*z>hi))continue;
   if(part>=0&&d>hi){
    const p=(hi-a*x)/b,edge=1-x*x-y*y-p*p;
    l=.66-.17*y+.08*sin(410*(y+.18*x))+.16*grain;
    spec=.45*Math.exp(-sq((y-.25*x+.22)*4))+(edge<.027?.52:0)
   }else{
    const nl=Math.max(0,-x*.49-y*.71+z*.504);
    const hx=2*x*z,hy=2*y*z,hz=2*z*z-1;
    const fres=Math.pow(1-z,2.2);
    const band=(v,w)=>Math.exp(-sq(v/w));
    l=.19+.69*nl+.055*grain+.13*fres+.1*band(hy-.33,.17);
    l+=.18*band(hy-.65,.4)+.09*band(hx+.9,.15)-.13*band(hy-.09,.12);
    spec=.86*band(hx+.58,.35)*band(hy+.7,.23)*Math.max(0,hz+.55);
    spec+=.24*band(hy+.88,.084)*band(hx+.2,.58);
    spec+=.8*band(hx-.91,.063)*band(hy+.24,.65)*Math.max(0,.5-hz);
    spec+=.69*band(z-.23,.064)*band(y-.36,.63)+.65*fres+.29*band(hy-.53,.04)*Math.max(-hz,0);
    if(part>=0&&d-lo<.009)spec+=.32
   }
   const k=(j*n+i)*4;
   raw[k]=l*305+spec*300;raw[k+1]=l*l*171+75*l+spec*247;
   raw[k+2]=l*l*94+spec*222;raw[k+3]=Math.min(255,z2*55000)
  }
  c.putImageData(image,0,0)
 })
}
function makeDial(){
 for(const [r,w] of [[318,1],[327,1.5],[334,2.6],[367,1],[373,2]])circle(0,0,r,null,'#d8ac6494',w);
 for(let i=0;i<240;i++)group(0,0,1,i*tau/240,()=>{
  box(-1,-366,i%10===0?3:1.5,i%10===0?29:i%5===0?19:9,gold);
  if(i%30===0)star(0,-324,7,white)
 });
 for(let i=0;i<4;i++)group(0,0,1,i*PI/2,()=>path([-6,-386,0,-370,6,-386],gold))
}
function init(){
 seed=311;
 background=cache(W,H,()=>{
  box(-960,-540,W,H,grad(c.createRadialGradient(-60,-110,35,0,-40,1120),'#192538','#0b1421','#060a11','#02040a'));
  for(let i=0;i<1580;i++){
   const x=rand()*W-960,y=rand()*H-540;
   if(i%53===0)star(x,y,rand()*5+2,'#ffe3ab93');
   else circle(x,y,rand()*1.47,rand()<.4?'#fff4cb59':'#9bc3ee44')
  }
  for(const d of [-1,1]){
   const x=960*d;
   for(let i=0;i<96;i++)box(x-d*(i%8===0?49:32),-482+i*9,d*(i%8===0?25:8),1.7,'#e3bd7650')
  }
 });
 bezel=cache(780,780,makeDial);ball=castGold();
 slices=Array.from({length:5},(_,i)=>castGold(i));
 particles=Array.from({length:4400},(_,i)=>{
  const lat=2*rand()-1,angle=tau*rand(),rr=i%3?Math.cbrt(rand()):1;
  return [rr*Math.sqrt(1-lat*lat),angle,rr*lat,rand()]
 })
}
function stage(t){
 stamp(background,960,540);
 for(const d of [-1,1])fade(.1,()=>group(960+1274*d,422+392*d,1.78,.021*t*d,()=>stamp(bezel)));
 for(let i=0;i<50;i++){
  const x=(47*i+28*sin(t*.39+i))%1920,y=(i*89+938-8*t)%993;
  circle(x,y,1.7+sin(i+t),i%3?'#fff2c46c':'#d0eeff5c')
 }
}
function dial(x,y,r,t,k=.6){
 fade(k,()=>group(x,y,r/333,t*.091,()=>stamp(bezel)))
}
function dot(x,y,r,f){
 splash(x,y,r*4,f+'88');circle(x,y,r,f);circle(x-r*.16,y-r*.17,r*.48,'#fffcf3')
}
function glint(x,y,s=1){
 group(x,y,s,0,()=>{
  splash(0,0,88,'#ffd9849a');oval(0,0,69,2,'#ffdc88ba');star(0,0,26,white)
 })
}
function orbit(x,y,rx,ry,ang,stroke,w=2,from=0,to=tau){
 c.beginPath();c.ellipse(x,y,rx,ry,ang,from,to);c.lineWidth=w;c.strokeStyle=stroke;c.stroke()
}
function sphere(x,y,r,t,k=1){
 group(x,y,r/396,0,()=>{
  splash(0,0,569,'#dda54f45');stamp(ball);
  circle(0,0,395,null,'#ffeda6',3);
  if(k){
   group(0,0,1,-.28,()=>{
    for(let i=0;i<16;i++){
     const a=i*PI/8+t*.32;
     if(cos(a)>0)orbit(0,0,Math.abs(396*sin(a)),395,0,'#ffe6a25e',1.45,
        sin(a)>0?-PI/2:PI/2,sin(a)>0?PI/2:1.5*PI)
    }
    for(let i=-6;i<=6;i++){const y=i*55;const l=Math.sqrt(395*395-y*y);line([-l,y,l,y],i?'#ffe9a245':'#ffeaaaad',i?1.6:3)}
   })
  }
  const a=t*.24-2.2;glint(395*cos(a),395*sin(a),.87+.12*sin(t*6))
 })
}
function measure(x,y,r,t){
 if(t<=0)return;
 const a=E(t,0,.48),d=r*a;
 line([x-d,y,x+d,y],gold,2.6);
 for(const s of [-1,1]){
  line([x+s*d,y-57,x+s*d,y+20],gold,3);
  path([x+s*d,y,x+s*(d-20),y-8,x+s*(d-20),y+8],gold)
 }
 fade(a,()=>type(x===960?'原球':'与原球等大',x,y+56,44,cream))
}
function heading(s,y=97,h=58,f=gold){
 txt(s,960,y,h,f,800);rule(960,y+h*.8,Math.min(1250,h*s.length+90),'#c7a77586')
}
function brand(y){txt('夜航船 · 数学反常识',960,y,42,gold,650);rule(545,y,280);rule(1375,y,280)}

// Dots sample a continuous ball. They illustrate group membership, never a finite dissection.
function cloud(x,y,r,t,amount=2000,offset=0,step=1,single=null,shell=false){
 for(let j=0;j<amount;j++){
  const i=offset+j*step,[a,ang,b,d]=particles[i],v=ang+t*.535,z=a*sin(v),k=shell?1/Math.hypot(a,b):1;
  const s=(2.2+2.4*d+1.15*z)*Math.min(1.38,r/170);
  circle(x+r*a*cos(v)*k,y+r*b*k,s*.59,single||colors[i%4])
 }
}
function divide(t,y=403,r=225){
 const move=E(t,.08,1.37),off=516;
 for(const d of [-1,1]){
  const x=960+off*d;
  dial(x,y,r*1.095,t*d,.4+.43*move);
  circle(x,y,r,'#ffc06609','#eac67794',2);
  fade(E(t,1.08,1.65),()=>sphere(x,y,r,t+d));
  measure(x,716,r,t-1.2)
 }
 fade(1-E(t,.14,.55),()=>{sphere(960,y,r,t);measure(960,716,r,1)});
 if(t<1.7)fade(E(t,0,.24)*(1-E(t,1.27,1.7)),()=>{
  for(let i=0;i<4000;i++){
   const [a,b,z,u]=particles[i],d=i%2?1:-1,k=E(t,u*.29,.91+.5*u),w=sin(PI*k);
   const px=960+off*d*k+r*a*cos(b+t)*(1+.31*w),py=y+z*r+w*(u-.5)*151;
   box(px,py,2+u*4,2+u*4,u<.6?gold:white)
  }
 });
 if(t>1.33)fade(E(t,1.33,1.75),()=>{
  txt('＋',960,y,109,gold);star(960,y-120,10,gold);star(960,y+120,10,gold)
 })
}


// A jeweller's scale, seen from slightly above. The ball rests in an inset cup.
function steel(y,h){
 return vertical(y-h/2,y+h/2,'#fff1bf','#ac9461','#443a2c','#b59964','#5d4a31')
}
function scale(x,y,s,t){
 group(x,y,s,0,()=>{
  const metal=horiz(-364,364,'#3f372b','#bda974','#62503c','#f0d396','#887450','#32291d');
  oval(0,147,401,31,'#0008');
  for(const d of [-1,1])round(d*278,148,104,26,9,'#080b0d','#8d754e',4);
  round(0,69,748,158,42,steel(69,158),'#f9d387',2);
  round(0,71,720,127,30,vertical(7,135,'#353632','#191b1d','#090f14'),'#1d160c',4);
  round(0,70,436,106,16,metal);
  round(0,69,424,94,13,'#050f17','#060b0e',4);
  splash(-19,69,148,'#61f7ce14');
  num('1000',-22,71,78,'#96ffdb');num('g',142,72,53,'#96ffdb');
  for(const d of [-1,1]){
   circle(d*286,71,32,steel(71,64));circle(d*286,71,26,'#10161a');
   if(d===1)num('T',286,71,32,gold);
   else{orbit(-286,73,13,13,0,mint,3,-.88,4.03);line([-286,56,-286,72],mint,3)}
  }
  round(0,-28,496,49,14,metal,'#f7dd91',2);
  round(0,-61,862,48,21,steel(-61,48),'#e1b75b',2);
  oval(0,-84,427,32,'#514736');
  oval(0,-85,421,30,horiz(-420,420,'#b49662','#ffe7ae','#8c7040','#eccc96','#6a552f'));
  oval(0,-85,208,24,'#312411a3');
  oval(0,-100,117,18,'#776035');
  sphere(0,-298,207,t,0);
  path([-109,-107,-91,-81,91,-81,109,-107],metal);
  orbit(0,-107,109,9,0,gold,3,0,PI);
  glint(257+76*sin(1.5*t),-67,.55)
 })
}
function realGold(t){
 const q=t-12.85;
 if(t<17.1){
  dial(507,368,273,t,.45);
  scale(507,623,1,t);
  const k=E(q,.39,1.3);
  ringText('1 公斤黄金',1380,232,91);
  rule(1380,320,565);
  fade(k,()=>{
   txt('能拼成',1380,425,61,white,800);
   group(1398,603,1+.13*sin(k*PI),0,()=>txt('2 公斤？',0,0,133,red,870))
  });
  finish('那金店照着做，黄金能翻倍吗？')
 }else{
  const d=E(t,17.1,18.35)*(1-E(t,20.39,21.32));
  heading('真金球',91,65);
  dial(960,420,294,t,.38);
  for(let i=0;i<5;i++)group(960+(i-2)*237*d,419,246/396,0,()=>stamp(slices[i]));
  fade(E(t,17.2,18.34),()=>{
   line([240,673,240,697,1680,697,1680,673],gold,2);
   type('合起来，体积不变',960,753,45,gold)
  });
  finish('金子切得再碎，每一块都有体积。')
 }
}

function intro(t){
 if(t<4.34){
  heading('不许复制，不许拉伸',84,62);
  divide(t);
  finish(t<2.22?'一个实心球，能拼成两个吗？':'每个都要跟原球一样大。')
 }else if(t<8.59){
  const q=t-4.34;
  dial(960,425,346,t,.49);
  for(let j=0;j<3;j++)orbit(960,420,685,152+j*41,-.42+.27*j+.041*q,'#f6c97a52',2);
  for(let d of [-1,1]){
   const x=960+d*(677-58*E(q,0,4));
   sphere(x,420-202*d+sin(q)*17,111,t*d)
  }
  group(960,423,1.057-.057*E(q,0,1),0,()=>{
   box(-846,-115,1692,235,horiz(-846,846,'#070d1700','#070d17fa','#070d17fa','#070d17fa','#070d1700'));
   ringText('巴拿赫–塔斯基悖论',0,-10,125);
   rule(0,-119,989);
   txt('1924 年',0,-218,62,cream,750);
   type('一个实心球，拼出两个等大的实心球',0,153,49,cream)
  });
  finish('巴拿赫和塔斯基给出了证明。')
 }else{
  const q=t-8.59,k=E(q,1.56,3.09),p=E(q,2.82,3.45);
  heading('后来发现，五份就够了',85,64);
  for(let i=0;i<5;i++){
   const side=i<2?-1:1,x=mix(960+(i-2)*342,960+side*454,k),y=428+sin(PI*k)*(i%2?112:-112);
   fade(1-p,()=>{
    dial(x,y,151,t*.8,.35*(1-k));
    if(i<4)cloud(x,y,137+71*k,t+i,1100,i,4,colors[i]);
    else{dot(x,y,15,cream);glint(x,y,.79)}
   })
  }
  for(const d of [-1,1])fade(p,()=>{
   const x=960+d*454;
   dial(x,428,232,t*d,.72);sphere(x,428,208,t*d)
  });
  fade(p,()=>txt('＋',960,428,100,cream));
  type('每份只用一次',960,757,50,gold);
  finish('只要把这五份平移、旋转就行。',cream,64)
 }
}

// The same sampled points remain visible under the lens when a group is selected.
function inspect(t){
 const q=t-21.35,k=E(q,.06,1.13),selected=E(q,3.4,4.67);
 const y=432,x=mix(960,490,selected),r=271;
 heading(q<4.25?'数学家怎么分球？':'只看红色这一组',87,64);
 dial(x,y,r*1.11,t,.62);
 fade(1-k,()=>sphere(x,y,r,t));
 const phase=q*.65;
 fade(k,()=>{
  for(let i=0;i<4;i++)fade(i===0?1:1-.87*selected,()=>cloud(x,y,r,phase,1100,i,4,colors[i]));
  dot(x,y,8,cream)
 });
 if(selected){
  const u=x+85,v=y-34;
  fade(selected,()=>{
   const cx=1395,cy=426,zoom=3.5,R=254;
   line([u,v-R/zoom,cx,cy-R],'#efd59380',2);
   line([u,v+R/zoom,cx,cy+R],'#efd59380',2);
   circle(u,v,R/zoom,null,cream,4);
   circle(cx,cy,R,'#090d15');
   c.save();c.beginPath();c.arc(cx,cy,R,0,tau);c.clip();
   group(cx,cy,zoom,0,()=>{
    for(let i=0;i<4;i++)fade(i ? .13 : 1,()=>cloud(x-u,y-v,r,phase,1100,i,4,colors[i]))
   });
   c.restore();
   circle(cx,cy,R,null,foil(cy,2*R),9);circle(cx,cy,R+10,null,gold,2);
   glint(cx+R*cos(q),cy+R*sin(q),.7);
   type('同一份',cx,752,45,red)
  })
 }
 type('分组示意',x,786,34,'#b6c1cf');
 finish(q<4.25?'他们给球里无穷多个点分组。':'同一组的点，可以散在球的各处。')
}
function volume(t){
 const q=t-29.85,b=E(q,.24,1.32);
 heading('多出来的体积，从哪儿来？',91,62);
 dial(499,441,303,t,.54);
 cloud(499,441,274,t,1100,0,4,red);
 for(let j=-2;j<=2;j++){
  const u=((q*.44+4+j*.19)%1-.5)*508,w=Math.sqrt(274*274-u*u);
  line([499-w,441+u,499+w,441+u],'#ff897754',2.5)
 }
 const x=1353;
 if(t<34.1){
  txt('这一份的体积',x,256,66,cream,800);
  rule(x,339,555);
  group(x,492,1+.28*sin(b*PI),0,()=>txt('？',28,0,198,red,800));
  type('数学上叫“不可测”',x,689,49,gold);
  finish('其中有几份，连体积都没法定义。')
 }else{
  txt('我们想当然地以为',x,245,55,gold,740);
  rule(x,325,568);
  txt('每一份',x,449,84,cream,820);txt('都有体积',x,589,91,cream,850);
  const p=E(t,34.96,35.54);
  if(p)line([x-229,631,x-229+459*p,631-76*p],red,10);
  finish(t<36.26?'这五份的体积，没法相加。':'这样的分法，拿刀切不出来。')
 }
}
function summary(t){
 const k=E(t,38.35,39.56);
 ringText('巴拿赫–塔斯基悖论',960,92,78);
 rule(960,163,730);
 type('数学里的球',490,250,54,gold);
 type('手里的黄金',1430,250,54,gold);
 for(const d of [-1,1]){
  const x=490+d*(176+20*k);
  dial(x,476,156,t*d,.55);
  sphere(x,476,135,t*d)
 }
 txt('＋',490,479,64,white);
 line([960,252,960,645],'#d9b66a6a',2);
 scale(1430,599,.58,t);
 brand(768);
 finish(t<40.48?'数学里的球，能一变二。':'手里的金子，一克也不会多。',cream,72)
}

VK.film({dur:1278/30,theme:'flat',bloom:.09,grain:.033,meta:{title:'数学反常识 · 巴拿赫–塔斯基悖论'},
 draw(fr,t){
  c=fr.x;if(!background)init();
  stage(t);
  if(t<12.85)intro(t);
  else if(t<21.35)realGold(t);
  else if(t<29.85)inspect(t);
  else if(t<38.35)volume(t);
  else summary(t);
  for(const at of [1.4,4.34,8.59,11.78,12.85,17.10,21.35,25.6,29.85,34.10,38.35]){
   const v=E(t,at-.07,at)*(1-E(t,at,at+.22));
   if(v>0)fade(v*(at===17.1?.21:.12),()=>box(0,0,W,H,'#ffdc92'))
  }
 }});
window.paintCover=(canvas,w,h)=>{
 canvas.width=w;canvas.height=h;c=canvas.getContext('2d');
 if(!background)init();
 const tall=h>w;
 box(0,0,w,h,dark);
 group(w/2,h/2,Math.max(w/W,h/H),0,()=>stamp(background));
 if(tall){
  txt('夜航船 · 数学反常识',540,129,43,gold,700);
  rule(540,193,621);
  ringText('1 公斤',540,337,153);
  txt('变 2 公斤？',562,514,143,white,900);
  dial(540,907,319,10,.19);
  for(const d of [-1,1]){
   dial(540+d*250,909,212,d*14,.68);
   sphere(540+d*250,909,194,4*d)
  }
  txt('＋',540,909,73,white,800);
  txt('巴拿赫–塔斯基悖论',540,1290,61,gold,780)
 }else{
  group(w/2,h/2,Math.min(w/1580,h/1050),0,()=>{
   txt('夜航船 · 数学反常识',0,-424,44,gold,700);
   rule(-402,-425,267);rule(402,-425,267);
   for(const d of [-1,1]){
    dial(d*345,81,266,14*d,.81);sphere(d*345,81,234,d*3)
   }
   txt('＋',0,79,118,white,800);
   ringText('1 公斤黄金，变 2 公斤？',17,-297,110);
   txt('巴拿赫–塔斯基悖论',0,434,58,cream,780)
  })
 }
};
})();
