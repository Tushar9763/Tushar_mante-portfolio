(function(){
var NAMES={portrait:'Portrait',paint:'Painting',sketch:'Sketch',wall:'Wall art'};
var dl=document.getElementById('dl');
dl.innerHTML='<div class="view"><button class="x" aria-label="Close">✕</button><img alt=""><div class="txt"><h2></h2><p class="meta"></p><p class="d"></p><a class="pill">Enquire about this →</a><p><button class="prev">‹ Previous</button> <button class="next">Next ›</button></p></div></div>';
var list=[].slice.call(document.querySelectorAll('#grid figure img')),now=0;
function show(src){
  var key=src.split('/').pop().replace('.jpg',''),g=list.filter(function(i){return i.src===src})[0];
  var title=g?g.alt:(key==='pink'?'Pink Saree':'Blue Saree'),cat=g?NAMES[g.parentNode.dataset.c]:'Portrait',d=INFO[key]||['','',''];
  if(g)now=list.indexOf(g);
  dl.querySelector('img').src=src;dl.querySelector('img').alt=title;
  dl.querySelector('h2').textContent=title;
  dl.querySelector('.meta').textContent=[cat,d[0],d[2]].filter(Boolean).join(' · ');
  dl.querySelector('.d').textContent=d[1];
  dl.querySelector('a').href='https://wa.me/919763816135?text='+encodeURIComponent('Hi Tushar, I like your artwork "'+title+'". I want to enquire.');
  if(!dl.open)dl.showModal();
}
document.querySelectorAll('.z,.hero img').forEach(function(i){i.onclick=function(){show(i.src)}});
dl.onclick=function(e){
  var t=e.target;
  if(t===dl||t.className==='x')dl.close();
  if(t.className==='prev'||t.className==='next')show(list[(now+(t.className==='next'?1:list.length-1))%list.length].src);
};
document.querySelectorAll('.cat h3,h2').forEach(function(h){
  if(h.closest('dialog')||h.querySelector('br'))return;
  var t=h.textContent;h.setAttribute('aria-label',t);h.textContent='';h.classList.add('letters');
  var n=0;t.split(' ').forEach(function(word){
    var w=document.createElement('span');w.className='wd';
    Array.from(word).forEach(function(c){var s=document.createElement('span');s.textContent=c;s.style.transitionDelay=(n++*35)+'ms';w.appendChild(s)});
    h.append(w,' ');
  });
});
var o=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('go',e.isIntersecting)})},{threshold:.2});
document.querySelectorAll('.letters,#feat figure').forEach(function(x){o.observe(x)});
})();
