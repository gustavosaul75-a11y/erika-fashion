// TROQUE pelo WhatsApp da Erika: 55 + DDD + número, só dígitos
var WHATSAPP = "5597984402856";

// Para colocar foto, acrescente img:"nome-da-foto.jpg", na linha do produto
var P = [
 {id:1,t:"rasteira",n:"Rasteira Beira Rio ",c:"Nude",p:100.0,col:"#d9a58c",s:[36], img:"beira-nude.jpeg" },
 {id:2,t:"rasteira",n:"Rasteira Beira Rio ",c:"Preta",p:100.0,col:"#c9a24b",s:[37], img:"beira-preta.jpeg"},
 {id:3,t:"rasteira",n:"Rasteira Beira Rio ",c:"Marron",p:100.0,col:"#2b2b33",s:[36],img:"beira-rio.jpeg"},
 {id:4,t:"salto",n:"Salto bloco baixo ",c:"Preto com Estrela Dourada",p:145.0,col:"#e0366a",s:[34], img:"rasteira-preta.jpeg"},
 {id:5,t:"salto",n:"Salto bloco baixo ",c:"Nude com Estrela Dourada",p:145.0,col:"#2b2b33",s:[34],img:"salto-nude.jpeg"},
 {id:6,t:"salto",n:"Salto bloco baixo ",c:"Preto Duas tiras com strass e bico quadrado",p:145.0,col:"#d9a58c",s:[34],img:"salto-preto .jpeg"},
 {id:7,t:"salto",n:"Salto bloco baixo ",c:"Rose Gold Tiras com strass e fechamento no tornozelo",p:145.0,col:"#c9a24b",s:[36],img:"salto-rose-gold.jpeg"},
 {id:8,t:"salto",n:"Salto bloco baixo ",c:"Slide Rosé Tiras largas com pedrarias brilhantes",p:145.0,col:"#8a1f3f",s:[34],img:"salto-gold.jpeg"},
 {id:9,t:"salto",n:"Salto bloco baixo ",c:"Slide Preto Tiras largas com detalhes em strass e bico quadrado",p:145.0,col:"#8a1f3f",s:[35],img:"salto-pretoo.jpeg"},
 {id:10,t:"salto",n:"Salto bloco baixo ",c:"Slide Marron com detalhe Dourado",p:145.0,col:"#8a1f3f",s:[37],img:"salto-marron.jpeg"},
 {id:11,t:"rasteira",n:"Rasteira Taty ",c:"Nude com strass Tiras cruzadas com pedrarias brilhantes",p:98.0,col:"#8a1f3f",s:[36],img:"nude-taty.jpeg"},
 {id:12,t:"rasteira",n:"Rasteira Taty ",c:"Caramelo Tiras cruzadas com pedrarias coloridas",p:98.0,col:"#8a1f3f",s:[36],img:"rasteira-colorida.jpeg"},
 {id:13,t:"rasteira",n:"Rasteira Taty ",c:"Rosé Tiras cruzadas delicadas com detalhes em strass",p:98.0,col:"#8a1f3f",s:[36], img:"rose-dd.jpeg"},
 {id:14,t:"rasteira",n:"Rasteira Taty ",c:"Dourada' Tiras finas com acabamento metalizado",p:98.0,col:"#8a1f3f",s:[38],img:"dourada.jpeg"},
 {id:15,t:"rasteira",n:"Rasteira Taty ",c:"Slide Nude Tira larga com detalhe Dourado com aplicações de triângulo",p:98.0,col:"#8a1f3f",s:[35],img:"rasteira-rose.jpeg"},
 {id:16,t:"rasteira",n:"Rasteira Taty ",c:"Preta com pedrarias coloridas Tiras cruzadas",p:98.0,col:"#8a1f3f",s:[36],img:"preto-colorido.jpeg"},
 {id:17,t:"rasteira",n:"Rasteira Taty ",c:"Preta com strass Modelo de dedo com detalhes brilhante na cabedal ",p:98.0,col:"#8a1f3f",s:[36],img:"dedo.jpeg"},
 {id:18,t:"salto",n:"Salto grosso médio ",c:"Preto Tamanco bico quadrado e tira larga frontal",p:145.0,col:"#8a1f3f",s:[37],img:"salto-grosso.jpeg"},
 {id:19,t:"salto",n:"Salto grosso médio ",c:"Preto Tiras no tornozelo e detalhe metálico frontal",p:145.0,col:"#8a1f3f",s:[37],img:"salto-grosso2.jpeg"},
 {id:19,t:"salto",n:"Salto grosso médio ",c:"Preto Tiras no tornozelo e detalhe metálico frontal",p:145.0,col:"#8a1f3f",s:[37],img:"salto-grosso2.jpeg"},
 {id:20,t:"Havaianas",n:"Havaianas ",c:"Preto",p:30.0,col:"#8a1f3f",s:["33-34"],img:"havaiana-preta.jpeg"},
 {id:21,t:"Havaianas",n:"Havaianas ",c:"Marron",p:30.0,col:"#8a1f3f",s:["35-36"],img:"havaiana-marron.jpeg"},
];
var cart = [], filter = "todas";
var $ = function(i){return document.getElementById(i)};
var money = function(v){return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})};

