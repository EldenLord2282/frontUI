const main=document.querySelector('main');
const button=main.querySelector('button');
const status=main.querySelector('[role=status]');
function activate(){
  const east=main.classList.toggle('active');status.textContent='src → '+(east?'east':'west')+' · reachable';
}
button.onclick=activate;
// Record the same interaction a visitor activates.
if(new URLSearchParams(location.search).get('demo')==='1')setInterval(()=>{if(!document.hidden)activate()},1500);

