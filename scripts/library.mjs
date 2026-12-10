import fs from 'node:fs/promises';
import path from 'node:path';
export const root=new URL('../',import.meta.url);
export const read=file=>fs.readFile(new URL(file,root),'utf8');
export const write=(file,data)=>fs.writeFile(new URL(file,root),data);
export async function entries(){
 const entries=[];
 for(const cat of await fs.readdir(new URL('shots/',root),{withFileTypes:true})){
  if(!cat.isDirectory())continue;
  for(const slug of (await fs.readdir(new URL('shots/'+cat.name+'/',root))).sort()){
   const dir='shots/'+cat.name+'/'+slug;
   entries.push({dir,meta:JSON.parse(await read(dir+'/meta.json'))});
  }
 }
 return entries;
}
export async function source(dir){
 const [html,css,js,license]=await Promise.all([read(dir+'/index.html'),read(dir+'/style.css'),read(dir+'/script.js'),read('shots/LICENSE')]);
 const match=css.match(/@import url\("([^"]+)"\);/);
 const style=css.replace(match[0],await read(path.posix.normalize(dir+'/'+match[1])));
 return html.replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+style+'</style>').replace('<script src="script.js"></script>',()=>'<script>'+js+'</script>').replace('<html lang="en">',()=>'<html lang="en"><!-- '+license+' -->');
}
export async function manifest(){
 const list=[];
 for(const {dir,meta} of await entries()){
  const html=await source(dir);await write(dir+'/standalone.html',html);
  let capture=null;try{capture=JSON.parse(await read(dir+'/capture.json'))}catch(e){if(e.code!=='ENOENT')throw e}
  list.push({...meta,path:dir,bytes:Buffer.byteLength(html),capture});
 }
 await write('manifest.json',JSON.stringify(list,null,2)+'\n');
 return list;
}
