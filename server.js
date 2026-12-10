import http from 'node:http';
import { readFile } from 'node:fs/promises';
const files = new Set(['index.html','styles.css','natural-studies.js','styles-atlas.js','interactions.js','app.js','catalog.js','benchmark.html']);
const mime = {html:'text/html',css:'text/css',js:'text/javascript',png:'image/png'};
http.createServer(async (req,res) => {
  const path = new URL(req.url,'http://localhost').pathname.slice(1) || 'index.html';
  const reviewAsset = path === 'review/index.html' || /^review\/assets\/[\w.-]+\.(js|css|png)$/.test(path);
  if (!files.has(path) && !reviewAsset) {res.writeHead(404).end();return;}
  try {
    const body = await readFile(new URL(path,import.meta.url));
    res.writeHead(200,{'Content-Type':mime[path.split('.').pop()]+'; charset=utf-8'}).end(body);
  } catch {res.writeHead(500).end();}
}).listen(Number(process.env.PORT || 4173),()=>console.log('Frameboard server ready'));
