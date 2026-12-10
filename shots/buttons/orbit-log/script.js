const main=document.querySelector('main'), menu=document.querySelector('#types'), expand=document.querySelector('#expand'), record=document.querySelector('#record');
let kind='Signal',count=0;
function show(open){menu.hidden=!open;expand.setAttribute('aria-expanded',String(open));if(open)menu.firstElementChild.focus()}
expand.onclick=()=>show(menu.hidden);
for(const option of menu.children)option.onclick=()=>{kind=option.textContent;record.textContent='Log '+kind.toLowerCase();show(false);record.focus()};
record.onclick=()=>{main.classList.toggle('active');document.querySelector('[role=status]').textContent=kind+' recorded · '+ ++count};
document.onkeydown=e=>{if(e.key==='Escape'&&!menu.hidden){show(false);expand.focus()}};
function activate(){if(menu.hidden)expand.click();else{menu.lastElementChild.click();record.click()}}
// Record the same interaction a visitor activates.
if(new URLSearchParams(location.search).get('demo')==='1')setInterval(()=>{if(!document.hidden)activate()},1500);

