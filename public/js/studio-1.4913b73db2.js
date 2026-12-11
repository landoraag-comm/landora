
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* segurança: mensagens só da própria Landora (mesma origem) e respostas só para ela */
const ORG=location.origin&&location.origin!=='null'?location.origin:'*';
const fromUs=e=>(ORG==='*'||e.origin===ORG)&&(e.source===parent||e.source===window.top);
const KINDS={
  barbearia:{label:'Barbearia',head:'Corte na régua, sem fila.',sub:'Agende em 30 segundos e chegue na hora do seu corte.',sec:'Serviços',cta:'Agendar no WhatsApp',ac:'#c9a24a',dark:1,font:'for',
    items:[['Corte','R$ 45'],['Barba','R$ 35'],['Corte + barba','R$ 70'],['Pezinho','R$ 15']],name:'Barbearia Dom Pedro',gal:['Cadeira 1','Degradê','Barba','Ambiente']},
  academia:{label:'Academia',head:'Treine do seu jeito, com quem entende.',sub:'Aula experimental grátis. Chame no WhatsApp e escolha o horário.',sec:'Planos',cta:'Marcar aula experimental',ac:'#f0782a',dark:1,font:'for',
    items:[['Mensal','R$ 99'],['Trimestral','R$ 269'],['Personal','R$ 180'],['Aula experimental','Grátis']],name:'Academia Pulso',gal:['Musculação','Funcional','Spinning','Estrutura']},
  pizzaria:{label:'Pizzaria',head:'Forno a lenha, massa de 48 horas.',sub:'Peça pelo WhatsApp e receba quentinha em casa.',sec:'Cardápio',cta:'Pedir no WhatsApp',ac:'#d7352b',dark:1,font:'ele',
    items:[['Margherita','R$ 52'],['Calabresa','R$ 49'],['Quatro queijos','R$ 58'],['Portuguesa','R$ 55']],name:'Forno da Vila',gal:['Forno','Margherita','Salão','Massa']},
  hamburgueria:{label:'Lanchonete',head:'Smash de verdade, feito na chapa.',sub:'Pão brioche, blend da casa e fritas crocantes. Peça agora.',sec:'Cardápio',cta:'Pedir no WhatsApp',ac:'#f2c230',dark:1,font:'for',
    items:[['Smash clássico','R$ 28'],['Duplo bacon','R$ 36'],['Fritas da casa','R$ 16'],['Combo completo','R$ 42']],name:'Chapa 7',gal:['Smash','Chapa','Fritas','Balcão']},
  clinica:{label:'Clínica',head:'Cuidado de perto, com hora marcada.',sub:'Agende sua consulta pelo WhatsApp e seja atendido sem espera.',sec:'Atendimentos',cta:'Agendar consulta',ac:'#1f9d8a',dark:0,font:'ele',
    items:[['Consulta','R$ 180'],['Avaliação','R$ 120'],['Check-up','R$ 350'],['Retorno','Incluso']],name:'Clínica Bem Viver',gal:['Recepção','Consultório','Equipe','Exames']},
  loja:{label:'Loja',head:'Novidades toda semana, direto da vitrine.',sub:'Veja o que chegou e reserve pelo WhatsApp.',sec:'O que você encontra',cta:'Falar com a loja',ac:'#7a4be0',dark:0,font:'mod',
    items:[['Lançamentos',''],['Promoções da semana',''],['Encomendas',''],['Entrega na cidade','']],name:'Loja Central',gal:['Vitrine','Novidades','Detalhes','Loja']},
  restaurante:{label:'Restaurante',head:'Comida de verdade, mesa reservada.',sub:'Veja o cardápio e reserve sua mesa pelo WhatsApp.',sec:'Cardápio',cta:'Reservar mesa',ac:'#c2572b',dark:1,font:'ele',d3:'pizzaria',
    items:[['Prato do dia','R$ 38'],['Parmegiana','R$ 62'],['Peixe grelhado','R$ 74'],['Sobremesa da casa','R$ 22']],name:'Cantina da Praça',gal:['Salão','Pratos','Cozinha','Adega']},
  estetica:{label:'Estética e beleza',head:'Sua melhor versão, com hora marcada.',sub:'Procedimentos com avaliação individual. Agende pelo WhatsApp.',sec:'Procedimentos',cta:'Agendar avaliação',ac:'#e0569a',dark:0,font:'ele',d3:'gema',
    items:[['Limpeza de pele','R$ 140'],['Design de sobrancelha','R$ 45'],['Massagem relaxante','R$ 120'],['Avaliação','Grátis']],name:'Studio Aura',gal:['Sala','Resultados','Equipe','Produtos']},
  odonto:{label:'Odontologia',head:'Sorriso novo, sem medo de dentista.',sub:'Avaliação com hora marcada e plano de tratamento claro.',sec:'Tratamentos',cta:'Agendar avaliação',ac:'#2f9bff',dark:0,font:'mod',d3:'clinica',
    items:[['Avaliação','R$ 90'],['Limpeza','R$ 180'],['Clareamento','R$ 650'],['Aparelho','Sob consulta']],name:'Odonto Sorria',gal:['Consultório','Antes e depois','Equipe','Recepção']},
  petshop:{label:'Pet shop',head:'Banho, tosa e carinho no mesmo lugar.',sub:'Agende o horário do seu pet pelo WhatsApp. Buscamos em casa.',sec:'Serviços',cta:'Agendar banho',ac:'#19b3a6',dark:0,font:'mod',d3:'gema',
    items:[['Banho','R$ 50'],['Banho e tosa','R$ 90'],['Consulta veterinária','R$ 150'],['Leva e traz','R$ 15']],name:'Pet da Vila',gal:['Banho','Tosa','Clientes','Loja']},
  agencia:{label:'Agência',head:'Marca que aparece, cliente que chega.',sub:'Social media, tráfego e identidade visual para o seu negócio.',sec:'O que fazemos',cta:'Pedir proposta',ac:'#7a4be0',dark:1,font:'mod',d3:'gema',
    items:[['Social media','Mensal'],['Tráfego pago','Mensal'],['Identidade visual','Projeto'],['Landing page','Projeto']],name:'Agência Norte',gal:['Cases','Bastidores','Equipe','Resultados']}
};
const KIND_WORDS=[['restaurante',/restaurante|cantina|churrascaria/],['estetica',/est[eé]tica|sal[aã]o de beleza|beleza|sobrancelha/],['odonto',/dentista|odonto/],['petshop',/pet\s?shop|veterin/],['agencia',/ag[eê]ncia|social media/],['barbearia',/barbe/],['academia',/academia|crossfit|muscula/],['pizzaria',/pizza/],['hamburgueria',/hamb[uú]rgu|burger|lanchonete/],['clinica',/cl[ií]nica|consult[oó]rio|m[eé]dic/],['loja',/\bloja\b|boutique|com[eé]rcio/]];
const COLORS={dourado:'#c9a24a',dourada:'#c9a24a',ouro:'#c9a24a',azul:'#2f6bff',vermelho:'#d7352b',vermelha:'#d7352b',verde:'#1f9d55',rosa:'#e0569a',roxo:'#7a4be0',roxa:'#7a4be0',lilás:'#a98be8',laranja:'#f0782a',amarelo:'#f2c230',amarela:'#f2c230',marrom:'#8a5a3a',bege:'#cdb89a',cinza:'#8a8f98',prata:'#b8bcc4',turquesa:'#19b3a6',vinho:'#8e1f3a'};
const FONTS={mod:"'Bricolage Grotesque',sans-serif",ele:"'Fraunces',serif",for:"'Anton',sans-serif"};
/* segurança: todo estado que chega de fora (pedido salvo, mensagem) é validado antes de virar HTML ou CSS */
const LIM=(v,n)=>typeof v==='string'?v.slice(0,n):typeof v==='number'?String(v).slice(0,n):'';
const okImg=u=>typeof u==='string'&&u.length<4e6&&(/^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(u)||/^img\/[a-z0-9-]+\.webp$/.test(u));
function sane(){
  if(!S||typeof S!=='object')S=base('barbearia');
  if(!Object.prototype.hasOwnProperty.call(KINDS,S.kind))S.kind='barbearia';
  const p=KINDS[S.kind];
  S.name=LIM(S.name,80);S.head=LIM(S.head,160);S.sub=LIM(S.sub,400);S.addr=LIM(S.addr,160);S.hours=LIM(S.hours,120);
  S.wa=String(S.wa??'').replace(/\D/g,'').slice(0,15);
  if(!/^#[0-9a-f]{6}$/i.test(S.ac||''))S.ac=p.ac;
  if(!Object.prototype.hasOwnProperty.call(FONTS,S.font))S.font=p.font;
  if(!['barra','pilula','gaveta','dock'].includes(S.menu))S.menu='barra';
  S.dark=!!S.dark;
  S.items=(Array.isArray(S.items)?S.items:[]).filter(Array.isArray).slice(0,12).map(i=>[LIM(i[0],80),LIM(i[1],40)]).filter(i=>i[0]);
  S.photos=(Array.isArray(S.photos)?S.photos:[]).filter(okImg).slice(0,6);
  const sh=S.show&&typeof S.show==='object'?S.show:{};S.show={};for(const k of ['items','prices','gallery','reviews','place'])S.show[k]=sh[k]?1:0;
  const fx=S.fx&&typeof S.fx==='object'?S.fx:{};S.fx={d3:fx.d3?1:0,anim:fx.anim?1:0};
  const cu=S.custom&&typeof S.custom==='object'?S.custom:{};S.custom={};for(const k of ['head','sub','items','name','ac','dark','font'])if(cu[k])S.custom[k]=1;
}
const base=k=>{const p=KINDS[k];return {kind:k,name:p.name,head:p.head,sub:p.sub,ac:p.ac,dark:p.dark,font:p.font,items:p.items.map(i=>i.slice()),wa:'',addr:'Rua Exemplo, 123 · Centro',hours:'Seg a sáb, 9h às 19h',show:{items:1,prices:1,gallery:1,reviews:1,place:1},photos:[],custom:{},menu:'barra',fx:{d3:1,anim:1}}};
let S=base('barbearia'),hist=[],t0=null;

/* ---------- interpretar a fala ---------- */
function parse(raw){
  const out=[],t=' '+raw.trim()+' ',low=t.toLowerCase(),lowK=low.replace(/menu\s+(?:de\s+|tipo\s+)?hamb\S+/g,'');
  const MN=[['pilula',/menu\s+(?:tipo\s+)?(?:flutuante|p[ií]lula|c[aá]psula)/,'flutuante'],['gaveta',/menu\s+(?:de\s+|tipo\s+)?(?:hamb\S+|tela cheia|gaveta|que abre)/,'gaveta'],['dock',/menu\s+(?:embaixo|em baixo|inferior|tipo app|de app|dock)/,'embaixo, tipo app'],['barra',/menu\s+(?:normal|simples|barra|em cima|no topo|cl[aá]ssico)/,'barra no topo']];
  for(const [k,re,lb] of MN)if(re.test(low)){S.menu=k;out.push('menu → '+lb);break;}
  if(/sem\s+(?:o\s+|nada\s+de\s+)?3d/.test(low)){S.fx.d3=0;out.push('sem 3D');}else if(/\b3d\b|tr[eê]s d\b/.test(low)){S.fx.d3=1;out.push('com objeto 3D');}
  if(/sem\s+(?:as\s+)?anima/.test(low)){S.fx.anim=0;out.push('sem animações');}else if(/anima[cç]|movimento/.test(low)){S.fx.anim=1;out.push('com animações');}
  for(const [k,re] of KIND_WORDS){ if(re.test(lowK)&&k!==S.kind){
    const p=KINDS[k],keep=S.custom;S.kind=k;
    if(!keep.head)S.head=p.head; if(!keep.sub)S.sub=p.sub; if(!keep.items)S.items=p.items.map(i=>i.slice());
    if(!keep.name)S.name=p.name; if(!keep.ac)S.ac=p.ac; if(!keep.dark)S.dark=p.dark; if(!keep.font)S.font=p.font;
    out.push('tipo → '+p.label);break;} }
  let m=t.match(/(?:se chama|(?<!me )chama|nome(?: do neg[oó]cio| da loja| dela| dele)?(?: é| e| vai ser|:)?)\s+([^,.;\n]+)/i);
  if(m){let n=m[1].replace(/\s+(e quero|quero|com|e as cores|e o whats).*$/i,'').trim();
    if(n.length>1){S.name=n.replace(/^(a|o)\s+/i,'').replace(/(^|\s)\S/g,c=>c.toUpperCase()).replace(/\s(Da|De|Do|Das|Dos|E)\s/g,x=>x.toLowerCase());S.custom.name=1;out.push('nome → '+S.name);}}
  if(/\b(preto|preta|escuro|escura|dark)\b/.test(low)){S.dark=1;S.custom.dark=1;out.push('fundo → escuro');}
  else if(/\b(branco|branca|claro|clara|clean)\b/.test(low)){S.dark=0;S.custom.dark=1;out.push('fundo → claro');}
  for(const w of low.split(/[^a-zà-ú]+/)){ if(COLORS[w]){S.ac=COLORS[w];S.custom.ac=1;out.push('destaque → '+w);break;} }
  m=t.match(/(?:\+?55\s?)?\(?\d{2}\)?\s?9?\s?\d{4}[-\s]?\d{4}/);
  if(m){let d=m[0].replace(/\D/g,'');if(d.length<=11)d='55'+d;S.wa=d;out.push('whatsapp → +'+d);}
  m=t.match(/(?:slogan|frase|t[ií]tulo|chamada)(?: principal)?(?: é|:)?\s+([^.;\n]+)/i);
  if(m){S.head=cap(m[1].trim());S.custom.head=1;out.push('título → '+S.head);}
  m=t.match(/(?:endere[cç]o(?: é|:)?|fica (?:na|no|em))\s+([^.;\n]+)/i)||t.match(/((?:rua|avenida|av\.?|pra[cç]a)\s+[^.;\n]+)/i);
  if(m){S.addr=cap(m[1].trim());S.show.place=1;out.push('endereço → '+S.addr);}
  m=t.match(/(?:abre|funciona|hor[aá]rio(?: é|:)?)\s+([^.;\n]+)/i);
  if(m){S.hours=cap(m[1].trim());out.push('horário → '+S.hours);}
  m=t.match(/(?:servi[cç]os|card[aá]pio|planos|produtos|itens)(?: s[aã]o)?\s*:?\s+((?:[^.;\n,]+,)+[^.;\n]+)/i);
  if(m){S.items=m[1].split(',').map(x=>{x=x.trim().replace(/^e\s+/i,'');const p=x.match(/^(.*?)[\s-]+(?:r\$\s*)?(\d+(?:[.,]\d{2})?)\s*(?:reais)?$/i);return p?[cap(p[1]),'R$ '+p[2]]:[cap(x),''];}).filter(x=>x[0]).slice(0,8);
    S.custom.items=1;S.show.items=1;out.push('itens → '+S.items.length+' na lista');}
  const SEC=[['gallery',/galeria|fotos/,'galeria'],['reviews',/depoimentos?|avalia[cç][oõ]es/,'depoimentos'],['place',/mapa|endere[cç]o|localiza[cç][aã]o/,'endereço'],['prices',/pre[cç]os?|valor(?:es)?/,'preços'],['items',/servi[cç]os|card[aá]pio|planos/,'serviços']];
  for(const [k,re,lb] of SEC){
    if(new RegExp('(?:sem|tira|tirar|remove|remover|esconde)\\s+(?:a |o |os |as )?(?:'+re.source+')').test(low)){S.show[k]=0;out.push('sem '+lb);}
    else if(new RegExp('(?:com|coloca|colocar|adiciona|mostra|volta)\\s+(?:a |o |os |as )?(?:'+re.source+')').test(low)){S.show[k]=1;out.push('com '+lb);}
  }
  if(/elegante|sofisticad|cl[aá]ssic|luxo|premium/.test(low)){S.font='ele';S.custom.font=1;out.push('estilo → elegante');}
  else if(/forte|impact|agressiv|pesad|marcante/.test(low)){S.font='for';S.custom.font=1;out.push('estilo → forte');}
  else if(/moderno|moderna|minimalista|jovem/.test(low)){S.font='mod';S.custom.font=1;out.push('estilo → moderno');}
  return out;
}
const cap=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;

/* ---------- o site do cliente ---------- */
function lum(h){const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return (.299*r+.587*g+.114*b)/255;}
function siteCSS(){
  const d=S.dark,v=d?{bg:'#0c0c0e',fg:'#f5f3ee',card:'#16161a',mut:'#d2cdc4',ln:'#2a2a30'}:{bg:'#faf8f4',fg:'#17171b',card:'#ffffff',mut:'#45423d',ln:'#e4dfd6'};
  const acfg=lum(S.ac)>.6?'#111':'#fff',up=S.font==='for';
  return `.site{--bg:${v.bg};--fg:${v.fg};--card:${v.card};--mut:${v.mut};--ln:${v.ln};--ac:${S.ac};--acfg:${acfg};--disp:${FONTS[S.font]};
container-type:inline-size;background:var(--bg);color:var(--fg);font-family:'Instrument Sans',system-ui,sans-serif;font-size:16px;line-height:1.55}
.site *{box-sizing:border-box}.site a{color:inherit;text-decoration:none}
.w{max-width:1040px;margin:0 auto;padding:0 24px}
.nav{position:sticky;top:0;z-index:6;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 24px;background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(10px)}
.nav b{font-family:var(--disp);font-size:22px;${up?'text-transform:uppercase;letter-spacing:.03em;font-weight:400':'letter-spacing:-.02em'}}
.btn{display:inline-block;background:var(--ac);color:var(--acfg);font-weight:700;padding:13px 22px;border-radius:999px;transition:transform .15s}
.btn:hover{transform:translateY(-2px)}.btn.sm{padding:9px 16px;font-size:14px}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:36px;align-items:center;padding:44px 24px 64px;max-width:1040px;margin:0 auto}
.hero h1{font-family:var(--disp);font-size:clamp(38px,6.4cqw,76px);line-height:${up?'1.02':'1.04'};margin:0 0 18px;text-wrap:balance;${up?'text-transform:uppercase;font-weight:400;letter-spacing:.01em':'letter-spacing:-.03em;font-weight:700'}}
.hero p{font-size:18px;color:var(--mut);max-width:44ch;margin:0 0 26px}
.shot{aspect-ratio:4/5;border-radius:22px;background:linear-gradient(150deg,color-mix(in srgb,var(--ac) 80%,#000),color-mix(in srgb,var(--ac) 25%,var(--bg)));background-size:cover;background-position:center;position:relative;overflow:hidden}
.shot:not(.ph)::after{content:"";position:absolute;inset:auto -20% -30% auto;width:80%;aspect-ratio:1;border-radius:50%;border:2px solid var(--acfg);opacity:.25}
h2{font-family:var(--disp);font-size:clamp(26px,3.6cqw,40px);margin:0 0 22px;${up?'text-transform:uppercase;font-weight:400':'letter-spacing:-.02em;font-weight:700'}}
section{padding:52px 0;border-top:1px solid var(--ln)}
.items{display:grid;grid-template-columns:1fr 1fr;gap:0 40px}
.it{display:flex;justify-content:space-between;gap:16px;padding:16px 0;border-bottom:1px solid var(--ln);font-size:18px}
.it span:last-child{color:var(--ac);font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
.gal{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.gal div{aspect-ratio:1;border-radius:14px;background:linear-gradient(160deg,var(--card),color-mix(in srgb,var(--ac) 30%,var(--card)));background-size:cover;background-position:center;display:flex;align-items:flex-end;padding:12px;font-size:13px;color:var(--mut)}
.rev{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.rev figure{margin:0;background:var(--card);border:1px solid var(--ln);border-radius:16px;padding:20px}
.rev blockquote{margin:0 0 12px}.rev figcaption{color:var(--mut);font-size:14px}
.place{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.place small{display:block;color:var(--mut);margin-bottom:4px;text-transform:uppercase;letter-spacing:.1em;font-size:12px}
.place p{margin:0;font-size:19px}
.end{text-align:center;padding:64px 24px;border-top:1px solid var(--ln)}
.end h2{margin-bottom:20px}
footer{padding:22px 24px;border-top:1px solid var(--ln);color:var(--mut);font-size:13px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;max-width:1040px;margin:0 auto}
section{scroll-margin-top:84px}
.lk{display:flex;gap:22px;font-size:14.5px;color:var(--mut)}.lk a:hover{color:var(--fg)}
.m-pilula{background:none;backdrop-filter:none;justify-content:center;padding-top:14px}
.pill{display:flex;align-items:center;gap:22px;padding:8px 8px 8px 22px;border-radius:999px;background:color-mix(in srgb,var(--card) 88%,transparent);border:1px solid var(--ln);backdrop-filter:blur(12px);box-shadow:0 10px 30px #0004}
.bur{width:44px;height:44px;border-radius:50%;border:1px solid var(--ln);background:var(--card);display:grid;place-content:center;gap:6px;cursor:pointer;padding:0}
.bur i{display:block;width:18px;height:2px;background:var(--fg);transition:transform .3s}
.open .bur i:first-child{transform:translateY(4px) rotate(45deg)}.open .bur i:last-child{transform:translateY(-4px) rotate(-45deg)}
.drawer{position:absolute;left:0;right:0;top:100%;background:var(--bg);display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.22,.8,.18,1)}
.drawer>div{overflow:hidden}.open .drawer{grid-template-rows:1fr;border-bottom:1px solid var(--ln)}
.drawer nav{display:flex;flex-direction:column;padding:10px 24px 8px}
.drawer nav a{font-family:var(--disp);font-size:clamp(30px,6cqw,56px);line-height:1.15;padding:10px 0;border-bottom:1px solid var(--ln)}
.drawer .btn{margin:18px 24px 26px}
.dock{position:sticky;bottom:12px;z-index:5;margin:0 auto 12px;width:max-content;max-width:calc(100% - 24px);display:flex;align-items:center;gap:18px;padding:8px 8px 8px 20px;border-radius:999px;background:color-mix(in srgb,var(--card) 90%,transparent);border:1px solid var(--ln);backdrop-filter:blur(12px);box-shadow:0 10px 30px #0006;font-size:14px}
.dock nav{display:flex;gap:16px;color:var(--mut)}
.shot.d3{background:radial-gradient(circle at 50% 42%,color-mix(in srgb,var(--ac) 32%,var(--bg)),var(--bg) 72%);border:1px solid var(--ln)}
.shot.d3::after{display:none}
.shot canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y}
.mq{overflow:hidden;border-top:1px solid var(--ln);padding:14px 0;white-space:nowrap}
.mq div{display:inline-block;animation:mq 26s linear infinite;font-family:var(--disp);font-size:20px;color:var(--mut);text-transform:uppercase;letter-spacing:.06em}
.mq span{margin:0 22px}.mq span:nth-child(odd){color:var(--ac)}
@keyframes mq{to{transform:translateX(-50%)}}
.rv{transform:translateY(26px) scale(.985);transition:transform .8s cubic-bezier(.22,.8,.18,1)}.rv.in{transform:none}
@keyframes up{from{transform:translateY(14px)}to{transform:none}}
.hero>*,section .w>*{animation:up .5s ease both}
@container (max-width:680px){.hero{grid-template-columns:1fr;padding-top:20px}.shot{aspect-ratio:16/10;order:-1}.items{grid-template-columns:1fr}.gal{grid-template-columns:1fr 1fr}.rev,.place{grid-template-columns:1fr}.lk{display:none}.dock nav a:nth-child(n+3){display:none}}
@media (prefers-reduced-motion:reduce){.site *{animation:none!important;transition:none!important}}`;
}
function siteHTML(){
  const p=KINDS[S.kind],wa=S.wa?`https://wa.me/${S.wa}?text=${encodeURIComponent('Olá! Vim pelo site da '+S.name+'.')}`:'#contato';
  const tgt=S.wa?' target="_blank" rel="noopener"':'';
  const ph=S.photos,d3=S.fx.d3, hero=d3?` d3" data-d3="${KINDS[S.kind].d3||S.kind}`:ph[0]?` ph" style="background-image:url(${ph[0]})`:'';
  const lks=[['items',p.sec],['gallery','Galeria'],['reviews','Depoimentos'],['place','Onde estamos']].filter(l=>S.show[l[0]]).map(l=>`<a href="#sec-${l[0]}" data-go="sec-${l[0]}">${esc(l[1])}</a>`).join('');
  const cta=c=>`<a class="${c}" href="${wa}"${tgt}>${esc(p.cta)}</a>`,nm=`<b>${esc(S.name)}</b>`;
  const navs={barra:`<div class="nav m-barra">${nm}<nav class="lk">${lks}</nav>${cta('btn sm')}</div>`,
    pilula:`<div class="nav m-pilula"><div class="pill">${nm}<nav class="lk">${lks}</nav>${cta('btn sm')}</div></div>`,
    gaveta:`<div class="nav m-gaveta">${nm}<button class="bur" data-bur aria-label="Abrir menu" aria-expanded="false"><i></i><i></i></button><div class="drawer"><div><nav>${lks}</nav>${cta('btn')}</div></div></div>`,
    dock:`<div class="nav">${nm}</div>`};
  const dock=S.menu==='dock'?`<div class="dock"><nav>${lks}</nav>${cta('btn sm')}</div>`:'';
  const mqi=S.items.map(i=>i[0]).concat([S.name]).map(x=>`<span>${esc(x)}</span>`).join(''),mq=S.fx.anim?`<div class="mq"><div>${mqi+mqi+mqi+mqi}</div></div>`:'';
  let h=`<div class="site">${navs[S.menu]||navs.barra}
<div class="hero"><div><h1>${esc(S.head)}</h1><p>${esc(S.sub)}</p><a class="btn" href="${wa}"${tgt}>${esc(p.cta)}</a></div><div class="shot${hero}">${d3?'<canvas aria-hidden="true"></canvas>':''}</div></div>${mq}`;
  if(S.show.items)h+=`<section id="sec-items"><div class="w"><h2>${esc(p.sec)}</h2><div class="items">${S.items.map(i=>`<div class="it"><span>${esc(i[0])}</span><span>${S.show.prices?esc(i[1]||''):''}</span></div>`).join('')}</div></div></section>`;
  if(S.show.gallery){const gp=d3?ph:ph.slice(1),g=gp.length?gp.map(u=>`<div style="background-image:url(${u})"></div>`):p.gal.map(x=>`<div>${esc(x)}</div>`);
    h+=`<section id="sec-gallery"><div class="w"><h2>Galeria</h2><div class="gal">${g.join('')}</div></div></section>`;}
  if(S.show.reviews)h+=`<section id="sec-reviews"><div class="w"><h2>Quem já veio, volta</h2><div class="rev">${[['Atendimento rápido e do jeito que eu pedi.','Cliente 1'],['Marquei pelo WhatsApp em um minuto.','Cliente 2'],['Virei cliente fixo desde a primeira vez.','Cliente 3']].map(r=>`<figure><blockquote>“${r[0]}”</blockquote><figcaption>${r[1]} · depoimento de exemplo</figcaption></figure>`).join('')}</div></div></section>`;
  if(S.show.place)h+=`<section id="sec-place"><div class="w"><h2>Onde estamos</h2><div class="place"><div><small>Endereço</small><p>${esc(S.addr)}</p></div><div><small>Horário</small><p>${esc(S.hours)}</p></div></div></div></section>`;
  h+=`<div class="end" id="contato"><h2>${esc(S.name)} espera você.</h2><a class="btn" href="${wa}"${tgt}>${esc(p.cta)}</a>${S.wa?`<p style="color:var(--mut);margin:14px 0 0">WhatsApp: +${esc(S.wa)}</p>`:''}</div>
<footer><span>© ${new Date().getFullYear()} ${esc(S.name)}</span><span>Site feito pela Landora</span></footer>${dock}</div>`;
  return h;
}
function fullDoc(){
  sane();
  const bg=S.dark?'#0c0c0e':'#faf8f4',fg=S.dark?'#f5f3ee':'#17171b';
  const cur=S.fx.anim?`<style>.cur{position:fixed;inset:0;z-index:99;background:${bg};color:${fg};display:grid;place-items:center;font:700 28px 'Instrument Sans',sans-serif;animation:cur .7s 1s forwards cubic-bezier(.65,0,.35,1)}@keyframes cur{to{transform:translateY(-100%)}}@media (prefers-reduced-motion:reduce){.cur{display:none}}</style><div class="cur">${esc(S.name)}</div>`:'';
  const js=(S.fx.d3?'<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>':'')+'<script>('+enhance.toString()+')(document,'+JSON.stringify({ac:S.ac,anim:S.fx.anim}).replace(/</g,'\\u003c')+');<\/script>';
  return `<!DOCTYPE html>\n<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(S.name)}</title><meta name="description" content="${esc(S.head+' '+S.sub)}">\n<link href="https://fonts.googleapis.com/css2?family=Anton&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700;12..96,800&family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Instrument+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">\n<style>html,body{margin:0}\n${siteCSS()}</style></head><body>\n${cur}${siteHTML()}\n${js}\n</body></html>`;
}

function enhance(root,opt){
  const Q=s=>root.querySelectorAll(s);
  Q('[data-go]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=root.querySelector('#'+a.dataset.go);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});const n=root.querySelector('.nav');if(n)n.classList.remove('open');}));
  const bur=root.querySelector('[data-bur]');
  if(bur)bur.addEventListener('click',()=>{const n=bur.closest('.nav');n.classList.toggle('open');bur.setAttribute('aria-expanded',n.classList.contains('open'));});
  const still=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
  if(opt.anim&&!still){
    if('IntersectionObserver' in window){
      const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}}),{threshold:.1});
      Q('section h2,.it,.gal div,.rev figure,.place>div').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%4)*70+'ms';io.observe(el);});
    }
    Q('.gal div,.rev figure').forEach(c=>{
      c.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.transition='transform .1s';c.style.transform='perspective(700px) rotateX('+(-y*10)+'deg) rotateY('+(x*12)+'deg) translateZ(6px)';});
      c.addEventListener('pointerleave',()=>{c.style.transition='transform .5s';c.style.transform='';});});
  }
  const box=root.querySelector('[data-d3]'),T=window.THREE;
  if(!box||!T)return;
  const cv=box.querySelector('canvas');let r;
  try{r=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});}catch(e){return;}
  r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,50);cam.position.set(0,0,8);
  sc.add(new T.HemisphereLight(0xffffff,0x1a1a26,.95));
  const dl=new T.DirectionalLight(0xffffff,1.15);dl.position.set(3,5,4);sc.add(dl);
  const pl=new T.PointLight(opt.ac,1.6,25);pl.position.set(-3,-1.5,3);sc.add(pl);
  const g=new T.Group();sc.add(g);
  const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.4,metalness:.25},o||{}));
  const add=(geo,mat,x,y,z)=>{const m=new T.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);g.add(m);return m;};
  const cyl=(rt,h,s)=>new T.CylinderGeometry(rt,rt,h,s||48);
  const chrome=M(0xdfe3ea,{metalness:.95,roughness:.18}),dark=M(0x18181c,{roughness:.5}),acc=M(opt.ac,{roughness:.3,metalness:.4});
  let tex=null;const k=box.dataset.d3;
  if(k==='barbearia'){
    const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
    x.fillStyle='#f4f1ea';x.fillRect(0,0,128,128);
    [[opt.ac,0],['#15151a',64]].forEach(p=>{[0,-128].forEach(d=>{const a=p[1]+d;x.fillStyle=p[0];x.beginPath();x.moveTo(a,0);x.lineTo(a+32,0);x.lineTo(a+160,128);x.lineTo(a+128,128);x.fill();});});
    tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(2,2);
    add(cyl(.62,2.7),M(0xffffff,{map:tex,roughness:.25,metalness:.1}));
    [1,-1].forEach(s=>{add(cyl(.8,.28),chrome,0,s*1.5,0);add(new T.SphereGeometry(.5,32,24),chrome,0,s*1.85,0);});
  }else if(k==='academia'){
    const bar=add(cyl(.13,3.4),chrome);bar.rotation.z=Math.PI/2;
    [1,-1].forEach(s=>{[[1.05,1.0,.32],[1.4,.8,.28]].forEach(p=>{const m=add(cyl(p[1],p[2]),dark,s*p[0],0,0);m.rotation.z=Math.PI/2;});
      const t=add(new T.TorusGeometry(1.0,.05,12,64),acc,s*1.05,0,0);t.rotation.y=Math.PI/2;});
    g.rotation.z=.35;
  }else if(k==='pizzaria'){
    add(cyl(1.75,.2,64),M(0xd49a52,{roughness:.8,metalness:0}));
    add(cyl(1.5,.24,64),M(0xf2c95e,{roughness:.6,metalness:0}));
    for(let i=0;i<8;i++){const a=i/8*6.283+.3,rd=i%2?1.05:.55;add(cyl(.24,.06,24),M(0xb3261e,{roughness:.5,metalness:0}),Math.cos(a)*rd,.13,Math.sin(a)*rd);}
    for(let i=0;i<6;i++){const a=i/6*6.283;add(new T.SphereGeometry(.08,12,8),M(0x2f7a3a,{metalness:0}),Math.cos(a)*.85,.15,Math.sin(a)*.85);}
  }else if(k==='hamburgueria'){
    const bun=M(0xcf8a3d,{roughness:.7,metalness:0});
    add(cyl(1.3,.4),bun,0,-.75,0);
    add(cyl(1.38,.14),M(0x3f8f3a,{roughness:.8,metalness:0}),0,-.47,0);
    add(cyl(1.34,.34),M(0x4a2818,{roughness:.9,metalness:0}),0,-.22,0);
    const ch=add(new T.BoxGeometry(2.3,.07,2.3),M(0xf2c230,{roughness:.5,metalness:0}),0,0,0);ch.rotation.y=.785;
    add(cyl(1.2,.12),M(0xc23a2a,{roughness:.6,metalness:0}),0,.1,0);
    add(new T.SphereGeometry(1.3,48,24,0,6.283,0,1.5708),bun,0,.18,0);
  }else if(k==='clinica'){
    add(new T.BoxGeometry(.75,2.3,.75),acc);add(new T.BoxGeometry(2.3,.75,.75),acc);
    add(new T.TorusGeometry(1.95,.05,12,96),chrome);
  }else if(k==='loja'){
    add(new T.BoxGeometry(1.9,2.1,.95),acc,0,-.3,0);
    add(new T.TorusGeometry(.5,.05,12,48,Math.PI),chrome,0,.75,.3);add(new T.TorusGeometry(.5,.05,12,48,Math.PI),chrome,0,.75,-.3);
    add(new T.BoxGeometry(1.92,.12,.97),dark,0,.55,0);
  }else{add(new T.IcosahedronGeometry(1.35,0),M(opt.ac,{roughness:.15,metalness:.6,flatShading:true}));const rg=add(new T.TorusGeometry(2.05,.04,12,96),chrome);rg.rotation.x=1.2;}
  const bx=k==='pizzaria'?.95:.12;let mx=0,my=0,t=0;
  box.addEventListener('pointermove',e=>{const b=box.getBoundingClientRect();mx=(e.clientX-b.left)/b.width-.5;my=(e.clientY-b.top)/b.height-.5;});
  box.addEventListener('pointerleave',()=>{mx=my=0;});
  function size(){const w=box.clientWidth||300,h=box.clientHeight||300;r.setSize(w,h,false);cam.aspect=w/h;cam.position.z=w/h<.9?9.5:8;cam.updateProjectionMatrix();}
  size();if(window.ResizeObserver)new ResizeObserver(size).observe(box);
  (function loop(){
    if(!cv.isConnected){r.dispose();if(r.forceContextLoss)r.forceContextLoss();return;}
    t+=.016;g.rotation.y+=still?0:.009+mx*.03;g.rotation.x+=((bx+my*.5)-g.rotation.x)*.08;g.position.y=Math.sin(t*1.3)*.12;
    if(tex)tex.offset.y-=.004;
    r.render(sc,cam);requestAnimationFrame(loop);
  })();
}
let enT=0;
/* ---------- tela ---------- */
const shadow=$('host').attachShadow({mode:'open'});
function slug(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'site';}
function render(){
  sane();
  shadow.innerHTML=`<style>${siteCSS()}</style>${siteHTML()}`;
  clearTimeout(enT);enT=setTimeout(()=>enhance(shadow,{ac:S.ac,anim:S.fx.anim}),220);
  $('tries').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===S.kind));
  $('f-menu').value=S.menu;$('x-d3').checked=!!S.fx.d3;$('x-anim').checked=!!S.fx.anim;
  $('url').textContent=slug(S.name)+'.landora.site';
  $('f-name').value=S.name;$('f-kind').value=S.kind;$('f-font').value=S.font;$('f-ac').value=S.ac;$('f-dark').value=S.dark?'1':'0';
  $('f-head').value=S.head;$('f-sub').value=S.sub;$('f-wa').value=S.wa;$('f-addr').value=S.addr;$('f-hours').value=S.hours;
  if(document.activeElement!==$('f-items'))$('f-items').value=S.items.map(i=>i[1]?i[0]+' - '+i[1]:i[0]).join('\n');
  for(const k in S.show)$('s-'+k).checked=!!S.show[k];
}
function snap(){hist.push(JSON.stringify(S));if(hist.length>40)hist.shift();}
function addLog(lines,none){const ul=$('log');
  (lines.length?lines:[none]).forEach(x=>{const li=document.createElement('li');li.textContent=x;if(!lines.length)li.className='none';ul.prepend(li);});
  while(ul.children.length>9)ul.lastChild.remove();}
