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

// Episode 05. Dimensions below are in the 1920 x 1080 film plane.
const mint='#97ffc0', rust='#ff8666', dark='#170f0d';

let background,cog,train,headset;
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
 box(0,796,W,284,vertical(796,1080,'#0e080500','#0e0908fa','#0c0706','#090605'));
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
function check(x,y,s,col=jade,yes=true){
 group(x,y,s,-.14,()=>{
  circle(0,0,47,null,col,7);circle(0,0,37,null,col,1.7);
  if(yes)line([-23,-1,-6,17,24,-19],col,9);
  else {line([-16,-16,16,16],col,8);line([-16,16,16,-16],col,8)}
 })
}



// The Earth is textured once in limb coordinates. Slower low-frequency layers
// describe the ocean and land. Higher frequencies break up the cloud bands.
let cosmos,globe,orbiter,stack,foamTile,tracking;
function vistaArt(){
 const w=2420,h=1060,pixels=c.createImageData(w,h);
 const grid=Float32Array.from({length:65536},rand);
 const value=(x,y)=>{
  const a=Math.floor(x),b=Math.floor(y),p=(b*256+a)&65535;
  const fx=x-a,fy=y-b,i=fx*fx*(3-2*fx),j=fy*fy*(3-2*fy);
  return mix(mix(grid[p],grid[(p+1)&65535],i),mix(grid[(p+256)&65535],grid[(p+257)&65535],i),j)
 };
 for(let x=0;x<w;x++){
  const r=x-w*.49,edge=131+.000122*r*r;
  for(let y=0;y<h;y++){
   let d=y-edge,k=(y*w+x)*4;
   if(d< -126)continue;
   const f=1-E(Math.abs(r+570),0,1250);
   const pixel=(a,b,e,g)=>{pixels.data[k]=a;pixels.data[k+1]=b;pixels.data[k+2]=e;pixels.data[k+3]=g};
   if(d<0){
    const q=Math.exp(d/24);
    pixel(57+(148*f+54)*q,132+96*q,222+32*q,q*254);continue
   }
   const a=r*.0043, b=Math.sqrt(d)*.66;
   const warp=value(10+a,b*.84)-.5;
   let m=0,am=.51,z=1;
   for(let j=0;j<7;j++){
    m+=am*value((a*1.4+warp*.78)*z,(b+warp*.47)*z);
    z*=2.04;am*=.49
   }
   const cloud=E(m+.044*rand(),.438,.755);
   const land=E(value(a*.85,b*.83)+.26*warp,.57,.77);
   const sky=Math.exp(-d/78), light=Math.exp(-d/11);
   let sun=.61+.42*f-.23*E(d,200,800), grit=rand()*6;
   pixel((15+23*land+194*cloud+45*sky)*sun+148*light+grit,(56+13*land+166*cloud+87*sky)*sun+105*light+grit,(95-22*land+142*cloud+130*sky)*sun+60*light+grit,255)
  }
 }
 c.putImageData(pixels,0,0)
}
function skyArt(){
 box(-1210,-640,2420,1280,vertical(-640,640,'#02030a','#070f1e','#112336'));
 for(let j=0;j<2090;j++){
  const x=rand()*2420-1210,y=rand()*1280-640,r=rand()**4*1.55+.21;
  circle(x,y,r,j%2?'#a4ceff86':'#fff8eeb6');
  if(j%103===0)star(x,y,3+rand()*3,'#fff7d3bb')
 }
}
function space(t,offset=0){
 stamp(cosmos,960+54*sin(t*.07),500);
 group(960,580+offset,1,-.143+.029*sin(.4*t),()=>{
  stamp(globe,-137*sin(t*.19),329);
  const x=-505+128*sin(t*.19);
  splash(x,-43,644,'#fa914a53');splash(x,-43,173,'#ffc0879e');
  oval(x,-45,429,1.8,'#ffdfac96')
 });
 box(0,0,W,H,vertical(0,1080,'#01040c55','#07091000','#04091336','#020911'))
}
function littleFlag(x,y,s){
 group(x,y,s,0,()=>{
  box(-34,-20,68,40,'#e6e2d8');
  for(let j=0;j<7;j++)box(-34,-20+j*6,68,3,'#a22c25');
  box(-34,-20,31,21,'#182b49');
  for(let j=0;j<20;j++)circle(-30+(j%5)*5,-17+4.5*Math.floor(j/5),1.1,white)
 })
}
function surface(d,fill,edge,w,fn){
 inkPath(d,fill,edge,w); c.save();c.clip(new Path2D(d));fn();c.restore()
}
function tiles(a,b,n,m,d){
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  box(a+i*d,b+j*d,d-.9,d-.83,rand()<.4?'#0c173423':'#fbfaf35a')
 }
}
// Top view looking over the starboard side. Port is at negative Y.
function shuttleArt(){
 for(const d of [-1,1])group(0,0,1,0,()=>{
  c.scale(1,d);
  let wing='M-394 46 L235 43 Q146 74 66 108 L-203 312 Q-218 321 -246 320 L-331 315 L-359 128 L-393 124Z';
  inkPath(wing,'#161c27','#080d16',7);
  surface('M-378 63 L165 65 L62 121 L-207 320 L-322 313 L-351 118 L-378 119Z',
    vertical(66,320,d<0?'#818997':'#a7a6a1','#e9e3cd','#b6bec7','#ddd8c7'),'#242c34',3,()=>{
     tiles(-380,65,41,21,14);
     for(let j=0;j<7;j++)line([75-j*48,64,-298,116+j*40],'#19203944',1.5);
     for(let j=0;j<17;j++)line([65-j*17,116+j*12,56-j*17,101+j*12],'#161b22',2.2);
     box(-357,46,358,68,vertical(46,114,'#111721cc','#12182000'))
    });
  for(let j=0;j<3;j++){
   const y=126+j*63;path([-358+8*j,y,-304+8*j,y+5,-293+8*j,y+61,-347+8*j,y+57,-358+8*j,y],
      horiz(-354,-300,'#333947','#eff4e6','#a8a9a5'),'#363b41',2)
  }
  c.save();c.rotate(-Math.PI/2);
  if(d<0)c.scale(-1,1);
  if(d===1){
   littleFlag(-207,-221,.98);txt('USA',-207,-168,33,'#1c2937',800,'VK Sans')
  }else{
   txt('Columbia',199,-226,25,'#1c2631',800,'VK Sans');
   circle(204,-175,30,'#174577');star(194,-178,6,white);
   inkPath('M173 -158 Q227 -186 235 -190 Q210 -175 173 -158Z','#cc3b23');txt('NASA',204,-174,16,white,800,'VK Sans')
  }
  c.restore()
 });
 // Insulated main engines, maneuvering pods and aft bulkhead.
 for(const j of [-1,1,0]){
  const x=j?-405:-430,y=j*44;
  group(x,y,1,.085*j,()=>{
   path([0,-29,82,-17,82,17,0,29],vertical(-29,29,'#0b0a0e','#797a73','#1c2125','#090d10'),'#101015',4);
   for(let i=0;i<8;i++)box(8*i,-27+i,2,54-2*i,'#838394');
   oval(0,0,9,29,'#050608')
  })
 }
 const body='M-374 -74 L208 -74 Q304 -74 386 -49 Q463 -22 467 0 Q460 28 393 51 Q320 77 202 77 L-364 77 Q-386 74 -374 -74Z';
 inkPath(body,'#171e25','#101522',14);
 surface(body,vertical(-78,77,'#787c80','#babdc2','#fdf3d7','#e5e2d8','#c5c8cd','#555d66','#24282d'),null,0,()=>{
  tiles(-384,-83,67,14,14);
  for(const d of [-1,1]){
   round(-28,29*d,531,55,4,vertical(-62,61,'#92969f','#fffae2','#d4d7d9','#87929f'),'#6d737978',2);
   for(let j=0;j<13;j++)box(-277+j*41,d*28-25,2,52,'#4f4a3b47');
   line([-290,59*d,237,59*d],'#363e49',3);
   for(let j=0;j<21;j++)box(-286+j*25,61*d,12,3,'#141c26')
  }
  line([-296,0,241,0],'#45484d',3);
  for(let x of [-301,-296,239,245])box(x,-80,2.6,160,'#121a25a5');
  // Cockpit glazing follows the forward nose contour.
  inkPath('M297 -62 L354 -52 L386 -25 L390 23 L355 52 L297 63 L304 38 L330 26 L338 -23 L300 -37Z','#212733');
  for(let j=-1;j<=1;j+=2){
   path([354,j*4,382,j*4,377,j*22,346,j*26],vertical(-25,26,'#141723','#567489','#121522'),'#9d9e92',1.4);
   path([350,30*j,375,27*j,355,44*j,329,53*j],'#0c1721','#98a7ae',2);
   round(291,19*j,28,26,5,'#363c46','#958873',2);
   for(let h=0;h<3;h++)circle(400+9*h,(17+h*4)*j,3,'#343945')
  }
  inkPath('M421 -61 Q451 0 421 61 L500 42 L500 -41Z','#232632')
 });
 for(const d of [-1,1])group(-304,79*d,1,0,()=>{
  round(-57,0,84,49,15,'#24262d');
  surface('M-66 -28 L67 -28 Q166 0 67 28 L-66 28Z',vertical(-29,29,'#646b6c','#fff6dc','#cdd2d6','#545a63','#101722'),'#2b313e',2,()=>{
   tiles(-67,-30,14,5,14);
   box(-41,-38,4,80,'#232333')
  });
  for(let i of [-1,1])circle(-51,12*i,8,'#191f29','#dbd7c8',2)
 });
 path([-445,-42,-383,0,-173,0,-307,-32],'#312f3459');
 inkPath('M-449 -68 L-339 -65 Q-236 -32 -146 -5 L-389 11Z',vertical(-66,16,'#f7e6c9','#cbc9c6','#6f7275','#1a1a22'),'#191921',6);
 line([-373,-60,-343,3],'#383a3c',3);line([-412,-51,-359,-3],'#ecead5',4);
 for(let j=0;j<30;j++)line([-430+j*7,-60+.21*j*7,-394+j*7,1],'#373e4b34',1.2)
}
function launchArt(){
 // The orbiter is attached to the tank. Both solid boosters remain until after the strike.
 for(const d of [-1,1])group(0,d*165,1,0,()=>{
  surface('M-507 -47 L369 -47 Q395 -44 480 -8 L480 8 Q386 47 369 47 L-507 47Z',vertical(-47,47,'#4e5661','#f7f5ee','#bbc1c4','#454d54'),'#192433',4,()=>{
   for(let j=0;j<14;j++){let x=-482+j*66;box(x,-50,5,100,'#2d3338');box(x+6,-50,4,100,'#969a9f')}
   for(let j of [-490,-205,123,316])box(j,-48,18,96,'#1b252f')
  });round(-510,0,61,123,8,vertical(-55,55,'#29292b','#c3c6bf','#131a21'))
 });
 surface('M-619 -2 Q-601 -110 -505 -117 L414 -117 Q553 -105 721 -26 Q756 -2 721 26 Q554 105 414 117 L-505 117 Q-601 110 -619 0Z',vertical(-116,117,'#4f2a13','#e99343','#ffa150','#c66325','#582614'),'#47291a',4,()=>{
  for(let j=0;j<5680;j++)box(-618+rand()*1355,rand()*236-118,rand()*7,2,'#2b110e2a');
  for(let i of [-436,-419,180,380])box(i,-120,8,240,'#3c1b0f7a');
  for(let i=0;i<19;i++)box(215+i*7,-117,2,234,'#49250a93');
  line([-570,66,361,66,414,47],'#7c3e16',13);line([-570,62,355,62,411,43],'#ffc974',5);
  box(-425,-69,883,155,'#150c0b77')
 });
 group(-172,0,.867,0,()=>stamp(orbiter))
}
function foamArt(){
 const d='M-131 -38 L-97 -67 L104 -49 L138 -21 L109 51 L-78 61 L-123 26Z';
 surface(d,horiz(-110,120,'#d68a39','#ffd381','#d67629'),'#704117',3,()=>{
  path([-132,-30,-93,-11,129,-18,140,-55,-96,-70],'#ffdc97');
  path([-132,-41,-93,-12,-74,68,-148,48],'#89451a');
  for(let j=0;j<1488;j++)circle(rand()*275-138,rand()*130-65,rand()*1.8,j%2?'#7632008a':'#ffe6af99')
 })
}
function prepSpace(){
 if(orbiter)return;
 seed=477;cosmos=cache(2420,1280,skyArt);
 globe=cache(2420,1060,vistaArt);
 orbiter=cache(998,699,shuttleArt);
 stack=cache(1600,620,launchArt);
 foamTile=cache(300,159,foamArt)
}


