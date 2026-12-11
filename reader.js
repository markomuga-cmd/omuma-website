(function(){
  var art=document.querySelector('.article');
  if(!art){return;}
  var body=art.querySelector('.body');
  if(!body){return;}
  document.documentElement.classList.add('reader-on');

  /* Letterhead for printing */
  var head=document.createElement('div');
  head.className='print-head';
  head.innerHTML='<img src="/assets/logo.png?v=3" alt="Omuma Advocates LLP" width="800" height="181">'+
    '<p>Sifa Towers, 3rd Floor, Suites 3D &amp; 3E, Ring Road, Kilimani, Nairobi<br>P.O. Box 53390-00200, Nairobi<br>'+
    '+254 774 999 886 &middot; +254 759 423 834 &middot; +254 725 876 024<br>info@omumagroup.com &middot; omumagroup.com</p>';
  art.insertBefore(head,art.firstChild);
  var foot=document.createElement('div');
  foot.className='print-foot';
  foot.innerHTML='Omuma Advocates LLP &middot; Sifa Towers, 3rd Floor, Suites 3D &amp; 3E, Ring Road, Kilimani, Nairobi<br>+254 774 999 886 &middot; info@omumagroup.com &middot; omumagroup.com';
  art.appendChild(foot);

  /* Reading progress */
  var bar=document.createElement('div');
  bar.className='read-progress';
  bar.setAttribute('aria-hidden','true');
  var fill=document.createElement('span');
  bar.appendChild(fill);
  document.body.appendChild(bar);

  /* Contents list for long pages */
  var heads=[].slice.call(body.querySelectorAll('h2'));
  var side=null,links=[];
  if(heads.length>=4){
    var used={};
    heads.forEach(function(h){
      if(!h.id){
        var s=h.textContent.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,50)||'section';
        var base=s,n=2;
        while(used[s]||document.getElementById(s)){s=base+'-'+n;n++;}
        h.id=s;
      }
      used[h.id]=true;
    });
    side=document.createElement('nav');
    side.className='toc-side';
    side.setAttribute('aria-label','On this page');
    var label=document.createElement('p');
    label.textContent='On this page';
    var ol=document.createElement('ol');
    heads.forEach(function(h){
      var li=document.createElement('li');
      var a=document.createElement('a');
      a.href='#'+h.id;
      a.textContent=h.textContent;
      li.appendChild(a);
      ol.appendChild(li);
      links.push(a);
    });
    side.appendChild(label);
    side.appendChild(ol);
    document.body.appendChild(side);
  }

  var ticking=false;
  function update(){
    ticking=false;
    var r=body.getBoundingClientRect();
    var total=r.height-window.innerHeight*0.5;
    var done=-r.top+window.innerHeight*0.2;
    var p=Math.max(0,Math.min(1,done/Math.max(total,1)));
    fill.style.transform='scaleX('+p+')';
    if(side){
      side.classList.toggle('on',r.top<-120&&r.bottom>300);
      var current=-1;
      for(var i=0;i<heads.length;i++){
        if(heads[i].getBoundingClientRect().top<=150){current=i;}
      }
      links.forEach(function(a,i){
        if(i===current){a.setAttribute('aria-current','true');}else{a.removeAttribute('aria-current');}
      });
    }
  }
  function onScroll(){
    if(!ticking){ticking=true;window.requestAnimationFrame(update);}
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  update();

  /* Share bar buttons */
  var copy=document.querySelector('[data-copy]');
  if(copy){
    copy.addEventListener('click',function(){
      var url=location.origin+location.pathname;
      var done=function(){
        var old=copy.textContent;
        copy.textContent='Link copied';
        setTimeout(function(){copy.textContent=old;},2000);
      };
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(url).then(done,function(){});
      }else{
        var t=document.createElement('textarea');
        t.value=url;
        document.body.appendChild(t);
        t.select();
        try{document.execCommand('copy');done();}catch(e){}
        document.body.removeChild(t);
      }
    });
  }
  var pr=document.querySelector('[data-print]');
  if(pr){pr.addEventListener('click',function(){window.print();});}
})();
