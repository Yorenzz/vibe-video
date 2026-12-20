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
function envelope(){
 paper(730,420);
 path([-365,-210,0,74,365,-210,365,210,-365,210],'#93633955');
 path([-365,210,0,-46,365,210],'#e9cd99','#885730',2);
 c.shadowColor='#431604aa';c.shadowBlur=16;c.shadowOffsetY=10;
 path([-365,-210,0,70,365,-210],grad(c.createLinearGradient(0,-210,0,80),'#fbe7be','#d7b27c'),'#93683c',2);
 c.shadowBlur=0;c.shadowOffsetY=0;
 txt('私  人  密  函',0,-125,34,ink);
 group(0,46,1,-.14,()=>{
 let p=[];for(let i=0;i<240;i++){let a=tau*i/240,r=89+4*Math.sin(7*a)+3*Math.cos(11*a)+2*Math.sin(17*a);p.push(Math.cos(a)*r,Math.sin(a)*r)}
 path(p,'#510d0b');c.translate(0,-7);
 path(p,grad(c.createLinearGradient(-80,-70,70,90),'#690c0b','#f9643a','#8d1413','#4e080a','#c33324'));
 circle(0,0,72,'#79130f','#fa754b',3);circle(0,0,62,null,'#cc4731',3);
 star(1,4,55,'#390a05',8);star(0,0,55,'#e17647',8);circle(0,0,13,'#981f13',gold,2)
 })
}
function landscape(i){
 circle(0,0,215,'#efd8a8',ink,3);circle(0,0,224,null,'#916940',1);
 c.clip();circle(0,0,220,'#2b2623');
 for(let j=0;j<260;j++)circle(rand()*440-220,rand()*240-220,rand()*1.6,gold)
 let mx=[88,0,-96][i];glow(mx,-95,122,'#ffd58888');circle(mx,-95,43,'#ffdf99');
 for(let k=0;k<3;k++){
 let p=[-230,230];for(let x=-230;x<=230;x+=3)p.push(x,30+k*22-Math.abs(x)*.36+Math.sin(x/35+k*3+i)*24+rand()*10);
 path([...p,230,230],['#9b7953','#725239','#443226'][k],'#d6ad73',1)
 }
 box(-225,45,450,190,'#241f1e')
 for(let j=0;j<740;j++){let y=rand()*182,x=rand()*460-230;box(x,46+y,rand()*(6+y/7),rand()*2,Math.abs(x-mx)<rand()*80?'#f9cf83':'#886a47')}
 if(i===0){
 path([-180,67,-132,12,-56,18,12,80],'#1b1613');
 path([-125,22,-111,-95,-78,-95,-65,22],'#f2d590');
 for(let j=0;j<3;j++)box(-112-j*3,-81+j*36,35+j*6,14,'#8c3420');
 box(-119,-118,49,26,gold);path([-128,-118,-94,-145,-62,-118],ink);
 path([-93,-105,220,-15,220,30],'#ffda884d');glow(-94,-105,65,'#fff9cc')
 }
 if(i===2){path([-230,82,-99,44,-33,75,0,123,34,77,142,48,230,94,230,230,-230,230],'#39291e');
 path([-22,225,-6,126,-38,84,-97,49,-27,80,0,109,32,79,141,50,40,86,9,126,37,225],'#e6b975')}
}
let wheel,letter,sheet,art;
const lines=[
 ['你很擅长安慰别人，','却常常说服不了自己。'],
 ['你习惯把失望藏起来，','然后慢慢疏远一个人。'],
 ['你偶尔会想，如果当初','选了另一条路，','现在会不会过得更好？']
];
function reading(i,t,start){
 let u=t-start;
 group(-359,0,1,0,()=>{
 stamp(art[i]);
 if(i<2)group(i?66-u*16:98-u*6,105+3*Math.sin(u*3),.86,.045*Math.sin(u*3),()=>{
 path([-54,0,53,0,34,14,-35,14],gold);path([0,-94,0,-6,-42,-6],'#fff1c9');path([6,-73,40,-6,6,-6],'#d29c5b')
 });
 for(let j=0;j<3;j++)star(-60+j*48,-146+11*j,5+3*Math.sin(t*3+j),cream)
 });
 txt('第  '+['一','二','三'][i]+'  句',230,-198,30,'#88412a');
 path([-88,-157,548,-157],null,'#9c764c',1);
 lines[i].forEach((str,j)=>{
 c.save();let k=ease(u,.24*j,.24*j+.25);c.globalAlpha*=k;txt(str,240,(j-(lines[i].length-1)/2)*94+10+12*(1-k),54,j===lines[i].length-1?'#912b19':ink);c.restore()
 });
 star(230,199,15,'#996036',8)
}

