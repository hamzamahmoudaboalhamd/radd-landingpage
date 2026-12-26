(function(){
  try{
    var d=new Date().toLocaleDateString('en-CA',{timeZone:'Africa/Cairo'});
    if(d>'2027-01-31'){
      [].forEach.call(document.querySelectorAll('.plan .p[data-reg]'),function(p){var n=p.querySelector('.now'),w=p.querySelector('.was');if(n)n.textContent=p.getAttribute('data-reg');if(w)w.remove();});
      [].forEach.call(document.querySelectorAll('[data-offer-tag]'),function(t){t.remove();});
    }
  }catch(e){}
})();
(function(){
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(reduce)return;
  var chat=document.getElementById('chat'),notice=document.getElementById('notice');
  if(!chat||!notice)return;
  document.documentElement.classList.add('js');
  var msgs=[].slice.call(chat.querySelectorAll('.msg'));
  msgs.forEach(function(m){m.classList.add('pending')});notice.classList.add('pending');
  var t=0;
  function reveal(el){el.classList.remove('pending');el.classList.add('show')}
  msgs.forEach(function(m){
    var d=Number(m.getAttribute('data-d'))||800;
    if(m.getAttribute('data-type')){
      var ty=document.createElement('div');ty.className='typing pending';
      for(var i=0;i<3;i++)ty.appendChild(document.createElement('i'));
      chat.insertBefore(ty,m);
      setTimeout(function(){reveal(ty)},t+250);t+=d;
      setTimeout(function(){ty.remove();reveal(m)},t);
    }else{t+=d;setTimeout(function(){reveal(m)},t);}
  });
  setTimeout(function(){reveal(notice)},t+900);
})();
