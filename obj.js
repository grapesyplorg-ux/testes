(function(){
var g=document.querySelector(".arte"),extra=0,x=null,calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
function rodar(){if(g&&!calmo)g.style.transform="rotate("+(scrollY/3+extra)+"deg) scale("+(1+Math.sin(scrollY/220)*.08)+")"}
addEventListener("scroll",rodar,{passive:true});
if(g){g.addEventListener("touchstart",function(e){e.stopPropagation();x=e.touches[0].clientX},{passive:true});
 g.addEventListener("touchmove",function(e){var n=e.touches[0].clientX;extra+=n-x;x=n;rodar()},{passive:true});
 g.addEventListener("touchend",function(e){e.stopPropagation()})}
var alvo=[].slice.call(document.querySelectorAll("main h2,main li,main figure,.plano,.grelha>img"));
if("IntersectionObserver" in window&&!calmo){var o=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vista");o.unobserve(e.target)}})});
 alvo.forEach(function(el){el.classList.add("entra");o.observe(el)})}
})();