function apply(){
  const v=$('cmd').value.trim();if(!v)return;
  if(!t0){t0=Date.now();setInterval(tick,1000);}
  snap();const out=parse(v);if(!out.length)hist.pop();
  addLog(out,'Não entendi "'+v.slice(0,40)+'". Tente citar tipo, nome, cores ou WhatsApp.');
  $('cmd').value='';render();
}
function tick(){const s=Math.floor((Date.now()-t0)/1000);$('clock').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
$('go').onclick=apply;
$('cmd').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();apply();}});
$('undo').onclick=()=>{if(hist.length){S=JSON.parse(hist.pop());addLog(['desfeito'],'');render();}};
$('reset').onclick=()=>{snap();S=base('barbearia');$('log').innerHTML='';addLog(['novo cliente: exemplo carregado'],'');render();};
function setKind(k){snap();const ph=S.photos,wa=S.wa,mn=S.menu,fx=S.fx;S=base(k);S.photos=ph;S.wa=wa;S.menu=mn;S.fx=fx;addLog(['nicho → '+KINDS[k].label],'');render();}
for(const k in KINDS){const b=document.createElement('button');b.textContent=KINDS[k].label;b.dataset.k=k;b.onclick=()=>setKind(k);$('tries').appendChild(b);}
for(const k in KINDS){const o=document.createElement('option');o.value=k;o.textContent=KINDS[k].label;$('f-kind').appendChild(o);}
const bind=(id,fn)=>$(id).addEventListener('input',e=>{fn(e.target.value);const a=document.activeElement;render();if(a&&a.id&&a!==$(a.id))$(a.id).focus();});
bind('f-name',v=>{S.name=v;S.custom.name=1});bind('f-head',v=>{S.head=v;S.custom.head=1});bind('f-sub',v=>{S.sub=v;S.custom.sub=1});
bind('f-ac',v=>{S.ac=v;S.custom.ac=1});bind('f-addr',v=>S.addr=v);bind('f-hours',v=>S.hours=v);
bind('f-wa',v=>{let d=v.replace(/\D/g,'');if(d.length>=10&&d.length<=11)d='55'+d;S.wa=d.length>=12?d:'';});
$('f-wa').addEventListener('input',e=>{});
bind('f-items',v=>{S.items=v.split('\n').map(l=>{const p=l.split(/\s+-\s+/);return [p[0].trim(),(p[1]||'').trim()];}).filter(i=>i[0]);S.custom.items=1});
$('f-wa').addEventListener('blur',render);
$('f-kind').addEventListener('change',e=>setKind(e.target.value));
$('f-font').addEventListener('change',e=>{S.font=e.target.value;S.custom.font=1;render();});
$('f-dark').addEventListener('change',e=>{S.dark=+e.target.value;S.custom.dark=1;render();});
for(const k of ['items','prices','gallery','reviews','place'])$('s-'+k).addEventListener('change',e=>{S.show[k]=e.target.checked?1:0;render();});
/* o campo de WhatsApp não deve ser reescrito enquanto se digita */
const _r=render;render=function(){const a=document.activeElement,keep=a&&['f-wa','f-name','f-head','f-sub','f-addr','f-hours'].includes(a.id)?[a.id,a.value,a.selectionStart]:null;_r();if(keep){const el=$(keep[0]);el.value=keep[1];try{el.setSelectionRange(keep[2],keep[2])}catch(e){}}};
$('photos').addEventListener('change',e=>{
  const files=[...e.target.files].slice(0,6);if(!files.length)return;snap();S.photos=[];let left=files.length;
  files.forEach((f,i)=>{const img=new Image(),u=URL.createObjectURL(f);
    img.onload=()=>{const k=Math.min(1,900/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      S.photos[i]=c.toDataURL('image/jpeg',.8);URL.revokeObjectURL(u);if(--left===0){S.photos=S.photos.filter(Boolean);addLog(['fotos → '+S.photos.length+' no site'],'');render();}};
    img.onerror=()=>{if(--left===0){S.photos=S.photos.filter(Boolean);render();}};img.src=u;});
});
function setView(ph){$('host').classList.toggle('phone',ph);$('v-phone').setAttribute('aria-pressed',ph);$('v-desk').setAttribute('aria-pressed',!ph);}
$('v-phone').onclick=()=>setView(true);$('v-desk').onclick=()=>setView(false);
function copyCode(btn){const code=fullDoc();$('m-code').value=code;
  const done=()=>{btn.textContent='Copiado';setTimeout(()=>btn.textContent=btn.id==='copy'?'Copiar código do site':'Copiar',1600);};
  try{navigator.clipboard.writeText(code).then(done,()=>{$('modal').classList.add('on');$('m-code').select();});}
  catch(e){$('modal').classList.add('on');$('m-code').select();}}
async function compactPhotos(list){const out=[];for(const u of list.slice(0,6)){try{const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u;});const k=Math.min(1,420/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);out.push(c.toDataURL('image/jpeg',.62));}catch(e){}}return out;}
$('publish').onclick=async()=>{const st=JSON.parse(JSON.stringify(S));st.photos=st.photos.length&&String(st.photos[0]).startsWith('data:')?await compactPhotos(S.photos):st.photos;
  try{parent.postMessage({landora:'checkout',site:{name:S.name,kind:KINDS[S.kind].label,url:slug(S.name)+'.landora.site',ac:S.ac,dark:S.dark,wa:S.wa,head:S.head,items:S.items.length,photos:S.photos.length},state:st},ORG)}catch(e){}};
