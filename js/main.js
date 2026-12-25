const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* a tela toma a cor do esmalte; a foto dentro da assinatura acompanha */
const hero=$('.hero'),tinta=$('.tinta'),fotos=$$('.assinatura .f'),cores=$$('.cartela button'),topo=$('.topo');let at=0,vez,visivel=true;
function pinta(i){if(i===at)return;at=i;const b=cores[i],bg=b.dataset.bg,ink=b.dataset.ink;
  fotos.forEach((f,n)=>f.classList.toggle('on',n===i));cores.forEach((c,n)=>c.setAttribute('aria-pressed',n===i));
  const fim=()=>{if(at!==i)return;hero.style.setProperty('--bg-h',bg);tinta.style.opacity=0};
  hero.style.setProperty('--ink',ink);topo.style.setProperty('--ink-topo',ink);
  if(calmo)return fim();
  tinta.getAnimations().forEach(a=>a.cancel());tinta.style.background=bg;tinta.style.opacity=1;
  tinta.animate([{clipPath:'circle(0% at 50% 42%)'},{clipPath:'circle(130% at 50% 42%)'}],{duration:900,easing:'cubic-bezier(.6,0,.2,1)'}).onfinish=fim}
const roda=()=>{clearInterval(vez);if(!calmo)vez=setInterval(()=>{if(visivel&&!document.hidden)pinta((at+1)%cores.length)},3600)};
cores.forEach((c,i)=>c.onclick=()=>{pinta(i);roda()});roda();
new IntersectionObserver(([e])=>visivel=e.isIntersecting).observe(hero);
/* marca entra so quando o nome sai da tela */
new IntersectionObserver(([e])=>$('.topo').classList.toggle('rolou',!e.isIntersecting),{rootMargin:'-60px 0px 0px'}).observe($('.nome'));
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