// Reentry. The hot leading edges sweep back into a wake. Dissolve to
// the view from the ground rather than showing a blast in orbit.
function burn(t,strength=1){
 fade(strength,()=>{
  c.save();c.globalCompositeOperation='lighter';
  for(let i=0;i<102;i++){
   let y=rand()*630-315,x=Math.abs(y)<63?444-60*(y/70)**2: 213-1.36*Math.abs(y);
   let f=rand(),a=(t*(1+f)+rand())%1;
   let l=126+f*270;
   const xx=x-1540*a;
   const yy=y*(1+.42*a)+22*sin(y+12*t)*a;
   if(xx< -1910||xx>319)continue;
   line([xx,yy,xx-l,yy+7*sin(i+t*14)],i%3?'#f5470e57':'#ffa73c9a',1+f*3)
  }
  for(let side of [-1,1])group(0,0,1,0,()=>{
   c.scale(1,side);
   path([-2200,392,-2200,212,-97,86,77,96,-178,316],horiz(-1820,-176,'#fe460400','#f1510333','#ff3c07a6'));
   for(let j=0;j<8;j++)inkPath('M-1420 '+(372+j*8)+' Q-630 300 -206 313 L55 112 Q151 56 299 66 L395 48 Q466 29 471 0',null,'#ff3f0814',18+j*11);
   inkPath('M-1270 1 L-335 54 L-222 294 Q-533 250 -1270 1Z',horiz(-998,-254,'#ff230100','#ff93283e'));
  });
  for(let r of [400,202,103])splash(397,0,r,'#eb480756');
  c.restore()
 })
}
function shipFly(x,y,s,angle,t,fire=true){
 group(x,y,s,angle,()=>{
  c.transform(1,0,.22,.803,0,0);
  if(fire)burn(t);
  stamp(orbiter);
  if(!fire)return;
  c.save();c.globalCompositeOperation='lighter';
  for(let d of [-1,1])group(0,0,1,0,()=>{
   c.scale(1,d);
   const edge='M-790 338 Q-337 311 -213 315 L57 115 Q134 77 251 75 Q425 66 466 0';
   for(let i=0;i<5;i++)inkPath(edge,null,['#fc511022','#fb310729','#f047084f','#ff942198','#ffe391db'][i],[56,36,22,13,5][i]);
   splash(-212,315,96,'#ff520880')
  });
  splash(-22,-168,114+38*sin(t*21),'#ff701bd1');splash(444,-4,149,'#ff420d8f');
  c.restore()
 })
}
function tagShot(top,bottom,x=88,y=77){
 const len=Math.max(top.length*27,bottom.length*60);
 group(x,y,1,0,()=>{
  box(0,-13,6,111,gold);
  c.save();c.textAlign='left';c.textBaseline='middle';
  c.font='650 32px "VK Sans"';c.fillStyle=gold;c.fillText(top,29,4);
  c.font='840 56px "VK Serif"';c.fillStyle=cream;c.fillText(bottom,27,66);c.restore()
 })
}
function trails(u){
 box(0,0,W,H,vertical(0,932,'#050d23','#19325a','#507592','#b0ab96'));
 const x=681+354*u,y=296+109*u;
 for(let i=0;i<13;i++){
  const v=i===0?0:rand(),a=rand()*509,b=rand()*258-88;
  const px=x-v*a*(u+.22),py=y+v*b*(u+.1)*.52;
  const p='M-62 203 Q392 227 '+px+' '+py;
  for(const l of [17,7,2])inkPath(p,null,i===0?'#ffebc96b':'#cee3f222',l*(i===0?1.62:.56));
  splash(px,py,67-34*v,i===0?'#ff992de1':'#fa985195');
  oval(px,py,10-6*v,5-3*v,cream,.17)
 }
 for(let j=0;j<6;j++){
  const off=923+46*j;
  let p=[0,1100];
  for(let i=0;i<=W;i+=15)p.push(i,off+42*sin(i*.009+j*4)+14*sin(i*.022+j*4)-rand()*12);
  path([...p,W,1100],j%2?'#102138':'#202634')
 }
}
function launchStack(x,y,s,a,t,q){
 group(x,y,s,a,()=>{
  for(let d of [-1,1])group(-513,d*165,1,0,()=>{
   const tail=960+55*sin(t*29);
   path([0,-51,-tail,-195,-tail,209,0,51],horiz(-960,0,'#e2eaf434','#ffd59adb','#fc8423','#fffcc5'));
   for(let i=0;i<93;i++){
    const x=(t*1.6+rand())%1;
    oval(-x*tail,(rand()-.5)*(76+x*243),22+rand()*54,7+rand()*22,i%2?'#ffedab47':'#fff9dc46')
   }
   splash(-105,0,214,'#ffac3cbb')
  });
  stamp(stack);
  if(q>=0&&q<1){
   const x=mix(291,-199,q),y=mix(-86,-152,q);
   group(x,y,.228,.61+q*6,()=>stamp(foamTile));
   circle(x,y,49,null,'#ffb953',4)
  }
  if(q>=1){
   const p=Math.min(1,(q-1)*1.6);
   for(let j=0;j<52;j++){
    const d=rand()*215*p;
    oval(-199-d,-152+(rand()-.5)*222*p,2+rand()*8,rand()*6,'#f9d088b8')
   }
   circle(-199,-152,53+5*sin(t*7),null,rust,5);
   splash(-199,-152,103,'#ff5c1981')
  }
 })
}
function openingFlight(t){
 prepSpace();seed=8;
 if(t<2.23){
  space(t,68);
  const k=E(t,0,2.21);shipFly(894+204*k,438-10*k,1.21-.22*k,-.18+.12*k,t);
  tagShot('2003.02.01   /   美国','哥伦比亚号');
  finish('一块泡沫，能击穿航天飞机的机翼吗？')
 }else if(t<4.34){
  trails(t-2.23);
  tagShot('得克萨斯州上空   /   返航途中','距着陆约 16 分钟');
  finish('哥伦比亚号解体，7 名宇航员遇难。')
 }else{
  const u=t-4.34, z=E(u,1.24,3.61),q=(u-1.75)/1.17;
  space(t,233-80*z);
  const x=938+224*z,y=453+24*z,s=.821+.76*z,a=-.422+.349*z;
  launchStack(x,y,s,a,u,q);
  fade(1-E(u,1.84,2.49),()=>tagShot('2003.01.16   /   发射示意','升空后约 82 秒'));
  if(q>=1){
   const tx=x+s*(-199*Math.cos(a)+152*sin(a)),ty=y+s*(-199*sin(a)-152*Math.cos(a));
   line([tx+47,ty-45,tx+125,ty-123,tx+300,ty-123],gold,4);
   round(tx+338,ty-123,312,85,11,'#491c10',gold,3);
   type('左翼前缘',tx+338,ty-125,53,cream)
  }
  finish(u<2.1?'发射时，外储箱掉下一块隔热泡沫。':'它撞上左翼，损坏了隔热层。')
 }
}