// The classroom and the report are reconstructed illustrations.
let report, desk, page, stampPaper, rows, machine;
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
function personHead(x,y,j){
 group(x,y,1,0,()=>{
 if(j%3===0)circle(0,-27,18,'#1c1411');
 circle(0,0,41,'#120e0c','#b6874b',1.6);
 circle(0,-4,37,grad(c.createLinearGradient(-33,-34,26,29),'#96663a','#3e251b','#1d1410','#090807'));
 for(let k=0;k<6;k++){
 c.beginPath();c.arc(2,-3,12+k*4,3.3+j%3,4.85+j%3);c.strokeStyle='#efbc7140';c.lineWidth=1.4;c.stroke()
 }
 })
}
function typewriter(){
 // platen, side knobs and carriage
 brass(-553,-42,1106,16);
 box(-472,-54,944,87,grad(c.createLinearGradient(0,-54,0,33),'#160d08','#534837','#110d0b','#050403'));
 for(let d of [-1,1])group(537*d,-35,1,0,()=>{
 box(-37,-40,74,80,'#211a15');brass(-38,-42,76,13);
 for(let j=0;j<8;j++)box(-36,-26+j*8,72,2,'#776147')
 });
 path([-465,4,465,4,551,225,546,270,-546,270,-551,225],grad(c.createLinearGradient(0,4,0,270),'#635849','#121213','#262423','#060606'),'#bc9058',5);
 for(let d of [-1,1])group(d*332,48,1,0,()=>{
  c.scale(1,.37);circle(0,0,104,'#0b0908','#ad8851',6);
  for(let i=1;i<8;i++)circle(0,0,i*12,null,'#926b39',1);
  circle(0,0,28,'#b48e51','#ead5ad',4)
 });
 for(let i=-13;i<=13;i++)path([0,2,i*14,76-Math.abs(i)*2],null,'#ba9866',3);
 for(let i=0;i<3;i++)for(let j=0;j<11-i;j++){
 const x=(j-5+i*.5)*80,y=107+49*i;
 group(x,y,1,0,()=>{c.scale(1,.69);circle(0,5,30,'#433526');circle(0,0,29,'#171615','#cda976',3)});
 txt('QWERTYUIOP·ASDFGHJKL;ZXCVBNM,.'[i===2?21+j:i*11+j],x,y,23,cream,600,'VK Type')
 }
 brass(-222,237,444,19)
}
function initSet(){
 seed=41;
 report=cache(475,620,profile);
 stampPaper=cache(660,590,()=>paper(660,590));
 desk=cache(180,138,()=>{walnut(180,138);brass(-90,-66,180,6)});
 machine=cache(1200,380,()=>group(0,-89,1,0,typewriter));
 page=cache(1920,1080,()=>{
 walnut(1920,1080);
 box(-960,-540,1920,1080,grad(c.createRadialGradient(0,-100,180,0,-100,1090),'#200d0277','#1d100caa','#090706fa'))
 });
 rows=cache(1920,1080,()=>{
 box(-960,-540,1920,1080,'#1b120d');
 for(let i=-8;i<=8;i++)box(120*i,-540,114,1080,'#2e1c13');
 for(let k=0;k<3;k++)group(0,-195+k*267,1,0,()=>{walnut(1920,108);brass(-960,-54,1920,12)});
 })
}
function progress(x,y){
 label('七 大 认 知 陷 阱     04 / 07',x,y,30);
 for(let j=0;j<7;j++)box(x-196+j*57,y+44,49,4,j<4?gold:'#735338')
}
function title(u){
 group(960,424,.86+.033*u,.06*u,()=>stamp(wheel));
 box(0,0,1920,1080,'#0f0907bf');
 glow(960,396,625,'#92431577');
 progress(960,168);
 group(960,423,.91+.09*ease(u,0,.8),0,()=>{
 for(let i=0;i<5;i++)fade(ease(u,.11*i,.11*i+.38),()=>{
  txt('巴纳姆效应'[i],(i-2)*182,20*(1-ease(u,.11*i,.11*i+.38)),155,
  grad(c.createLinearGradient(0,-78,0,95),'#cf9545','#fff0ba','#ddb066','#946032'),800)
 })
 });
 rule(960,582,905);label('THE   BARNUM   EFFECT',960,661,36)
}
function journal(u){
 group(960,424,1+.013*u,-.028+.008*u,()=>{
 for(let d of [-1,1]){
  group(339*d,0,1,d*.018,()=>{
   for(let j=4;j>=0;j--)box(-342+d*j, -310+j*5,684,620,j===4?'#5a2214':j%2?'#997646':'#cca671')
   stamp(stampPaper);
   if(d===-1){
    txt('JOURNAL  OF',0,-220,29,ink,600,'VK Latin');
    txt('Abnormal and Social',0,-148,56,ink,700,'VK Latin');
    txt('Psychology',0,-73,70,ink,700,'VK Latin');
    rule(0,-17,478,ink);
    txt('1949',0,102,160,wine,600,'VK Latin');
    txt('VOLUME  XLIV     ·     No. 1',0,221,29,ink,700,'VK Latin')
   }else{
    txt('THE FALLACY OF',0,-221,38,ink,700,'VK Latin');
    txt('PERSONAL VALIDATION',0,-162,43,ink,700,'VK Latin');
    rule(0,-108,518,ink);
    txt('Bertram R. Forer',0,-41,56,ink,600,'VK Latin');
    txt('伯特伦 · 福勒',0,39,46,wine);
    for(let k=0;k<10;k++)box(-248,110+11*k,k===9?230:496,3,'#57452d90');
    txt('118',0,255,20,ink)
   }
   box(-330,-295,660,590,grad(c.createLinearGradient(-330*d,0,330*d,0),'#281206a0','#61280000','#29140211'))
  })
 }
 fade(ease(u,.7,1.2),()=>box(162,77,359*ease(u,.7,1.9),4,wine))
 })
}
function seats(u){
 label('人 格 测 试     ·     39 名 学 生',960,99,40);
 group(960,455,.93+.014*u,0,()=>{
 for(let j=0;j<39;j++){
  const k=ease(u,.036*j,.036*j+.43),r=Math.floor(j/13),n=j%13;
  group((n-6)*140,(r-1)*213,.71,0,()=>{
   stamp(desk);group(0,-6+30*(1-k),.158*k,(j%5-2)*.052,()=>stamp(report));
   path([-69,129,-62,85,-28,64,28,64,62,85,69,129],j%3?'#202020':'#3f3530','#ac8450',2);
   path([-40,85,-74,54,-57,-8],null,'#87694a',18);
   path([41,83,69,34,25+Math.sin(10*u+j)*9,12+Math.sin(j+u*4)*22],null,'#977452',17);
   personHead(0,81+3*Math.cos(u*3+j),j)
  })
 }
 });
 for(let i=0;i<39;i++)box(337+32*i,801,23,5,u>i*.036+.2?gold:'#57331a')
}
function typing(u){
 group(960,500,1+.012*u,0,()=>{
 const feed=ease(u,0,.68);
 c.save();c.beginPath();c.rect(-500,-435,1000,510);c.clip();
 group(-90*ease(u,.68,1.84),-80+274*(1-feed),1,0,()=>{
 stamp(stampPaper);txt('人 格 分 析 报 告',0,-216,49,ink);rule(0,-158,509,ink);
 txt('姓名',-206,-85,36,ink);
 txt('E. Parker'.slice(0,Math.floor(ease(u,.68,1.84)*9)),-2,-79,47,wine,600,'VK Type');
 box(-138,-42,323,2,ink);
 for(let i=0;i<7;i++)box(-250,8+i*30,470,6,'#77563f');
 });
 c.restore();

 stamp(machine,0,89);
 const k=Math.sin(u*31)*ease(u,.55,.71)*(1-ease(u,1.87,2));
 path([0,16,k*22,-40-33*k],null,'#ebbd71',9)
 });
 fade(ease(u,2,2.42),()=>group(1590,282,.78+.22*ease(u,2,2.4),.115,()=>{
 circle(0,0,133,'#5f2117',gold,4);circle(0,0,122,null,gold,2);
 txt('一周后',0,0,51,cream)
 }))
}
function scoreboard(u){
 const p=ease(u,.05,1.96);
 label('这项测试有多准？',960,114,52);rule(960,185,1400);
 group(560,453,1,0,()=>{
 for(let j=0;j<39;j++){
 const on=j<Math.round(38*p),x=(j%13-6)*61,y=(Math.floor(j/13)-1)*120;
 if(on)glow(x,y,58,'#e8a74558');
 circle(x,y-21,15,on?cream:'#8a7360');
 path([x-22,y+31,x-19,y+7,x-10,y-1,x+10,y-1,x+19,y+7,x+22,y+31],on?gold:'#8a7360')
 }
 });
 box(1030,255,2,400,'#cc995578');
 txt(String(Math.round(38*p)),1367,430,266,gold,700,'VK Latin');
 txt('/ 39',1597,483,98,cream,500,'VK Latin');
 label('给出 4 分或 5 分',1426,627,40);
 fade(ease(u,1.9,2.3),()=>{rule(960,712,1400);txt('5 分  ·  13 人　　　　4 分  ·  25 人　　　　3 分  ·  1 人',960,777,38,cream)})
}
function copies(u){
 const k=ease(u,.64,2.42);
 for(let i=-2;i<=2;i++)group(960+i*341*(1-k),433+Math.abs(i)*(1-k)*16,.72+.37*k,i*.048*(1-k),()=>{
  c.shadowBlur=22;c.shadowColor='#090000c9';stamp(report);c.shadowBlur=0;
  // Each sheet carries the same rows, the header names are masked.
  box(-88,-172,176,25,'#392b21');
 });
 fade(ease(u,2.36,2.71),()=>group(960,428,1,-.13,()=>{
 box(-416,-84,832,168,'#802619');c.strokeStyle=gold;c.lineWidth=3;c.strokeRect(-405,-74,810,148);
 txt('13 条描述，完全相同',0,0,65,cream)
 }))
}

