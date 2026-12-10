import assert from 'node:assert/strict';
import Ajv from 'ajv';
import {entries,source,read} from './library.mjs';
const check=new Ajv().compile(JSON.parse(await read('scripts/meta.schema.json'))),seen=new Set();
for(const {dir,meta} of await entries()){
 assert.ok(check(meta),dir+JSON.stringify(check.errors));assert.ok(dir.endsWith('/'+meta.category+'/'+meta.id));
 for(const field of ['signature_idea','palette','style_family']){const key=JSON.stringify([meta.category,field,meta[field]]);assert.ok(!seen.has(key),'Duplicate '+key);seen.add(key)}
 const html=await source(dir);assert.ok(Buffer.byteLength(html)<=30720,dir+' oversize');
 assert.doesNotMatch(html,/https?:\/\/|lorem ipsum|\b(?:fetch|alert|confirm|prompt)\s*\(|\blocalStorage\b|<script\s+src=|@import/i);
}
console.log('Passed schema, size, offline and uniqueness checks.');
