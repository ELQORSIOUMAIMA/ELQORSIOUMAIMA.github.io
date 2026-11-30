(function(){
var root=document.documentElement;
function go(id){var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});}
var nav=document.getElementById('pf-menu'),burger=document.getElementById('pf-burger');
function setMenu(o){nav.classList.toggle('is-open',o);burger.classList.toggle('is-open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu');}
burger.addEventListener('click',function(){setMenu(!nav.classList.contains('is-open'));});
document.querySelectorAll('[data-go]').forEach(function(b){b.addEventListener('click',function(){setMenu(false);go(b.getAttribute('data-go'));});});
var els=[].slice.call(document.querySelectorAll('.pf-reveal'));
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
root.classList.add('pf-js');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('pf-in');io.unobserve(e.target);}});},{threshold:0.08});
els.forEach(function(el){io.observe(el);});
setTimeout(function(){els.forEach(function(el){el.classList.add('pf-in');});},6000);
}})();
