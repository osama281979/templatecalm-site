(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if(!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);
  var ease='power3.out';
  gsap.from('.hero h1, .hero p, .hero .btn, .hero a.button',{y:18,opacity:0,duration:.9,stagger:.08,ease:ease,clearProps:'transform,opacity'});
  gsap.utils.toArray('section, .card, article, .faq details').forEach(function(el){
    if(el.closest('.hero')) return;
    gsap.from(el,{y:26,opacity:0,duration:.85,ease:ease,clearProps:'transform,opacity',
      scrollTrigger:{trigger:el,start:'top 88%',once:true}});
  });
  document.querySelectorAll('[data-count]').forEach(function(el){
    var end=parseFloat(el.getAttribute('data-count')); if(isNaN(end))return;
    var obj={v:0};
    gsap.to(obj,{v:end,duration:1.4,ease:ease,scrollTrigger:{trigger:el,start:'top 90%',once:true},
      onUpdate:function(){el.textContent=Math.round(obj.v).toLocaleString();}});
  });
})();
