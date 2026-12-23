{
const $=i=>document.getElementById(i),TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let store={};try{store=JSON.parse(localStorage.avurudu||'{}')}catch(e){}
const save=()=>{try{localStorage.avurudu=JSON.stringify(store)}catch(e){}};
store.best??={};store.stars??={};
let lang=store.lang||'si',snd=store.snd!==false;
const t=(s,e)=>lang=='si'?s:e,L=(s,e)=>`<span class="si">${s}</span><span class="en">${e}</span>`;
const starTxt=n=>'★'.repeat(n)+'☆'.repeat(3-n);

/* sound */
let ac;const au=()=>{try{ac??=new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}};
function tone(f,d=.15,type='sine',v=.25,at=0,f2){if(!snd||!ac)return;const o=ac.createOscillator(),a=ac.createGain(),s=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);a.gain.setValueAtTime(v,s);a.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(a).connect(ac.destination);o.start(s);o.stop(s+d)}
const S={drum:()=>tone(170,.16,'sine',.4,0,70),tick:()=>tone(520,.05,'triangle',.15),bad:()=>tone(200,.3,'sawtooth',.1,0,90),
smash(){tone(900,.12,'square',.08,0,120);tone(1700,.2,'triangle',.12,.03,500);tone(120,.25,'sine',.4,0,50)},
good(){[523,659,784].forEach((f,i)=>tone(f,.18,'triangle',.2,i*.09))},
win(){[0,.18,.27,.45,.63,.72,.9].forEach((a,i)=>tone(i%3?230:150,.16,'sine',.4,a,80));[523,587,659,784,1046].forEach((f,i)=>tone(f,.25,'triangle',.16,i*.18))}};

