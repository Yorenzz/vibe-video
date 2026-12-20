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
const red='#ff6758',ice='#81ebff',mint='#68ebba',dark='#080a0f';
const colors=[ice,gold,mint,'#a9a3ff'];
const cos=Math.cos, PI=Math.PI;
let background,bezel,particles,world;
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
  box(-960,-540,W,H,grad(c.createRadialGradient(-60,-110,35,0,-40,1120),'#132039','#081326','#030919','#01030a'));
  for(let i=0;i<2140;i++){
   const x=rand()*W-960,y=rand()*H-540;
   if(i%77===0)star(x,y,rand()*5+2,'#e6faffac');
   else circle(x,y,rand()*1.47,rand()<.4?'#fff4cb59':'#9bc3ee44')
  }
  for(const d of [-1,1]){
   const x=960*d;
   for(let i=0;i<96;i++)box(x-d*(i%8===0?49:32),-482+i*9,d*(i%8===0?25:8),1.7,'#e3bd7650')
  }
 });
 bezel=cache(780,780,makeDial);world=planetMaterial();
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


// Inverse orthographic projection, with a rotating longitude texture and fixed lighting.
// The cloud field is periodic around the rotation axis. No photographic assets are used.
function planetMaterial(){
 const N=748,R=370,T=1536;
 const tex=new Uint8Array(N*T),hash=new Float32Array(256*256);
 for(let i=0;i<hash.length;i++)hash[i]=rand();
 const f=(x,y,p)=>{
  let i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j;
  u=u*u*(3-2*u);v=v*v*(3-2*v);
  const a=i&(p-1),b=(i+1)&(p-1),c0=256*(j&255),c1=256*((j+1)&255);
  return mix(mix(hash[a+c0],hash[b+c0],u),mix(hash[a+c1],hash[b+c1],u),v)
 };
 for(let j=0;j<N;j++)for(let i=0;i<T;i++){
  const h=(j-N/2)/R,x=i/T,y=.48+h*.39;
  const u=x+.083*f(x*8,y*8,8)+.018*f(x*16,y*22,16)+.12*h*h;
  const v=y+.074*f(x*8+1,y*11,8)+.021*f(x*32,y*35,32)+.03*sin(u*tau*5);
  let b=0;
  for(let d=4;d<=256;d*=2)b+=(f(u*d,v*d*1.74,d)-.5)*Math.pow(4/d,.59);
  const wisps=Math.exp(-Math.abs(b-.08)*13)*.43;
  const texture=.42+b*.94+wisps+.06*(rand()-.5);
  tex[j*T+i]=Math.min(255,Math.max(0,texture*255))
 }
 const n=N*N,idx=new Int32Array(n),light=new Float32Array(n),rim=new Float32Array(n),face=new Float32Array(n),spec=new Float32Array(n);
 const el=document.createElement('canvas');el.width=N;el.height=N;
 const gr=el.getContext('2d'),img=gr.createImageData(N,N),out=img.data;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const x=(i+.5-N*.5)/R,y=(j+.5-N*.5)/R,r=x*x+y*y,k=j*N+i;
  if(r>=1)continue;
  const z=Math.sqrt(1-r),L=Math.max(0,-.69*x-.54*y+.456*z);
  idx[k]=j*T+Math.floor(T*(.5+Math.atan2(x,z)/tau));
  light[k]=L;rim[k]=Math.pow(1-z,3.65)*(1.4+.62*L);
  face[k]=Math.exp(-((x+.46)**2+(y+.38)**2)*4);
  spec[k]=Math.exp(-((x+.458)**2+(y+.37)**2)*56);
  out[k*4+3]=Math.min(255,(1-r)*57000)
 }
 let last=-1;
 return angle=>{
  const off=(Math.floor(angle*T/tau)%T+T)%T;
  if(last===off)return el;
  last=off;
  for(let k=0;k<n;k++){
   const s=idx[k];
   if(!s)continue;
   const z=s+off-((s%T+off>=T)?T:0);
   const m=tex[z]/255,l=light[k],g=rim[k],w=face[k],e=spec[k],ice=m*m*l;
   const a=k*4;
   out[a]=2+14*l+58*ice+87*g+24*w+85*e+m*6;
   out[a+1]=11+56*l+119*ice+209*g+58*w+52*e+m*18;
   out[a+2]=34+110*l+114*ice+365*g+57*w+41*e+m*37
  }
  gr.putImageData(img,0,0);return el
 }
}
function planet(x,y,r,t,tilt=-.27){
 group(x,y,r/370,tilt,()=>{
  splash(0,0,510,'#236bdf65');
  const g=c.createRadialGradient(0,0,354,0,0,420);
  g.addColorStop(0,'#a7fbff');g.addColorStop(.2,'#66dbffac');g.addColorStop(.43,'#4baeff44');g.addColorStop(1,'#087fff00');
  circle(0,0,420,g);
  stamp(world(t*.245));
  circle(0,0,370,null,'#a9e9ffce',2.6);
  orbit(0,0,370,370,0,'#eaffff',4,3.29,4.75);
  const a=-2.25+.27*sin(t*.32);
  group(371*cos(a),371*sin(a),1,a+PI/2,()=>{
   splash(0,0,115,'#a5edffba');oval(0,0,102,2,'#d6ffffa9');star(0,0,20,'#deffff')
  })
 })
}
function jewel(x,y,r,hue,number){
 splash(x,y,r*2.2,hue+'62');
 circle(x,y,r,grad(c.createRadialGradient(x-r*.34,y-r*.4,.1,x,y,Math.max(r,.5)),'#fffce9',hue,hue,'#173453'),'#fff8d4',1.8);
 if(number!==undefined)num(String(number),x,y+1,r*1.12,'#06152b')
}
function meter(x,y,r){
 line([x-r,y-39,x-r,y+12,x-r,y,x+r,y,x+r,y+12,x+r,y-39],gold,2.6);
 for(const d of [-1,1])path([x+r*d,y,x+d*(r-20),y-8,x+d*(r-20),y+8],gold);
 type('与原球等大',x,y+54,43,white)
}

