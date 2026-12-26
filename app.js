function enc(){try{return JSON.parse(localStorage.petala_enc||'[]')}catch(e){return[]}}
function guardarEnc(a){localStorage.petala_enc=JSON.stringify(a);var n=a.reduce(function(s,i){return s+i.qty},0);var c=document.getElementById('encCount');if(c)c.textContent=n>0?' ('+n+')':'';}
function adicionar(id,tam){var a=enc();var k=id+'|'+(tam||'');var f=a.find(function(i){return i.key===k});if(f)f.qty++;else a.push({key:k,id:id,tam:tam||'',qty:1});guardarEnc(a);var m=document.getElementById('addMsg');if(m)m.innerHTML='Adicionado à encomenda. <a href="encomenda.html"><u>Ver encomenda</u></a>';}
function fmt(v){return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' MT'}
function card(p,i){return '<a class="card rv" style="transition-delay:'+(Math.min(i%4,3)*90)+'ms" href="produto.html?id='+p.id+'"><div class="ph"><img src="'+p.img+'" alt="'+p.nome+'" loading="lazy"></div><h3>'+p.nome+'</h3><p class="tag">'+p.idade+'</p><div class="row"><span class="price">'+fmt(p.preco)+'</span><span class="more">Ver</span></div></a>'}
function observar(){var els=document.querySelectorAll('.rv:not(.in)');if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.05,rootMargin:'0px 0px -3% 0px'});els.forEach(function(e){io.observe(e)});}
document.addEventListener('DOMContentLoaded',function(){
 guardarEnc(enc());observar();
 var b=document.getElementById('burger');
 if(b){b.addEventListener('click',function(){var aberto=document.body.classList.toggle('menu-open');b.setAttribute('aria-expanded',aberto?'true':'false');b.setAttribute('aria-label',aberto?'Fechar menu':'Abrir menu');document.getElementById('menu').setAttribute('aria-hidden',aberto?'false':'true');document.body.style.overflow=aberto?'hidden':'';});}
 document.querySelectorAll('#menu a').forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('menu-open');document.body.style.overflow='';});});
 addEventListener('keydown',function(e){if(e.key==='Escape'){document.body.classList.remove('menu-open');document.body.style.overflow='';}});
});
// Menu-jardim: a pétala fotográfica muda com a idade escolhida
document.addEventListener('DOMContentLoaded',function(){
 var img=document.getElementById('menuImg'),cap=document.getElementById('menuCap');
 document.querySelectorAll('.menu a.mlink').forEach(function(a){
  function troca(){if(!img||img.getAttribute('src')===a.dataset.img)return;img.classList.add('swap');
   setTimeout(function(){img.src=a.dataset.img;if(cap)cap.textContent=a.dataset.cap||'';img.onload=function(){img.classList.remove('swap')};setTimeout(function(){img.classList.remove('swap')},350);},180);}
  a.addEventListener('mouseenter',troca);a.addEventListener('focus',troca);a.addEventListener('touchstart',troca,{passive:true});
 });
 // cabeçalho ganha sombra ao rolar
 var hd=document.querySelector('header');
 addEventListener('scroll',function(){if(hd)hd.classList.toggle('scrolled',scrollY>24);},{passive:true});
 // parallax discreto das pétalas do herói (rato, sem exagero)
 var garden=document.getElementById('heroGarden');
 if(garden&&matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  garden.addEventListener('mousemove',function(e){var r=garden.getBoundingClientRect();
   var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   garden.querySelectorAll('.petal').forEach(function(p){var d=+p.dataset.depth||10;
    p.style.translate=(-x*d)+'px '+(-y*d)+'px';});});
  garden.addEventListener('mouseleave',function(){garden.querySelectorAll('.petal').forEach(function(p){p.style.translate='';});});
 }
});
// petala3: barra de progresso + pétalas a cair no hero + cascata ao filtrar
document.addEventListener('DOMContentLoaded',function(){
 var bar=document.createElement('div');bar.id='progresso';document.body.appendChild(bar);
 addEventListener('scroll',function(){var h=document.documentElement;var max=h.scrollHeight-innerHeight;bar.style.width=(max>0?(scrollY/max*100):0)+'%';},{passive:true});
 var hero=document.querySelector('.hero');
 if(hero&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  var layer=document.createElement('div');layer.className='hero-petals';layer.setAttribute('aria-hidden','true');
  var cores=['rgba(232,180,184,.8)','rgba(180,35,42,.35)','rgba(11,30,58,.22)','rgba(250,231,232,.95)'];
  for(var i=0;i<14;i++){var p=document.createElement('i');var s=8+Math.random()*11;
   p.style.width=s+'px';p.style.height=s+'px';p.style.left=(Math.random()*96)+'%';
   p.style.background=cores[i%cores.length];
   p.style.animationDuration=(7+Math.random()*6)+'s';p.style.animationDelay=(-Math.random()*10)+'s';
   layer.appendChild(p);}
  hero.appendChild(layer);
 }
 var grid=document.getElementById('grid');
 if(grid){new MutationObserver(function(){grid.classList.remove('filtrando');void grid.offsetWidth;
  grid.querySelectorAll('.card').forEach(function(c,i){c.style.animationDelay=(Math.min(i,11)*55)+'ms';});
  grid.classList.add('filtrando');}).observe(grid,{childList:true});}
});
