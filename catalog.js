import {atlas, atlasSource, feedStyles, specimen} from './styles-atlas.js';
import { runtime } from './interactions.js';
const studies = [
 ['Orbit audio','Components','<small>FIELD RECORDINGS / 01</small><div class="vinyl"></div><strong>After hours</strong><span>Side A　 ·　 03:48</span>'],
 ['Forma specimen','Foundations','<small>FORMA TYPE FOUNDRY</small><b class="glyph">Aa</b><strong>Forma Grotesk</strong><span>Medium　 /　 500</span>'],
 ['Signal metrics','Dashboards','<small>ANALYTICS　 /　 WEEKLY</small><strong>24,810</strong><div class="bars">'+[3,6,4,8,5,9,7,11,8,12].map(h=>'<i style="height:'+h*7+'%"></i>').join('')+'</div><span>Weekly active users</span>'],
 ['Contour atlas','Sections','<small>ATLAS　 /　 FIELD NOTES</small><div class="contour"></div><strong>Off the grid.</strong><span>Terrain studies　№ 04</span>'],
 ['Studio index','Sections','<small>INDEPENDENT DESIGN STUDIO</small><strong class="poster">Form<br>follows<br><em>feeling.</em></strong><span>Selected works　↗</span>'],
 ['Pulse rings','Motion','<small>MOTION STUDY　 /　 06</small><div class="pulse"></div><span>Resonance loop</span>'],
 ['Prism swatches','Foundations','<small>CHROMATIC ARCHIVE</small><div class="swatches"><i></i><i></i><i></i><i></i></div><strong>Color notes.</strong>'],
 ['Dispatch signup','Components','<small>THE SUNDAY DISPATCH</small><strong>Letters from<br>the studio.</strong><label>Email address<input type="email" placeholder="you@example.com"></label>'],
 ['Focus timer','Components','<small>FOCUS　 /　 SESSION 01</small><strong class="timer">25:00</strong><progress value="35" max="100"></progress><span>Deep work session</span>'],
 ['Studio ledger','Dashboards','<small>PROJECT OVERVIEW</small><strong>Ledger</strong><div class="rows"><span>Identity　　01</span><span>Digital　　 02</span><span>Objects　　03</span></div>'],
 ['Kinetic tiles','Motion','<small>KINETIC SYSTEMS</small><div class="tiles"><i></i><i></i><i></i><i></i></div><span>Modular rhythm　 /　 02</span>'],
 ['Edition cover','Sections','<small>INDEPENDENT JOURNAL</small><b class="glyph">e.</b><strong>Edition Nº 1</strong><span>Art, space & everyday objects</span>']
];
const palettes=[['Ink','#1d2334','#c7d5ff'],['Moss','#dbe5ac','#293f30'],['Cobalt','#3446ad','#e4e8ff'],['Apricot','#ffd0ae','#633322'],['Mist','#d4e7ed','#244457'],['Rose','#eed4dd','#612e49'],['Ochre','#f1cb65','#4b371b'],['Pine','#1f4843','#b4ebe1'],['Clay','#af563a','#fff1d7'],['Graphite','#29292f','#e4dbca'],['Lilac','#d9d0f4','#49346f'],['Ice','#d5edf5','#264352'],['Marine','#203b64','#b6e4ff'],['Fern','#bfd8b0','#2b4926'],['Coral','#ffc8b9','#5c2a27'],['Plum','#543955','#ffe0ff'],['Honey','#f6e2a0','#574116'],['Stone','#dad8d2','#3e4039'],['Lagoon','#a5e2d9','#174c50'],['Rust','#883e32','#ffe3c5'],['Quartz','#ede4ee','#58495c'],['Night','#182832','#bcd5d2'],['Orchid','#a38bbd','#20172a'],['Paper','#eeeada','#534a38'],['Olive','#495036','#e2e5b7']];
const originals=Array.from({length:300},(_,i)=>{
 const [title,category,body]=studies[i%studies.length];
 const [color,bg,fg]=palettes[(Math.floor(i/studies.length)+i%studies.length)%palettes.length];
 return {studyIndex:i%studies.length,groupId:'study-'+(i%studies.length+1),id:'study-'+(i+1),title,category,body,color,bg,fg,ratio:[1.12,.94,1.25,1.04,.88,1.18][i%6]};
});
export const shots=[
 ...atlas.map((style,index)=>({style,index})).sort((a,b)=>Number(['Illustrated plates','Animal skins','Texture packs'].includes(b.style.category))-Number(['Illustrated plates','Animal skins','Texture packs'].includes(a.style.category))).flatMap(({style,index})=>palettes.map((_,variant)=>{
   const [color,bg,fg]=palettes[(index+variant)%palettes.length];
   const groupId='fx-'+style.id;
   return {id:variant?groupId+'-'+variant:groupId,groupId,title:style.title,category:style.category,style,body:style.markup,color,bg,fg,ratio:[1.1,.95,1.25][index%3]};
 })),
 ...originals
];
export {feedStyles};
export const artCSS=`
.art{background:var(--bg);color:var(--fg);display:flex;flex-direction:column;justify-content:space-between;align-items:stretch;gap:7px;width:100%;height:100%;box-sizing:border-box;padding:8%;overflow:hidden;font-family:Arial,sans-serif;container-type:inline-size}
.art strong{font-size:clamp(15px,11cqw,72px);letter-spacing:-.06em;line-height:.97}.art small,.art span,.art label{font:600 clamp(7px,3.4cqw,15px)/1.4 monospace}.art small{letter-spacing:.08em}.art .glyph{font:italic 52cqw/.9 Georgia;align-self:center}.art .poster{font-size:20cqw;line-height:.84}.art em{font-family:Georgia}.vinyl,.pulse{margin:auto;aspect-ratio:1;width:55%;border-radius:50%;background:radial-gradient(circle,var(--bg) 2%,var(--fg) 3% 14%,transparent 15%),repeating-radial-gradient(circle,var(--fg) 0 2px,var(--bg) 3px 4px)}.pulse{background:repeating-radial-gradient(circle,var(--fg) 0 3%,transparent 4% 12%)}.bars{height:38%;display:flex;gap:3%;align-items:end}.bars i{flex:1;background:var(--fg);border-radius:2px}.contour{height:58%;border-radius:50% 15% 45% 20%;background:repeating-radial-gradient(ellipse at 70% 55%,transparent 0 5px,var(--fg) 6px 7px)}.swatches,.tiles{height:54%;display:flex}.swatches i,.tiles i{background:var(--fg);flex:1}.swatches i:nth-child(2){opacity:.7}.swatches i:nth-child(3){opacity:.45}.swatches i:nth-child(4){opacity:.2}.tiles{display:grid;grid-template-columns:1fr 1fr}.tiles i{border-radius:0 100% 0 0}.tiles i:nth-child(even){rotate:180deg}.art input{display:block;margin-top:5px;border:1px solid currentColor;background:transparent;color:inherit;padding:8px;width:100%;box-sizing:border-box}.art progress{width:100%;accent-color:var(--fg)}.art .timer{font-size:24cqw}.rows{display:grid}.rows span{border-top:1px solid;padding:5px 0}
@media(prefers-reduced-motion:no-preference){.live .pulse,.art:hover .pulse{animation:breathe 2s ease-in-out infinite alternate}.live .tiles i,.art:hover .tiles i{animation:breathe 1.6s ease-in-out infinite alternate}@keyframes breathe{to{transform:scale(.76);opacity:.65}}}`;
export function artwork(s){if(s.style)return specimen(s);return '<div class="art" style="--bg:'+s.bg+';--fg:'+s.fg+'">'+s.body+'</div>'}
export function source(s){
 if(s.style)return atlasSource(s);
 const css = `
 *{box-sizing:border-box}
 body{margin:0;min-height:100dvh;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;background:radial-gradient(ellipse at 22% 0%,color-mix(in srgb,var(--bg),var(--fg) 24%),var(--bg) 65%);color:var(--fg);font-family:system-ui,sans-serif}
 .canvas{width:min(100%,430px,75vh);aspect-ratio:1.5;min-width:min(220px,100%);border:1px solid color-mix(in srgb,var(--fg) 22%,transparent);border-radius:18px;overflow:hidden;box-shadow:0 12px 36px #0002}
 .canvas .art{padding:5% 8%;gap:4px}.canvas .art strong{font-size:clamp(16px,10cqw,42px)}.canvas .art .glyph{font-size:36cqw;line-height:.85;max-height:50%;display:grid;align-content:center}.canvas .art .poster{font-size:13cqw}.canvas .art .timer{font-size:21cqw}.canvas .vinyl,.canvas .pulse{height:42%;width:auto;flex:none}
 .canvas:has(.timer){background:linear-gradient(135deg,#ffffff40,#ffffff12);backdrop-filter:blur(18px);border-color:#ffffff66;box-shadow:inset 0 1px 0 #ffffff44,0 12px 36px #0002}.canvas:has(.timer) .art{background:transparent}.canvas .art .timer{font-variant-numeric:tabular-nums}
 .desk{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:8px;padding:7px;border-radius:18px;border:1px solid #ffffff55;background:linear-gradient(145deg,#ffffff35,#ffffff12);backdrop-filter:blur(16px);box-shadow:0 5px 18px #0001;max-width:100%}
 .desk button,.desk label{font:600 13px system-ui;color:inherit}.desk button{border:1px solid #ffffff55;border-radius:12px;padding:9px 14px;background:#ffffff26;cursor:pointer}.desk button:hover{background:#ffffff55}.desk label{padding:0 8px;display:flex;align-items:center;gap:6px}.desk input{width:72px;accent-color:var(--fg)}
 .live .pulse,.live .tiles i{animation:breathe 2s ease-in-out infinite alternate;animation-play-state:var(--play,paused)}
 @keyframes breathe{to{transform:scale(.76);opacity:.65}}
 @media(prefers-reduced-motion:no-preference){.playing .vinyl{animation:record 4s linear infinite}.playing .vinyl:after{content:"";display:block;width:8%;height:8%;background:var(--bg);margin:26%;border-radius:50%}@keyframes record{to{transform:rotate(1turn)}}}
 `;
 return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+s.title+'</title><!-- Frameboard Originals | CC0-1.0 --><style>'+artCSS+css+'</style><body class="live" style="--bg:'+s.bg+';--fg:'+s.fg+'"><main class="canvas">'+artwork(s)+'</main><div class="desk" role="group" aria-label="Study controls"></div><script>'+runtime(s.studyIndex)+'</script></body></html>';
}
export function groupShots(variants){
 const groups=new Map();
 for(const shot of variants)if(!groups.has(shot.groupId))groups.set(shot.groupId,shot);
 return [...groups.values()];
}
export function layout(items,width){
 const columns=Math.min(6,Math.max(2,Math.floor(width/245))),gap=16;
 const w=(width-(columns-1)*gap)/columns, heights=Array(columns).fill(0);
 const cards=items.map(s=>{const col=heights.indexOf(Math.min(...heights)),y=heights[col],media=Math.round(w/s.ratio),h=media+74;
 heights[col]+=h+gap;return {s,y,x:col*(w+gap),w,h,media};});
 return {cards,height:Math.max(...heights)};
}