// The opening and the result use precisely the same radius. The coloured
// transition illustrates the division into five sets, one of them a singleton.
function assemble(t,q){
 const r=229,y=414,a=E(q,.01,.99),b=E(q,1.26,2.93),p=E(q,2.64,3.36);
 if(a<1)fade(1-E(q,.21,.86),()=>{
  dial(960,y,251,t,.76);planet(960,y,r,t)
 });
 for(const d of [-1,1]){
  const x=960+d*459;
  fade(.2+.55*E(q,2,3),()=>dial(x,y,r*1.09,t*d,1));
  fade(p,()=>planet(x,y,r,t));
  fade(E(q,3.04,3.58),()=>meter(x,704,r))
 }
 if(q<3.4)fade(E(q,.03,.44)*(1-p),()=>{
  for(let i=0;i<4;i++){
   const s=i<2?-1:1,idx=i<2?i:i+1;
   const x=mix(960+(idx-2)*a*348,960+459*s,b);
   const yy=y+sin(PI*b)*(i%2?136:-136);
   cloud(x,yy,r-89*(a-b),t+i,1100,i,4,colors[i]);
   if(a-b>.02)fade(a-b,()=>circle(x,yy,149,null,colors[i]+'85',2))
  }
  const cx=960+459*b;
  dot(cx,y,18,cream);glint(cx,y,.71);
  if(a-b>.02)fade(a-b,()=>circle(cx,y,69,null,gold,2))
 });
 if(q>2.91)fade(E(q,2.91,3.4),()=>txt('＋',960,416,108,white));
}
function intro(t){
 if(t<8.59){
  heading(t<4.34?'一个球，拼出两个？':'不许复制，也不许拉伸',79,62);
  assemble(t,t);
  if(t<2.15)finish('把一个实心球分成五份。');
  else if(t<4.34)finish('竟能拼出两个，和原球一样大。');
  else finish('每份只用一次，只许平移和旋转。')
 }else{
  const q=t-8.59;
  dial(960,420,348,t,.43);
  for(let i=0;i<4;i++)orbit(960,406,718,142+18*i,-.38+.11*i+.043*q,'#b2ddff4a',2);
  for(const d of [-1,1]){
   const a=d*(658-51*E(q,0,4));
   planet(960+a,421-d*(185+29*sin(q*.86)),101,t)
  }
  group(960,418,1.057-.057*E(q,0,1.12),0,()=>{
   box(-824,-118,1648,240,horiz(-824,824,'#070d1700','#070d17fc','#070d17fa','#070d17fc','#070d1700'));
   ringText('巴拿赫–塔斯基悖论',0,-12,127);
   rule(0,-129,938);
   txt('1924 年',0,-200,59,cream,740);
   txt('BANACH    ·    TARSKI',0,136,43,ice,600,'VK Latin')
  });
  finish('多出来的那个球，从哪儿来的？')
 }
}
// Pi is irrational, so successive 1-radian turns about the view axis
// never bring this point back. A finite prefix is shown on both diagrams.
const pointAt=n=>[504+219*sin(n),427-219*cos(n)];
function hole(x,y,r,t){
 const q=.5+.5*sin(t*4.2);
 splash(x,y,68,red+'7b');circle(x,y,r+8+q*10,null,'#ff71558c',2.7);
 circle(x,y,r,dark,red,5)
}
function ellipsis(x,y,t,col=cream){
 for(let j=-1;j<2;j++)circle(x+j*21,y,5.4+sin(t*5-j)*1.54,col)
}
function shift(t,recap=false){
 const q=t-12.85,move=E(t,22.49,24.18),lift=E(q,.21,1.46),mark=E(t,14.85,15.42);
 const count=t<15.03?0:t<18.8?(t-15.03)*5/3.77:5+2.28*(Math.min(t,21.6)-18.8);
 const m=mark*(1-E(t,18.85,20.13)*.4);
 const pos=pointAt(0),x=504,y=427;
 dial(x,y,332,t,.58);
 planet(x,y,295,12.85);
 fade(.19+.15*mark,()=>circle(x,y,292,'#01081b'));
 if(!recap&&lift<1){
  const xx=mix(pos[0],926,lift),yy=pos[1]-83*sin(lift*PI)+52*lift;
  fade(1-E(lift,.69,1),()=>{jewel(xx,yy,22+16*lift,gold);glint(xx,yy,1.2)})
 }
 if(mark){
  fade(m,()=>orbit(x,y,219,219,0,'#fff1b175',2));
  const first=-PI/2-move;
  fade(.71*m,()=>orbit(x,y,219,219,0,'#fae3a2',3,first,first+Math.min(count,tau)));
  if(count%1>.025&&t<21.6)dot(...pointAt(count),7,white)
 }
 if(move<.94)hole(...pos,24,t);
 for(let j=Math.floor(count);j>=1;j--){
  const h=j<=5?25:9;
  jewel(...pointAt(j-move),h,j===1?gold:ice,j<=5?j:undefined)
 }
 if(move>.89)fade(E(move,.89,1),()=>circle(...pos,33,null,gold,2));
 const cx=1375,sy=447,start=1045,spacing=126;
 if(t<15.03){
  txt('拿走一个点',cx,328,82,white,840);
  rule(cx,413,526);
  type('这个空位，怎么补？',cx,527,56,red);
  finish('先从球面上拿走一个点。');return
 }
 const headline=recap?'空位补上了':t<18.8?'每次转同样的角度':t<21.35?'永远不会重合':move<.94?'一起退一步':'空位补上了';
 txt(headline,cx,179,65,cream,810);rule(cx,242,597);
 type('按标记顺序排开',cx,328,40,'#bcd2e3');
 line([start,sy,start+spacing*5.12,sy],'#a5c8df93',3);
 for(let i=0;i<=5;i++)circle(start+spacing*i,sy,33,'#0d1726','#b9def89e',2);
 if(move<.94)hole(start,sy,32,t);
 const end=Math.min(6,Math.floor(count));
 for(let j=1;j<=end;j++){
  const v=j-move;if(v>5.61)continue;
  fade(1-E(v,5.03,5.61),()=>jewel(start+v*spacing,sy,33,j===1?gold:ice,j))
 }
 ellipsis(1770,sy,t);
 if(t<21.35){
  type('空位',start,sy+89,36,red);
  if(t<18.8)type('每次转动，标一个点',cx,666,50,gold);
  else type('走过一圈，仍有新位置',cx,666,46,gold)
 }else{
  for(let j=1;j<5;j++){
   const u=start+j*spacing-12,yy=sy+81;
   line([u,yy,u-95,yy],gold,3.5);path([u-100,yy,u-80,yy-10,u-80,yy+10],gold)
  }
  type('1 号补空位，2 号补 1 号',cx,659,46,gold)
 }
 finish(recap?'每个位置，都有下一个点来补。':t<18.8?'从空位出发，给这些点依次编号。':t<21.35?'角度选得巧，永远不会踩到旧点。':'让所有标记点一起往回转一步。')
}

