/* New Year's Day theme. Loaded by a.js from 1 to 3 January 2027 (Nairobi time) only; inert on every other day.
   Greeting bar, gold 2027 badge beside the logo, a fireworks show once per visit (the finale writes 2027 in light and
   ends in a gold waterfall), drifting gold sparkle afterwards, and a firework wherever a visitor taps the hero background. */
(function(){
if(document.getElementById('ny-theme'))return;
var GOLD='#D4A63A',RED='#E4151F',NAVY='#054F80';
var css='.ny-bar{position:relative;background:'+NAVY+';color:#fff;text-align:center;font-family:var(--sans,sans-serif);font-weight:700;font-size:.95rem;line-height:1.4;padding:10px 52px 10px 16px;border-bottom:4px solid '+RED+'}'+
'.ny-bar .ny-msg{background:linear-gradient(110deg,#fff 0%,#fff 40%,#f3d27a 50%,#fff 60%,#fff 100%);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:nyShine 6s linear infinite}'+
'.ny-bar .ny-mark{display:inline-block;color:'+GOLD+';margin:0 .55em;font-weight:400;animation:nyTwinkle 2.4s ease-in-out infinite}'+
'.ny-bar .ny-mark+.ny-again{margin-left:.75em}.ny-bar .ny-mark.ny-m2{animation-delay:1.2s}'+
'@keyframes nyTwinkle{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.7)}}'+
'.ny-bar .ny-again{background:none;border:0;color:#fff;font:inherit;font-weight:500;font-size:.85rem;text-decoration:underline;text-underline-offset:3px;cursor:pointer;margin-left:.75em;padding:0}'+
'.ny-x{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:32px;height:32px;border:0;border-radius:50%;background:transparent;color:#fff;font-size:1.4rem;line-height:1;cursor:pointer}'+
'.ny-x:hover{background:rgba(255,255,255,.16)}.ny-x:focus-visible,.ny-bar .ny-again:focus-visible{outline:3px solid #34A5DD;outline-offset:2px}'+
'.ny-year{position:relative;display:inline-flex;align-items:center;margin-left:10px;padding:3px 10px 4px;border:1.5px solid '+GOLD+';border-radius:999px;font-family:var(--serif,Georgia,serif);font-weight:600;font-size:1.05rem;letter-spacing:.06em;line-height:1;color:'+GOLD+';background:linear-gradient(110deg,#b8862a 0%,#f3d27a 30%,#b8862a 50%,#f3d27a 70%,#b8862a 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:nyShine 4.5s linear infinite,nyPulse 3s ease-out infinite}'+
'@keyframes nyShine{0%{background-position:100% 0}100%{background-position:-150% 0}}'+
'@keyframes nyPulse{0%{box-shadow:0 0 0 0 rgba(212,166,58,.45)}70%{box-shadow:0 0 0 10px rgba(212,166,58,0)}100%{box-shadow:0 0 0 0 rgba(212,166,58,0)}}'+
'.site-header .brand img.ny-logo{height:76px;width:auto;margin:0;filter:drop-shadow(0 2px 6px rgba(184,134,42,.22))}.site-header .brand img.ny-logo~.ny-year{display:none}@media (max-width:1240px){.site-header .brand img.ny-logo{height:60px}}@media (max-width:600px){.site-header .brand img.ny-logo{height:50px}}'+
'@media (max-width:600px){.ny-year{font-size:.9rem;padding:2px 8px 3px;margin-left:6px}}'+
'#ny-fx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999}'+
'.ny-hint{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);z-index:3;font-family:var(--sans,sans-serif);font-size:.8rem;letter-spacing:.02em;color:rgba(243,210,122,.95);background:rgba(4,30,52,.6);border:1px solid rgba(212,166,58,.45);border-radius:999px;padding:6px 14px;pointer-events:none;opacity:0;transition:opacity .8s;white-space:nowrap}'+
'.ny-hint.on{opacity:1}'+
'@media (max-width:600px){.ny-bar{font-size:.85rem;padding:8px 46px 8px 12px}.ny-bar .ny-mark{display:none}}'+
'@media (prefers-reduced-motion:reduce){.ny-year,.ny-bar .ny-msg,.ny-bar .ny-mark{animation:none;background:none}.ny-bar .ny-msg{-webkit-text-fill-color:#fff}.ny-year{-webkit-text-fill-color:'+GOLD+'}}'+
'@media print{.ny-bar,#ny-fx,.ny-year,.ny-hint{display:none}}';
var st=document.createElement('style');st.id='ny-theme';st.textContent=css;document.head.appendChild(st);

function get(k){try{return sessionStorage.getItem(k)==='1'}catch(e){return false}}
function set(k){try{sessionStorage.setItem(k,'1')}catch(e){}}
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- fireworks engine ---------- */
var COLS=['#F3D27A','#D4A63A','#E4151F','#FFFFFF','#34A5DD','#FF5A5F','#9ED8F5'];
var TYPES=['peony','chrys','willow','ring','palm','crossette','glitter','double','crackle'];
var c=null,x=null,W=0,H=0,dpr=1,scale=1,raf=0,last=0,parts=[],rockets=[],timers=[],emit=[],flash=0,showing=false,sparkleUntil=0;
var sprites={};
function sprite(col){if(sprites[col])return sprites[col];var s=document.createElement('canvas');s.width=s.height=64;var g=s.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
  r.addColorStop(0,'#fff');r.addColorStop(.18,col);r.addColorStop(.45,col+'88');r.addColorStop(1,col+'00');g.fillStyle=r;g.fillRect(0,0,64,64);return sprites[col]=s;}
function pick(){return COLS[Math.floor(Math.random()*COLS.length)];}
function anyType(){return TYPES[Math.floor(Math.random()*TYPES.length)];}
function size(){if(!c)return;dpr=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);scale=Math.max(.9,Math.min(1.9,Math.min(W,H)/480));}
function ensure(){
  if(c)return;
  c=document.createElement('canvas');c.id='ny-fx';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
  x=c.getContext('2d');size();window.addEventListener('resize',size);last=performance.now();raf=requestAnimationFrame(frame);
}
function teardown(){cancelAnimationFrame(raf);raf=0;window.removeEventListener('resize',size);if(c&&c.parentNode)c.parentNode.removeChild(c);c=null;x=null;parts=[];rockets=[];emit=[];}
function add(p){if(parts.length<3600)parts.push(p);}
function after(ms,fn){timers.push(setTimeout(fn,ms));}

/* a rocket climbs from the bottom to (tx,ty) and bursts as 'type' */
function launch(type,tx,ty){
  ensure();
  if(tx==null){tx=W*(.12+Math.random()*.76);ty=H*(.2+Math.random()*.3);}
  rockets.push({x:tx+(Math.random()-.5)*W*.06,y:H+10,tx:tx,ty:ty,col:pick(),type:type||anyType(),trail:[]});
}
function ring(cx,cy,col,s,n,tilt,sz){for(var k=0;k<n;k++){var a=Math.PI*2*k/n,vx=Math.cos(a)*s,vy=Math.sin(a)*s*.45;
  add({x:cx,y:cy,vx:vx*Math.cos(tilt)-vy*Math.sin(tilt),vy:vx*Math.sin(tilt)+vy*Math.cos(tilt),life:1,decay:.009,col:col,sz:sz,drag:.975,g:.03});}}
function core(cx,cy,R){for(var k=0;k<40;k++){var a=Math.random()*Math.PI*2,s=Math.random()*2.4*R;add({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,decay:.02,col:'#FFFFFF',sz:10*R,drag:.95,g:.02});}}
function burst(r){
  var col=r.col,col2=pick(),R=scale,cx=r.tx,cy=r.ty,n,k,a,s,t=r.type;
  flash=Math.min(.25,flash+.12);
  if(t==='ring'){ring(cx,cy,col,5.4*R,80,Math.random()*Math.PI,9*R);core(cx,cy,R);return;}
  if(t==='double'){var tl=Math.random()*Math.PI;ring(cx,cy,col,6*R,84,tl,9*R);ring(cx,cy,col2,3.6*R,60,tl+Math.PI/2,8*R);core(cx,cy,R);return;}
  if(t==='willow'){for(k=0;k<130;k++){a=Math.random()*Math.PI*2;s=(2+Math.random()*4.8)*R;
    add({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,decay:.0042+Math.random()*.002,col:k%4?'#D4A63A':'#F3D27A',sz:7*R,drag:.965,g:.045,tr:1});}return;}
  if(t==='palm'){var arms=7+Math.floor(Math.random()*3);for(k=0;k<arms;k++){a=-Math.PI/2+(k-(arms-1)/2)*(Math.PI*1.6/arms)+(Math.random()-.5)*.15;
      for(var m=0;m<14;m++){s=(4+m*.28)*R;add({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,decay:.006+m*.0002,col:m%3?'#F3D27A':'#FFFFFF',sz:8*R,drag:.968,g:.05,tr:1});}}
    core(cx,cy,R);return;}
  if(t==='crossette'){for(k=0;k<16;k++){a=Math.PI*2*k/16;s=4.6*R;add({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,decay:.013,col:col,sz:10*R,drag:.97,g:.03,split:1});}core(cx,cy,R);return;}
  if(t==='glitter'){for(k=0;k<170;k++){a=Math.random()*Math.PI*2;s=(1+Math.random()*5)*R;add({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,decay:.006+Math.random()*.004,col:Math.random()<.7?'#FFFFFF':'#F3D27A',sz:6*R,drag:.968,g:.035,strobe:1});}return;}
  n=t==='chrys'?190:160;
  for(k=0;k<n;k++){a=Math.PI*2*k/n+Math.random()*.08;s=(t==='chrys'?5.8:4.8)*R*(.75+Math.random()*.35);
    add({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,decay:.0075+Math.random()*.004,col:k%3?col:col2,sz:(t==='chrys'?9:11)*R,drag:.972,g:.04,tr:t==='chrys'?1:0,crackle:t==='crackle'});}
  core(cx,cy,R);
}
/* finale: sparks fly out from the centre and settle into the shape of "2027", hold, then drift down */
function yearInLight(){
  ensure();
  var fw=Math.round(Math.min(W*.82,780)),fh=Math.round(fw*.36),o=document.createElement('canvas');o.width=fw;o.height=fh;var g=o.getContext('2d');
  g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='700 '+Math.round(fh*.92)+'px Spectral, Georgia, serif';g.fillText('2027',fw/2,fh/2);
  var d=g.getImageData(0,0,fw,fh).data,pts=[],step=Math.max(4,Math.round(fw/150));
  for(var yy=0;yy<fh;yy+=step)for(var xx=0;xx<fw;xx+=step)if(d[(yy*fw+xx)*4+3]>128)pts.push([xx,yy]);
  var cx=W/2,cy=Math.min(H-fh/2-20,Math.max(H*.4,fh/2+170)),ox=cx-fw/2,oy=cy-fh/2;
  flash=Math.min(.3,flash+.2);
  for(var i=0;i<pts.length;i++){var p=pts[i],col=i%5?'#F3D27A':(i%2?'#FFFFFF':'#E4151F');
    add({x:cx,y:cy,tx:ox+p[0],ty:oy+p[1],vx:0,vy:0,life:1,decay:0,col:col,sz:Math.max(5,step*1.3)*Math.min(scale,1.3),form:1,hold:150+Math.random()*30,drag:.97,g:.03});}
  core(cx,cy,scale*1.4);
}
/* gold waterfall along the top of the screen */
function waterfall(ms){ensure();emit.push({until:performance.now()+ms});}
function frame(now){
  if(!x)return;
  var dt=Math.min(3,(now-last)/16.7);last=now;
  x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);
  if(flash>0){x.fillStyle='rgba(243,210,122,'+(flash*.35)+')';x.fillRect(0,0,W,H);flash=Math.max(0,flash-.012*dt);}
  x.globalCompositeOperation='lighter';
  for(var e=emit.length-1;e>=0;e--){if(now>emit[e].until){emit.splice(e,1);continue;}
    for(var q=0;q<Math.round(W/60*dt);q++)add({x:Math.random()*W,y:-4,vx:(Math.random()-.5)*.3,vy:1+Math.random()*1.5,life:1,decay:.006+Math.random()*.004,col:Math.random()<.8?'#F3D27A':'#FFFFFF',sz:5*scale,drag:.99,g:.05,tr:1,strobe:Math.random()<.3});}
  if(now<sparkleUntil&&Math.random()<.35*dt)add({x:Math.random()*W,y:-6,vx:0,vy:.4+Math.random()*.6,life:1,decay:.0016,col:Math.random()<.75?'#F3D27A':'#FFFFFF',sz:4.5*scale,drag:1,g:0,strobe:1,sway:Math.random()*6.28});
  for(var i=rockets.length-1;i>=0;i--){var r=rockets[i],dy=r.ty-r.y,v=Math.max(3.4,Math.abs(dy)*.045);r.y-=v*dt;r.x+=(r.tx-r.x)*.04*dt;
    r.trail.push([r.x,r.y]);if(r.trail.length>14)r.trail.shift();
    for(var m=0;m<r.trail.length;m++){var tp=r.trail[m];x.globalAlpha=m/r.trail.length*.55;x.drawImage(sprite('#F3D27A'),tp[0]-5,tp[1]-5,10,10);}
    x.globalAlpha=1;x.drawImage(sprite('#FFFFFF'),r.x-7,r.y-7,14,14);
    if(r.y<=r.ty){burst(r);rockets.splice(i,1);}}
  for(var j=parts.length-1;j>=0;j--){var p=parts[j],ox=p.x,oy=p.y;
    if(p.form){p.x+=(p.tx-p.x)*.09*dt;p.y+=(p.ty-p.y)*.09*dt;p.hold-=dt;if(p.hold<=0){p.decay=.006+Math.random()*.004;p.vx=(Math.random()-.5)*.6;p.vy=Math.random()*.5;p.form=0;}}
    else{var dr=Math.pow(p.drag,dt);p.vx*=dr;p.vy=p.vy*dr+p.g*dt;if(p.sway!=null){p.sway+=.03*dt;p.vx=Math.sin(p.sway)*.4;}p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=p.decay*dt;}
    if(p.split&&p.life<.62){p.split=0;for(var s4=0;s4<4;s4++){var aa=Math.atan2(p.vy,p.vx)+Math.PI/4+s4*Math.PI/2;add({x:p.x,y:p.y,vx:Math.cos(aa)*3*scale,vy:Math.sin(aa)*3*scale,life:.8,decay:.016,col:pick(),sz:7*scale,drag:.97,g:.035,tr:1});}}
    if(p.life<=0||p.y>H+20){parts.splice(j,1);continue;}
    var al=Math.min(1,p.life*1.4);
    if(p.crackle&&p.life<.45)al*=Math.random()<.5?1:.15;
    if(p.strobe)al*=Math.random()<.55?1:.2;
    if(p.form)al=.75+Math.random()*.25;
    if(p.tr){x.globalAlpha=al*.35;x.strokeStyle=p.col;x.lineWidth=1.6*scale;x.beginPath();x.moveTo(ox-p.vx*3,oy-p.vy*3);x.lineTo(p.x,p.y);x.stroke();}
    var z=p.sz*(.45+p.life*.55);x.globalAlpha=al;x.drawImage(sprite(p.col),p.x-z,p.y-z,z*2,z*2);}
  x.globalAlpha=1;x.globalCompositeOperation='source-over';
  if(!showing&&!rockets.length&&!parts.length&&!emit.length&&now>=sparkleUntil){teardown();return;}
  raf=requestAnimationFrame(frame);
}

