(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var links=[
 {n:'LinkedIn',h:'https://www.linkedin.com/in/raghav-rp-tripathi/',d:'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z'},
 {n:'GitHub',h:'https://github.com/raghav-rp-tripathi',d:'M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.500 9.5 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2z'},
 {n:'Email (Gmail)',h:'mailto:raghavrptripathi.in@gmail.com',d:'M2 5.5A1.500 1.500 0 0 1 3.500 4h17A1.500 1.500 0 0 1 22 5.500v13a1.500 1.500 0 0 1-1.500 1.500h-17A1.500 1.500 0 0 1 2 18.500zm2 1v.2l8 5.600 8-5.600v-.2zm16 2.700-8 5.600-8-5.600V18h16z'}];
document.querySelectorAll('[data-social]').forEach(function(box){
 links.forEach(function(l){
  var a=document.createElement('a');a.href=l.h;a.setAttribute('aria-label',l.n);a.title=l.n;
  if(l.h.indexOf('http')===0){a.target='_blank';a.rel='noopener noreferrer';}
  var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');
  var p=document.createElementNS(NS,'path');p.setAttribute('d',l.d);s.appendChild(p);a.appendChild(s);box.appendChild(a);
 });
});
var btn=document.querySelector('.burger'),menu=document.getElementById('menu');
function close(){menu.classList.remove('open');btn.setAttribute('aria-expanded','false');}
btn.addEventListener('click',function(){var o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',String(o));});
menu.addEventListener('click',function(e){if(e.target.tagName==='A')close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
var frames=document.querySelectorAll('iframe[data-src]');
if('IntersectionObserver' in window){
 var navs=menu.querySelectorAll('a');
 var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){navs.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id);});}});},{rootMargin:'-45% 0px -50% 0px'});
 document.querySelectorAll('main section').forEach(function(s){spy.observe(s);});
 var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target);}});},{threshold:.1});
 document.querySelectorAll('.proj,.tl>li,.skills>div').forEach(function(el){el.classList.add('rv');rv.observe(el);});
 var lz=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.src=e.target.dataset.src;lz.unobserve(e.target);}});},{rootMargin:'300px'});
 frames.forEach(function(f){lz.observe(f);});
}else{frames.forEach(function(f){f.src=f.dataset.src;});}
})();
