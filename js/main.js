const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* espelho: troca a mao a cada 3,4 s com um reflexo passando */
const fotos=$$('.espelho .f'),brilho=$('.brilho');let at=0,visivel=true;
new IntersectionObserver(([e])=>visivel=e.isIntersecting).observe($('.hero'));
if(!calmo)setInterval(()=>{if(!visivel||document.hidden)return;fotos[at].classList.remove('on');at=(at+1)%fotos.length;fotos[at].classList.add('on');
  brilho.animate([{transform:'translateX(0) skewX(-14deg)'},{transform:'translateX(1400px) skewX(-14deg)'}],{duration:1100,easing:'cubic-bezier(.4,0,.2,1)'});},3400);
/* marca entra so quando o nome sai da tela */
new IntersectionObserver(([e])=>$('.topo').classList.toggle('rolou',!e.isIntersecting),{rootMargin:'-60px 0px 0px'}).observe($('h1 span'));
/* galeria */
const obras=$$('.obra'),mais=$('.mais');let filtro='todas',todas=false;
function mostra(){let n=0;obras.forEach(o=>{const ok=filtro==='todas'||o.dataset.cat===filtro;if(ok)n++;o.hidden=!ok||(!todas&&n>24)});mais.hidden=todas||n<=24}
$$('.filtros button').forEach(b=>b.onclick=()=>{filtro=b.dataset.f;$$('.filtros button').forEach(x=>x.setAttribute('aria-pressed',x===b));mostra()});
mais.onclick=()=>{todas=true;mostra()};mostra();
const box=$('.luzbox'),form=$('#form');let peca='';
obras.forEach(o=>o.onclick=()=>{peca=o.dataset.t;$('img',box).src=o.dataset.g;$('img',box).alt=peca;$('p',box).textContent=peca;box.showModal()});
$('.fechar',box).onclick=()=>box.close();box.onclick=e=>{if(e.target===box)box.close()};
$('.quero',box).onclick=()=>{box.close();form.ideia.value=`Quero uma parecida com "${peca}".`;$('#marcar').scrollIntoView({behavior:'smooth'})};
$$('[data-servico]').forEach(a=>a.addEventListener('click',()=>{const r=$$('input[name=servico]',form).find(i=>i.value===a.dataset.servico);if(r)r.checked=true}));
/* pedido */
form.onsubmit=e=>{e.preventDefault();const nome=form.nome.value.trim(),erro=$('.erro',form);erro.hidden=!!nome;if(!nome){form.nome.focus();return}
  const v=n=>form.elements[n].value.trim();
  const l=[`Olá, Tamirys! Sou *${nome}* e quero agendar um horário.`,'',`*Serviço:* ${v('servico')}`,`*Gel de outra profissional:* ${v('gel')}`,`*Formato:* ${v('formato')}`,`*Quando posso:* ${v('quando')}`];
  if(v('ideia'))l.push(`*Ideia:* ${v('ideia')}`);l.push('','(pedido enviado pelo site)');
  window.open('https://wa.me/5519978109308?text='+encodeURIComponent(l.join('\n')),'_blank')};
