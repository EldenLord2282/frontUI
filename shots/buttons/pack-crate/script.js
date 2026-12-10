const main=document.querySelector('main');
const button=main.querySelector('button');
const status=main.querySelector('[role=status]');
let count=0;
function activate(){
  if(button.getAttribute('aria-busy')==='true')return;
  button.setAttribute('aria-busy','true');button.textContent='Packing…';main.classList.add('active');
  setTimeout(()=>{button.removeAttribute('aria-busy');button.textContent='Pack order';main.classList.remove('active');status.textContent='Dispatch '+ ++count+' sealed.'},1000);
}
button.onclick=activate;
// Record the same interaction a visitor activates.
if(new URLSearchParams(location.search).get('demo')==='1')setInterval(()=>{if(!document.hidden)activate()},1500);

