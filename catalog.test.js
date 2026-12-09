import test from 'node:test';
import assert from 'node:assert/strict';
import {shots,layout,source} from './catalog.js';
test('2100 distinct titled palette fixtures with portable source',()=>{
 assert.equal(shots.length,2100);assert.equal(new Set(shots.map(s=>s.id)).size,2100);
 assert.equal(new Set(shots.map(s=>s.title+s.color)).size,2100);
 for(const s of shots){assert.ok(source(s).includes(s.body));assert.ok(source(s).includes('CC0-1.0'))}
});
test('masonry stays in bounds without overlaps at supported widths',()=>{
 for(const width of [320,375,768,1024,1920]){
 const {cards,height}=layout(shots,width),bottom=new Map();
 for(const p of cards){assert.ok(p.x>=0&&p.x+p.w<=width+.01);assert.ok(p.y>=(bottom.get(p.x)||0));bottom.set(p.x,p.y+p.h);assert.ok(p.y+p.h<=height)}
 assert.ok(bottom.size>=2&&bottom.size<=6)}
 assert.equal(layout([],375).height,0)
});
test('variants group by stable study identity and keep runnable standalone controls',async()=>{
 const {groupShots}=await import('./catalog.js');
 const groups=groupShots(shots);
 assert.equal(groups.length,84);
 for(const group of groups){
   const variants=shots.filter(s=>s.groupId===group.groupId);
   assert.equal(variants.length,25);
   for(const shot of variants){
     const html=source(shot);
     if(shot.style?.id==='timeline'){assert.ok(html.includes('animation-timeline:--read'));assert.ok(!html.includes('<script>'));continue}
     const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
     assert.doesNotThrow(()=>new Function(script));
     assert.ok(html.includes('class="desk"'));
   }
 }
});
