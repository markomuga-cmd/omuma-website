/* Frame guard: the host strips X-Frame-Options, so refuse to render inside another site's frame */
if(window.top!==window.self){try{window.top.location=window.self.location}catch(e){document.documentElement.style.display='none'}}
try{var hd=new Date().toLocaleDateString('en-CA',{timeZone:'Africa/Nairobi'});if(hd>='2026-12-18'&&hd<='2027-01-03'){var hs=document.createElement('script');hs.src='/holiday.js';hs.defer=true;document.head.appendChild(hs);}}catch(e){}
(function(){try{
if(navigator.doNotTrack==='1'||localStorage.getItem('omuma_ignore'))return;
var h=location.hostname;if(h!=='omumagroup.com'&&h!=='www.omumagroup.com')return;
var d=JSON.stringify({p:location.pathname,r:document.referrer,w:window.innerWidth});
if(navigator.sendBeacon){navigator.sendBeacon('/c.php',new Blob([d],{type:'text/plain'}));}
else{var x=new XMLHttpRequest();x.open('POST','/c.php');x.send(d);}
}catch(e){}})();