function render(){
 var nomes = {rasteira:"Rasteira", salto:"Salto", havaianas:"Havaianas"};
 var lista = P.filter(function(x){return filter==="todas"||x.t===filter});
 if(!lista.length){
  $("grid").innerHTML = '<p class="empty" style="grid-column:1/-1">Em breve novidades nesta categoria.</p>';
  return;
 }
 $("grid").innerHTML = lista.map(function(x){
  var vb = x.t==="salto" ? "0 0 120 84" : "0 0 120 60";
  var art = x.img
   ? '<div class="art photo"><img src="'+x.img+'" alt="'+x.n+'" loading="lazy"></div>'
   : '<div class="art" style="color:'+x.col+'"><svg viewBox="'+vb+'" role="img" aria-label="'+x.n+'"><use href="#'+(x.t==="salto"?"heel":"flat")+'"/></svg></div>';
  return '<article class="card">'+art+
  '<div class="info"><h3>'+x.n+'</h3><div class="meta">Cor: '+x.c+' · '+nomes[x.t]+'</div>'+
  '<div class="price">'+money(x.p)+'</div>'+
  '<div class="row"><select id="sz'+x.id+'" aria-label="Tamanho">'+x.s.map(function(s){return '<option>'+s+'</option>'}).join("")+'</select>'+
  '<button class="add" data-id="'+x.id+'">Adicionar</button></div></div></article>';
 }).join("");
}
function drawer(on){
 $("drawer").classList.toggle("on",on);$("veil").classList.toggle("on",on);
 $("drawer").setAttribute("aria-hidden",on?"false":"true");
}
function draw(){
 var n = cart.reduce(function(a,i){return a+i.q},0);
 $("count").textContent = n;
 var tot = cart.reduce(function(a,i){return a+i.q*i.p},0);
 $("total").textContent = money(tot);
 $("form").hidden = $("foot").hidden = !cart.length;
 $("items").innerHTML = cart.length ? cart.map(function(i,k){
  return '<div class="item"><div class="it-top"><strong>'+i.n+'</strong><span>'+money(i.p*i.q)+'</span></div><small>'+i.c+' · Tam. '+i.size+'</small>'+
  '<div class="qty"><button data-d="-1" data-k="'+k+'" aria-label="Diminuir">−</button><span>'+i.q+'</span><button data-d="1" data-k="'+k+'" aria-label="Aumentar">+</button><button class="rm" data-r="'+k+'">Remover</button></div></div>';
 }).join("") : '<p class="empty">Seu carrinho está vazio.<br>Escolha um modelo e toque em Adicionar.</p>';
}
document.addEventListener("click",function(e){
 var t = e.target;
 if(t.dataset.f){filter=t.dataset.f;document.querySelectorAll(".tab").forEach(function(b){b.setAttribute("aria-pressed",b===t)});render();}
 if(t.classList.contains("add")){
  var x = P.find(function(p){return p.id==t.dataset.id}), size = $("sz"+x.id).value;
  var f = cart.find(function(i){return i.id===x.id&&i.size===size});
  if(f) f.q++; else cart.push({id:x.id,n:x.n,c:x.c,p:x.p,size:size,q:1});
  draw(); t.textContent="Adicionado ✓"; setTimeout(function(){t.textContent="Adicionar"},1200);
 }
 if(t.dataset.d){var it=cart[t.dataset.k];it.q+=+t.dataset.d;if(it.q<1)cart.splice(t.dataset.k,1);draw();}
 if(t.dataset.r!==undefined){cart.splice(t.dataset.r,1);draw();}
});
$("open").onclick=function(){drawer(true)};
$("close").onclick=$("veil").onclick=function(){drawer(false)};
$("send").onclick=function(){
 var nome=$("nome").value.trim(), end=$("end").value.trim();
 if(!nome||!end){$("err").textContent="Preencha seu nome e o endereço de entrega.";return;}
 $("err").textContent="";
 var tot = cart.reduce(function(a,i){return a+i.q*i.p},0);
 var m = "Olá, Erika! Quero fazer um pedido:\n\n" + cart.map(function(i){return "• "+i.q+"x "+i.n+" ("+i.c+", tam. "+i.size+") – "+money(i.p*i.q)}).join("\n") +
  "\n\nTotal: "+money(tot)+"\nNome: "+nome+"\nEndereço: "+end+"\nPagamento: "+$("pag").value;
 window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(m),"_blank");
};

// Cria a aba Havaianas ao lado de Rasteiras e Saltos (se ainda não existir no HTML)
var abas = document.querySelector(".tabs");
if(abas && !abas.querySelector('[data-f="havaianas"]')){
 var bt = document.createElement("button");
 bt.className = "tab"; bt.dataset.f = "havaianas";
 bt.setAttribute("aria-pressed","false"); bt.textContent = "Havaianas";
 abas.appendChild(bt);
}
render();draw();
