(function(){
  var input=document.getElementById('q');
  if(!input){return;}
  var form=document.getElementById('search-form');
  var list=document.getElementById('search-results');
  var count=document.getElementById('search-count');
  var filters=document.getElementById('search-filters');
  var kind='';
  var data=null;

  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function terms(q){
    return q.toLowerCase().replace(/[^a-z0-9’' -]+/g,' ').split(/\s+/).filter(function(w){return w.length>1;});
  }
  function countHits(text,w){
    var n=0,i=0;
    while((i=text.indexOf(w,i))!==-1){n++;i+=w.length;if(n>20){break;}}
    return n;
  }
  function score(p,ws){
    var t=p.t.toLowerCase(),d=p.d.toLowerCase(),h=p.h.join(' ').toLowerCase(),b=p.b.toLowerCase();
    var s=0;
    for(var i=0;i<ws.length;i++){
      var w=ws[i],a=0;
      if(t.indexOf(w)!==-1){a+=10;}
      if(h.indexOf(w)!==-1){a+=5;}
      if(d.indexOf(w)!==-1){a+=4;}
      var c=countHits(b,w);
      if(c){a+=Math.min(c,10);}
      if(!a){return 0;}
      s+=a;
    }
    if(p.k==='Hub'){s=s*0.6;}
    return s;
  }
  function snippet(p,ws){
    var b=p.b,low=b.toLowerCase(),pos=-1;
    for(var i=0;i<ws.length&&pos<0;i++){pos=low.indexOf(ws[i]);}
    var text;
    if(pos<0||p.d.toLowerCase().indexOf(ws[0])!==-1){text=p.d||b.slice(0,180);}
    else{
      var from=Math.max(0,pos-80);
      text=(from>0?'…':'')+b.slice(from,from+200).trim()+'…';
    }
    var out=esc(text);
    ws.forEach(function(w){
      var re=new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig');
      out=out.replace(re,'<mark>$1</mark>');
    });
    return out;
  }
  function render(){
    var q=input.value.trim();
    var ws=terms(q);
    if(!data){count.textContent='Loading…';return;}
    if(!ws.length){
      count.textContent='';
      list.innerHTML='';
      return;
    }
    var res=[];
    data.forEach(function(p){
      if(kind&&p.k!==kind){return;}
      var s=score(p,ws);
      if(s>0){res.push({p:p,s:s});}
    });
    res.sort(function(a,b){return b.s-a.s;});
    count.textContent=res.length?(res.length+(res.length===1?' result':' results')+' for “'+q+'”'):('No results for “'+q+'”. Try a shorter or different word.');
    list.innerHTML=res.slice(0,30).map(function(r){
      var p=r.p;
      return '<li class="search-result"><p class="search-kind">'+esc(p.k==='Hub'?'Index':p.k)+'</p><h2><a href="'+esc(p.u)+'">'+esc(p.t)+'</a></h2><p>'+snippet(p,ws)+'</p></li>';
    }).join('');
  }
  function sync(){
    try{
      var u=new URL(location.href);
      if(input.value.trim()){u.searchParams.set('q',input.value.trim());}else{u.searchParams.delete('q');}
      history.replaceState(null,'',u.pathname+u.search);
    }catch(e){}
  }
  var timer=null;
  input.addEventListener('input',function(){clearTimeout(timer);timer=setTimeout(function(){render();sync();},120);});
  form.addEventListener('submit',function(e){e.preventDefault();render();sync();});
  filters.addEventListener('click',function(e){
    var b=e.target.closest('button');
    if(!b){return;}
    kind=b.getAttribute('data-k');
    [].forEach.call(filters.querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
    render();
  });
  try{
    var q0=new URL(location.href).searchParams.get('q');
    if(q0){input.value=q0;}
  }catch(e){}
  fetch('/search-index.json').then(function(r){return r.json();}).then(function(j){data=j;render();}).catch(function(){count.textContent='Search is not available right now. Browse the insights and guides instead.';});
})();
