/* Christmas theme. Loaded by a.js from 24 December 2026 to 31 December 2026 (Nairobi time) only; inert on every other day. */
(function(){
if(document.getElementById('xm-theme'))return;
var css='.xm-bar{position:relative;background:#054F80;color:#fff;text-align:center;font-family:var(--sans,sans-serif);font-weight:700;font-size:.95rem;line-height:1.4;padding:10px 52px 10px 16px;border-bottom:4px solid #E4151F}'+
'.xm-bar .xm-star{display:inline-block;color:#fff;margin:0 .5em;font-weight:400}'+
'.xm-bar .xm-stop{background:none;border:0;color:#fff;font:inherit;font-weight:500;font-size:.85rem;text-decoration:underline;text-underline-offset:3px;cursor:pointer;margin-left:.75em;padding:0}'+
'.xm-x{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:32px;height:32px;border:0;border-radius:50%;background:transparent;color:#fff;font-size:1.4rem;line-height:1;cursor:pointer}'+
'.xm-x:hover{background:rgba(255,255,255,.16)}.xm-x:focus-visible,.xm-bar .xm-stop:focus-visible{outline:3px solid #34A5DD;outline-offset:2px}'+
'.xm-tree{display:inline-flex;align-items:center;line-height:0;margin-left:4px}.xm-tree img{height:56px;width:auto}'+
'@media (max-width:600px){.xm-tree img{height:44px}}'+
'.site-header .brand img.xm-logo{height:64px;width:auto}@media (max-width:600px){.site-header .brand img.xm-logo{height:50px}}'+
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
var blogo=brand&&brand.querySelector('img');
if(blogo&&blogo.src.indexOf('logo-christmas')<0){blogo.src='/assets/logo-christmas.webp?v=1';blogo.width=731;blogo.height=200;blogo.classList.add('xm-logo');}
if(brand&&!brand.querySelector('.xm-tree')){var tr=document.createElement('span');tr.className='xm-tree';tr.setAttribute('aria-hidden','true');var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;tr.innerHTML='<img src="/assets/'+(still?'xmas-tree.png':'xmas-tree.webp')+'?v=1" width="72" height="112" alt="" decoding="async">';brand.appendChild(tr);}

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
