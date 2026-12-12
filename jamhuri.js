/* Jamhuri Day theme. Loaded by a.js on 12 December 2026 (Nairobi time) only; inert on every other day. */
(function(){
if(document.getElementById('jd-theme'))return;
var css='.jd-stripe{height:16px;background:linear-gradient(to bottom,#000 0,#000 28%,#fff 28%,#fff 36%,#bb0000 36%,#bb0000 64%,#fff 64%,#fff 72%,#006600 72%,#006600 100%)}'+
'.jd-bar{position:relative;background:#bb0000;color:#fff;text-align:center;font-family:var(--sans,sans-serif);font-weight:700;font-size:1.1rem;line-height:1.4;padding:16px 56px 16px 20px;border-bottom:6px solid #006600}'+
'.jd-bar{display:flex;align-items:center;justify-content:center;gap:14px}.jd-msg{flex:0 1 auto}.jd-flag{flex:0 0 auto;width:48px;height:32px;display:block;box-shadow:0 0 0 1px rgba(255,255,255,.55)}@media(max-width:520px){.jd-flag{width:36px;height:24px;gap:10px}}'+
'.jd-bar a{color:#fff;text-decoration:underline;text-underline-offset:3px}'+
'.jd-x{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:32px;height:32px;border:0;border-radius:50%;background:transparent;color:#fff;font-size:1.4rem;line-height:1;cursor:pointer}'+
'.jd-x:hover{background:rgba(255,255,255,.16)}.jd-x:focus-visible{outline:3px solid #34A5DD;outline-offset:2px}'+
'body.jd-on{position:relative}.jd-mark{position:absolute;left:0;top:0;right:0;bottom:0;min-height:100vh;z-index:9998;pointer-events:none;background:url(/assets/jamhuri-day.jpg) top center/100% auto repeat-y;opacity:.18}'+
'@media print{.jd-stripe,.jd-bar,.jd-mark{display:none}}';
var st=document.createElement('style');st.id='jd-theme';st.textContent=css;document.head.appendChild(st);
var stripe=document.createElement('div');stripe.className='jd-stripe';stripe.setAttribute('aria-hidden','true');
document.body.insertBefore(stripe,document.body.firstChild);
var dismissed=false;try{dismissed=sessionStorage.getItem('jd_off')==='1'}catch(e){}
if(dismissed)return;
var FLAG='<svg class="jd-flag" viewBox="0 0 90 60" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><rect width="90" height="60" fill="#fff"/><rect width="90" height="16" fill="#000"/><rect y="20" width="90" height="20" fill="#bb0000"/><rect y="44" width="90" height="16" fill="#006600"/><g stroke="#fff" stroke-width="2" stroke-linecap="round"><line x1="27" y1="10" x2="63" y2="50"/><line x1="63" y1="10" x2="27" y2="50"/></g><path d="M45 12C54 12 60 20 60 30C60 40 54 48 45 48C36 48 30 40 30 30C30 20 36 12 45 12Z" fill="#bb0000" stroke="#000" stroke-width="2"/><path d="M45 12C54 12 60 20 60 30C60 40 54 48 45 48C36 48 30 40 30 30C30 20 36 12 45 12Z" fill="none" stroke="#fff" stroke-width="1"/><rect x="43.5" y="12" width="3" height="36" fill="#fff"/><ellipse cx="45" cy="30" rx="4" ry="10" fill="#000"/><ellipse cx="45" cy="30" rx="1.6" ry="6" fill="#fff"/></svg>';
var bar=document.createElement('div');bar.className='jd-bar';bar.setAttribute('role','region');bar.setAttribute('aria-label','Jamhuri Day greeting');
bar.insertAdjacentHTML('beforeend',FLAG);
var msg=document.createElement('span');msg.className='jd-msg';msg.textContent='Happy Jamhuri Day from Omuma Advocates LLP. We wish you all a peaceful holiday.';bar.appendChild(msg);
bar.insertAdjacentHTML('beforeend',FLAG);
var x=document.createElement('button');x.type='button';x.className='jd-x';x.setAttribute('aria-label','Dismiss greeting');x.innerHTML='&times;';
x.onclick=function(){bar.remove();var m=document.querySelector('.jd-mark');if(m)m.remove();document.body.classList.remove('jd-on');try{sessionStorage.setItem('jd_off','1')}catch(e){}};
bar.appendChild(x);
stripe.after(bar);
var mark=document.createElement('div');mark.className='jd-mark';mark.setAttribute('aria-hidden','true');document.body.classList.add('jd-on');document.body.appendChild(mark);
})();