// Mission-control reconstruction. Monitor text is a précis of the CAIB
// findings, not dialogue attributed to any individual controller.
let controlSet,panel;
function consoleSet(){
 box(-960,-540,W,H,vertical(-540,540,'#171c1c','#394043','#131718','#130e09'));
 for(let x=-926;x<954;x+=112){
  round(x,-43,108,1020,8,vertical(-540,540,'#342b1d','#202425','#0a0d0f'),'#080a09',6);
  for(let j=0;j<58;j++)box(x-34,-531+j*19,67,6,'#070907')
 }
 for(let i=0;i<5;i++){
  const x=-790+i*395;
  round(x,-470,377,69,9,'#040b0b','#736640',3);
  num(['COLUMBIA','STS-107','HOUSTON','FLIGHT','MISSION'][i],x,-470,42,'#dcb16d');
  round(x,266,371,191,8,'#202525','#7d7259',3);
  for(let a=0;a<12;a++)for(let b=0;b<6;b++){
   round(x-161+29*a,203+b*27,21,17,2,['#d9a352','#7d944d','#4b5151','#3d3c3a','#bd4c28','#474d4c'][Math.floor(rand()*6)],'#070808',3)
  }
 }
 for(let j=0;j<38;j++)round(-886+48*j,-401,29,7,3,'#e5bf74')
}
function screen(x,y,w,h,fn){
 group(x,y,1,0,()=>{
  round(0,0,w+40,h+36,41,'#090b0c','#474740',6);
  round(0,-4,w+16,h+15,33,'#272828','#716957',5);
  c.save();clip(0,0,w,h,28);
  box(-w/2,-h/2,w,h,vertical(-h/2,h/2,'#08151c','#102833','#07181b'));
  for(let j=-13;j<=13;j++){
   box(j*65,-h/2,1,h,'#9fe9db1c');box(-w/2,j*65,w,1,'#9fe9db1c')
  }
  fn();
  for(let j=0;j<h;j+=6)box(-w/2,j-h/2,w,1,'#10141a56');
  box(-w/2,-h/2,w,h,vertical(-h/2,h/2,'#c2e9ed14','#ffffff00','#000b194f'));c.restore()
 })
}
function analyst(x,s,d){
 group(x,831,s,0,()=>{
  c.scale(d,1);
  const edge='#688082';
  inkPath('M-249 90 L-238 -31 Q-222 -98 -98 -123 L-78 -179 L44 -172 L51 -113 Q169 -89 208 81 Z','#0a1015',edge,6);
  inkPath('M-103 -239 C-146 -419 60 -421 92 -320 L90 -269 L112 -228 L93 -218 L80 -171 Q65 -150 21 -161 L-67 -153Z',
   horiz(-101,122,'#101216','#0c121b','#162021','#684a32'),edge,5);
  inkPath('M-116 -234 Q-145 -395 -23 -398 Q63 -411 94 -336 L31 -308 L-17 -235 L-72 -171Z','#0c1016','#26373e',8);
  inkPath('M-125 -241 Q-134 -405 -27 -399 Q49 -394 33 -264',null,'#52616b',17);
  round(20,-252,78,104,31,'#13181d','#98815a',9);
  line([40,-231,69,-194,129,-191],'#b89861',7);
  round(135,-192,41,21,8,'#101116','#907854');
  line([-115,-121,-51,-66,43,-111,149,-60],'#45545a',10)
 })
}
function missionRoom(u,dual){
 if(!controlSet){seed=481;controlSet=cache(W,H,consoleSet)}
 stamp(controlSet,960,540);
 if(!dual){
  screen(960,423,1494,546,()=>{
   const q=E(u,.29,.81),x=-211,y=-142,zoom=E(u,1.32,4.26);
   // Keep the hit pinned under the crosshair while the camera closes in.
   group(x,y,1+.38*zoom,0,()=>group(-25-x,-y,.95,-.03,()=>stamp(stack)));
   const scan=105+176*E(u,2.04,3.62);
   fade(.82,()=>{
    circle(x,y,76-17*q+8*zoom,null,'#fa4a24',9);
    for(let a=0;a<4;a++)group(x,y,1,a*Math.PI/2,()=>{
     line([0,39,0,94],cream,3)
    })
   });
   if(zoom)fade(zoom*.73,()=>circle(x,y,89+(scan-105)*.38,null,'#ffc373',4));
   line([x+54,y+19,38,91,171,91],rust,4);
   round(390,89,492,137,8,'#451916eb',rust,3);
   type('左翼遭到撞击',390,85,64,cream);
   round(-500,192,365,82,7,'#06121ff2','#90a19a',2);
   type('发射影像复盘',-500,191,47,white)
  });
  for(const d of [-1,1])analyst(960+d*771,.65,-d);
  finish(u<2.13?'第二天，地面人员就发现了撞击。':'伤得多重？工程师想拍清左翼。')
 }else{
  for(let j=0;j<2;j++){
   const k=E(u,1.89*j,1.89*j+.35),x=j?1391:529;
   screen(x,421,796,513,()=>{
    const col=j?rust:mint;
    fade(.32+.68*k,()=>{
     type(j?'工程师提出疑虑':'专家凭经验判断',0,-151,55,white);
     rule(0,-90,555,'#c3c7b693');
     txt(j?'可能有危险':'不影响安全',0,2,82,col,800);
     const p=E(u,.62+2*j,.94+2*j);
     fade(p,()=>group(0,154,.94+.08*pulse(u-.62-2*j),0,()=>{
      round(0,0,498,100,11,j?'#42261c':'#154239',col,3);
      type(j?'要求拿出证据':'接受判断',0,-2,53,col)
     }))
    })
   })
  }
  analyst(945,.80,1);
  finish(u<2.06?'说安全，管理层接受了经验判断。':'说危险，却要工程师先拿出证据。')
 }
}
function photoRequest(u){
 space(u+3,160);
 shipFly(519,455,.886,-.33+u*.05,u,false);
 for(let a of [-1,1])for(let b of [-1,1]){
  const x=516+a*428,y=441+292*b;
  line([x-a*95,y,x,y,x,y-71*b],cream,5)
 }
 const x=1400;
 type('在轨拍摄请求',x,157,68,white);
 rule(x,220,595);
 for(let j=0;j<3;j++){
  const k=E(u,.02+j*.23,.36+j*.23),y=322+j*138;
  fade(k,()=>group(x+49*(1-k),y,1,0,()=>{
   round(0,0,628,109,13,'#0b1822ef','#9babaf',3);
   round(-214,2,82,51,7,'#b5c5cc');round(-218,-23,37,20,6,'#b5c5cc');
   circle(-215,2,20,'#132b32',gold,4);circle(-215,2,9,'#5d777f');
   num('0'+(j+1),-90,-2,57,cream);
   const b=E(u,j*.23+.39,j*.23+.58);
   fade(b,()=>type('未落实',121,-4,54,rust))
  }))
 }
 finish(u<1.97?'三路拍摄请求，都没能落实。':'管理层原本就认为，泡沫无碍安全。')
}
function buildPanel(){
 // Reinforced carbon-carbon leading edge on a test fixture.
 for(let d of [-1,1]){
  metal(106*d,0,74,660,6);
  for(let j=-4;j<=4;j++)screw(106*d,66*j,9,j*.6)
 }
 const shell='M-100 -287 Q370 -298 424 -238 L424 240 Q390 304 -105 286 C-350 273 -375 172 -371 -16 Q-373 -259 -100 -287 Z';
 surface(shell,horiz(-370,429,'#292e34','#84929a','#b7bfc1','#666b6a','#555657','#323938','#272a2a'),'#0a0708',5,()=>{
  box(-400,-321,860,642,vertical(-301,301,'#d6e1df7f','#8884881a','#11151b22','#10131acc'));
  for(let j=0;j<15000;j++)box(rand()*829-396,rand()*600-300,rand()*4,rand()*2,rand()>.5?'#fffceb3d':'#121b2445');
  for(let j=0;j<2;j++)line([-307+j*21,-291,-315+j*20,273],'#1d2831',7);
  for(let d of [-1,1])line([-403,232*d,438,232*d],'#1b1c1da6',5);
  for(let j=0;j<16;j++){
   for(let d of [-1,1])circle(-289+j*46,d*266,6,'#242725','#9ca39f',1)
  }
 });
 for(let j=0;j<21;j++)box(-242+j*29,218,29,22,j%2?'#241c15':'#faefd4');
}
function testShot(u){
 if(!panel){seed=15;panel=cache(910,690,buildPanel)}
 seed=311;
 const impact=E(u,2.02,2.18),dt=Math.max(0,u-2.09);
 box(0,0,W,H,vertical(0,895,'#111924','#39434b','#120f0e'));
 glow(1049,112,1022,'#ffcf942e');
 for(let j=0;j<13;j++)box(27+j*171,0,51,842,'#0d141bae');
 tagShot('事后撞击试验   /   示意','机翼前缘面板');
 group(1280-164*E(u,2.35,4.25)+6*impact*sin(51*dt)*Math.exp(-6*dt),432,1.02+.075*E(dt,0,1.8),-.024,()=>{
  stamp(panel);
  if(impact>0)group(-145,23,impact,0,()=>{
   const shape=[];
   for(let i=0;i<47;i++){
    const a=tau*i/47,d=138+rand()*53;
    shape.push(d*sin(a),d*.91*Math.cos(a));
    if(i%4==0)line([0,0,d*sin(a),d*.9*Math.cos(a),(d+39)*sin(a+.04),(d+39)*.9*Math.cos(a+.04)],'#15181a',4)
   }
   path(shape,'#050403','#bfbbac',9);path(shape,'#080a0c','#29343a',5);
   for(let j=0;j<36;j++){
    let a=rand()*tau,r=91+rand()*65;
    line([r*sin(a),r*Math.cos(a),(r+33)*sin(a),(r+33)*Math.cos(a)],'#8f8b786f',rand()*2)
   }
   if(dt<1.17)fade(1-E(dt,.18,1.17),()=>{
    for(let i=0;i<138;i++){
     const a=rand()*tau,rr=(rand()*660+60)*dt;
     oval(rr*sin(a),rr*Math.cos(a)+260*dt*dt,rand()*15,rand()*7,i%2?'#fabc68':'#aba192',a+4*dt)
    }
   })
  })
 });
 if(!impact){
  const v=E(u,1.25,2.16);
  group(437+648*v,427+29*v,1.03-.27*v,.2-.49*v,()=>{
   if(v>.1)for(let j=0;j<22;j++){
    const y=rand()*134-67;line([-144,y,-180-rand()*490*v,y],'#ffa54b6f',rand()*4)
   }
   stamp(foamTile)
  });
  fade(1-E(u,1.24,1.63),()=>{
   type('隔热泡沫',429,609,63,white);type('约 760 克',429,712,67,gold)
  })
 }else{
  const q=E(u,2.38,2.75);
  fade(q,()=>{
   line([487,481,683,481,815,447],gold,4);
   txt('面板被击穿',418,393,72,white,800);
   type('高速撞击试验',419,555,51,gold)
  })
 }
 finish(u<2.13?'事故后，调查组用泡沫做了试验。':'返航时，高温气体正是从左翼破口涌入。')
}
function mission(t){
 prepSpace();
 if(t<12.85)missionRoom(t-8.59,false);
 else if(t<17.10)photoRequest(t-12.85);
 else if(t<21.35)missionRoom(t-17.1,true);
 else testShot(t-21.35)
}