$('m-copy').onclick=e=>copyCode(e.currentTarget);
$('m-close').onclick=()=>$('modal').classList.remove('on');
$('modal').addEventListener('click',e=>{if(e.target.id==='modal')$('modal').classList.remove('on');});
$('f-menu').addEventListener('change',e=>{S.menu=e.target.value;render();});
$('x-d3').addEventListener('change',e=>{S.fx.d3=e.target.checked?1:0;render();});
$('x-anim').addEventListener('change',e=>{S.fx.anim=e.target.checked?1:0;render();});
/* modo vitrine: builder.html#p-<nicho> mostra só o site, com fotos */
const PV=location.hash.match(/^#p-([a-z]+)$/);
const PH={academia:['img/n-academia.webp'],hamburgueria:['img/n-lanche.webp'],restaurante:['img/n-restaurante.webp'],pizzaria:['img/n-pizza.webp'],barbearia:['img/n-barber.webp'],loja:['img/n-loja.webp']};
function applyPV(k0){const k=k0==='lanchonete'?'hamburgueria':k0;document.body.classList.add('pv');S=base(Object.prototype.hasOwnProperty.call(KINDS,k)?k:'barbearia');S.photos=PH[k]||[];S.menu=({academia:'pilula',barbearia:'gaveta',pizzaria:'barra',restaurante:'pilula',hamburgueria:'dock',loja:'barra'})[k]||'barra';S.fx.anim=1;S.fx.d3=0;}
if(PV)applyPV(PV[1]);
if(location.hash==='#adm')document.body.classList.add('pv');
addEventListener('hashchange',()=>{const m=location.hash.match(/^#p-([a-z]+)$/);if(m){applyPV(m[1]);render();}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&parent!==window){try{parent.postMessage({landora:'esc'},ORG)}catch(x){}}});
window.addEventListener('message',e=>{if(!fromUs(e))return;const d=e.data;if(!d||typeof d!=='object')return;
  if(d.landora==='kind'&&Object.prototype.hasOwnProperty.call(KINDS,d.k)){setKind(d.k);}
  if(d.landora==='load'&&d.state&&typeof d.state==='object'&&Object.prototype.hasOwnProperty.call(KINDS,d.state.kind)){const st=JSON.parse(JSON.stringify(d.state)),bs=base(st.kind);S=Object.assign(bs,st,{show:Object.assign(bs.show,st.show||{}),fx:Object.assign(bs.fx,st.fx||{}),custom:st.custom||{}});if(!Array.isArray(S.items))S.items=bs.items;if(!Array.isArray(S.photos))S.photos=[];render();}
  if(d.landora==='code'&&e.source){try{e.source.postMessage({landora:'code',code:fullDoc(),id:String(d.id).slice(0,20)},ORG)}catch(x){}}
});
addLog(['exemplo carregado: '+KINDS[S.kind].label.toLowerCase()],'');
render();
const postH=()=>{try{parent.postMessage({landora:'h',h:document.documentElement.scrollHeight},ORG)}catch(e){}};
const _r2=render;render=function(){_r2();setTimeout(postH,300);};addEventListener('resize',()=>setTimeout(postH,200));setTimeout(postH,800);
