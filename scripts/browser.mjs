import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';


import {PNG} from 'pngjs';
import {manifest,root,write} from './library.mjs';
const mode=process.argv[2],require=createRequire(import.meta.url);
const browser=await chromium.launch({args:['--disable-background-networking','--disable-component-update'],executablePath:process.env.CHROME_PATH||undefined});
const scratch=await fs.mkdtemp(path.join(tmpdir(),'frames-')),report=[];
try{
 for(const s of await manifest()){
  for(const width of mode==='test'?[375,1280]:[mode==='capture'?480:375]){
   const context=await browser.newContext({viewport:{width,height:mode==='capture'?360:680},...(mode==='capture'?{recordVideo:{dir:scratch,size:{width,height:360}}}:{})});
   const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
   await page.goto(new URL(s.path+'/standalone.html',root).href+(mode==='capture'?'?demo=1':''));
   if(mode==='test'){
    await page.keyboard.press('Tab');assert.ok(await page.locator('button:visible').first().evaluate(b=>b===document.activeElement));
    await page.keyboard.press('Enter');await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
    for(const reducedMotion of ['no-preference','reduce']){
     await page.emulateMedia({reducedMotion});const errors=await page.evaluate(async()=>(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.filter(v=>['critical','serious'].includes(v.impact)).map(v=>v.id));
     assert.deepEqual(errors,[],s.id+' accessibility');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),s.id+' overflow');
    }
   }else if(mode==='capture'){
    const captureStart=performance.now();const png=await page.screenshot({path:fileURLToPath(new URL(s.path+'/poster.png',root))}),img=PNG.sync.read(png),colors=new Map();
    for(let i=0;i<img.data.length;i+=16){const key='#'+img.data.subarray(i,i+3).toString('hex');colors.set(key,(colors.get(key)||0)+1)}
    await page.waitForTimeout(Math.max(0,4000-(performance.now()-captureStart)));const video=page.video();await context.close();
    await fs.copyFile(await video.path(),fileURLToPath(new URL(s.path+'/demo.webm',root)));
    await write(s.path+'/capture.json',JSON.stringify({poster:s.path+'/poster.png',clip:s.path+'/demo.webm',width:img.width,height:img.height,duration_s:4,palette:[...colors].sort((a,b)=>b[1]-a[1]).slice(0,5).map(([c])=>c)},null,2));
   }else if(mode==='perf'){
    await fs.mkdir(new URL('reports/traces/',root),{recursive:true});await context.tracing.start({screenshots:false,snapshots:true});
    const times=await page.evaluate(async()=>{document.body.style.minHeight='160vh';let last=0;const times=[];
     for(let i=0;i<95;i++){const t=await new Promise(requestAnimationFrame);if(last)times.push(t-last);last=t;if(i===12)document.querySelector('button').click();scrollTo(0,(1-Math.cos(i/15))*100)}return times});
    await context.tracing.stop({path:fileURLToPath(new URL('reports/traces/'+s.id+'.zip',root))});
    report.push({id:s.id,frames:times.length,over25ms:times.filter(t=>t>25).length,droppedEstimate:times.reduce((n,t)=>n+Math.max(0,Math.round(t/(1000/60))-1),0),maxMs:+Math.max(...times).toFixed(2)});
   }else throw Error('Unknown check');
   assert.deepEqual(errors,[],s.id+' runtime errors');if(mode!=='capture')await context.close();
  }
  console.log(mode,s.id);
 }
 if(mode==='capture')await manifest();if(mode==='perf')await write('reports/perf.json',JSON.stringify(report,null,2));
}finally{await browser.close();await fs.rm(scratch,{recursive:true,force:true})}