// Forward camera travel along the numbered queue, then a luminous lemniscate.
function chase(t){
 const q=t-25.6;
 if(q<4.25){
  const d=q*1.14+q*q*.97+q*q*q*.36;
  const view=u=>{
   const z=1+.158*u;
   return [1514-1380/z+104*sin(.206*u),378+138*sin(.214*u+.41),84/z]
  };
  heading('队伍的尽头在哪儿？',86,64);
  for(let i=0;i<67;i++){
   const a=i*2.4,v=(q*.7+i*.734)%1;
   const px=1425+cos(a)*v*v*1540,py=438+sin(a)*v*v*560;
   line([px,py,px-46*v*cos(a),py-17*v*sin(a)],'#b0eaff34',1.4)
  }
  for(let i=149;i>=-1;i--){
   const u=i-d%1,j=i+Math.floor(d)+5;
   const [x,y,r]=view(u),[nx,ny]=view(u+1);
   if(j<1)continue;
   fade(Math.max(.1,1-i/150),()=>{
    line([x,y,nx,ny],i%4===0?gold:'#82d9fa80',3);
    if(u>8)circle(x,y,Math.max(2,r*.41),i%3===0?gold:ice);
    else{
     const h=r*(1-.045*u);
     jewel(x,y,h,j%5===0?gold:ice);
     num(String(j),x,y+2,Math.min(h*1.02,h*2.16/String(j).length),'#031022')
    }
   })
  }
  finish('可最后一个点留下的空位，谁来补？')
 }else{
  const v=t-29.85;
  for(let j=0;j<3;j++){
   const pts=[];
   for(let i=0;i<=240;i++){
    const a=i*tau/240;
    pts.push(960+545*sin(a),415+(227+13*j)*sin(a*2))
   }
   line(pts,['#62abff46','#93defeaa','#ffedbe43'][j],j===1?7:3)
  }
  for(let i=0;i<1780;i++){
   const a=i*2.399963+v*.72,p=particles[i],z=cos(a),w=26+31*z*z;
   const x=960+545*sin(a)+p[0]*cos(p[1])*w,y=415+240*sin(a*2)+p[2]*w;
   const col=z<0?ice:gold;
   if(i%93===0)dot(x,y,6,col);else circle(x,y,1.4+2*p[3]+.74*z,col)
  }
  glint(960+545*sin(v*2),415+240*sin(v*4),1.55);
  finish('根本就没有最后一个点。',gold,79)
 }
}
// Actual spherical paths of two perpendicular rotations, sampled to a few levels.
// Their branching illustrates the orbit structure, not the complete decomposition.
function routes(t){
 const q=t-35.9,x=546,y=424,r=302;
 planet(x,y,r,12.85);
 circle(x,y,r,'#0106127b');
 const spin=.23+.11*q;
 function project(a,b,d){
  const u=a*cos(spin)-d*sin(spin),v=a*sin(spin)+d*cos(spin);
  return [x+r*(u*.96+b*.28),y+r*(b*.96-u*.28),v]
 }
 function turn(p,h,a){
  const [u,v,w]=p,ca=cos(a),sa=sin(a);
  return h<2?[u*ca+w*sa,v,w*ca-u*sa]:[u,v*ca+w*sa,w*ca-v*sa]
 }
 const start=[.37,-.27,Math.sqrt(1-.37**2-.27**2)];
 for(let j=0;j<2;j++){
  const ax=j?[1,0,0]:[0,1,0],p=project(...ax),dx=(p[0]-x)*1.29,dy=(p[1]-y)*1.29;
  fade(.74*E(q,j*.55,j*.55+.62),()=>{
   line([x-dx,y-dy,x+dx,y+dy],j?gold:ice,3);
   dot(x+dx,y+dy,7,j?gold:ice)
  })
 }
 function step(p,last,level){
  const prog=E(q,.13+level*.89,1.32+level*.89);
  if(level===4||prog===0)return;
  for(let h=0;h<4;h++){
   if(h===(last^1))continue;
   const col=level===0?(h<2?ice:gold):colors[h];
   const angle=(h%2?-1:1)*Math.acos(1/3)*prog;
   let prev=project(...p);
   const n=level<2?24:12;
   for(let i=1;i<=n;i++){
    const cur=project(...turn(p,h,angle*i/n));
    if(cur[2]>0&&prev[2]>0)line([prev[0],prev[1],cur[0],cur[1]],col+['ee','b0','88','63'][level],[6,4,2.7,1.75][level]);
    prev=cur
   }
   const end=turn(p,h,angle);
   if(prog>.74)step(end,h,level+1);
   if(prev[2]>0)dot(prev[0],prev[1],12-level*2.5,col)
  }
 }
 step(start,8,0);
 const [px,py]=project(...start);dot(px,py,15,gold);glint(px,py,.86);
 const k=E(q,1.35,2.32);
 txt('一条无限的队伍',1367,231,68,white,800);
 rule(1367,312,540);
 fade(k,()=>{
  for(let i=-1;i<=1;i++)line([1367,361,1367+i*142,458],gold,4);
  for(let i=-1;i<=1;i++)dot(1367+i*142,458,10,ice);
  ringText('无数条岔路',1367,606,85)
 });
 finish(q<2.2?'再选两根合适的转轴。':'换着轴转，路线就能不断分叉。',cream,64)
}
function resolution(t){
 if(t<44.73){
  heading('按分支分组，再旋转补位',86,57);
  assemble(t,1.13+(t-40.48)*.79);
  finish('两份拼出一个球，另三份再拼一个。',cream,64)
 }else if(t<48.98){
  const q=t-44.73,k=E(q,.06,1);
  dial(506,429,323,t,.48);
  for(let j=0;j<4;j++)fade(j===0?1:1-.91*k,()=>cloud(506,429,282,t*.7,1100,j,4,colors[j]));
  dot(506,429,6,cream);
  txt('多出来的体积呢？',1369,232,66,white,800);rule(1369,317,630);
  fade(k,()=>{
   ringText('不可测',1369,480,116);
   type('无法定义体积 ≠ 体积为零',1369,664,44,cream)
  });
  finish(q<2.17?'有些点集，没法定义体积。':'所以没法把各份的体积相加。')
 }else{
  ringText('巴拿赫–塔斯基悖论',960,111,79);
  rule(960,191,713);
  brand(761);
  const melt=E(t,55.17,55.91);
  if(melt<1)fade(1-melt,()=>pairing(t));
  if(t>55.17)returnToSpheres(t);
  finish('');
  const old=1-E(t,55.12,55.64);
  if(old>0)fade(old,()=>sub(t<51.25?'有限的队伍，少一个就少一个。':'无限的队伍，少一个仍能和原来一一对应。',cream,62));
  const caption=E(t,56.05,56.74)*(1-E(t,60.07,60.78));
  if(caption>0)fade(caption,()=>sub('两个球里的每一个点，都来自最初那个球。',cream,64))
 }
}
const queueX=i=>561+186*i;
function pairing(t){
 const m=E(t,51.19,51.99),s=E(t,52.14,53.48);
 type(t<51.25?'有限的队伍':'无限的队伍',960,274,49,ice);
 const top=410,bot=610;
 for(let j=0;j<5;j++){
  const x=queueX(j);
  jewel(x,top,39,ice,j);
  if(j===0&&s<.9)hole(x,bot,35,t);
  if(j>0||m>0){
   const i=j===0?5:j,xx=queueX(i-s);
   fade(j===0?m:1,()=>jewel(xx,bot,39,gold,i))
  }
  if(s>.74)fade(E(s,.74,1),()=>{
   line([x,top+53,x,bot-56],gold,3);
   path([x,bot-50,x-10,bot-69,x+10,bot-69],gold)
  })
 }
 fade(m,()=>{ellipsis(1494,top,t);ellipsis(1494+116*(1-s),bot,t)});
 type('原来',359,top,47,ice);type('少一个点',344,bot,45,gold)
}

