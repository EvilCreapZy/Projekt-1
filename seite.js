const motion=matchMedia('(prefers-reduced-motion: reduce)');

const $=s=>document.querySelector(s),menu=$('#menu'),nav=$('nav');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);document.onkeydown=e=>{if(e.key==='Escape')toggle(false)};
if($('select')){const sel=$('select');function products(){document.querySelectorAll('article[data-material]').forEach(card=>card.hidden=!!sel.selectedIndex && Number(card.dataset.material)!==sel.selectedIndex)}sel.onchange=products;products();
}
if($('input'))$('input').oninput=e=>{let count=0;document.querySelectorAll('#wissen details').forEach(d=>{d.hidden=!d.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase());if(!d.hidden)count++});$('#wissen div:last-child > p').hidden=!!count};
if($('canvas')){const c=$('canvas'),planes=[c,c.cloneNode(),c.cloneNode()];
c.after(...planes.slice(1));let mode=0;
const hero=$('.hero'),dust=document.createElement('div');dust.className='dust';dust.setAttribute('aria-hidden','true');hero.append(dust);
for(let j=0;j<38;j++){let dot=document.createElement('i');dot.style.cssText='left:'+Math.random()*99+'%;top:'+Math.random()*120+'%;animation-duration:'+(7+Math.random()*10)+'s;animation-delay:-'+Math.random()*17+'s';dust.append(dot)}
hero.onpointermove=e=>{if(motion.matches||e.pointerType!=='mouse')return;let b=hero.getBoundingClientRect();planes.forEach((p,i)=>{p.style.setProperty('--dx',(e.clientX/b.width-.5)*(14+i*18)+'px');p.style.setProperty('--dy',((e.clientY-b.top)/b.height-.5)*(22+i*23)+'px')})};
hero.onpointerleave=()=>planes.forEach(p=>{p.style.removeProperty('--dx');p.style.removeProperty('--dy')});

function draw(){
const w=c.clientWidth,h=c.clientHeight,m=w<=720,d=Math.min(devicePixelRatio,2);
for(let layer=2;layer>=0;layer--){
let plane=planes[2-layer],g=plane.getContext('2d');plane.width=w*d;plane.height=h*d;g.scale(d,d);g.translate(m?-w*.16:w*.41,h*(m?.49:.43));g.scale((m?w*1.35:w*.64)/900,h/700);
let seed=197+mode+layer*123;function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
g.globalCompositeOperation='lighter';
let grad=g.createLinearGradient(0,0,900,0),color=['99,237,221','126,198,255','191,255,226'][mode];
for(let [x,a] of [[0,0],[.12,.15],[.36,.98],[.52,.38],[.73,1],[1,.25]])grad.addColorStop(x,'rgba('+color+','+a+')');
g.strokeStyle=grad;
for(let i=0;i<580;i++){
let t=rnd(),y=(t-.5)*140+layer*81,shift=t*160,noise=rnd()*16;
g.beginPath();g.moveTo(-20,75+y);
g.bezierCurveTo(200+shift,120+y+noise,240+shift,-410+y+mode*60,480+shift*.6,-147+y+noise);
g.bezierCurveTo(680+shift,-10+y,720+shift,165-y*.45+layer*135,1030,-185+y);
g.lineWidth=.25+rnd()*1.25;g.globalAlpha=(.04+rnd()**5*.42)*(1-layer*.23);g.stroke()
}
for(let i=0;i<160;i++){g.globalAlpha=rnd()*.65;g.fillStyle='#92fff2';g.beginPath();g.arc(90+rnd()*830,rnd()*590-295,rnd()**4*2+.28,0,7);g.fill()}
$('output').value='0'+(mode+1)+' / 03　'+['Naturfasern','Polyester','Polypropylen'][mode];
if(!motion.matches)plane.animate([{transform:'translateY(-2%) rotate(-1deg)'},{transform:'translateY(2.4%) rotate(1deg)'}],{duration:4200+layer*1150,delay:-layer*2600,iterations:Infinity,direction:'alternate',easing:'ease-in-out'})
}
}
function refresh(){planes.forEach(p=>p.getAnimations().forEach(a=>a.cancel()));draw()}
document.querySelectorAll('.hero .controls button').forEach((b,i)=>b.onclick=()=>{mode=(mode+(i?1:2))%3;refresh();if(!motion.matches)planes.forEach(p=>p.animate([{opacity:.25},{opacity:1}],550))});
refresh();new ResizeObserver(refresh).observe(c);motion.onchange=refresh;
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;observer.unobserve(e.target);if(!motion.matches)e.target.animate([{opacity:.2,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:620,easing:'ease-out'})}));
document.querySelectorAll('section:not(.hero) h2,article img,section:not(.hero) p,details,.rail').forEach(el=>observer.observe(el));
document.querySelectorAll('article').forEach(card=>card.onpointermove=e=>{if(motion.matches||e.pointerType!=='mouse')return;const b=card.getBoundingClientRect();card.style.setProperty('--rx',(0.5-(e.clientY-b.top)/b.height)*7+'deg');card.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*8+'deg')});
const links=Array.from(nav.querySelectorAll('a'));
function mark(a){nav.style.setProperty('--nw',(a?a.offsetWidth:0)+'px');if(a)nav.style.setProperty('--nx',a.offsetLeft+'px')}
let scheduled=false;
function track(){scheduled=false;const total=document.documentElement.scrollHeight-innerHeight;document.querySelector('header').style.setProperty('--read',Math.max(0,Math.min(1,scrollY/Math.max(1,total))));
mark(nav.querySelector('[aria-current]'))}
links.forEach(a=>a.onpointerenter=()=>mark(a));nav.onpointerleave=track;addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(track)}},{passive:true});new ResizeObserver(track).observe(document.body);track();

