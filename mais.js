(function(){
var p=document.getElementById("palco"),x,y;
if(p){
 p.addEventListener("touchstart",function(e){x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 p.addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
  if(Math.abs(dx)>70&&Math.abs(dx)>2*Math.abs(dy)){var u=p.getAttribute(dx<0?"data-seg":"data-ant");if(u)location.href=u}});
 var g=p.querySelector(".giro");g.addEventListener("click",function(){g.classList.remove("giro");void g.offsetWidth;g.classList.add("giro")});
}
var R=[[/pre[cç]|custa|valor|or[cç]a/,"Os preços são sob consulta. Peça um orçamento.","index.html#contacto"],
[/hosped|plano|dom[ií]nio/,"Temos três planos de hospedagem.","planos.html"],
[/desktop|sistema|gest/,"Veja os sistemas de gestão que podemos criar.","sistemas.html"],
[/planta|el[eé]tric/,"Fazemos plantas baixas e elétricas.","plantas.html"],
[/site|loja|landing|p[aá]gina|app|aplica/,"Veja os tipos de sites e aplicações.","landing.html"],
[/contact|falar|whats|n[uú]mero/,"Escreva-nos pelo formulário, que abre o WhatsApp.","index.html#contacto"]];
var b=document.createElement("button"),c=document.createElement("div");
b.type="button";b.className="aj";b.textContent="Ajuda";b.setAttribute("aria-expanded","false");
c.className="chat";c.hidden=true;
c.innerHTML='<b>Assistente do site</b><p>Respostas automáticas. O que procura?</p><div class="log" aria-live="polite"></div><form><input aria-label="A sua pergunta" placeholder="Ex.: quanto custa um site?" maxlength="120"></form>';
document.body.appendChild(c);document.body.appendChild(b);
b.onclick=function(){c.hidden=!c.hidden;b.setAttribute("aria-expanded",String(!c.hidden))};
var log=c.querySelector(".log"),inp=c.querySelector("input");
function diz(t,u){var q=document.createElement("p");q.textContent=t+" ";if(u){var a=document.createElement("a");a.href=u;a.textContent="Abrir";q.appendChild(a)}log.appendChild(q);log.scrollTop=log.scrollHeight}
c.querySelector("form").addEventListener("submit",function(e){e.preventDefault();var v=inp.value.trim();if(!v)return;diz("Você: "+v);inp.value="";
 var m=R.find(function(r){return r[0].test(v.toLowerCase())});
 if(m)diz(m[1],m[2]);else diz("Não sei responder a isso. Fale connosco.","index.html#contacto")});
})();