function apart(u){
 label('随 堂 小 测',960,115,44);
 const d=230+380*ease(u,.23,1.67);
 for(let j=-1;j<=1;j++)group(960+d*j,433,1.84+.022*u,0,()=>{
  const lift=ease(u,1.45+.33*j,3.3+.33*j);
  stamp(desk);group(0,-3-9*lift,.16+.035*lift,.07-.11*lift,()=>stamp(report));
  path([-68,113,-62,61,0,43,62,61,68,113],'#322927','#91633a',2);
  path([-55,70,-67,44,-41-6*lift,-13-9*lift],null,'#96714c',16);
  path([55,70,67,44,41+6*lift,-13-9*lift],null,'#96714c',16);
  personHead(0,62-8*lift,j+1)
 });
 fade(ease(u,1.45,2),()=>{rule(655,432,171);rule(1265,432,171);label('隔 开 就 座',960,754,37)})
}
function pupil(i,k,u){
 const a=ease(u,.09*((i*7+k*3)%8),.65+.09*((i*7+k*3)%8));
 const coat=['#53443b','#3c3732','#27282a','#643323'][(i+k)%4];
 const shift=8*Math.sin(10*u+i*7)*ease(u,1.34,1.8);
 path([-62,77,-58,28,-20,6,19,6,58,28,62,77],coat,'#c99453',1.3);
 path([-22,10,0,42,22,10],cream);
 const lookUp=ease(u,-2.9+.12*(i%6),-.85+.09*(i%6));
 personHead(shift+6*(1-lookUp)*Math.sin(i),-5-10*lookUp+Math.abs(shift),i);
 // Two articulated segments pivot at the shoulder and elbow.
 group(42,34,.92,0,()=>{
  const elbow=41-97*a;
  path([0,0,21,elbow],null,coat,24);
  group(21,elbow,.25+.75*a,-.05+.055*Math.sin(u*7+i),()=>{
   path([0,0,2,-68],null,coat,22);
   box(-9,-73,21,12,cream);
   const skin=['#c38051','#efbb84','#b77042'][i%3];
   box(-9,-91,21,22,skin);
   for(let j=0;j<4;j++){let h=[14,19,20,16][j];box(-9+j*5.5,-90-h,4.4,h+3,skin)}
   path([-6,-77,-17,-92],null,skin,5)
  })
 })
}
function classroom(u){
 stamp(rows,960,540);
 group(960,216,1,0,()=>{
  box(-854,-163,1708,328,'#4c301d');box(-838,-148,1676,297,'#1b2823');
  brass(-857,146,1714,16);
  label('报 告   ·   第 一 条',0,-90,30);
  txt('你很希望别人喜欢你、欣赏你。',0,5,64,cream);
  box(-443,72,886*ease(u,.65,3.65),3,gold)
 });
 for(let k=0;k<3;k++){
  const s=.72+.11*k;
  for(let i=0;i<13;i++)group(960+(i-6)*138,454+144*k,s,0,()=>pupil(i,k,u-4.25));
  brass(0,454+144*k+73*s,1920,12)
 }
}
function lens(x,y,r,inside){
 group(x,y,r/200,0,()=>{
 let metal=grad(c.createLinearGradient(-178,-100,162,166),'#593113','#ffe5a0','#926327','#ffdfa0','#71431e');
 group(0,0,1,-.81,()=>{
 brass(-24,196,48,84);
 box(-30,244,60,220,'#35190f');for(let i=0;i<8;i++)box(-28+i*7,244,3,220,'#86533170');
 brass(-34,242,68,24);brass(-34,440,68,33)
 });
 circle(0,0,205,'#170e0b',metal,22);circle(0,0,190,'#e5c494',gold,4);
 c.save();c.beginPath();c.arc(0,0,188,0,tau);c.clip();inside();
 box(-190,-190,380,380,grad(c.createLinearGradient(-120,-160,160,95),'#ffffff66','#ffffff00','#66330028'));c.restore()
 })
}
function search(u){
 group(868,396,.98,-.04,()=>{
 stamp(sheet);txt('你有时喜欢热闹，有时又享受独处。',0,0,61,ink);
 let x=-366+713*ease(u,0,3.5);
 lens(x,0,175,()=>txt('你有时喜欢热闹，有时又享受独处。',-x*1.92,0,61*1.92,wine))
 })
}
function windowScene(j,t){
 // Two separate vignettes, both seen through the same brass arch.
 c.save();
 c.beginPath();c.arc(0,-46,237,Math.PI,2*Math.PI);c.lineTo(237,210);c.lineTo(-237,210);c.closePath();
 c.strokeStyle=gold;c.lineWidth=12;c.stroke();c.clip();
 box(-240,-288,480,500,grad(c.createLinearGradient(0,-280,0,200),...(j?['#151421','#34455a','#bb8256']:['#462015','#b95a24','#f3b556'])));
 if(j){
  for(let k=0;k<95;k++)circle(rand()*472-236,-rand()*282,rand()*1.8,cream);
  circle(80,-140,54,cream);glow(80,-140,138,'#ffd48477');
  for(let k=0;k<21;k++){
   let h=rand()*101;box(k*25-248,80-h,26,170,'#211e21');
   for(let m=0;m<4;m++)if(rand()>.5)box(k*25-241,90-h+m*17,5,6,gold)
  }
  box(-240,65,480,3,gold);box(-129,-246,6,344,ink);box(125,-246,6,344,ink)
 }else{
  for(let k=0;k<11;k++){
   let x=k*49-245,y=-153-.0014*x*x+Math.sin(t*3+k)*5;
   path([x,y,x+49,-153-.0014*(x+49)**2],null,ink,3);glow(x,y,68,'#ffbb58');circle(x,y,10,cream)
  }
  for(let k=-3;k<=3;k++)group(k*70,34+8*Math.sin(t*3+k),.65,0,()=>{
   circle(0,-34,32,'#582816');circle(0,70,68,'#582816')
  })
 }
 for(let k=j?0:-1;k<=(j?0:1);k++)group(k*135,102+(!j?6*Math.sin(4*t+k):0),k?.88:1,0,()=>{
  path([-81,123,-67,34,-20,3,20,3,67,34,81,123],'#17110f');
  circle(0,-24,45,'#17110f');circle(-2,-33,42,'#1c1311');
  if(!j&&k)path([0,64,56*k,24,71*k,-45+Math.sin(t*3)*17],null,'#17110f',21)
 });
 c.restore()
}
function contrast(u,t){
 seed=421;
 for(let j=0;j<2;j++){
 let x=547+j*826,k=ease(u,j*1.75,j*1.75+.55);
 group(x,390+(1-k)*54,.89+.11*k,0,()=>{
 fade(.26+.74*k,()=>windowScene(j,t));
 txt(j?'有时，享受独处':'有时，喜欢热闹',0,327,53,cream)
 })
 }
 let join=ease(u,4.38,5.15);
 fade(join,()=>{rule(960,342,219);circle(960,342,75,'#512818',gold,3);txt('你',960,342,76,gold)})
}
function memory(u){
 group(960,426,1,0,()=>{
 stamp(sheet);
 txt('如果当初，我选了另一条路……',0,-175,63,ink);
 for(let j=0;j<3;j++)group((j-1)*402,73,.57+.085*ease(u,j*.63,.6+j*.63),.05*(j-1),()=>{
  stamp(art[j]);txt(['那份工作','那个人','那座城'][j],0,273,57,wine)
 })
 })
}
// Labels are fictional examples. The wording stays fixed during the swap.
function readingBadge(i,u){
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
  txt('♋',0,-61,143,gold,400,'Segoe UI Symbol');
  txt('巨蟹座',0,72,64,cream)
 }
}
function labels(u){
 const change=ease(u,4.06,4.69),lift=ease(u,8.38,9.08);
 group(960,420,1.15,.12*u,()=>stamp(wheel));
 box(0,0,1920,1080,'#140c09a3');
 group(960,438,1+.018*Math.sin(.57*u),-.012+.002*u,()=>{
  c.shadowColor='#080400b0';c.shadowBlur=28;c.shadowOffsetY=14;stamp(sheet);
  c.shadowBlur=0;c.shadowOffsetY=0;
  if(u>7)group(-377,0,1,0,()=>stamp(art[0]));
  // The opening line remains legible even while the medallions turn.
  const head=lift>.5?'开头的第一句':change>.5?'MBTI 解读帖':'星 座 解 读 帖';
  fade(Math.abs(1-2*change)*Math.abs(1-2*lift),()=>txt(head,213,-181,45,wine));
  rule(215,-120,680,'#956933');
  lines[0].forEach((s,j)=>txt(s,215,-23+101*j,68,j?wine:ink));
  box(-95,139,620*ease(u,.6,3.25),3,'#9e431fc0');
  star(215,207,16,'#996036',8);
  group(-377,-680*lift,1,-.27*lift,()=>{
   c.scale(Math.max(.001,Math.abs(Math.cos(Math.PI*change))),1);
   readingBadge(change>.5?1:0,u)
  });
  fade(lift,()=>group(-377+79-13*(u-9),102,.81,.04*Math.sin(u*3),()=>{
   path([-54,0,53,0,34,14,-35,14],gold);
   path([0,-94,0,-6,-42,-6],cream);path([6,-73,40,-6,6,-6],'#d29c5b')
  }))
 })
}
function closing(u){
 const open=ease(u,0,.53),personal=ease(u,3,4.25);
 group(960,440,.9+.012*u,.023*u,()=>stamp(wheel));
 box(0,0,1920,1080,'#130b09d8');
 progress(960,77);
 fade(open,()=>{
  txt('巴纳姆效应',960,260-26*open,133,
   grad(c.createLinearGradient(0,166,0,311),'#e0b265','#fff0bd','#dcab56'),900);
  rule(960,355,930);
 });
 const left=960-450*open;
 for(let i=0;i<6;i++){
  const x=left+(i%3-1)*251*open;
  const y=531+(Math.floor(i/3)-.5)*151*open;
  group(x,y,.55-.245*open,-.018*Math.sin(u+i),()=>stamp(letter));
 }
 fade(open,()=>txt('很多人都适用',510,757,56,cream));
 const arrow=ease(u,2.64,3.35);
 fade(arrow,()=>{
  const tip=927+155*arrow;
  box(923,529,tip-923,5,gold);
  path([tip-23,517,tip+7,531,tip-23,545],gold);
 });
 fade(personal,()=>{
  group(775+646*personal,531,.305+.35*personal,-.05*personal,()=>{
   c.shadowColor='#ffbf6680';c.shadowBlur=54;stamp(letter)
  });
  txt('“怎么这么懂我？”',1421,757,56,gold)
 });
}
const sequence=[
 [21.35,title,'很多人都符合的描述，听起来却像是为你量身定做的。'],
 [25.60,journal,'1949 年，心理学家福勒发表了一项课堂实验。'],
 [29.85,seats,'39 名学生，各自做了一份人格测试。'],
 [34.10,typing,'一周后，每个人都拿到了写着自己名字的报告。'],
 [38.35,scoreboard,'满分 5 分，38 人给这项测试打了 4 分或 5 分。'],
 [42.61,copies,'可 39 份报告里的 13 条描述，一字不差。'],
 [46.86,apart,'那天有小测，大家隔开坐，看不到彼此的报告。'],
 [51.11,classroom,'福勒念出第一条，问谁的报告里也有类似的话。'],
 [55.36,classroom,'所有人都举起了手。全班哄堂大笑。'],
 [59.61,search,'同一句话，怎么就说中了这么多人？'],
 [63.86,contrast,'比如，你有时喜欢热闹，有时又享受独处。'],
 [68.12,contrast,'你看，想起哪一面，你都能对上号。'],
 [72.37,memory,'我只说了“另一条路”，你却补上了自己的故事。'],
 [76.62,labels,'假如一篇星座帖这样描述巨蟹座……'],
 [80.87,labels,'一字不改，换成 MBTI 里的 INFP 呢？'],
 [85.12,labels,'拿掉标签，你还觉得像自己吗？'],
 [88.31,closing,'一段模糊的性格描述，明明适用于很多人，'],
 [92.56,closing,'你却觉得它是为你量身写的。这就是巴纳姆效应。']
];
function story(t){
 if(!report)initSet();
 seed=777;
 let n=sequence.findIndex(x=>x[0]>t)-1;
 if(n<0)n=sequence.length-1;
 let [start,fn,line]=sequence[n];
 let j=n;while(j>0&&sequence[j-1][1]===fn)j--;
 const local=t-sequence[j][0];
 const end=sequence[n+1]?.[0]??95.8;
 const upper=(n===0||sequence[n-1][1]!==fn)?ease(t,start,start+.18):1;
 const lower=sequence[n+1]?.[1]===fn?1:1-ease(t,end-.17,end);
 stamp(page,960,540);
 glow(935,405,930,'#c084371c');
 fade(Math.min(upper,lower),()=>fn(local,t));
 for(let i=0;i<74;i++){
  const x=rand()*1920,y=(rand()*1060+3180-t*(rand()*17+9))%1060;
  circle(x,y,rand()*2.4,'#ffda8840')
 }
 box(0,815,1920,265,grad(c.createLinearGradient(0,815,0,1080),'#0e090700','#0e0907ee','#0c0908'));
 fade(Math.min(ease(t,start,start+.1),1-ease(t,end-.1,end)),()=>{
  txt(line,960,933,Math.min(64,1690/line.length),cream)
 });
 if(t>95.36)fade(ease(t,95.36,95.8),()=>box(0,0,1920,1080,'#0b0908'))
}