// 2004 Madrid case. Original synthetic ridge field. No personal print is used.
// The coloured pins and diagrams explain the change in interpretation, not a
// reconstruction of an actual evidentiary photograph or of the seven locations.
const forenScene=(()=>{
 const points=[[-55,-107],[46,-98],[87,-17],[-18,37],[-88,-5],[51,103],[-56,115]];
 const amber='#ffe29e',red='#ff8458',green='#8ff0bf';
 let plate,stock;
 function ridges(){
  // A warped whorl, with a rolling outer boundary, local dislocations,
  // pores and uneven contact pressure. Rasterize this one immutable layer once.
  const w=930,h=1152,z=3;
  return cache(w,h,()=>{
   const im=c.createImageData(w,h),data=im.data;
   let r=1519;
   function noise(){r=r*16807%2147483647;return r/2147483647}
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const a=x/z-155,b=y/z-192;
    const edge=Math.hypot((a+.045*b)/(146+.026*b),(b-3)/182);
    if(edge>1.052)continue;
    let px=(a+14+.159*b+5*sin(b*.046)+1.2*sin(a*.11+b*.09))*.99;
    let py=(b+13-6*sin(a*.039)+4*sin(.048*b)-.135*a)*.78;
    let far=E(py,22,119);
    const d=Math.hypot(px*(1-.82*far),py);
    let f=d/6.94+Math.atan2(py,px)/tau+.164*sin(.092*a+.021*b)+.049*sin(a*.31-b*.143);
    for(let i=0;i<7;i++){
     const q=points[i];
     f+=(i%2?1:-1)*Math.atan2(b-q[1],a-q[0])/tau
    }
    const hatching=sin(tau*f+noise()*.36);
    const falloff=1-E(edge+.017*sin(b*.2)+.008*sin(a*.32)+.018*noise(),.84,1.025);
    const press=.79+.09*sin(a*.056+b*.02)+.06*sin(a*.112-b*.085)+.045*sin(a*.45+b*.52);
    const alpha=falloff*E(hatching,-.48,-.09)*press*(.86+.14*noise());
    const i=(y*w+x)*4;
    data[i]=32;data[i+1]=23;data[i+2]=18;data[i+3]=Math.round(255*alpha)
   }
   c.putImageData(im,0,0);
   c.globalCompositeOperation='destination-out';
   for(let j=0;j<3700;j++)oval(noise()*900-450,noise()*1100-550,.5+noise()*2,1+noise()*2.4,'#0009',noise()*tau);
   c.globalCompositeOperation='source-over'
  })
 }
 function print(x,y,s=1){
  if(!plate)plate=ridges();
  group(x,y,s,0,()=>{c.scale(1/3,1/3);stamp(plate)})
 }
 function material(){
  if(stock)return;
  const state=seed;seed=147;
  stock=cache(622,748,()=>{
   paper(622,748);
   round(0,0,594,721,3,null,'#765022',3);
   round(0,-39,552,604,4,null,'#8e6336',2);
   for(const d of [-1,1])for(const e of [-1,1]){
    const x=d*253,y=-39+e*278;
    line([x-d*28,y,x,y,x,y-e*28],'#694627',4)
   }
   rule(0,274,535,'#89633f');
   type('雷管袋上的指纹（示意）',0,311,41,ink,740)
  });
  seed=state
 }
 function marker(i,t){
  const change=i<5?E(t,8.95+i*.22,9.35+i*.22):0;
  const back=i<4?E(t,14.02+i*.18,14.42+i*.18):0;
  const enter=E(t,6.49+i*.164,6.83+i*.164);
  const col=back>.5?green:change>.5?red:amber;
  return {change,back,enter,col,fx:change-back}
 }
 function evidence(t){
  group(448,425,1,-.033*(1-E(t,4.7,6.5)),()=>{
   round(12,10,641,753,4,'#251709','#95653f',4);
   stamp(stock);
   print(0,-39,1.62);
   for(let j=0;j<3;j++){
    round(-36,-355+j*3,136,27,5,foil(-353+j*3,23),'#57300d',2)
   }
   if(t<6.49){
    const y=-305+530*(.5-.5*Math.cos(2.2*t));
    fade((1-E(t,5.74,6.37))*.92,()=>{
     box(-266,y-40,532,43,vertical(y-40,y,'#aa2a1800','#d94323a8'));
     box(-266,y-1,532,3,'#aa1d11');
     for(let j of [-1,1])path([j*248,y,j*273,y-14,j*273,y+14],'#93210f')
    })
   }
   for(let i=0;i<7;i++){
    const {enter,col,fx,change,back}=marker(i,t);
    if(!enter)continue;
    const [x,y]=points[i],xx=1.62*x,yy=-39+1.62*y+(i===4?11*fx:0);
    const boost=1+.22*sin(Math.PI*change)+.21*sin(Math.PI*back);
    fade(enter,()=>group(xx,yy,enter*boost,0,()=>{
     circle(0,0,30,'#201c16a0','#26160e',8);
     circle(0,0,30,null,col,6);circle(0,0,4,col);
     const dx=(x>0?1:-1)*43;
     line([.61*dx,-12,dx,-27],'#301f16',6);
     circle(dx,-27,22,col,'#342113',3);
     num(i+1,dx,-28,31,'#331d15')
    }))
   }
  })
 }
 function badge(x,y,s,j){
  group(x,y,s,0,()=>{
   round(5,8,191,242,10,'#0b0807a6');
   round(0,0,191,242,10,vertical(-125,122,'#f8dfac','#fff4dc','#ceae7b'),gold,4);
   round(0,-30,166,156,5,j===3?'#603327':'#19343d');
   for(let i=-5;i<=5;i++)line([-78,-31+i*13,78,-31+i*13],'#f2dc9926',2);
   oval(0,-55,26,33,'#f6dbad');
   inkPath('M-59 37Q-57 0 -19 -13L0 6L19 -13Q56 0 59 37Z','#f6dbad');
   path([-7,2,7,2,2,10,8,34,-8,34,-2,10],'#47311b');
   if(j===3)type('法院指定',0,79,35,ink);
   else num('FBI',0,79,44,ink)
  })
 }
 function imprint(x,y,s,txt1,width=674){
  group(x,y,s,-.058,()=>{
   round(0,0,width,135,8,'#43190eea',red,7);
   round(0,0,width-22,113,4,null,red,2);
   txt(txt1,0,-5,75,'#ff9971',860)
  })
 }
 function opening(t){
  type('2004  ·  马德里列车爆炸案',1320,129,60,white,760);
  rule(1320,197,897);
  for(let j=0;j<4;j++){
   const k=E(t,.08+j*.31,.4+j*.31);
   fade(k,()=>badge(962+238*j,398-91*(1-k),.89+.11*k,j))
  }
  const k=E(t,2.04,2.3);
  if(k)fade(k,()=>imprint(1320,670,1.31-.31*k,'四人全部误认'));
  finish(t<2.12?'三名 FBI 鉴定员，加上法院指定的专家，':'都认定指纹属于一名美国律师。',cream,t<2.12?61:72)
 }
 function custody(t){
  const k=E(t,4.25,4.66);
  group(1319,411,1.0+.035*E(t,4.25,6.45),0,()=>{
   txt('美国律师  ·  梅菲尔德',0,-261,65,white,800);
   rule(0,-192,844);
   for(let j=0;j<14;j++){
    const p=E(t,4.32+j*.053,4.56+j*.053);
    const x=(j%7-3)*104,y=-73+Math.floor(j/7)*108;
    fade(p,()=>group(x,y-35*(1-p),1,0,()=>{
     round(0,0,92,94,7,'#f4deb8','#5f3816',4);
     round(0,-33,87,23,4,wine);
     num(j+6,0,10,43,ink);
     const q=E(t,4.6+j*.052,4.78+j*.052);
     if(q)line([-31,35,-31+59*q,35-55*q],'#ac341a',5)
    }))
   }
   fade(k,()=>imprint(0,236,1,'拘押两周',533))
  });
  finish('他作为重要证人，被拘押了两周。')
 }
 function glyph(x,y,kind,col,s=1){
  group(x,y,s,0,()=>{
   if(kind===0){
    line([0,28,0,1,-22,-25],col,9);line([0,1,22,-25],col,9)
   }else{
    line([0,28,0,-13],col,9);circle(0,-13,8,col)
   }
  })
 }
 function reading(t){
  const j=t<8.5?0:t<12.75?1:t<17?2:3;
  const h=['首次标注','看过律师的指纹后','与真正的指纹主人比对','同一枚指纹'][j];
  const over=['7 处特征','5 处被重新解读','4 处原本就对','不同的解读'][j];
  const hue=[gold,red,green,gold][j];
  txt(h,1311,131,65,white,780);
  rule(1311,196,834);
  txt(over,1311,316,107,hue,850);
  for(let i=0;i<7;i++){
   const {enter,col,fx,change,back}=marker(i,t);
   if(!enter)continue;
   const x=1311+(i-3)*135;
   const amt=fx;
   const y=557;
   fade(enter,()=>group(x,y+(1-enter)*50,1,0,()=>{
    round(0,0,115,211,13,'#18130fe8',col,3);
    circle(0,-59,27,col);
    num(i+1,0,-60,37,ink);
    if(i<4){
     const start=i<3?0:1;
     if(amt<1)fade(1-amt,()=>glyph(0,39,start,col,1.13));
     if(amt)fade(amt,()=>glyph(0,39,1-start,col,1.13))
    }else glyph(0,34+(i===4?17*amt:0),1,col,1.13);
    if(i<5&&change>0){
     fade(change,()=>{
      if(back>.5)line([-15,144,-4,155,16,131],green,9);
      else line([-18,144,18,144],red,8)
     })
    }
   }))
  }
  finish(t<8.5?'起初，鉴定员标出了七处特征。':
   t<10.62?'看过律师的指纹，他重新解读了五处。':
   t<12.75?'五处都变得更像律师的指纹了。':
   t<14.62?'西班牙警方查明，指纹另有其主。':
   t<17?'改过的五处里，四处原本就看对了。':
   '指纹没变，变的是鉴定员的判断。',j===3?gold:cream,65)
 }
 function draw(t){
  material();desk(t+21);
  box(0,0,1920,1080,vertical(0,1080,'#0d121448','#0c0d0f44','#12090966'));
  glow(501,362,783,'#ffc67533');
  evidence(t);
  if(t<4.25)opening(t);
  else if(t<6.45)custody(t);
  else reading(t)
 }
 return {draw,print}
})();
function forensicPrint(x,y,s=1){forenScene.print(x,y,s)}
function forensic(t){forenScene.draw(t)}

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
 const u=t-48.98;
 carriage(u);
 if(t<59.61){
  const p=E(u,0,.5);
  group(446+91*(1-p),414+8*sin(u*2.5),.925+.012*sin(u*1.3),-.14+.049*sin(.9*u),()=>{
   fade(.63,()=>oval(20,363,260,36,'#0e0a08'));stamp(headset)
  });
  if(t<51.11){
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
   const j=t<55.36?0:1,b=t-(j?55.36:51.11);
   txt(j&&b>=1.65?'他晒过实物吗？':'地铁通勤评价',1315,106,64,white,700);
   rule(1315,161,693);
   review(1315,465+30*(1-E(b,0,.21)),1,j,j?b:b*.702);
   if(j)profile(b);
   finish(j?(b<1.8?'「这人真用过吗？」':'你点进他的主页，翻起了照片。'):(b<1.91?'一条好评，你顺手点了赞。':'「看吧，我就知道没选错。」'))
  }
 }else{
  const b=t-59.61;
  cap('同一副耳机，同样坐地铁',105,65);
  for(let j=0;j<2;j++)review(j?1410:510,475+65*(1-E(b,0,.3)),.89,j,b,true);
  finish(b<2.1?'那条好评，你查过吗？':'同一个问题，两边都问一遍。',b<2.1?white:gold,73)
 }
}