/* the show: one of each shell, pairs, a building finale, 2027 in light, then a gold waterfall and drifting sparkle */
function show(){
  if(reduce||showing)return;showing=true;ensure();
  var t=300,i;
  for(i=0;i<TYPES.length;i++){(function(tp,tt){after(tt,function(){launch(tp);});})(TYPES[i],t);t+=650+Math.random()*250;}
  for(i=0;i<5;i++){after(t,function(){launch();launch();});t+=600;}
  [4,5,6,7].forEach(function(n,k){after(t+k*550,function(){for(var q=0;q<n;q++)launch();});});
  t+=4*550+1400;
  after(t,yearInLight);
  after(t+2600,function(){waterfall(3200);});
  after(t+3200,function(){sparkleUntil=performance.now()+30000;showing=false;});
}
function stopAll(){timers.forEach(clearTimeout);timers=[];showing=false;sparkleUntil=0;teardown();}
document.addEventListener('visibilitychange',function(){if(document.hidden)stopAll();});

/* a firework wherever a visitor taps or clicks the hero background (links, buttons and forms keep working) */
function heroTap(){
  if(reduce)return;
  var hero=document.querySelector('.hero');
  if(!hero)return;
  if(getComputedStyle(hero).position==='static')hero.style.position='relative';
  var hint=document.createElement('span');hint.className='ny-hint';hint.textContent='Tap the sky for a firework';hero.appendChild(hint);
  setTimeout(function(){hint.classList.add('on');},1200);setTimeout(function(){hint.classList.remove('on');},9000);
  hero.addEventListener('click',function(ev){
    if(ev.target.closest('a,button,input,select,textarea,label,form'))return;
    if(window.getSelection&&String(window.getSelection()).length)return;
    hint.classList.remove('on');
    launch(null,ev.clientX,Math.max(60,ev.clientY));
  });
}