/* drawing helpers */
const el=(g,x,y,rx,ry,c,a=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,TAU);g.fill()};
const bx=(g,x,y,w,h,c,r=0)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const ph=(g,d,c)=>{g.fillStyle=c;g.fill(new Path2D(d))};
const ln=(g,p,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
const at=(g,x,y,s,r,f)=>{g.save();g.translate(x,y);g.rotate(r);typeof s=='number'?g.scale(s,s):g.scale(...s);f();g.restore()};
let demo=false;function txt(g,s,x,y,z=34,c='#fff',o='#3b0d14'){if(demo)return;g.font=`800 ${z}px "Gemunu Libre","Noto Sans Sinhala",sans-serif`;g.textAlign='center';g.lineJoin='round';if(o){g.strokeStyle=o;g.lineWidth=z/4;g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)}
function palm(g,x,y,s){at(g,x,y,s,0,()=>{ph(g,'M-7 0C-2-80 4-140 22-200L32-198C18-130 12-70 11 0Z','#8a5a33');['M27-200C-10-240-60-230-84-186C-50-204-10-206 27-200Z','M27-200C10-256-30-276-64-266C-30-250 0-230 27-200Z','M27-200C40-256 80-272 112-258C78-246 50-228 27-200Z','M27-200C70-230 116-218 134-172C104-194 66-204 27-200Z','M27-200C0-190-30-160-34-124C-12-150 10-176 27-200Z','M27-200C52-186 76-158 78-124C60-150 44-176 27-200Z'].forEach((d,i)=>ph(g,d,i%2?'#2d8a43':'#1f7038'));el(g,20,-192,9,9,'#d98a1f');el(g,36,-190,9,9,'#c27312')})}
function flags(g,y=36,sag=34){const c=['#d92a1c','#ffc526','#1f7038','#f47b20','#fff'];g.strokeStyle='#5a2a18';g.lineWidth=2;g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(300,y+sag*2,600,y);g.stroke();for(let i=0;i<15;i++){const u=(i+.5)/15,yy=y+4*sag*u*(1-u),x=u*600;g.fillStyle=c[i%5];g.beginPath();g.moveTo(x-14,yy);g.lineTo(x+14,yy);g.lineTo(x,yy+30);g.fill()}}
function bg(g,gr=440){const k=g.createLinearGradient(0,0,0,gr);k.addColorStop(0,'#6cc7e6');k.addColorStop(1,'#ffe9a8');g.fillStyle=k;g.fillRect(0,0,600,600);el(g,470,130,52,52,'#fff3bf');
ph(g,`M0 ${gr-50}C140 ${gr-120} 280 ${gr-80} 380 ${gr-50}S540 ${gr-100} 600 ${gr-70}V600H0Z`,'#a4cf6a');palm(g,50,gr,.95);palm(g,530,gr-8,.8);palm(g,140,gr-20,.6);
bx(g,0,gr-10,600,620-gr,'#5fae4c');ph(g,`M0 ${gr+50}C200 ${gr+20} 400 ${gr+70} 600 ${gr+40}V600H0Z`,'#4a9640');flags(g)}
const SK='#a5643a';
/* figure, feet at 0,0, faces right */
function man(g,x,y,s,o={}){at(g,x,y,o.flip?[-s,s]:s,o.rot||0,()=>{const top=o.top||'#fff',low=o.low||'#d92a1c',f=o.feet||[[-14,0],[14,0]];
if(o.a2)ln(g,[[-6,-98],o.e2||[(-6+o.a2[0])/2,(-98+o.a2[1])/2+8],o.a2],11,'#8a4e2a');
f.forEach(q=>{ln(g,[[q[0]*.5,-50],q],13,SK);el(g,q[0]+5,q[1]-3,11,6,SK)});
if(o.sit)ph(g,'M-20-62H18C40-60 52-50 52-36L50-14H28L22-36H-20Z',low);else ph(g,'M-20-64H20L26-18H-26Z',low);
g.save();bx(g,-20,-110,40,50,top,12);bx(g,6,-108,14,46,'rgba(59,13,20,.12)',8);g.restore();bx(g,-21,-66,42,7,'#ffc526',2);
bx(g,-6,-120,13,16,SK,4);if(o.girl)ph(g,'M-22-140C-34-120-34-96-24-82C-14-96-10-112-6-124Z','#24100c');
el(g,2,-136,23,24,SK);ph(g,'M-22-134C-26-164 18-172 26-146C12-152-4-150-10-140L-12-126C-18-126-22-128-22-134Z','#24100c');
if(o.blind){bx(g,-21,-146,46,13,'#d92a1c',3);ph(g,'M-20-142L-40-130L-34-124L-20-134Z','#a81c12')}else{el(g,10,-138,3.2,o.shut?1:4,'#24100c');el(g,20,-138,2.8,o.shut?1:4,'#24100c')}
if(o.mouth)el(g,17,-123,o.mouth,o.mouth*1.1,'#5a1010');else{g.strokeStyle='#5a1010';g.lineWidth=3;g.beginPath();o.sad?g.arc(14,-118,6,3.6,5.9):g.arc(13,-128,7,.3,2.4);g.stroke()}
if(o.a1)ln(g,[[6,-98],o.e1||[(6+o.a1[0])/2,(-98+o.a1[1])/2+8],o.a1],12,SK)})}
function pot(g,x,y,r,mark){at(g,x,y,r/40,0,()=>{ph(g,'M-16-34C-54-26-52 34-14 40H14C52 34 54-26 16-34Z','#bf5c2c');ph(g,'M16-34C54-26 52 34 14 40H-2C36 26 36-20 8-34Z','#96411a');bx(g,-22,-44,44,11,'#8a3a16',4);el(g,-24,-6,6,14,'#dd8150',.3);if(mark){for(let i=0;i<7;i++)el(g,-33+i*11,2+Math.sin(i/6*Math.PI)*10,7,7,i%2?'#ffc526':'#fff')}})}
function elephant(g,x,y,s,fl,eye){at(g,x,y,fl?[-s,s]:s,0,()=>{const a='#8b93a3',b='#6d7586';
ln(g,[[-128,-20],[-146,20],[-142,50]],7,b);[[-82,b],[52,b],[-104,a],[26,a]].forEach(([q,c])=>{bx(g,q,40,44,92,c,10);for(let i=0;i<3;i++)el(g,q+9+i*13,128,6,5,'#f0e2c8')});
el(g,-24,0,112,78,a);ph(g,'M-128 24C-90 84 60 90 84 20C70 66-60 60-128 24Z',b);ph(g,'M-84-64C-60-86 20-88 44-66L52 26H-90Z','#c9210f');ph(g,'M-91 16H51L52 30H-92Z','#ffc526');for(let i=0;i<5;i++)el(g,-70+i*26,-22,8,8,'#ffc526');
ph(g,'M136-40C176-10 170 50 164 90C160 118 190 116 190 98L204 100C204 138 142 142 140 96C140 60 128 40 112 26Z',a);ph(g,'M112 26C128 40 140 60 140 96C146 70 144 40 130 16Z',b);
el(g,100,-34,56,56,a);ph(g,'M116 14C132 34 156 38 176 30C160 24 146 14 140 2Z','#fff6e0');
el(g,64,-26,34,48,b,.15);el(g,62,-24,25,38,'#c99a94',.15);bx(g,90,-94,34,14,'#ffc526',5);
if(eye){el(g,124,-46,9,9,'#fff');el(g,126,-45,5,5,'#1c1016')}})}
const cloth=(g,a=1)=>{g.save();g.globalAlpha=a;g.fillStyle='#7d130c';g.fillRect(0,0,600,600);g.strokeStyle='rgba(255,197,38,.1)';g.lineWidth=5;for(let i=0;i<=600;i+=40){g.strokeRect(i,-10,20,620);g.strokeRect(-10,i,620,20)}g.restore()};
const cap=(g,s,y=560)=>txt(g,s,300,y,32,'#ffd75e');
/* particles */
const parts=()=>{let a=[];return{burst(x,y,c,n=22,v=260){for(let i=0;i<n;i++){const q=R(0,TAU),w=R(.2,1)*v;a.push({x,y,vx:Math.cos(q)*w,vy:Math.sin(q)*w-90,l:R(.5,1.1),c:c[i%c.length],r:R(4,11),a:R(0,6)})}},up(d){a=a.filter(p=>(p.l-=d)>0);a.forEach(p=>{p.x+=p.vx*d;p.y+=p.vy*d;p.vy+=600*d;p.a+=d*6})},draw(g){a.forEach(p=>at(g,p.x,p.y,1,p.a,()=>{g.fillStyle=p.c;g.beginPath();g.moveTo(-p.r,p.r*.6);g.lineTo(p.r,p.r*.4);g.lineTo(0,-p.r);g.fill()}))}}};
const CLAY=['#bf5c2c','#96411a','#dd8150'],GOLD=['#ffc526','#fff3bf','#f2452c'];

/* ---------- games ---------- */
let finish=()=>{};
const G=[
{id:'kana-mutti',si:'කණා මුට්ටි බිඳීම',en:'Kana mutti',s:['ඇස් බැඳගෙන නියම මුට්ටිය බිඳින්න','Break the right pot blindfolded'],u:['ලකුණු','points'],
how:['මල් මාලය ඇති මුට්ටිය මතක තබාගන්න. ඇස් බැඳුණු පසු, එය ඇතැයි සිතෙන තැන තට්ටු කරන්න. වටයකට පහර තුනයි. වැරදුණොත් පිරිස දිශාව කියයි.','Remember the pot with the flower garland. Once the blindfold is on, tap where you think it is. You get three strikes a round, and the crowd shouts a direction when you miss.'],
tr:['ඇස් බැඳගත් තරගකරු පොල්ලක් රැගෙන එල්ලා ඇති මුට්ටි අතරින් තෑග්ග ඇති එක බිඳිය යුතුයි. අනෙක් ඒවායේ බොහෝ විට වතුර!','A blindfolded player swings a stick at a row of hanging clay pots. One holds the prize; others often hold water.'],
make(){let r=0,sc=0,n,T=0,st='look',pr,hits,msg='',stick=0,sx=300,brk={},amp,P=parts();
const next=()=>{r++;n=Math.min(6,2+r);pr=Math.floor(R(0,n));hits=3;st='look';T=0;msg='';brk={};amp=r<2?0:12+r*5};next();
const X=i=>70+460*(n==1?.5:i/(n-1))+Math.sin(clock*1.5)*amp,Y=i=>215+(i%2)*46;let clock=0;
return{hud:()=>[t(`වටය ${r}/5`,`Round ${r}/5`),t(`පහර ${hits}`,`Strikes ${hits}`)+' · '+sc],
update(d){T+=d;clock+=d;stick=Math.max(0,stick-d*3);P.up(d);if(st=='look'&&T>Math.max(1.5,2.8-r*.25)){st='blind';T=0}if(st=='show'&&T>1.9){if(r==5)finish(sc,sc>=12?3:sc>=8?2:sc>=4?1:0);else next()}},
tap(x,y){if(st!='blind'||stick>.3)return;stick=1;sx=x;hits--;let h=-1;for(let i=0;i<n;i++)if(!brk[i]&&Math.hypot(x-X(i),y-Y(i))<44)h=i;
if(h==pr){brk[h]=1;sc+=hits+1;st='show';T=0;msg=t('නියමයි! ','Broken! ')+'+'+(hits+1);P.burst(X(h),Y(h),[...CLAY,...GOLD],44);S.smash();S.good();return}
if(h>=0){brk[h]=1;P.burst(X(h),Y(h),['#7fd0ef','#cdefff','#bf5c2c'],30);S.smash();msg=t('වතුර මුට්ටිය! ','Water pot! ')}else{S.bad();msg=t('හිස් පහරක්! ','You hit air! ')}
if(!hits){st='show';T=0;msg=t('අවස්ථා ඉවරයි','Out of strikes')}else msg+=Math.abs(X(pr)-x)<30?t('උඩ පහළ බලන්න','Right line, wrong height'):X(pr)<x?t('වමට!','Go left!'):t('දකුණට!','Go right!')},
draw(g){bg(g);bx(g,16,110,14,400,'#7a4a28',4);bx(g,570,110,14,400,'#7a4a28',4);ln(g,[[20,122],[580,122]],8,'#8a5a33');
for(let i=0;i<n;i++)if(!brk[i]){ln(g,[[X(i),124],[X(i),Y(i)-40]],3,'#e8d3a0');pot(g,X(i),Y(i),38,i==pr)}
const a=stick>0?-1+stick*1.1:-.6;man(g,clamp(sx-30,60,520),520,1,{blind:1,top:'#fff',low:'#1f6fb5',a1:[44,-120-stick*30]});at(g,clamp(sx-30,60,520)+44,400-stick*30,1,a,()=>bx(g,-6,-120,11,150,'#8a4a20',5));
if(st=='blind'){cloth(g);cap(g,msg||t('දැන් පහර දෙන්න!','Strike now!'),320)}else if(st=='show')cap(g,msg);else cap(g,t('මල් මාලය ඇති මුට්ටිය මතක තබාගන්න','Remember the garlanded pot'));P.draw(g)}}}},

{id:'aliya',si:'අලියාට ඇස තැබීම',en:'Eye on the elephant',s:['ඇස් පියාගෙන අලියාගේ ඇස තබන්න','Mark the elephant’s eye from memory'],u:['ලකුණු','points'],ctl:[['go','ඇස තබන්න','Mark the eye']],
how:['අලියාගේ ඇස තිබිය යුතු තැන මතක තබාගන්න. ඇස් බැඳුණු පසු අත එහා මෙහා යයි. අත නියම තැනට ආ විට බොත්තම ඔබන්න.','Study where the elephant’s eye belongs. Once you are blindfolded, your hand drifts about. Press the button when it reaches the right spot.'],
tr:['පුවරුවක ඇඳි ඇසක් නැති අලියෙක් ඉදිරියට ඇස් බැඳගත් තරගකරු ගොස් ඇස ලකුණු කරයි. ළඟම ලකුණට ජයයි.','An elephant is drawn on a board without an eye. Blindfolded players walk up and mark it, and the closest mark wins.'],
make(){let r=0,sc=0,st,T,x,y,s,f,ph0,hx=300,hy=300,m,got=0;const next=()=>{r++;st='look';T=0;s=R(.95,1.25);f=r%2==0;x=R(255,345);y=R(260,330);ph0=R(0,6);m=null};next();
const eye=()=>[x+(f?-1:1)*124*s,y-46*s];
const go=()=>{if(st!='blind')return;m=[hx,hy];const e=eye(),d=Math.hypot(hx-e[0],hy-e[1]);got=Math.round(clamp(108-d*.75,0,100));sc+=got;st='show';T=0;got>60?S.good():S.bad()};
return{hud:()=>[t(`වටය ${r}/5`,`Round ${r}/5`),sc+''],tap:go,btn:(i,d)=>d&&go(),
update(d){T+=d;if(st=='look'&&T>2.8){st='blind';T=0}if(st=='blind'){const q=T*(.8+r*.1)+ph0;hx=300+225*Math.sin(q*1.13);hy=270+150*Math.sin(q*1.71+1)}if(st=='show'&&T>2.3){if(r==5)finish(sc,sc>=390?3:sc>=260?2:sc>=130?1:0);else next()}},
draw(g){bg(g,470);bx(g,60,470,16,120,'#7a4a28');bx(g,524,470,16,120,'#7a4a28');bx(g,18,88,564,410,'#7a4a28',8);bx(g,30,100,540,386,'#fff6dc',4);elephant(g,x-10*s,y,s*.98,f,st=='show'&&got>94);
if(st=='blind'){cloth(g);g.strokeStyle='rgba(255,233,196,.35)';g.lineWidth=3;g.strokeRect(30,100,540,386);at(g,hx,hy,1,0,()=>{ln(g,[[0,0],[16,26]],8,'#fff');bx(g,10,20,46,40,SK,14);ln(g,[[16,28],[34,24]],12,SK);ln(g,[[46,52],[84,110]],24,SK)});cap(g,t('නියම තැනදී ඔබන්න','Press at the right spot'),545)}
if(m){const e=eye();el(g,m[0],m[1],13,13,'#fff');el(g,m[0],m[1],8,8,'#1c1016');g.strokeStyle='#d92a1c';g.lineWidth=4;g.beginPath();g.arc(e[0],e[1],19,0,TAU);g.stroke();cap(g,(got>85?t('හරියටම හරි! ','Spot on! '):got>50?t('ළඟයි! ','Close! '):t('අයියෝ! ','Aiyo! '))+'+'+got,550)}else if(st=='look')cap(g,t('ඇස තිබිය යුතු තැන මතක තබාගන්න','Remember where the eye goes'),550)}}}},

{id:'kamba',si:'කඹ ඇදීම',en:'Tug of war',s:['වේගයෙන් තට්ටු කර කඹය අදින්න','Tap fast to drag the rope your way'],u:['කණ්ඩායම් පරාජය කළා','teams beaten'],two:1,ctl:[['a','අදින්න!','Pull!']],
how:['වේගයෙන් තට්ටු කරන්න (හෝ Space). කණ්ඩායම් තුනක් පරාජය කරන්න. දෙදෙනෙකුට නම් වම් පැත්ත A යතුර, දකුණු පැත්ත L යතුර.','Tap as fast as you can, or use Space. Beat three teams, each stronger than the last. With two players, left uses A and right uses L.'],
tr:['ගම දෙකට බෙදී කඹය දෙපැත්තට අදින මේ තරගය අවුරුදු උත්සවයේ හඬ නැඟෙනම මොහොතයි.','Two teams haul on one rope while everyone shouts for their side. It is usually the loudest moment of the festival.'],
make(two){let lv=1,p=0,v=0,st='go',T=0,k=0,won=0,go=two?2:0;const pull=q=>{if(st!='go'||T<.6)return;v+=q*34;k++;S.drum()};
return{hud:()=>[two?t('දෙදෙනෙක්','2 players'):t(`කණ්ඩායම ${lv}/3`,`Team ${lv}/3`),''],tap:x=>pull(two&&x>300?1:-1),btn:(i,d)=>d&&pull(i=='b'?1:-1),
update(d){T+=d;if(st=='go'){if(T>.6&&!two)v+=34*[0,3,4.3,5.6][lv]*(1+.3*Math.sin(T*2.1))*d;v*=Math.exp(-3.2*d);p+=v*d*1.5;if(Math.abs(p)>120){st='end';T=0;won=p<0;won||two?S.good():S.bad()}}else if(T>1.8){if(two)finish(null,3,won?t('වම් කණ්ඩායම දිනුවා!','Left team wins!'):t('දකුණු කණ්ඩායම දිනුවා!','Right team wins!'));else if(!won)finish(lv-1,lv-1);else if(lv==3)finish(3,3);else{lv++;p=v=T=0;st='go'}}},
draw(g){bg(g);bx(g,298,455,5,90,'#fff');[180,420].forEach(x=>bx(g,x-2,465,4,70,'#d92a1c'));const j=Math.sin(k)*3,o=clamp(p,-150,150);ln(g,[[-20+o,440],[620+o,440]],9,'#e0b96a');ln(g,[[-20+o,443],[620+o,443]],2,'#a67a30');
const fell=st=='end';[[40,'#fff','#d92a1c'],[105,'#ffc526','#d92a1c'],[170,'#fff','#d92a1c']].forEach(([x,a,b],i)=>man(g,x+o,520+(i%2)*6,.92,{flip:0,rot:fell&&!won?.5:-.28+j*.01,top:a,low:b,girl:i==1,a1:[42,-80],a2:[24,-82],feet:[[-4,0],[30,-4]],sad:fell&&!won}));
[[430,'#fff','#1f6fb5'],[495,'#8fd3e8','#1f6fb5'],[560,'#fff','#1f6fb5']].forEach(([x,a,b],i)=>man(g,x+o,520+(i%2)*6,.92+(two?0:lv*.03),{flip:1,rot:fell&&won?-.5:.28-j*.01,top:a,low:b,girl:i==0,a1:[42,-80],a2:[24,-82],feet:[[-4,0],[30,-4]],sad:fell&&won}));
ph(g,`M${290+o} 440H${310+o}L${318+o} 482L${300+o} 474L${282+o} 482Z`,'#d92a1c');if(fell)txt(g,two?(won?t('වම දිනුවා!','Left wins!'):t('දකුණ දිනුවා!','Right wins!')):won?t('අපි දිනුවා!','We won!'):t('අනේ, පැරදුණා','They got us'),300,280,58,'#ffd75e');else if(T<.6)txt(g,t('සූදානම්…','Ready…'),300,280,54,'#ffd75e');else if(T<1.4)txt(g,t('අදින්න!','Pull!'),300,280,64,'#ffd75e')}}}},

{id:'lissana-gaha',si:'ලිස්සන ගහ නැගීම',en:'Greasy pole',s:['ලිස්සන්න කලින් කොඩියට නගින්න','Reach the flag before you slide down'],u:['ලකුණු','points'],ctl:[['l','වම් අත','Left hand'],['r','දකුණු අත','Right hand']],
how:['වම සහ දකුණ මාරුවෙන් මාරුවට ඔබන්න (← → යතුරු). එකම අත දෙවරක් ඔබුවොත් ලිස්සයි. දිලිසෙන තෙල් තැන් වේගයෙන් පසු කරන්න.','Alternate left and right, or use the ← → keys. The same hand twice makes you slip. Hurry through the shiny grease patches.'],
tr:['තෙල් හෝ ග්‍රීස් ගෑ උස පුවක් ගසක මුදුනේ ඇති කොඩිය හෝ තෑග්ග ගන්නට තරුණයෝ උත්සාහ කරති.','A tall arecanut trunk is greased and a flag or prize is tied to the top. Climbers often stand on each other’s shoulders to get there.'],
make(){let h=0,T=45,last='',sl=0,top=0,W=0,P=parts();const gz=[24,46,66,86],inG=()=>gz.some(q=>h>q&&h<q+7);
const go=i=>{if(top||T<=0)return;if(i==last){h=Math.max(0,h-3);sl=.4;S.bad()}else{h+=1.7;last=i;S.tick()}if(h>=100){h=100;top=1;W=0;S.win();P.burst(300,190,GOLD,50)}};
return{hud:()=>[t(`උස ${Math.round(h)}%`,`Height ${Math.round(h)}%`),t(`තත්. ${Math.ceil(T)}`,`${Math.ceil(T)}s`)],tap:x=>go(x<300?'l':'r'),btn:(i,d)=>d&&go(i),
update(d){P.up(d);sl=Math.max(0,sl-d);if(top){W+=d;if(W>1.6)finish(100+Math.ceil(T)*5,T>20?3:2)}else{T-=d;h=Math.max(0,h-d*(inG()?5:3));if(T<=0){T=0;finish(Math.round(h),h>=50?1:0)}}},
draw(g){const o=h*22;g.save();g.translate(0,o*.25);bg(g);g.restore();if(h>28)flags(g);const Y=q=>470-(q*22-o);
const y0=Y(0)+60,y1=Y(100)-190;bx(g,284,y1,32,y0-y1,'#a8824f');bx(g,302,y1,14,y0-y1,'#86622f');for(let q=-2;q<110;q+=3){const y=Y(q);if(y>-20&&y<620&&y>y1)bx(g,284,y,32,4,'#6f4e22')}
gz.forEach(q=>{const y=Y(q+7)-110,z=7*22;if(y<620&&y+z>0){bx(g,281,y,38,z,'rgba(255,214,60,.85)',12);bx(g,289,y+12,6,z-40,'#fff9d8',3)}});
ln(g,[[300,y1],[300,y1-70]],6,'#5a2a18');ph(g,`M302 ${y1-70}C340 ${y1-90} 350 ${y1-50} 392 ${y1-66}V${y1-20}C350 ${y1-6} 340 ${y1-42} 302 ${y1-24}Z`,'#d92a1c');el(g,346,y1-44,11,11,'#ffc526');
const q=last=='r'?1:0,sh=sl?R(-4,4):0;at(g,300+sh,470,1.15,0,()=>{ln(g,[[-22,-30],[-36,-6],[-6,10]],16,SK);ln(g,[[22,-30],[36,-6],[6,10]],16,SK);ln(g,[[-20,-94],[-40,-110-(q?0:24)],[-8,-128-(q?0:24)]],13,SK);ln(g,[[20,-94],[40,-110-(q?24:0)],[8,-128-(q?24:0)]],13,SK);
ph(g,'M-28-50H28L30-14H-30Z','#1f6fb5');bx(g,-26,-108,52,62,SK,16);bx(g,8,-106,18,58,'#8a4e2a',10);bx(g,-28,-54,56,9,'#ffc526',3);el(g,0,-128,24,25,'#24100c');el(g,-24,-124,5,8,SK);el(g,24,-124,5,8,SK)});P.draw(g);if(top)txt(g,t('කොඩිය ගත්තා!','You got the flag!'),300,330,52,'#ffd75e')}}}},

{id:'kotta-pora',si:'කොට්ට පොර',en:'Pillow fight',s:['කොට්ටෙන් ගසා බිම හෙළන්න','Knock your rival off the pole'],u:['තරගකරුවන් පරාජය කළා','rivals beaten'],ctl:[['g','වළකින්න','Block'],['h','ගහන්න!','Hit!']],
how:['වම් බොත්තම (← ) තද කරගෙන වළකින්න, දකුණු බොත්තමෙන් (→) ගහන්න. ප්‍රතිවාදියා කොට්ටය ඔසවන විට වළකින්න. ඔහු කොට්ටයෙන් ආවරණය වී සිටින විට ගැහුවොත් ඔබේ සමබරතාව අඩු වේ.','Hold Block (←) and press Hit (→). Block when your rival raises the pillow. Hitting while they cover themselves costs you balance.'],
tr:['එක් අතක් පිටුපසට කරගෙන පොල්ලක වාඩි වී, කොට්ටයකින් පමණක් ප්‍රතිවාදියා බිම හෙළිය යුතුයි.','Two rivals straddle a raised pole, one hand held behind the back, and swing pillows until somebody falls off.'],
make(){let lv=1,me=100,op=100,gd=0,cd=0,sw=0,st='idle',T=1,os=0,ph='go',W=0,win=0,P=parts();
const hit=()=>{if(ph!='go'||cd>0||gd)return;cd=.5;sw=1;S.drum();if(st=='guard'){me-=17;S.tick()}else{op-=st=='idle'?9:20;P.burst(345,290,['#fff','#ffe9c4'],14,180)}};
return{get s(){return st},hud:()=>[t(`තරගකරු ${lv}/3`,`Rival ${lv}/3`),''],tap(x){x>=300&&hit()},btn(i,d){if(i=='g')gd=d;else if(d)hit()},
update(d){P.up(d);cd-=d;sw=Math.max(0,sw-d*4);os=Math.max(0,os-d*4);if(ph=='go'){T-=d;me=Math.min(100,me+3*d);op=Math.min(100,op+(1.5+lv)*d);if(T<=0){if(st=='wind'){os=1;S.drum();me-=gd?2:20+lv*2;if(!gd)P.burst(255,290,['#fff','#ffe9c4'],14,180);st='rec';T=.75-lv*.12}else if(st=='rec'||st=='guard'){st='idle';T=R(.3,.9)}else if(Math.random()<.6){st='wind';T=.72-lv*.1}else{st='guard';T=R(.6,1.1)}}
if(op<=0||me<=0){win=op<=0;ph='fall';W=0;win?S.good():S.bad()}}else{W+=d;if(W>1.9){if(!win)finish(lv-1,lv-1);else if(lv==3)finish(3,3);else{lv++;me=op=100;st='idle';T=1;ph='go'}}}},
draw(g){bg(g,400);el(g,300,560,260,46,'#d9a441');el(g,300,548,240,36,'#f0c55e');for(let i=0;i<26;i++)ln(g,[[80+i*17,545+(i*37%22)],[96+i*17,536+(i*53%26)]],3,'#c48c28');
[110,490].forEach(x=>{ln(g,[[x-34,560],[x+10,400]],14,'#6b3a22');ln(g,[[x+34,560],[x-10,400]],14,'#7a4a28')});
const pil=(x,y,r,c)=>at(g,x,y,1,r,()=>{ph2(g,c)}),f=ph=='fall'?Math.min(1,W*1.6):0;
const fig=(mx,fl,bal,guard,wind,s,c,falls)=>{const dir=fl?-1:1,lean=-(100-bal)/100*.35*dir,F=falls?f:0;at(g,mx,415+F*120,1,lean-dir*F*1.6,()=>{const hx=guard?34:wind?-34:s>0?70:26,hy=guard?-92:wind?-150:s>0?-100:-80;man(g,0,28,1.15,{flip:fl,sit:1,feet:[[34,14],[44,8]],top:c[0],low:c[1],a1:[hx,hy],sad:bal<35});at(g,dir*hx*1.15,28+hy*1.15,1,dir*(guard?0:wind?-.7:s>0?1.3:.4),()=>ph2(g,c[2]))})};
bx(g,60,396,480,24,'#8a5a33',10);bx(g,60,410,480,10,'#5f381b',6);
fig(222,0,me,gd,0,sw,['#fff','#d92a1c','#ffc526'],ph=='fall'&&!win);fig(378,1,op,st=='guard',st=='wind',os,[['#8fd3e8','#1f6fb5','#fff'],['#ffc526','#1f7038','#fff'],['#f47b20','#3b0d14','#fff']][lv-1],ph=='fall'&&win);
[[20,me,'#ffc526',t('ඔබ','You')],[340,op,'#fff',t('ප්‍රතිවාදියා','Rival')]].forEach(([x,v,c,n])=>{bx(g,x,104,240,22,'#3b0d14',11);bx(g,x+3,107,Math.max(0,234*clamp(v,0,100)/100),16,v<35?'#f2452c':c,8);txt(g,n,x+120,154,24)});
if(st=='wind'&&ph=='go')txt(g,'!',420,226,60,'#f2452c','#fff');P.draw(g);if(f)txt(g,win?t('වැටුණා! දිනුවා!','Down they go!'):t('ඔබ වැටුණා','You fell'),300,250,52,'#ffd75e')}}}},

{id:'banis',si:'බනිස් කෑම',en:'Bun eating',s:['අත් නැතුව එල්ලෙන බනිස් කන්න','Eat the swinging bun, no hands'],u:['හපන','bites'],ctl:[['b','හපන්න!','Bite!']],
how:['බනිස් ගෙඩිය කට ළඟට එන මොහොතේම තට්ටු කරන්න (හෝ Space). කලින් හෝ පසුව හැපුවොත් මොහොතක් අහිමි වේ. තත්පර 30යි.','Tap (or press Space) just as the bun swings past the mouth. Bite too early or late and you lose a moment. You have 30 seconds.'],
tr:['නූල් වල එල්ලූ බනිස්, අත් පිටුපසට කරගෙන කටින් පමණක් කා ඉවර කළ යුතුයි. පළමුව කා ඉවර කරන්නා ජයගනී.','Buns hang from strings and players race to finish theirs with their hands behind their backs.'],
make(){let T=30,n=0,a=0,sp=2.1,A=.62,lock=0,mo=0,msg='',mt=0,P=parts();const pos=()=>{const q=A*Math.sin(a);return[300+Math.sin(q)*230,96+Math.cos(q)*230,q]};
const go=()=>{if(lock>0||T<=0)return;mo=1;const[x]=pos();if(Math.abs(x-300)<36){n++;lock=.32;P.burst(x,330,['#e6a04a','#fff0c9'],10,150);S.drum();msg=t('හම්!','Yum!');mt=.5;if(n%5==0){sp=Math.min(4.4,sp+.45);A=Math.min(.95,A+.07);S.good();msg=t('තව එකක්!','Next bun!');mt=.9}}else{lock=.7;S.bad();msg=t('වැරදුණා!','Missed!');mt=.6}};
return{hud:()=>[t(`හපන ${n}`,`Bites ${n}`),t(`තත්. ${Math.ceil(T)}`,`${Math.ceil(T)}s`)],tap:go,btn:(i,d)=>d&&go(),
update(d){T-=d;a+=d*sp;lock-=d;mt-=d;mo=Math.max(0,mo-d*4);P.up(d);if(T<=0){T=0;finish(n,n>=22?3:n>=14?2:n>=7?1:0)}},
draw(g){bg(g);bx(g,40,88,520,12,'#8a5a33',5);bx(g,40,88,12,430,'#7a4a28',4);bx(g,548,88,12,430,'#7a4a28',4);man(g,274,640,2.1,{top:'#fff',low:'#d92a1c',mouth:6+mo*5,a2:[-34,-60],e2:[-36,-84]});
const[x,y,q]=pos();ln(g,[[300,96],[x,y-22]],3,'#fff6dc');at(g,x,y+24,1,-q,()=>{const k=n%5;g.save();if(k){g.beginPath();g.rect(-80,-60,160,120);for(let i=0;i<k;i++){const an=.3+i*.62;g.moveTo(Math.cos(an)*42+20,Math.sin(an)*28);g.arc(Math.cos(an)*42,Math.sin(an)*28,20,0,TAU)}g.clip('evenodd')}el(g,0,4,46,32,'#b86a22');el(g,0,-3,46,28,'#e6a04a');el(g,-12,-13,20,8,'#f6cd82',-.2);bx(g,-46,6,92,5,'#8f4a12',2);g.restore()});P.draw(g);if(mt>0)txt(g,msg,300,220,48,'#ffd75e')}}}},

{id:'dehi-hendi',si:'දෙහි හැඳි තරගය',en:'Lime and spoon',s:['දෙහි ගෙඩිය නොවට්ටා දුවන්න','Run 100 m without dropping the lime'],u:['මීටර','metres'],ctl:[['l','වමට','Tilt left'],['r','දකුණට','Tilt right']],
how:['දෙහි ගෙඩිය එක පැත්තකට පෙරළෙන විට අනෙක් පැත්තේ බොත්තම තද කරගන්න (← → යතුරු). එය හැන්දේ මැද තබාගෙන මීටර 100 දුවන්න.','When the lime rolls one way, hold the button for the other way (← → keys). Keep it centred on the spoon for 100 metres.'],
tr:['හැන්ද කටින් අල්ලාගෙන, ඒ මත දෙහි ගෙඩියක් තබාගෙන දිවීමයි. දෙහි ගෙඩිය වැටුණොත් තරගයෙන් ඉවත්.','Runners carry the spoon handle in their teeth with a lime balanced on the end. Drop it and you are out.'],
make(){let u=.05,v=0,m=0,L0=0,R0=0,T=0,w=0,drop=0,done=0,W=0;
return{get s(){return u+v*.5},hud:()=>[t(`මීටර ${Math.floor(m)}/100`,`${Math.floor(m)}/100 m`),''],tap(){},btn(i,d){if(i=='l')L0=d;else R0=d},hold(x){L0=x!=null&&x<300;R0=x!=null&&x>=300},
update(d){if(done){W+=d;if(drop)drop+=d;if(W>1.5)finish(Math.floor(m),m>=100?3:m>=65?2:m>=30?1:0);return}T+=d;m+=d*(3.2+m*.025);w+=(R(-1,1)*(5+m*.05)-w*1.5)*d*4;v+=(u*(1.5+m*.012)+w*.35+(R0-L0)*2.5)*d;v*=Math.exp(-.9*d);u+=v*d;if(Math.abs(u)>1){done=1;drop=.01;S.bad()}if(m>=100){m=100;done=1;S.win()}},
draw(g){bg(g,300);bx(g,0,330,600,270,'#d79a5b');for(let i=-1;i<8;i++){bx(g,i*110-(m*22%110),330,60,6,'#fff');bx(g,i*110-(m*22%110),432,60,6,'#fff')}if(m>86)bx(g,300+(100-m)*22,240,10,190,'#d92a1c');
const r=Math.sin(T*11)*(done?0:1);man(g,250,420,1,{top:'#fff',low:'#1f7038',girl:1,feet:[[-18-r*14,-Math.max(0,r*14)],[18+r*14,-Math.max(0,-r*14)]],a1:[14+r*18,-70],a2:[-14-r*18,-70],sad:drop});if(!drop){ln(g,[[268,297],[312,292]],4,'#dfe6ea');el(g,316,284,8,8,'#7cc043')}
bx(g,60,446,480,140,'#3b0d14',18);at(g,300,540,1,(R0-L0)*.09,()=>{el(g,0,6,190,24,'#8d9aa3');el(g,0,0,190,22,'#e8eef1');el(g,0,2,166,14,'#b5c1c8')});
const X=300+u*180,Y=505+(drop?drop*drop*300:0)+Math.abs(u)*4;at(g,X,Y,1,u*5,()=>{el(g,0,0,34,32,'#7cc043');el(g,33,0,8,6,'#5b9a2c');el(g,-10,-12,9,5,'#c8ec8f',-.5)});
if(Math.abs(u)>.6&&!done)txt(g,u<0?'→':'←',u<0?500:100,500,48,'#ffd75e');if(done)txt(g,drop?t('දෙහි ගෙඩිය වැටුණා!','You dropped it!'):t('ඉලක්කයට ආවා!','Finished!'),300,190,50,'#ffd75e')}}}},

{id:'gaslabu',si:'ගස්ලබු ඇට ගණන',en:'Papaya seeds',s:['ඇට කීයක්දැයි අනුමාන කරන්න','Guess how many seeds are inside'],u:['ලකුණු','points'],ctl:'guess',
how:['ගස්ලබු ගෙඩිය තත්පර කිහිපයකට පමණක් විවෘත වේ. වැසුණු පසු ඇට ගණන තෝරා තහවුරු කරන්න.','The papaya opens for only a few seconds. Once it closes, choose your number and confirm.'],
tr:['ගෙඩියක ඇති ඇට ගණන හරියටම හෝ ආසන්නටම කියන අයට තෑගි ලැබෙන, වයස් භේදයක් නැති තරගයකි.','Everyone writes down a guess before the fruit is cut and counted. The nearest number takes the prize.'],
make(){let r=0,sc=0,N,sd,st,T,got,gs;const next=()=>{r++;N=Math.round(R(12+r*5,34+r*13));sd=[];let k=0;while(sd.length<N&&k++<9000){const a=R(0,TAU),q=Math.sqrt(Math.random()),x=Math.cos(a)*q*112,y=Math.sin(a)*q*62;if(sd.every(p=>Math.hypot(p[0]-x,p[1]-y)>(k<5000?13:9)))sd.push([x,y,R(0,3)])}N=sd.length;st='look';T=0};next();
return{hud:()=>[t(`වටය ${r}/5`,`Round ${r}/5`),sc+''],tap(){},btn(){},guess(v){if(st!='ask')return;gs=v;got=Math.round(clamp(100-Math.abs(v-N)/N*200,0,100));sc+=got;st='show';T=0;got>60?S.good():S.bad()},
update(d){T+=d;if(st=='look'&&T>2.6){st='ask';S.tick()}if(st=='show'&&T>2.6){if(r==5)finish(sc,sc>=400?3:sc>=280?2:sc>=140?1:0);else next()}},
draw(g){bg(g,330);bx(g,0,400,600,200,'#a8642f');bx(g,0,400,600,14,'#c98447');bx(g,0,480,600,4,'#87491d');el(g,300,452,250,34,'#6f3a14');
ph(g,'M70 320C40 210 210 170 340 190C460 208 548 250 550 310C548 400 440 446 300 446C170 446 86 410 70 320Z','#e08a1a');
if(st=='ask'){ph(g,'M70 320C40 210 210 170 340 190C460 208 548 250 550 310C520 250 400 226 300 226C180 226 90 250 70 320Z','#7fae3a');ph(g,'M90 340C200 400 420 400 540 330C520 420 400 446 300 446C180 446 100 410 90 340Z','#c06d0c');bx(g,540,300,26,14,'#5a7a2a',5);txt(g,t('ඇට කීයද?','How many seeds?'),300,340,46)}
else{ph(g,'M92 318C76 226 214 194 336 210C446 224 526 262 528 312C522 388 420 426 300 426C180 426 104 392 92 318Z','#ff9a3c');el(g,304,318,142,84,'#f2701d');el(g,304,322,134,76,'#ffb45e');sd.forEach(p=>{el(g,304+p[0],322+p[1],7,5.5,'#1c1410',p[2]);el(g,302+p[0],320+p[1],2,1.5,'#8f8a86')});if(st=='show'){txt(g,t(`ඇට ${N}යි · ඔබ කීවේ ${gs}`,`${N} seeds · you said ${gs}`),300,520,38);txt(g,'+'+got,300,172,54,'#ffd75e')}else txt(g,t('හොඳට බලන්න!','Look closely!'),300,520,38,'#ffd75e')}}}}}
];
function ph2(g,c){ph(g,'M-26-40C-10-34 10-34 26-40C22-14 22 14 26 40C10 34-10 34-26 40C-22 14-22-14-26-40Z',c);ph(g,'M12-37C18-38 22-39 26-40C22-14 22 14 26 40L12 37C16 12 16-12 12-37Z','rgba(59,13,20,.18)')}

/* ---------- shell ---------- */
const cv=$('cv'),g=cv.getContext('2d');let cur,game,run=false,two=false,last=0,held={};
function home(){$('grid').innerHTML=G.map(k=>`<a href="#${k.id}"><canvas width="600" height="600"></canvas><div><h3>${L(k.si,k.en)}</h3><small style="display:${innerWidth>640?'block':'none'}">${L(...k.s)}</small><span class="st" aria-label="${store.stars[k.id]||0}/3">${starTxt(store.stars[k.id]||0)}</span></div></a>`).join('');
const cs=$('grid').querySelectorAll('canvas');demo=true;G.forEach((k,i)=>k.make().draw(cs[i].getContext('2d')));demo=false;
const n=G.reduce((a,k)=>a+(store.stars[k.id]||0),0);$('tot').innerHTML=L(`තරු 24න් ${n}ක් එකතු කළා`,`${n} of 24 stars collected`);
const now=new Date(),d0=new Date(now.getFullYear(),now.getMonth(),now.getDate());let av=new Date(now.getFullYear(),3,14);if(av<d0)av=new Date(now.getFullYear()+1,3,14);const d=Math.round((av-d0)/864e5);$('cd').innerHTML=d?L(`අප්‍රේල් 14ට තව දින ${d}යි`,`${d} days to 14 April`):L('අද අලුත් අවුරුද්ද!','It’s New Year today!')}
$('nk').innerHTML=[['පරණ අවුරුද්දට නෑම','Old year bath','නානු ගා ස්නානය කර පරණ අවුරුද්දට සමු දෙයි.','A herbal bath closes the old year.'],['නොනගතය','Nonagathaya','වැඩ නවතා ආගමික වතාවත්වල යෙදෙන පුණ්‍ය කාලයයි. ක්‍රීඩාවලටත් හොඳම වේලාව!','Work stops for religious observance, and for games.'],['ලිප ගිනි මෙළවීම','Lighting the hearth','නැකතට ලිප ගිනි මොළවා කිරි උතුරවා කිරිබත් පිසියි.','At the auspicious time the hearth is lit for milk and kiribath.'],['ගනුදෙනු','Ganu-denu','පළමු ආහාරය ගෙන, බුලත් අතක් සමඟ මුදල් හුවමාරු කරයි.','The first meal, then money changes hands with betel leaves.'],['හිසතෙල් ගෑම','Oil anointing','වැඩිහිටියෝ ආශිර්වාද කරමින් හිසතෙල් ගාති.','Elders bless the family with herbal oil.']].map(a=>`<li><b>${L(a[0],a[1])}</b>${L(a[2],a[3])}</li>`).join('');

const unit=(v)=>`${v} ${t(...cur.u)}`;
function info(){$('gt').innerHTML=L(cur.si,cur.en);$('how').innerHTML=L(...cur.how);$('trad').innerHTML=L(...cur.tr);const b=store.best[cur.id];$('best').textContent=b==null?t('තවම නැහැ','None yet'):unit(b)+'  '+starTxt(store.stars[cur.id]||0)}
function controls(){const c=$('ctl');held={};if(cur.ctl=='guess'){c.innerHTML=`<button class="s q" id="gm" aria-label="-1">−</button><input type="range" id="gr" min="5" max="110" value="40" aria-label="seeds"><button class="s q" id="gp" aria-label="+1">+</button><output id="go">40</output><button id="gk">${L('තහවුරු කරන්න','Confirm')}</button>`;const s=()=>$('go').value=$('gr').value;$('gr').oninput=s;$('gm').onclick=()=>{$('gr').stepDown();s()};$('gp').onclick=()=>{$('gr').stepUp();s()};$('gk').onclick=()=>run&&game.guess(+$('gr').value);return}
const list=two?[['a','වම අදින්න','Left pulls'],['b','දකුණ අදින්න','Right pulls']]:cur.ctl||[];c.innerHTML=list.map(b=>`<button data-b="${b[0]}">${L(b[1],b[2])}</button>`).join('');
c.querySelectorAll('button').forEach(b=>{const i=b.dataset.b,up=()=>run&&game.btn(i,0);b.onpointerdown=e=>{try{b.setPointerCapture(e.pointerId)}catch(_){}run&&game.btn(i,1)};b.onpointerup=b.onpointercancel=up;b.oncontextmenu=e=>e.preventDefault();b.onclick=e=>{if(!e.detail&&run){game.btn(i,1);setTimeout(up,180)}}})}
function overlay(h){$('ov').hidden=!h;if(h)$('ov').innerHTML=h;const a=$('p1'),b=$('p2');if(a)a.onclick=()=>start(false);if(b)b.onclick=()=>start(true)}
const btns=(a,b)=>`<div><button id="p1">${L(a,b)}</button>${cur.two?`<button id="p2">${L('දෙදෙනෙක්','2 players')}</button>`:''}</div>`;
function intro(){run=false;two=false;game=cur.make();controls();info();hud();overlay(`<span class="d">${L(cur.si,cur.en)}</span><p>${L(...cur.s)}</p>${btns('පටන් ගන්න','Start')}`);paint()}
function start(x){au();two=x;game=cur.make(x);controls();overlay('');run=true;last=performance.now();S.drum();requestAnimationFrame(loop);document.activeElement?.blur()}
finish=(sc,stars,msg)=>{if(!run)return;run=false;let nw=false;if(sc!=null){nw=sc>(store.best[cur.id]??-1)&&sc>0;if(sc>(store.best[cur.id]??-1))store.best[cur.id]=sc;store.stars[cur.id]=Math.max(stars,store.stars[cur.id]||0);save()}stars>1?S.win():0;info();
overlay(`<span class="d">${msg||(stars==3?L('ජය වේවා! අවුරුදු ශූරයා!','Avurudu champion!'):stars?L('හොඳයි!','Well played!'):L('ආයෙත් උත්සාහ කරමු','Have another go'))}</span>${sc!=null?`<span class="st">${starTxt(stars)}</span><p>${L(sc+' '+cur.u[0],sc+' '+cur.u[1])}${nw?L(' · නව වාර්තාවක්!',' · new best!'):''}</p>`:''}${btns('නැවත','Play again')}`)};
function hud(){const h=game.hud();if($('h1').textContent!=h[0])$('h1').textContent=h[0];if($('h2').textContent!=h[1])$('h2').textContent=h[1]}
function paint(){g.setTransform(2,0,0,2,0,0);game.draw(g)}
let raf=0;function loop(n){if(n==raf)return;raf=n;if(!run)return;const d=clamp((n-last)/1000,0,.05);last=n;game.update(d);hud();paint();if(run)requestAnimationFrame(loop)}
const xy=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*600,(e.clientY-r.top)/r.height*600]};
cv.onpointerdown=e=>{if(!run)return;const[x,y]=xy(e);game.tap(x,y);if(game.hold){cv.setPointerCapture(e.pointerId);game.hold(x)}else if(cur.id=='kotta-pora'&&x<300)game.btn('g',1)};
cv.onpointerup=cv.onpointercancel=()=>{if(!run)return;game.hold?.(null);if(cur.id=='kotta-pora')game.btn('g',0)};
const KEY=e=>{const k=e.code,c=cur?.ctl;if(two)return k=='KeyA'?'a':k=='KeyL'?'b':null;if(!Array.isArray(c))return null;if(c.length==1)return k=='Space'?c[0][0]:null;return k=='ArrowLeft'||k=='KeyA'?c[0][0]:k=='ArrowRight'||k=='KeyD'||k=='Space'?c[1][0]:null};
addEventListener('keydown',e=>{const i=run&&KEY(e);if(!i)return;e.preventDefault();if(!e.repeat)game.btn(i,1)});addEventListener('keyup',e=>{const i=run&&KEY(e);if(i){e.preventDefault();game.btn(i,0)}});
function setLang(){document.body.dataset.lang=lang;document.documentElement.lang=lang;if(cur){info();if(!run)paint();hud()}else home()}
$('lang').onclick=()=>{lang=store.lang=lang=='si'?'en':'si';save();setLang()};
const sv=()=>{$('sndv').textContent=snd?'✓':'✕';$('snd').setAttribute('aria-pressed',snd)};$('snd').onclick=()=>{snd=store.snd=!snd;save();sv();au();S.drum()};sv();
function route(first){const h=location.hash.slice(1),k=G.find(q=>q.id==h);const was=cur;cur=k;run=false;$('homeview').hidden=!!k;$('playview').hidden=!k;if(k){intro();scrollTo({top:0,behavior:'instant'})}else{if(was||first===true)home();if(h=='games')$('games').scrollIntoView();else if(was)scrollTo({top:0,behavior:'instant'})}}
addEventListener('hashchange',route);document.body.dataset.lang=lang;document.documentElement.lang=lang;route(true);
document.fonts?.ready.then(()=>cur?!run&&paint():home());
}