// The magnifier enlarges the same procedural ridge field under the lens.
function loupe(x,y,sz,u){
 const dx=-81+164*E(u,.12,2.58),dy=-26+34*sin(u*1.17);
 group(x,y,sz,-.13,()=>{
  shade(()=>round(0,0,598,707,12,'#28170b'));
  c.save();clip(0,0,594,704,11);stamp(fileStock);c.restore();
  round(0,0,562,665,6,null,ink,3);
  forensicPrint(0,-34,1.52);
  type('指纹示意',0,281,48,ink);
  group(dx,dy,1,0,()=>{
   group(140,148,1,-.7,()=>{
    round(0,116,68,269,24,vertical(-16,250,'#684227','#2e180c','#754526','#180c06'),gold,4);
    for(const j of [0,1,2,3])metal(0,j*74,74,21,5)
   });
   c.save();c.beginPath();c.arc(0,0,215,0,tau);c.clip();
   stamp(fileStock,0,0);forensicPrint(-dx*1.51,(-34-dy)*1.51,2.3);
   circle(0,0,216,grad(c.createRadialGradient(-32,-73,55,0,0,236),'#ecfff414','#49321809','#9a56279e'));
   oval(-41,-152,101,17,'#fffde881',-.3);
   c.restore();
   circle(0,0,214,null,'#1d0f08',30);circle(0,0,214,null,foil(0,410),21);
   circle(0,0,205,null,'#ffdea2',4)
  })
 })
}
let fileStock;
function nameIt(u){
 desk(u+41);
 if(!fileStock){seed=255;fileStock=cache(610,732,()=>paper(610,732))}
 loupe(497,416,.92,u);
 const p=E(u,0,.37);
 fade(p,()=>group(1330+57*(1-p),424,.96+.04*p,0,()=>{
  rule(0,-169,663);
  ringText('证实偏差',0,-28,172);
  txt('Confirmation Bias',0,124,64,gold,600,'VK Latin');
  rule(0,204,663)
 }));
 finish(u<1.92?'一旦心里有了答案，':'我们就更容易相信支持它的证据。')
}
function exhibit(j,x,u){
 const p=E(u,.31*j,.31*j+.46);
 if(!p)return;
 const top=E(u,4.25+j*.42,4.62+j*.42);
 group(x,448+54*(1-p),.935+.065*p,(j-1)*.027,()=>{
  round(4,9,546,654,22,'#070708b5');
  c.save();clip(0,0,546,654,16);
  if(j===0){
   group(-476,-243,.54,0,()=>space(4+u,0));
   group(-9,-34,.527,-.32+u*.012,()=>stamp(orbiter));
   splash(-42,-134,62+12*sin(u*3),'#ff61299f')
  }else if(j===1){
   if(!fileStock){seed=255;fileStock=cache(610,732,()=>paper(610,732))}
   stamp(fileStock);
   forensicPrint(0,-61,1.26);
   for(let i=0;i<5;i++){
    const a=i*tau/5+1.4;
    circle(110*sin(a),-63+134*Math.cos(a),25+3*sin(4*u+i),null,wine,6)
   }
   type('指纹示意',0,202,35,ink,700)
  }else{
   box(-282,-330,570,670,vertical(-320,301,'#28232a','#594b3d','#10161a'));
   glow(-40,-116,326,'#fec6827d');
   group(0,-40+12*sin(u*1.3),.598,-.13+.05*sin(u*1.57),()=>stamp(headset))
  }
  box(-278,231,556,96,'#1d1612');
  txt(['左翼受损','指纹误认','耳机评价'][j],0,275,51,gold,800);
  if(top)fade(top,()=>{
   box(-277,-332,556,566,'#100b09ab');
   round(0,-33,476,137,6,'#1a100cef',gold,3);
   txt(['不会有事','就是他','没选错'][j],0,-38,69,white,800)
  });
  c.restore();round(0,0,546,654,16,null,foil(0,651),6)
 })
}
function closing(u){
 prepSpace();
 if(!headset){seed=29;headset=cache(878,841,headphones)}
 if(u<8.51){
  desk(u+66);
  for(let j=0;j<3;j++)exhibit(j,960+(j-1)*585,u);
  finish(u<2.72?'我们总以为，自己在寻找真相。':u<4.26?'可很多时候，':'我们只是在寻找自己没错的证据。',u<4.26?cream:gold,72)
 }else{
  const a=u-8.51;
  space(a,94);
  box(0,0,1920,840,vertical(0,840,'#1e100868','#130e0905','#0a1116ad'));
  series(89);
  c.shadowColor='#e0a94848';c.shadowBlur=22;
  ringText('证实偏差',960,303,189);
  c.shadowBlur=0;
  rule(960,448,940);
  shipFly(867+150*E(a,0,4.25),629,.59,-.062,a,false);
  finish(a<1.79?'这就是证实偏差。':'什么证据，能让我改主意？',a<1.79?cream:gold,77)
 }
}
window.paintCover=(canvas,w,h)=>{
 canvas.width=w;canvas.height=h;c=canvas.getContext('2d');
 if(!background)init();prepSpace();seed=33;
 const tall=h>w,m=w/2,T=tall?1.36:1;
 group(m-960*T,0,T,0,()=>space(.2,tall?151:82));
 box(0,0,w,h,vertical(0,h,'#160e0ad6','#0b101400','#18100c6e'));
 group(m-960,0,1,0,()=>series(tall?109:68));
 const fs=tall?211:180,y=tall?333:234;
 txt('证实偏差',m,y+9,fs,'#06080a',900);
 c.shadowBlur=26;c.shadowColor='#f6983d40';
 ringText('证实偏差',m,y,fs);c.shadowBlur=0;
 if(tall){
  txt('一块泡沫，',m+25,555,97,white,800);
  txt('能击穿机翼吗？',m+26,682,94,white,800)
 }else txt('一块泡沫，能击穿机翼吗？',m+22,393,71,white,800);
 const s=tall?.951:w===1440?1.071:1.09;
 shipFly(m-8,tall?1022:706,s,tall?-.282:-.107,.6);
};

