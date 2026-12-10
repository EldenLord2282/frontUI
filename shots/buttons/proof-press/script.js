const main=document.querySelector('main');
const button=main.querySelector('button');
const status=main.querySelector('[role=status]');
let count=0;
function activate(){
  main.classList.add('active');
  status.textContent='Impression ready · '+ ++count;
  setTimeout(()=>main.classList.remove('active'),900);
}
button.onclick=activate;
// Record the same interaction a visitor activates.
if(new URLSearchParams(location.search).get('demo')==='1')setInterval(()=>{if(!document.hidden)activate()},1500);