VK.film({dur:95.8,theme:'flat',bloom:.12,grain:.045,meta:{title:'七大认知陷阱 · 04 巴纳姆效应'},
 draw(fr,t){
 c=fr.x;
 if(!wheel){
 wheel=cache(1460,1460,dial);letter=cache(730,420,envelope);
 sheet=cache(1410,640,()=>{
 paper(1410,640);for(let d of [24,32]){c.strokeStyle='#896338';c.lineWidth=d===24?3:1;c.strokeRect(-705+d,-320+d,1410-2*d,640-2*d)}
 for(let x of [-673,673])for(let y of [-288,288])star(x,y,19,ink,8)
 });art=[0,1,2].map(i=>cache(460,460,()=>landscape(i)))
 }
 if(t>=21.35){story(t);return}
 seed=142;
 box(0,0,1920,1080,'#100c0a');glow(960,425,1180,'#98561f');
 const open=ease(t,1.76,2.33),score=ease(t,13.52,13.99),reveal=ease(t,16.96,17.75);
 group(960,435,1.35-.54*ease(t,0,1.55)+.45*open+.04*Math.sin(t),.034*t+1.2*ease(t,0,1.52),()=>stamp(wheel));
 for(let j=0;j<140;j++){
 let x=rand()*1920,y=(rand()*1200-t*(5+18*rand())+1200)%1200;
 c.globalAlpha=.4+.35*Math.sin(j+t*2);circle(x,y,rand()*2.5,gold)
 }c.globalAlpha=1;
 if(open<1){
 const land=ease(t,.04,.56);
 group(960,424-95*(1-land)+open*385,(1.55-.55*land)*(1-open),-.18+.15*land+.26*open,()=>stamp(letter))
 }
 if(open>0&&score<1){
 let i=t<5.94?0:t<9.66?1:2,start=[2.05,5.94,9.66][i];
 let turn=ease(t,start,start+.32);
 group(960+155*(1-turn),432+320*(1-open)-290*score,open*(1-.25*score)+.012*(t-start),.04*(1-turn)-.014+.006*i,()=>{
 c.globalAlpha=1-score;c.shadowColor='#000b';c.shadowBlur=24;c.shadowOffsetY=14;stamp(sheet);c.shadowBlur=0;c.shadowOffsetY=0;
 reading(i,t,start)
 })
 }
 if(score>0){
 let s=1-.812*reveal;
 group(960,433,s,0,()=>{
 c.globalAlpha=score;
 if(reveal>0)for(let j=-3;j<=3;j++)for(let k=-2;k<=2;k++){
 if(j||k)group(j*821,k*501,1,.04*Math.sin(j*8+k),()=>stamp(letter))
 }
 group(0,0,1,.02,()=>stamp(letter))
 });
 if(t<17.1){
 c.globalAlpha=score*(1-ease(t,16.9,17.1));
 for(let j=0;j<5;j++){
 let x=960+(j-2)*151;star(x,757,54,gold,5);star(x,757,42,'#251812',5);
 glow(x,757,72,'rgba(255,191,65,'+(.8*Math.exp(-((t-14.2-.4*j)**2)*36))+')')
 }c.globalAlpha=1
 }
 }
 box(0,810,1920,270,grad(c.createLinearGradient(0,810,0,1080),'#100a0800','#100a08ed','#0d0908'));
 let label=t<2.1?'给我 15 秒，猜猜你是什么样的人。':t<13.86?'':t<17.1?'满分 5 分，你给几分？':'刚才这三句话，所有人看到的都一样。';
 if(label)txt(label,960,928,65,cream);
 else{
 txt('这句话，像你吗？',960,926,49,cream,500);
 for(let i=0;i<3;i++)box(754+i*142,993,128,3,i===(t<5.94?0:t<9.66?1:2)?gold:'#65523b')
 }
 c.globalAlpha=.72*Math.exp(-((t-17.1)**2)*87);box(0,0,1920,1080,'#ffe3a1');
 c.globalAlpha=ease(t,21.16,21.35);box(0,0,1920,1080,'#160e0a');c.globalAlpha=1
}})
// The cover uses the exact same painted dial and seal as the first frame.
window.paintCover = (canvas,w,h) => {
 canvas.width=w;canvas.height=h;
 c=canvas.getContext('2d');
 const tall=h>w, mid=w/2;
 seed=204;
 box(0,0,w,h,'#100b09');
 glow(mid,h*.58,h*.79,'#653417');
 for(let j=0;j<450;j++)circle(rand()*w,rand()*h,rand()*1.85,'#ffda862e');
 const cy=tall?962:727;
 const size=tall?.572:.419;
 group(mid,cy,size,-.18,()=>stamp(wheel));
 for(const d of [-1,1]){
  group(mid+d*(tall?191:333),cy+18,tall?.715:.69,d*.235,()=>{
   c.shadowColor='#000';c.shadowBlur=45;stamp(letter)
  })
 }
 group(mid,cy,tall?.953:.94,-.048,()=>{
  c.shadowColor='#0d0501';c.shadowBlur=42;c.shadowOffsetY=19;
  stamp(letter)
 });
 const y=tall?96:64;
 label('七 大 认 知 陷 阱',mid-81,y,35);
 label('04 / 07',mid+174,y,31);
 for(let i=0;i<7;i++)box(mid-211+i*61,y+40,54,6,i<4?gold:'#573f2d');
 const ty=tall?280:214;
 c.shadowBlur=34;c.shadowColor='#ffc05170';
 txt('巴纳姆效应',mid,ty,tall?170:157,
 grad(c.createLinearGradient(0,ty-88,0,ty+87),'#d8a458','#ffedbe','#dfb76d','#ab6a28'),900);
 c.shadowBlur=0;
 txt('为什么句句都像你？',mid,tall?448:365,tall?71:60,cream,800);
};
})();
