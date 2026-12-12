/* Jamhuri Day theme. Loaded by a.js on 12 December 2026 (Nairobi time) only; inert on every other day. */
(function(){
if(document.getElementById('jd-theme'))return;
var css='.jd-stripe{height:16px;background:linear-gradient(to bottom,#000 0,#000 28%,#fff 28%,#fff 36%,#bb0000 36%,#bb0000 64%,#fff 64%,#fff 72%,#006600 72%,#006600 100%)}'+
'.jd-bar{position:relative;background:#bb0000;color:#fff;text-align:center;font-family:var(--sans,sans-serif);font-weight:700;font-size:1.1rem;line-height:1.4;padding:16px 56px 16px 20px;border-bottom:6px solid #006600}'+
'.jd-bar a{color:#fff;text-decoration:underline;text-underline-offset:3px}'+
'.jd-x{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:32px;height:32px;border:0;border-radius:50%;background:transparent;color:#fff;font-size:1.4rem;line-height:1;cursor:pointer}'+
'.jd-x:hover{background:rgba(255,255,255,.16)}.jd-x:focus-visible{outline:3px solid #34A5DD;outline-offset:2px}'+
'@media print{.jd-stripe,.jd-bar{display:none}}';
var st=document.createElement('style');st.id='jd-theme';st.textContent=css;document.head.appendChild(st);
var stripe=document.createElement('div');stripe.className='jd-stripe';stripe.setAttribute('aria-hidden','true');
document.body.insertBefore(stripe,document.body.firstChild);
var dismissed=false;try{dismissed=sessionStorage.getItem('jd_off')==='1'}catch(e){}
if(dismissed)return;
var bar=document.createElement('div');bar.className='jd-bar';bar.setAttribute('role','region');bar.setAttribute('aria-label','Jamhuri Day greeting');
bar.appendChild(document.createTextNode('Happy Jamhuri Day from Omuma Advocates LLP. We wish you all a peaceful holiday.'));
var x=document.createElement('button');x.type='button';x.className='jd-x';x.setAttribute('aria-label','Dismiss greeting');x.innerHTML='&times;';
x.onclick=function(){bar.remove();try{sessionStorage.setItem('jd_off','1')}catch(e){}};
bar.appendChild(x);
stripe.after(bar);
})();