function init(){
 seed=17;
 background=cache(W,H,()=>{
  walnut(W,H);
  box(-960,-540,W,H,grad(c.createRadialGradient(0,-25,100,0,-25,1140),'#48241644','#1a0c09ae','#060707fa'))
 });
 cog=cache(680,680,wheelArt)
}
VK.film({dur:2299/30,theme:'flat',bloom:.1,grain:.041,meta:{title:'七大认知陷阱 · 05 证实偏差'},
 draw(fr,t){
  c=fr.x;
  if(!background)init();
  seed=15;
  if(t<8.59)openingFlight(t);
  else if(t<25.60)mission(t);
  else if(t<44.73)forensic(t-25.60);
  else if(t<48.98)nameIt(t-44.73);
  else if(t<63.86)shopping(t);
  else closing(t-63.86);
  seed=11;
  if(t>8.59)for(let j=0;j<59;j++)circle(rand()*1920,(rand()*1080-t*13+1080)%1080,rand()*1.83,'#ffe5a947');
  for(const point of [2.23,4.34,8.59,17.10,23.48,25.60,44.73,48.98,63.86,72.37]){
   const v=E(t,point-.09,point)*(1-E(t,point,point+.24));
   if(v)box(0,0,W,H,'rgba(255,222,165,'+v*(point===2.23?.33:.17)+')')
  }
 }});
})();
