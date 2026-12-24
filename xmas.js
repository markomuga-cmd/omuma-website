/* Christmas theme. Loaded by a.js from 24 December 2026 to 1 January 2027 (Nairobi time) only; inert on every other day. */
(function(){
if(document.getElementById('xm-theme'))return;
var css='.xm-bar{position:relative;background:#054F80;color:#fff;text-align:center;font-family:var(--sans,sans-serif);font-weight:700;font-size:.95rem;line-height:1.4;padding:10px 52px 10px 16px;border-bottom:4px solid #E4151F}'+
'.xm-bar .xm-star{display:inline-block;color:#fff;margin:0 .5em;font-weight:400}'+
'.xm-bar .xm-stop{background:none;border:0;color:#fff;font:inherit;font-weight:500;font-size:.85rem;text-decoration:underline;text-underline-offset:3px;cursor:pointer;margin-left:.75em;padding:0}'+
'.xm-x{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:32px;height:32px;border:0;border-radius:50%;background:transparent;color:#fff;font-size:1.4rem;line-height:1;cursor:pointer}'+
'.xm-x:hover{background:rgba(255,255,255,.16)}.xm-x:focus-visible,.xm-bar .xm-stop:focus-visible{outline:3px solid #34A5DD;outline-offset:2px}'+
'.xm-tree{display:inline-flex;align-items:flex-end;line-height:0;margin-left:2px}.xm-tree svg{height:46px;width:auto;overflow:visible}'+
'.xm-tree .xm-b{animation:xmtw 2.4s ease-in-out infinite}.xm-tree .xm-b:nth-of-type(2n){animation-delay:.8s}.xm-tree .xm-b:nth-of-type(3n){animation-delay:1.6s}'+
'.xm-tree .xm-star{transform-origin:32px 9px;animation:xmst 3s ease-in-out infinite}'+
'@keyframes xmtw{0%,100%{opacity:1}50%{opacity:.45}}@keyframes xmst{0%,100%{filter:drop-shadow(0 0 0 #f4c430)}50%{filter:drop-shadow(0 0 3px #f4c430)}}'+
'@media (max-width:600px){.xm-tree svg{height:36px}}@media (prefers-reduced-motion:reduce){.xm-tree .xm-b,.xm-tree .xm-star{animation:none}}'+
'#xm-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999}'+
'@media (max-width:600px){.xm-bar{font-size:.85rem;padding:8px 46px 8px 12px}.xm-bar .xm-star{display:none}}'+
'@media print{.xm-bar,#xm-snow,.xm-tree{display:none}}';
var st=document.createElement('style');st.id='xm-theme';st.textContent=css;document.head.appendChild(st);

function get(k){try{return sessionStorage.getItem(k)==='1'}catch(e){return false}}
function set(k){try{sessionStorage.setItem(k,'1')}catch(e){}}
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var snow=null;

function startSnow(){
  if(reduce||get('xm_nosnow')||snow)return;
  var c=document.createElement('canvas');c.id='xm-snow';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
  var x=c.getContext('2d'),W,H,dpr,flakes=[],raf=0,last=0;
  var sp=document.createElement('canvas');sp.width=sp.height=64;var sx=sp.getContext('2d'),g=sx.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(236,244,250,.95)');g.addColorStop(.6,'rgba(170,200,224,.55)');g.addColorStop(1,'rgba(150,185,215,0)');sx.fillStyle=g;sx.fillRect(0,0,64,64);
  function size(){dpr=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.min(140,Math.round(W/11));while(flakes.length<n)flakes.push(mk(true));flakes.length=n;}
  function mk(any){var r=Math.random()*2.6+1.2;return{x:Math.random()*W,y:any?Math.random()*H:-10,r:r,s:r*.35+.35,d:Math.random()*Math.PI*2,w:Math.random()*.6+.2,o:Math.random()*.35+.6};}
  function draw(t){raf=requestAnimationFrame(draw);var dt=Math.min(50,t-(last||t));last=t;var k=dt/16.7;x.clearRect(0,0,W,H);
    for(var i=0;i<flakes.length;i++){var f=flakes[i];f.d+=.01*k;f.y+=f.s*k;f.x+=Math.sin(f.d)*f.w*k;
      if(f.y>H+10){flakes[i]=mk(false);continue}if(f.x>W+10)f.x=-10;if(f.x<-10)f.x=W+10;
      x.globalAlpha=f.o;x.drawImage(sp,f.x-f.r*2,f.y-f.r*2,f.r*4,f.r*4);}
    x.globalAlpha=1;}
  size();window.addEventListener('resize',size);
  document.addEventListener('visibilitychange',function(){if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!raf&&snow){last=0;raf=requestAnimationFrame(draw)}});
  raf=requestAnimationFrame(draw);
  snow={stop:function(){cancelAnimationFrame(raf);raf=0;window.removeEventListener('resize',size);c.remove();snow=null}};
}

var brand=document.querySelector('.site-header .brand');
if(brand&&!brand.querySelector('.xm-tree')){var tr=document.createElement('span');tr.className='xm-tree';tr.setAttribute('aria-hidden','true');tr.innerHTML='<svg viewBox="0 0 64 80" width="40" height="50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><rect x="28" y="66" width="8" height="10" rx="1.5" fill="#6b4226"/><path d="M32 10 L50 34 H42 L56 52 H44 L60 70 H4 L20 52 H8 L22 34 H14 Z" fill="#1f6b3a"/><path d="M32 10 L50 34 H42 L56 52 H44 L60 70 H32 Z" fill="#185a30"/><path d="M17 40 Q32 48 47 38" stroke="#d9b44a" stroke-width="1.6" fill="none"/><path d="M12 58 Q32 66 52 56" stroke="#d9b44a" stroke-width="1.6" fill="none"/><circle class="xm-b" cx="24" cy="30" r="2.6" fill="#E4151F"/><circle class="xm-b" cx="38" cy="27" r="2.3" fill="#fff"/><circle class="xm-b" cx="31" cy="43" r="2.8" fill="#34A5DD"/><circle class="xm-b" cx="20" cy="49" r="2.6" fill="#fff"/><circle class="xm-b" cx="44" cy="47" r="2.6" fill="#E4151F"/><circle class="xm-b" cx="15" cy="64" r="2.8" fill="#34A5DD"/><circle class="xm-b" cx="30" cy="60" r="2.6" fill="#E4151F"/><circle class="xm-b" cx="47" cy="63" r="2.8" fill="#fff"/><path class="xm-star" d="M32 1.5 l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z" fill="#f4c430"/></svg>';brand.appendChild(tr);}

if(!get('xm_off')){
  var bar=document.createElement('div');bar.className='xm-bar';bar.setAttribute('role','region');bar.setAttribute('aria-label','Christmas greeting');
  var s1=document.createElement('span');s1.className='xm-star';s1.setAttribute('aria-hidden','true');s1.textContent='\u2744';
  var s2=s1.cloneNode(true);
  bar.appendChild(s1);
  bar.appendChild(document.createTextNode('Merry Christmas and a happy New Year from Omuma Advocates LLP'));
  bar.appendChild(s2);
  if(!reduce){
    var stop=document.createElement('button');stop.type='button';stop.className='xm-stop';
    stop.textContent=get('xm_nosnow')?'Let it snow':'Stop the snow';
    stop.onclick=function(){if(snow){snow.stop();set('xm_nosnow');stop.textContent='Let it snow'}else{try{sessionStorage.removeItem('xm_nosnow')}catch(e){}startSnow();stop.textContent='Stop the snow'}};
    bar.appendChild(stop);
  }
  var xb=document.createElement('button');xb.type='button';xb.className='xm-x';xb.setAttribute('aria-label','Dismiss greeting');xb.innerHTML='&times;';
  xb.onclick=function(){bar.remove();set('xm_off')};
  bar.appendChild(xb);
  document.body.insertBefore(bar,document.body.firstChild);
}
startSnow();
})();
