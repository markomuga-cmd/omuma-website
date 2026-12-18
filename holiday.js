/* Holiday closure notice. Loaded by a.js from 18 December 2026 to 3 January 2027 (Nairobi time); inert outside those dates. */
(function(){
if(document.getElementById('hol-theme'))return;
var css='.hol-bar{position:relative;display:flex;align-items:center;justify-content:center;background:#054F80;color:#fff;text-align:center;font-family:var(--sans,sans-serif);font-size:1rem;line-height:1.5;padding:14px 56px 14px 20px;border-bottom:5px solid #E4151F}'+
'.hol-msg{flex:0 1 auto;max-width:62rem}.hol-msg strong{font-weight:700}'+
'.hol-bar a{color:#fff;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}'+
'.hol-x{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:32px;height:32px;border:0;border-radius:50%;background:transparent;color:#fff;font-size:1.4rem;line-height:1;cursor:pointer}'+
'.hol-x:hover{background:rgba(255,255,255,.16)}.hol-x:focus-visible{outline:3px solid #34A5DD;outline-offset:2px}'+
'@media(max-width:520px){.hol-bar{font-size:.92rem;padding:12px 48px 12px 14px}}'+
'@media print{.hol-bar{display:none}}';
var st=document.createElement('style');st.id='hol-theme';st.textContent=css;document.head.appendChild(st);
try{if(sessionStorage.getItem('hol_off')==='1')return}catch(e){}
var bar=document.createElement('div');bar.className='hol-bar';bar.setAttribute('role','region');bar.setAttribute('aria-label','Holiday closure notice');
var msg=document.createElement('span');msg.className='hol-msg';
msg.innerHTML='<strong>Our office is closed for the holidays and reopens on Monday 4 January 2027.</strong> Email to <a href="mailto:info@omumagroup.com">info@omumagroup.com</a> is monitored, and urgent matters can be raised on <a href="tel:+254725876024">0725 876 024</a>. We wish you a happy holiday season.';
bar.appendChild(msg);
var x=document.createElement('button');x.type='button';x.className='hol-x';x.setAttribute('aria-label','Dismiss notice');x.innerHTML='&times;';
x.onclick=function(){bar.remove();try{sessionStorage.setItem('hol_off','1')}catch(e){}};
bar.appendChild(x);
document.body.insertBefore(bar,document.body.firstChild);
})();