// Dissolve the labels at their actual column positions. Both colours travel to
// each side so the two lists are not mistaken for two distinct pieces of the ball.
function returnToSpheres(t){
 const q=t-55.17,flow=E(q,0,.56),solid=E(q,1.14,2.76);
 const slow=1-(1-Math.min(q/6.5,1))**3;
 const half=338+48*slow,cy=451,r=208;
 function loop(a){
  return [960+half*1.8*sin(a),cy+237*sin(2*a)]
 }
 const wake=E(q,.61,2.58);
 fade(wake,()=>{
  for(let j=0;j<2;j++){
   const pts=[];
   for(let i=0;i<=160;i++)pts.push(...loop((j+i/160)*PI));
   line(pts,j?'#76d9ff78':'#fccb7278',2.5)
  }
  for(let i=0;i<408;i++){
   const a=tau*i/408+slow*.45;
   const [x,y]=loop(a),p=particles[i];
   circle(x+6*p[0]*sin(p[1]),y+9*p[2],.9+1.4*p[3],x<960?'#a8f7ffe8':'#ffdc8dea')
  }
  for(let j=0;j<2;j++){
   const [x,y]=loop((slow*1.95+.28+j)*PI);
   glint(x,y,.73)
  }
 });
 if(solid<1)fade(flow*(1-solid),()=>{
  for(let i=0;i<3800;i++){
   const [a,b,z,u]=particles[i],col=i%5,upper=i%10<5,d=col<2?-1:1;
   const h=E(q,.32*u,1.63+.62*u),bend=sin(PI*h);
   const s=1.15+u*2.12+1.64*(1-h),angle=b+q*.49;
   const x=mix(queueX(col),960+d*half+a*r*cos(angle),h)+bend*(36*cos(b)+d*(upper?98:-80));
   const y=mix(upper?410:610,cy+r*z,h)+bend*((upper?-96:69)+39*sin(b));
   circle(x,y,s,upper?ice:gold)
  }
 });
 for(const d of [-1,1]){
  const x=960+d*half;
  fade(solid,()=>{
   dial(x,cy,r*1.068,d*(5+slow*4),.43);
   planet(x,cy,r,4*d+slow*5)
  })
 }
}

