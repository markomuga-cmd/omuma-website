/* Frame guard: the host strips X-Frame-Options, so refuse to render inside another site's frame */
if(window.top!==window.self){try{window.top.location=window.self.location}catch(e){document.documentElement.style.display='none'}}
/* Seasonal themes, Nairobi time: Christmas 24 to 31 December 2026, New Year 1 to 3 January 2027 */
try{var xd=new Date().toLocaleDateString('en-CA',{timeZone:'Africa/Nairobi'}),xf=xd>='2026-12-24'&&xd<='2026-12-31'?'/xmas.js':(xd>='2027-01-01'&&xd<='2027-01-03'?'/newyear.js':'');if(xf){var xm=document.createElement('script');xm.src=xf;xm.defer=true;document.head.appendChild(xm);}}catch(e){}
(function(){try{
if(navigator.doNotTrack==='1'||localStorage.getItem('omuma_ignore'))return;
var h=location.hostname;if(h!=='omumagroup.com'&&h!=='www.omumagroup.com')return;
var d=JSON.stringify({p:location.pathname,r:document.referrer,w:window.innerWidth});
if(navigator.sendBeacon){navigator.sendBeacon('/c.php',new Blob([d],{type:'text/plain'}));}
else{var x=new XMLHttpRequest();x.open('POST','/c.php');x.send(d);}
}catch(e){}})();
