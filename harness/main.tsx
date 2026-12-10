import React,{useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import manifest from '../manifest.json';
import './review.css';

const sources=import.meta.glob<string>('../shots/*/*/{standalone.html,style.css,script.js}',{query:'?raw',import:'default',eager:true});
const posters=import.meta.glob<string>('../shots/*/*/poster.png',{query:'?url',import:'default',eager:true});
type Shot=(typeof manifest)[number];
function Review(){
 const [shot,select]=useState<Shot|null>(null),[category,cat]=useState(''),[family,style]=useState(''),[tier,level]=useState('');
 const [phone,size]=useState(false),[dark,theme]=useState(false),[tab,choose]=useState('Preview'),[notice,say]=useState('');
 const dialog=useRef<HTMLDialogElement>(null),manual=useRef<HTMLTextAreaElement>(null);
 const filtered=manifest.filter(s=>(!category||s.category===category)&&(!family||s.style_family===family)&&(!tier||s.tier===Number(tier)));
 function open(s:Shot){select(s);choose('Preview');say('');dialog.current?.showModal()}
 function filter(label:string,value:string,values:string[],change:(v:string)=>void){return <label>{label}<select value={value} onChange={e=>change(e.target.value)}><option value="">All</option>{[...new Set(values)].sort().map(v=><option key={v}>{v}</option>)}</select></label>}
 const source=(name:string)=>shot?sources['../'+shot.path+'/'+name]:'';
 const html=source('standalone.html')||'',selected=tab==='CSS'?source('style.css'):tab==='JavaScript'?source('script.js'):html;
 async function copy(){try{await navigator.clipboard.writeText(selected);say('Copied.')}catch{say('Select and copy the source below.');requestAnimationFrame(()=>manual.current?.select())}}
 return <main><header><small>FRAMEBOARD / COMPONENT STUDIES</small><h1>Buttons & switches</h1></header><section className="filters" aria-label="Filters">{filter('Category',category,manifest.map(s=>s.category),cat)}{filter('Style family',family,manifest.map(s=>s.style_family),style)}{filter('Tier',tier,manifest.map(s=>String(s.tier)),level)}</section><p role="status">{filtered.length} studies</p><div className="masonry">{filtered.map(s=><button className="tile" key={s.id} onClick={()=>open(s)}><img src={posters['../'+s.path+'/poster.png']} alt="" loading="lazy"/><strong>{s.title}</strong><small>{s.style_family} · {s.subcategory}</small></button>)}</div>
 <dialog ref={dialog} onClose={()=>select(null)}><div className="head"><h2>{shot?.title}</h2><button onClick={()=>dialog.current?.close()}>Close</button></div><p>{shot?.signature_idea}</p><div className="bar">{['Preview','HTML','CSS','JavaScript'].map(t=><button aria-pressed={tab===t} key={t} onClick={()=>{choose(t);say('')}}>{t}</button>)}</div>{shot&&(tab==='Preview'?<><div className="bar"><button aria-pressed={phone} onClick={()=>size(!phone)}>{phone?'Phone':'Desktop'}</button><button aria-pressed={dark} onClick={()=>theme(!dark)}>{dark?'Dark theme':'Light theme'}</button></div><iframe title={shot.title} sandbox="allow-scripts" style={{width:phone?'375px':'100%'}} srcDoc={html.replace('<html lang="en">','<html lang="en" data-theme="'+(dark?'dark':'light')+'">')}/></>:<pre>{selected}</pre>)}<button onClick={copy}>Copy {tab==='Preview'?'HTML':tab}</button><span role="status"> {notice}</span>{notice.startsWith('Select')&&<textarea ref={manual} aria-label="Source to copy" readOnly value={selected}/>}</dialog></main>
}
createRoot(document.getElementById('app')!).render(<Review/>);