function bar(){
  if(get('ny_closed')||document.querySelector('.ny-bar'))return;
  var b=document.createElement('div');b.className='ny-bar';b.setAttribute('role','region');b.setAttribute('aria-label','Season\u2019s greeting');
  b.innerHTML='<span class="ny-mark" aria-hidden="true">\u2726</span><span class="ny-msg">Happy New Year from Omuma Advocates LLP. We wish you a prosperous 2027.</span><span class="ny-mark ny-m2" aria-hidden="true">\u2726</span>'+(reduce?'':'<button type="button" class="ny-again">Fireworks again</button>')+'<button type="button" class="ny-x" aria-label="Close greeting">\u00d7</button>';
  document.body.insertBefore(b,document.body.firstChild);
  var again=b.querySelector('.ny-again');if(again)again.addEventListener('click',function(){stopAll();show();});
  b.querySelector('.ny-x').addEventListener('click',function(){set('ny_closed');b.parentNode.removeChild(b);});
}
function badge(){
  var brand=document.querySelector('.site-header .brand');
  if(!brand||brand.querySelector('.ny-year'))return;
  var blogo=brand.querySelector('img');
  if(blogo&&blogo.src.indexOf('logo-newyear')<0){blogo.src='/assets/logo-newyear.webp?v=2';blogo.width=847;blogo.height=220;blogo.classList.add('ny-logo');}
  var s=document.createElement('span');s.className='ny-year';s.textContent='2027';s.setAttribute('aria-hidden','true');
  brand.appendChild(s);
}

function init(){bar();badge();heroTap();if(!get('ny_shown')){set('ny_shown');setTimeout(show,700);}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