VK.film({dur:1852/30,theme:'flat',bloom:.11,grain:.03,meta:{title:'数学反常识 · 巴拿赫–塔斯基悖论'},
 draw(fr,t){
  c=fr.x;if(!background)init();
  stage(t);
  if(t<12.85)intro(t);
  else if(t<25.60)shift(t);
  else if(t<32.51)chase(t);
  else if(t<35.9)shift(t,true);
  else if(t<40.48)routes(t);
  else resolution(t);
  for(const at of [2.98,8.59,12.85,21.35,25.60,29.85,32.51,35.90,40.48,44.73,48.98]){
   const v=E(t,at-.06,at)*(1-E(t,at,at+.24));
   if(v>0)fade(v*(at===29.85?.27:.105),()=>box(0,0,W,H,'#bfeeff'))
  }
  // Leave a quiet beat for the two planets after the last subtitle.
  if(t>60.45)fade(E(t,60.45,61.70),()=>box(0,0,W,H,'#000'))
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
  ringText('一个球',540,337,153);
  txt('拼成两个？',562,514,143,white,900);
  dial(540,907,319,10,.19);
  for(const d of [-1,1]){
   dial(540+d*250,909,212,d*14,.68);
   planet(540+d*250,909,194,4*d)
  }
  txt('＋',540,909,73,white,800);
  txt('巴拿赫–塔斯基悖论',540,1290,61,gold,780)
 }else{
  group(w/2,h/2,Math.min(w/1580,h/1050),0,()=>{
   txt('夜航船 · 数学反常识',0,-424,44,gold,700);
   rule(-402,-425,267);rule(402,-425,267);
   for(const d of [-1,1]){
    dial(d*345,81,266,14*d,.81);planet(d*345,81,234,d*3)
   }
   txt('＋',0,79,118,white,800);
   ringText('一个球，拼出两个？',17,-297,118);
   txt('巴拿赫–塔斯基悖论',0,434,58,cream,780)
  })
 }
};
})();
