const main=document.querySelector('main');
const button=main.querySelector('button');
const status=main.querySelector('[role=status]');
function activate(){
  const enabled=main.classList.toggle('active');
  button.setAttribute('aria-pressed',String(enabled));
  status.textContent=enabled?'Letter sealed':'Off';
  button.textContent=enabled?'Open letter':'Seal letter';
}
button.onclick=activate;
// Record the same interaction a visitor activates.
if(new URLSearchParams(location.search).get('demo')==='1')setInterval(()=>{if(!document.hidden)activate()},1500);

