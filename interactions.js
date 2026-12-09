// Each initializer is embedded with its study so copied HTML runs independently.
const experiences = [
  function record(root, controls) {
    let ctx, tone;
    const play = controls.button('Play record', async () => {
      if (tone) { tone.stop(); tone = null; play.textContent = 'Play record'; root.classList.remove('playing'); return; }
      ctx ||= new AudioContext();
      await ctx.resume();
      const gain = ctx.createGain();
      gain.gain.value = 0.045;
      tone = ctx.createOscillator();
      tone.type = 'sine'; tone.frequency.value = 196;
      tone.connect(gain).connect(ctx.destination); tone.start();
      play.textContent = 'Pause record'; root.classList.add('playing');
    });
  },
  function type(root, controls) {
    controls.range('Type size', 32, 60, 48, value => root.querySelector('.glyph').style.fontSize = value+'cqw');
    controls.button('Switch case', () => {
      const glyph = root.querySelector('.glyph'); glyph.textContent = glyph.textContent === 'Aa' ? 'aA' : 'Aa';
    });
  },
  function metrics(root, controls) {
    let weekly = true;
    const period = controls.button('Show daily', () => {
      weekly = !weekly;
      root.querySelector('small').textContent = weekly ? 'ANALYTICS / WEEKLY' : 'ANALYTICS / DAILY';
      root.querySelector('strong').textContent = weekly ? '24,810' : '3,544';
      root.querySelector('span').textContent = weekly ? 'Weekly active users' : 'Daily active users';
      root.querySelectorAll('.bars i').forEach((bar,i) => bar.style.height = (weekly ? [3,6,4,8,5,9,7,11,8,12][i]*7 : 22+(i*31)%75)+'%');
      period.textContent = weekly ? 'Show daily' : 'Show weekly';
    });
  },
  function map(root, controls) {
    controls.range('Contour spacing', 4, 16, 7, value => root.querySelector('.contour').style.background = 'repeating-radial-gradient(ellipse at 70% 55%, transparent 0 '+(value-2)+'px,var(--fg) '+(value-1)+'px '+value+'px)');
  },
  function studio(root, controls) {
    const posters = ['Form<br>follows<br><em>feeling.</em>', 'Built<br>for<br><em>motion.</em>', 'Less<br>but<br><em>better.</em>'];
    let index = 0;
    controls.button('Next poster →', () => {index = (index+1)%posters.length; root.querySelector('.poster').innerHTML = posters[index]});
  },
  function rings(root, controls) {
    const ring = root.querySelector('.pulse');
    controls.motion(ring);
    controls.range('Cycle time', 1, 5, 2, value => ring.style.animationDuration = value+'s');
  },
  function swatches(root, controls) {
    const bars = [...root.querySelectorAll('.swatches i')];
    let offset = 0;
    controls.button('Rotate tones', () => {offset++; bars.forEach((bar,i) => bar.style.opacity = [1,.7,.45,.2][(i+offset)%4])});
  },
  function signup(root, controls) {
    const email = root.querySelector('input');
    email.required = true;
    const submit = controls.button('Try signup', () => {
      if (!email.reportValidity()) return;
      email.disabled = true; submit.hidden = true; root.querySelector('strong').textContent = 'You’re on the list.';
      controls.button('Try again', event => {
        event.currentTarget.remove(); email.disabled=false; email.value=''; submit.hidden=false;
        root.querySelector('strong').textContent='Letters from the studio.'; email.focus();
      });
    });
  },
  function timer(root, controls) {
    let remaining=1500, deadline=0, ticker;
    const display=root.querySelector('.timer'), progress=root.querySelector('progress');
    progress.max=1500;progress.value=0;
    function paint(){
      display.textContent=String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0');
      progress.value=1500-remaining;
    }
    function pause(){clearInterval(ticker);deadline=0;play.textContent=remaining?'▶ Play':'↺ Restart'}
    function update(){remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));paint();if(!remaining)pause()}
    const play=controls.button('▶ Play',()=>{
      if(deadline){update();pause();return}
      if(!remaining)remaining=1500;
      deadline=Date.now()+remaining*1000;play.textContent='Ⅱ Pause';update();ticker=setInterval(update,200);
    });
    controls.button('Reset',()=>{remaining=1500;pause();paint()});
  },
  function ledger(root, controls) {
    const rows=root.querySelector('.rows');let reversed=false;
    const order=controls.button('Sort descending ↓',()=>{
      reversed=!reversed;rows.append(...[...rows.children].reverse());
      order.textContent=reversed?'Sort ascending ↑':'Sort descending ↓';
    });
  },
  function tiles(root, controls) {
    controls.motion(root.querySelector('.tiles'));
    controls.range('Corner radius',0,100,100,value=>root.querySelectorAll('.tiles i').forEach(tile=>tile.style.borderRadius='0 '+value+'% 0 0'));
  },
  function edition(root, controls) {
    let page=0;
    controls.button('Turn page →',()=>{
      page=(page+1)%3;
      root.querySelector('.glyph').textContent=['e.','f.','s.'][page];
      root.querySelector('strong').textContent=['Edition Nº 1','Field notes','Studio visit'][page];
      root.querySelector('span').textContent=['Art, space & everyday objects','Notes on light and landscape','Objects from the workbench'][page];
    });
  }
];

function mountStudy(initialize) {
  const root=document.querySelector('.art'), panel=document.querySelector('.desk');
  function button(label,click){const el=document.createElement('button');el.type='button';el.textContent=label;el.onclick=click;panel.append(el);return el}
  function range(label,min,max,value,change){
    const wrap=document.createElement('label'), input=document.createElement('input');
    wrap.textContent=label;Object.assign(input,{type:'range',min,max,value});wrap.append(input);panel.append(wrap);
    input.oninput=()=>change(Number(input.value));change(Number(value));
  }
  function motion(target){
    let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
    const control=button('',()=>{playing=!playing;sync()});
    function sync(){target.style.setProperty('--play',playing?'running':'paused');control.textContent=playing?'Pause motion':'Play motion'}
    sync();
  }
  initialize(root,{button,range,motion});
}
export function runtime(index){return '('+mountStudy.toString()+')('+experiences[index].toString()+');'}