if($('#produkte')){
const dlg=$('dialog'),keys=["f","fjet","fk","fp","ft","ff"],info=["Für Wasser und Emulsionen mit bis zu 5 % Ölanteil. Die Naturfasern halten unter anderem Partikel aus Stahl und Aluminium zurück.","Die Poren werden in der Tiefe feiner. So fängt das Vlies sowohl Späne als auch schlammigen Abrieb im Kühlmedium auf.","Beim Schleifen, Honen oder Läppen entstehen feine Partikel. Die vernadelte Struktur hält sie auch im Inneren des Vlieses zurück.","Für die Filtration beim Drehen, Bohren und Fräsen. Als Medien kommen unter anderem Öle und Reinigungsmittel infrage.","Beim Drehen, Fräsen oder Schleifen trennt das Vlies Metallpartikel aus Öl oder Emulsion. Zu den Werkstoffen gehören Stahl, Guss und Hartmetall.","Die Filtertüten fangen Abrieb beim Bohren, Drehen, Fräsen und Schleifen auf. Die Serie eignet sich unter anderem für Guss und Buntmetalle."];
function detail(){const j=keys.indexOf(location.hash.slice(7));if(!location.hash.startsWith('#serie-')||j<0){dlg.close();return}
const card=document.querySelectorAll('.grid article')[j],pic=card.querySelector('img');$('#productTitle').textContent=card.querySelector('h3').textContent+' · '+card.querySelector('label').textContent;$('dialog img').src=pic.src;$('dialog img').alt=pic.alt;$('dialog p').textContent=card.querySelector('p').textContent;$('dialog p+p').textContent=info[j];$('dialog a').href='https://www.seitzcompany.com/produkte/#'+keys[j]+'serie';dlg.showModal()}
$('dialog button').onclick=()=>dlg.close();dlg.onclose=()=>{if(location.hash.startsWith('#serie-')){history.replaceState(null,'',location.pathname);if($('#produkte').getBoundingClientRect().top>innerHeight)$('#produkte').scrollIntoView()}};
addEventListener('hashchange',detail);detail()

}
if($('#geschichte')){
const strip=$('.strip'),rail=$('.rail'),years=[...rail.children],cards=[...strip.children],buttons=$$('.controls button');
function $$(q){return document.querySelectorAll(q)}
let current=-1;
function selectYear(){
const step=cards[1].offsetLeft-cards[0].offsetLeft;
const i=Math.max(0,Math.min(cards.length-1,Math.round(strip.scrollLeft/step)));
if(i===current)return;
current=i;
years.forEach((y,k)=>{y.setAttribute('aria-pressed',i===k);cards[k].classList.toggle('chosen',i===k)});
buttons[0].disabled=i===0;buttons[1].disabled=i===cards.length-1;
rail.scrollLeft=years[i].offsetLeft-(rail.clientWidth-years[i].offsetWidth)/2;
$('.count').textContent=(i+1)+' / '+cards.length;
}
function go(i){i=Math.max(0,Math.min(cards.length-1,i));strip.scrollLeft=cards[i].offsetLeft-cards[0].offsetLeft}
years.forEach((b,i)=>b.onclick=()=>go(i));
buttons.forEach((b,i)=>b.onclick=()=>go(current+(i?1:-1)));
strip.addEventListener('scroll',selectYear,{passive:true});
strip.onkeydown=e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();go(({ArrowRight:current+1,ArrowLeft:current-1,Home:0,End:cards.length-1})[e.key])}};
let last=-Infinity;
strip.addEventListener('wheel',e=>{
if(e.ctrlKey||e.shiftKey||!e.deltaY||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;
const dir=Math.sign(e.deltaY);
if(!cards[current+dir])return;
e.preventDefault();
if(e.timeStamp-last>360){go(current+dir);last=e.timeStamp}
},{passive:false});
selectYear();
}
