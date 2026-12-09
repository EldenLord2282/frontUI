import {shots,groupShots,layout,artCSS,artwork,source} from './catalog.js';
const $=id=>document.getElementById(id);
const style=document.createElement('style');style.textContent=artCSS;document.head.append(style);
function stored(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function persist(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
let saved=new Set([stored('frameboard.saved',[])].flat().filter(v=>typeof v==='string')),savedOnly=false,category='All',items=[],positions,active,origin,tab='preview',scheduled=false;
saved=new Set(shots.filter(s=>saved.has(s.id)).map(s=>s.groupId));
document.body.classList.toggle('dark',stored('frameboard.dark',false)===true);
const categories=['All',...new Set(shots.map(s=>s.category))];
for(const name of categories){const b=document.createElement('button');b.textContent=name;b.onclick=()=>{category=name;refresh()};$('filters').append(b)}
const feedStudies = new URLSearchParams(location.search).has('benchmark') ? variants => variants : groupShots;
function refresh(){
 const words=$('query').value.toLowerCase().trim().split(/\s+/);
 items=feedStudies(shots.filter(s=>(!savedOnly||saved.has(s.groupId))&&(category==='All'||category===s.category)&&words.every(w=>[s.title,s.color,s.category,'HTML CSS JavaScript CC0 Frameboard'].join(' ').toLowerCase().includes(w))));
 if(document.querySelector('[name=order]:checked').value==='title')items.sort((a,b)=>a.title.localeCompare(b.title)||a.color.localeCompare(b.color));
 $('heading').textContent=savedOnly?'Saved UI.':'Discover UI.';$('count').textContent=saved.size;
 $('discover').setAttribute('aria-pressed',!savedOnly);$('saved').setAttribute('aria-pressed',savedOnly);
 for(const b of $('filters').children)b.setAttribute('aria-pressed',b.textContent===category);
 $('summary').textContent=items.length?items.length+' studies · Frameboard Originals':savedOnly&&!saved.size?'Your saved studies will appear here.':'No matching studies. Try another search or category.';
 positions=layout(items,$('feed').clientWidth);$('feed').style.height=positions.height+'px';draw();
}
function draw(){
 scheduled=false;const top=-$('feed').getBoundingClientRect().top;
 const visible=positions.cards.filter(p=>p.y+p.h>=top-500&&p.y<top+innerHeight+500);
 const ids=new Set(visible.map(p=>p.s.id));
 for(const child of [...$('feed').children])if(!ids.has(child.id))child.remove();
 for(const p of visible){const s=p.s;let card=$(s.id);
 if(!card){card=document.createElement('article');card.id=s.id;card.innerHTML='<a class="shot" href="#shot/'+s.id+'"><div class="cover" inert>'+artwork(s)+'</div><strong>'+s.title+'</strong><small>'+s.color+' · 25 colors'+'</small></a><button class="bookmark"></button>';
 card.querySelector('a').setAttribute('aria-label','Open '+s.title+', '+s.color);card.querySelector('button').onclick=()=>toggle(s);$('feed').append(card)}
 card.style.transform='translate('+p.x+'px,'+p.y+'px)';card.style.width=p.w+'px';card.querySelector('.cover').style.height=p.media+'px';
 const b=card.querySelector('button');b.textContent=saved.has(s.groupId)?'✓':'+';b.setAttribute('aria-label',(saved.has(s.groupId)?'Unsave ':'Save ')+s.title);b.setAttribute('aria-pressed',saved.has(s.groupId));
 }}
function toggle(s){saved.has(s.groupId)?saved.delete(s.groupId):saved.add(s.groupId);const ok=persist('frameboard.saved',[...saved]);refresh();if(active)$('saveShot').textContent=saved.has(active.groupId)?'Saved ✓':'Save study';if(!ok)$('summary').textContent='Saved for this session. Browser storage is unavailable.'}
function renderTab(name){tab=name;for(const id of ['preview','code','info'])$(id).setAttribute('aria-pressed',id===name);
 const stage=$('stage');stage.replaceChildren();$('device').hidden=name!=='preview';
 if(name==='preview'){const frame=document.createElement('iframe');frame.title=active.title+' live preview';frame.setAttribute('sandbox','allow-scripts');frame.style.width=$('device').value;frame.srcdoc=source(active).replace('<meta charset','<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; form-action \'none\'"><meta charset');stage.append(frame)}
 else if(name==='code'){const pre=document.createElement('pre');pre.textContent=source(active);stage.append(pre)}
 else{const dl=document.createElement('dl');for(const [k,v] of Object.entries({Creator:'Frameboard Originals',Category:active.category,Technology:'HTML + CSS + JavaScript',License:'CC0-1.0',Palette:active.color+'　'+active.bg+' / '+active.fg,Dependencies:'None'})){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;dl.append(dt,dd)}stage.append(dl)}}
function route(){const s=shots.find(s=>location.hash==='#shot/'+s.id);
 if(!s){active=null;$('stage').replaceChildren();if($('detail').open)$('detail').close();document.body.classList.remove('locked');origin?.focus({preventScroll:true});return}
 if(!$('detail').open){origin=document.activeElement;document.body.classList.add('locked');$('detail').showModal()}
 active=s;
 $('palette').replaceChildren(...shots.filter(x=>x.groupId===s.groupId).map(x=>new Option(x.color,x.id,false,x.id===s.id)));
 $('ink').style.background='linear-gradient(90deg,'+s.bg+' 55%,'+s.fg+' 55%)';
 $('title').textContent=s.title;$('category').textContent=s.color+' / '+s.category;$('notice').textContent='';$('saveShot').textContent=saved.has(s.groupId)?'Saved ✓':'Save study';renderTab('preview')}
$('palette').onchange=()=>{const previousTab=tab;history.replaceState(history.state,'','#shot/'+$('palette').value);route();if(previousTab!=='preview')renderTab(previousTab)};
function closeDetail(){if(history.state?.shot)history.back();else{history.replaceState(null,'',location.pathname+location.search);route()}}
$('feed').onclick=e=>{const link=e.target.closest('a.shot');if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();history.pushState({shot:true},'',link.hash);route()};
$('detail').oncancel=e=>{e.preventDefault();closeDetail()};$('close').onclick=closeDetail;
window.addEventListener('hashchange',route);
async function copy(value){try{await navigator.clipboard.writeText(value);$('notice').textContent='Copied to clipboard.'}catch{const box=document.createElement('textarea');box.value=value;$('notice').replaceChildren('Select and copy manually. ',box);box.select()}}
$('copy').onclick=()=>copy(source(active));$('share').onclick=()=>copy(location.href);$('saveShot').onclick=()=>toggle(active);
for(const name of ['preview','code','info'])$(name).onclick=()=>renderTab(name);
$('device').onchange=()=>renderTab('preview');$('theme').onclick=()=>persist('frameboard.dark',document.body.classList.toggle('dark'));
for(const id of ['discover','saved'])$(id).onclick=()=>{savedOnly=id==='saved';category='All';$('query').value='';refresh();scrollTo(0,0)};
$('query').oninput=refresh;$('sortMenu').onchange=e=>{$('sortLabel').textContent=e.target.parentElement.textContent.trim();$('sortMenu').open=false;$('sortMenu').querySelector('summary').focus();refresh()};
document.addEventListener('click',e=>{if(!$('sortMenu').contains(e.target))$('sortMenu').open=false});
$('sortMenu').onkeydown=e=>{if(e.key==='Escape'){$('sortMenu').open=false;$('sortMenu').querySelector('summary').focus()}};
document.addEventListener('keydown',e=>{if(!active&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('query').focus();return}
 if(!active||e.altKey||e.metaKey||e.ctrlKey||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return;
 if(e.key==='s')toggle(active);if(e.key==='c')copy(source(active));
 const step={j:1,ArrowRight:1,k:-1,ArrowLeft:-1}[e.key];if(step&&items.length){const next=items[(items.findIndex(s=>s.groupId===active.groupId)+step+items.length)%items.length];history.replaceState(history.state,'','#shot/'+next.id);route()}});
window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(draw)}},{passive:true});
window.addEventListener('resize',refresh);refresh();route();
