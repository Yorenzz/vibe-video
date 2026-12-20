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
function label(s,x,y,size=32){txt(s,x,y,size,gold,600)}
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
const colors=[red,gold,ice,mint]; // left, right, up, down
const cos=Math.cos, PI=Math.PI;
let background,bezel,ball,slices,particles;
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
 fade(a,()=>type('直径 10 厘米',x,y+56,44,cream))
}
function heading(s,y=97,h=58,f=gold){
 txt(s,960,y,h,f,800);rule(960,y+h*.8,Math.min(1250,h*s.length+90),'#c7a77586')
}
function brand(y){txt('夜航船 · 数学反常识',960,y,42,gold,650);rule(545,y,280);rule(1375,y,280)}
function arrow(x,y,id,s=1,col=colors[id]){
 group(x,y,s,[PI,0,-PI/2,PI/2][id],()=>{
  line([-22,0,22,0],col,7);line([3,-17,22,0,3,17],col,7)
 })
}

// Dots sample a continuous ball. They illustrate group membership, never a finite dissection.
function cloud(x,y,r,t,amount=2000,offset=0,step=1,single=null,shell=false){
 for(let j=0;j<amount;j++){
  const i=offset+j*step,[a,ang,b,d]=particles[i],v=ang+t*.535,z=a*sin(v),k=shell?1/Math.hypot(a,b):1;
  const s=(2.2+2.4*d+1.15*z)*Math.min(1.38,r/170);
  box(x+r*a*cos(v)*k,y+r*b*k,s,s,single||colors[i%4])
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
function five(t,question=false){
 const k=E(t,0,.86),p=E(t,1.48,2.03);
 for(let i=0;i<5;i++){
  const x=960+(i-2)*340*k,y=407+12*sin(2*t+i);
  const f=i===4?cream:colors[i];
  dial(x,y,151,t*(i%2?1:-1),i===4?.48:.32);
  if(i<4)cloud(x,y,139,t+i,1000,i,4,f);
  else{
   dot(x,y,9+8*p,white);
   orbit(x,y,53*p+3,53*p+3,.1,gold,2);glint(x,y,.36+.23*p)
  }
  fade(E(k,.8,1),()=>{
   if(!question)type(i===4?'球心':('点集 '+(i+1)),x,650,45,f);
   else type(i===4?'体积为零':'？',x,650,i===4?41:76,i===4?white:red)
  })
 }
}
function opening(t){
 if(t<4.34){
  heading(t<2.25?'一个实心球，拼出两个？':'不许复制    ·    不许拉伸',83,57);
  divide(t);
  finish(t<2.25?'两个都跟原球一样大。':'只准平移和旋转，每份只能用一次。')
 }else if(t<8.59){
  heading('最少五份',88,66);
  five(t-4.34);type('一种分法的点集示意',960,766,32,'#b8bfcc');
  finish(t<6.17?'有一种分法，第五份小得离谱。':'它只有球心这一个点。')
 }else if(t<12.85){
  const d=E(t,8.59,9.62)*(1-E(t,11.83,12.81)),r=267;
  heading('换成一颗真金球',91,59);
  dial(960,436,312,t,.29);
  for(let i=0;i<5;i++)group(960+(i-2)*222*d,437+(2-i)*19*d,r/396,0,()=>stamp(slices[i]));
  fade(E(t,9,9.64),()=>type('切开前后，黄金总量不变',960,768,44,gold));
  finish(t<10.72?'切成五块，金子就能翻倍？':'那数学家是怎么分的？')
 }else if(t<17.1){
  const a=E(t,12.85,14.38);
  dial(960,429,317,t,.47);
  fade(1-E(t,12.85,13.71),()=>sphere(960,429,267,t));
  for(let i=0;i<4;i++){
   const k=a*(1-E(t,15.76,17.07)),x=960+(i-1.5)*359*k;
   fade(a,()=>cloud(x,421,267-115*k,t,1100,i,4,colors[i]))
  }
  heading('按点分组',78,59);
  finish(t<14.98?'他们给球里无穷多个点分组。':'同一组的点，能散布在球的各处。')
 }else{
  const a=t-17.1;
  dial(960,428,373,t,.4);
  for(let j=0;j<4;j++)orbit(960,418,646,146+j*25,-.26+j*.15+t*.014,'#f8c67f49');
  for(let d of [-1,1]){const x=960+d*(649-58*E(a,0,3.4));sphere(x,433-176*d+sin(t)*19,87,t*d)}
  group(960,420,1.065-.065*E(a,0,1.23),0,()=>{
   box(-834,-118,1668,236,horiz(-834,834,'#070d1700','#070d17f2','#070d17f5','#070d17f2','#070d1700'));
   ringText('巴拿赫–塔斯基悖论',0,-14,125);
   txt('BANACH   ·   TARSKI      /      1924',0,121,37,gold,600,'VK Latin');
   rule(0,-129,957)
  });
  finish('一组点转一下，凭什么能填满好几组的位置？',cream,63)
 }
}

// Each command is +/- arccos(1/3) about one of two perpendicular axes.
// Starting on the camera axis is only for drawing the first turn, not a free orbit.
const theta=Math.acos(1/3),dirs=[[-1,0],[1,0],[0,-1],[0,1]],names=['左','右','上','下'];
function tracking(t){
 const x=544,y=439,r=266,q=t-21.35;
 const point=(j,a)=>[x+r*dirs[j][0]*sin(a),y+r*dirs[j][1]*sin(a)];
 dial(x,y,r*1.13,t,.72);
 fade(.4,()=>sphere(x,y,r,t,0));
 cloud(x,y,r,t,1200,0,1,'#ffe7b464',true);
 for(let i=-3;i<=3;i++){
  const d=i*62,w=Math.sqrt(r*r-d*d);
  orbit(x,y+d,w,7,0,'#ffe2a447',1.7);orbit(x+d,y,7,w,0,'#ffe2a447',1.7)
 }
 for(let i=0;i<4;i++){
  const [dx,dy]=dirs[i],k=E(q,.29+i*.39,1.39+i*.39);
  const end=point(i,theta*k);
  fade(.56,()=>line([x,y,x+dx*346,y+dy*346],colors[i],2));
  fade(k,()=>{
   arrow(x+dx*336,y+dy*336,i,1.23);
   if(t<25.6){line([x,y,...end],colors[i],6);dot(...end,11,colors[i])}
  })
 }
 const pos=t<25.6?0:E(t,25.6,26.75)-E(t,27.06,28.27);
 const p=point(0,theta*pos);
 if(t>=25.6)line([x,y,...p],red,6);
 dot(...p,18,gold);glint(...p,.85);
 if(t<25.6){
  txt('两根轴，四种转法',1358,203,71,cream,820);
  rule(1358,276,668);
  for(let i=0;i<4;i++){
   const a=E(q,.2+i*.39,.8+i*.39),xx=1187+i%2*339,yy=404+Math.floor(i/2)*134;
   fade(a,()=>{arrow(xx-80,yy,i,1.42);type('向'+names[i]+'转',xx+54,yy,52,colors[i])})
  }
  type('每次约转 70.53°',1358,701,44,gold);
  finish(q<1.88?'盯住球面上这颗金点。':'选好两根轴，每根轴都能正转、反转。')
 }else{
  txt('原路返回',1358,203,77,cream,850);rule(1358,281,463);
  const a=E(t,27.04,27.6),b=E(t,28.04,28.48);
  arrow(1211,456,0,3.45);fade(a,()=>arrow(1505,456,1,3.45));
  line([1062,570,1062+592*b,332],white,6*b+.01);
  fade(b,()=>type('两步抵消',1358,657,60,gold));
  finish(t<27.73?'先左转，再右转，回到了起点。':'删掉折返，看看它还能去哪儿。')
 }
}

// Edges add a letter on the left in group notation. In chronological order,
// the four main branches therefore classify words by their LAST step.
const posOf=(id,x,y,l)=>[x+l*dirs[id][0],y+l*dirs[id][1]];
const len=170,ratio=.445;
function branch(x,y,id,l,depth,f,progress){
 if(depth===5||progress<=0)return;
 const k=E(progress,0,.92),[ex,ey]=posOf(id,x,y,l*k);
 line([x,y,ex,ey],f,[8,5.4,3.4,2.4,1.85][depth]);
 if(k>.8)for(let j=0;j<4;j++)if(j!==(id^1))branch(ex,ey,j,l*ratio,depth+1,f,progress-.71);
 circle(ex,ey,[14,9,5.6,3.4,1.9][depth]*k,f);
 if(!depth)circle(ex,ey,6*k,dark)
}
function tree(x,y,s,cols,root,grow=6,badge=true){
 group(x,y,s,0,()=>{
  for(let j=0;j<4;j++)if(cols[j]){
   const f=cols[j];branch(0,0,j,len,0,f,grow);
   if(badge&&grow>.85){
    const p=posOf(j,0,0,len);
    circle(...p,33,dark,f,2.6);arrow(...p,j,.94,f)
   }
  }
  if(root)dot(0,0,15,root);
  else circle(0,0,13,dark,'#917e66',2)
 })
}
// Map all visible target nodes to their exact sources on the inverse branch.
// The extra level comes from the infinite continuation outside the drawn tree.
function unwind(x,y,s,inv,k){
 const [a,b]=posOf(inv,0,0,len),f=colors[inv];
 group(x,y,s,0,()=>{
  const walk=(u,v,j,l,d)=>{
   const ox=a+ratio*u,oy=b+ratio*v,xx=mix(ox,u,k),yy=mix(oy,v,k);
   if(d<4)for(let h=0;h<4;h++)if(h!==(j^1)){
    const [cx,cy]=posOf(h,u,v,l);
    line([xx,yy,mix(a+ratio*cx,cx,k),mix(b+ratio*cy,cy,k)],f,[8,5.4,3.4,2.4][d]);
    walk(cx,cy,h,l*ratio,d+1)
   }
   circle(xx,yy,[16,14,9,5.6,3.4][d]*mix(.6,1,k),f);
   if(d<2)circle(xx,yy,5,white)
  };
  walk(0,0,inv,len,0)
 })
}

function board(t){
 const x=531,y=443,s=1.042,z=1371,dust='#394657',quiet=[dust,dust,dust,dust];
 if(t>=51.11){
  const k=E(t,51.55,53.13);
  for(const d of [-1,1])dial(960+d*441,445,323,t*d,.23);
  tree(519,445,1,[red,gold,red,red],red);
  tree(1401,445,1,quiet,null);
  if(k<.97)tree(1401,445,1,[null,null,null,mint],null);
  unwind(1401,445,1,2,k);
  if(k>.8)fade(E(k,.8,1),()=>tree(1401,445,1,[ice,ice,ice,mint],ice));
  txt('左、右两组',519,78,51,gold);txt('上、下两组',1401,78,51,ice);
  type('分支示意 · 原起点另行安置',960,763,34,'#b8c2d0');
  finish('剩下的上、下两组，又能拼出一整棵。');
  return
 }
 dial(x,y,353,t,.27);
 const b=E(t,34.1,34.6),u=E(t,42.61,44.1),a=E(t,47.05,47.85);
 tree(x,y,s,quiet,null,Math.max(.12,(t-29.78)*2.8));
 if(t<34.7){
  fade(1-b,()=>tree(x,y,s,colors,cream,(t-29.75)*2.7));
  txt('球面上的路线树',z,164,68,cream,800);
  type('先避开特殊点',z,314,36,'#b8c2d0');
  rule(z,230,608);
  for(let i=0;i<4;i++){
   const xx=z-267+178*i;
   arrow(xx,413,i,1.56);type(names[i]+'转',xx,529,46,colors[i]);
   fade(E(t,30.4+i*.23,31.05+i*.23),()=>line([xx-52,592,xx+52,592],colors[i],4))
  }
  type('路线可以无限延伸',z,703,48,gold);
  finish(t<32.25?'不走回头路，每条路线都到一个新点。':'按最后一步，把这些点分成四组。')
 }else if(t<42.61){
  tree(x,y,s,[red,null,null,null],null);
  const k=E(t,38.35,39.13),p=E(t,39.36,40.08),q=E(t,40.14,40.85);
  txt(t<38.35?'最后一步都向左':'一起向右转一次',z,133,63,cream,800);
  rule(z,203,620);
  const rows=[-1,0,2,3];
  rows.forEach((id,j)=>{
   const yy=301+j*133;
   fade(E(t,34.32+j*.26,34.76+j*.26),()=>{
    if(id<0)type('起点',z-266,yy,37,cream);else arrow(z-266,yy,id,1.25);
    arrow(z-135,yy,0,1.27);
    fade(k,()=>arrow(z-13,yy,1,1.27));
    if(p)line([z-180,yy+31,z-180+p*212,yy+31-p*62],white,4);
    fade(q,()=>{
     num('=',z+117,yy,49,cream);
     if(id<0)type('起点',z+263,yy,42);else arrow(z+263,yy,id,1.4)
    });
    if(j<3)box(z-329,yy+63,658,1,'#ecdebc42')
   })
  });
  if(t<38.35){
   for(let i=0;i<4;i++){
    const id=rows[i],m=E(t,34.7+i*.45,35.25+i*.45);
    const pt=id<0?[0,0]:posOf(id,0,0,len);
    dot(x+s*mix(pt[0],-len+pt[0]*ratio,m),y+s*mix(pt[1],pt[1]*ratio,m),9,cream)
   }
  }
  finish(t<38.35?'看红色这组，路线再长，都以左转收尾。':'整组向右一转，最后那步就抵消了。')
 }else{
  unwind(x,y,s,0,u);
  fade(a,()=>tree(x,y,s,[red,gold,red,red],red));
  if(t<46.86){
   txt('一步退回哪里？',z,208,60,cream,800);rule(z,284,582);
   for(const [i,v] of [-1,0,2,3].entries()){
    const xx=z-258+172*i;
    if(v<0)type('起点',xx,419,47,white);else arrow(xx,419,v,1.47,red);
    line([xx-54,489,xx+54,489],red,3)
   }
   type('只有右转结尾，接左转会抵消',z,655,47,gold);
   finish('这一下，起点和左、上、下三支全填满了。',cream,60)
  }else{
   txt('右转组原地不动',z,212,71,cream,800);rule(z,295,504);
   fade(a,()=>{
    arrow(z-172,453,0,2.5);txt('＋',z,453,64,white);arrow(z+172,453,1,2.5);
    type('一整棵路线树',z,649,57,gold)
   });
   finish('补上没动的右转组，一整棵树就齐了。')
  }
 }
}

function backToBall(t){
 if(t<61.21){
  const q=t-55.36,k=E(q,.7,2.2);
  const x=518,y=418;
  dial(x,y,347,t);
  fade(.28,()=>sphere(x,y,300,t));
  cloud(x,y,298,t,2420,0,1,null,true);
  for(let i=0;i<4;i++){
   const px=x+202*cos(q*.41+i*PI/2),py=y+169*sin(q*.41+i*PI/2);
   const xx=1242+(i%2)*326,yy=300+Math.floor(i/2)*282;
   dot(px,py,13,colors[i]);
   fade(k,()=>{
    tree(xx,yy,.396,Array(4).fill(colors[i]),null,1+q*2,false);
    dot(xx,yy,7+9*E(q,2.88+i*.32,3.69+i*.32),white)
   })
  }
  txt(q<2.66?'球面上还有别的点':'选择公理',1405,95,61,gold,800);
  rule(1405,148,498);
  type(q<2.66?'一棵树对应一条轨道':'每条轨道，选一个起点',1405,762,41,cream);
  finish(q<2.66?'能互相转到的点，归到同一棵树。':'用选择公理，给每棵树挑一个起点。')
 }else if(t<64.92){
  const k=E(t,61.21,63.46);
  dial(528,428,343,t);
  for(let i=0;i<6;i++){
   const r=302-48*i*k;
   circle(528,428,r,null,i?'#ffca6eae':gold,2);
   cloud(528,428,r,t,420,420*i,1,null,true)
  }
  dot(528,428,11,white);
  txt('从球面到实心球',1362,209,67,cream,800);rule(1362,290,583);
  type('沿半径向内延伸',1362,415,53,gold);
  type('起点、特殊点和球心',1362,578,44,white);
  type('还需单独处理',1362,652,44,white);
  finish('每一层球面，都能这样分组。')
 }else if(t<68.12){
  heading('巴拿赫–塔斯基悖论',84,59);
  divide(t-64.92);
  finish(t<66.66?'一个实心球，拼出两个。':'可多出来的体积，哪儿来的？',white,67)
 }else if(t<72.37){
  heading('不可测点集',90,64,red);
  five(t-68.12,true);
  type('无法定义体积 ≠ 体积为零',960,767,36,cream);
  finish(t<70.37?'有些点集，根本没法定义通常的体积。':'所以没法把五份的体积加起来。')
 }else if(t<76.62){
  const d=1-E(t,72.56,74.22);
  dial(531,427,303,t);
  for(let i=0;i<5;i++)group(531+(i-2)*119*d,427+(2-i)*24*d,225/396,0,()=>stamp(slices[i]));
  glint(383,265,(1-d)*1.4);
  txt('真金球',1353,238,89,foil(238,90),850);
  rule(1353,325,456);
  type('每块都有体积',1353,466,60,cream);
  type('怎么拼，金子都不会多',1353,610,51,gold);
  finish('这样的点集，拿刀可切不出来。')
 }else{
  dial(960,425,351,t,.32);
  circle(960,410,243,'#cd8b222a',gold,5);
  for(let i=0;i<27;i++){
   const y=i*17-221,r=Math.sqrt(235*235-y*y);line([960-r,410+y,960+r,410+y],'#f0bb5b53',2)
  }
  glint(960+243*cos(t),410+243*sin(t));
  txt('平面圆盘',960,410,89,cream,850);
  brand(755);
  finish('换成圆盘，也能一变二吗？',gold)
 }
}
VK.film({dur:2364/30,theme:'flat',bloom:.09,grain:.033,meta:{title:'数学反常识 · 巴拿赫–塔斯基悖论'},
 draw(fr,t){
  c=fr.x;if(!background)init();
  stage(t);
  if(t<21.35)opening(t);
  else if(t<29.85)tracking(t);
  else if(t<55.36)board(t);
  else backToBall(t);
  for(const at of [1.4,4.34,8.59,12.85,17.1,21.35,29.85,42.61,51.11,55.36,64.92,68.12,72.37,76.62]){
   const v=E(t,at-.074,at)*(1-E(t,at,at+.21));
   if(v>0)fade(v*(at===17.1?.28:.12),()=>box(0,0,W,H,'#ffdc92'))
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
  ringText('一个球',540,337,160);
  txt('拼出两个？',562,514,152,white,900);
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
   ringText('一个球，拼出两个？',17,-297,126);
   txt('巴拿赫–塔斯基悖论',0,434,58,cream,780)
  })
 }
};
})();
