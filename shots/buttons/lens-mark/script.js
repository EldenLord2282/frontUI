const main=document.querySelector('main');
const button=main.querySelector('button');
const status=main.querySelector('[role=status]');
function activate(){
  const enabled=main.classList.toggle('active');
  button.setAttribute('aria-pressed',String(enabled));
  status.textContent=enabled?'Coordinate pinned':'Off';
  button.setAttribute('aria-label',enabled?'Unpin coordinate':'Pin coordinate');
}
button.onclick=activate;
main.onpointermove=e=>{const bounds=main.getBoundingClientRect();main.style.setProperty('--light',(e.clientX-bounds.left)/bounds.width*100+'%')};
// Record the same interaction a visitor activates.
if(new URLSearchParams(location.search).get('demo')==='1')setInterval(()=>{if(!document.hidden)activate()},1500);

