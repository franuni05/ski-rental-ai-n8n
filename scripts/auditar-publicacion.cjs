'use strict';
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),findings=[];let files=0;
const forbidden=new Set(['credentials','resumetoken','accesstoken','refreshtoken','apikey','password','passwd','clientsecret','authorization']);
function scanObject(x,file){
  if(!x||typeof x!=='object')return;
  for(const[k,v]of Object.entries(x)){
    if(forbidden.has(k.toLowerCase().replace(/[_-]/g,'')))findings.push({file,problema:'Campo privado: '+k});
    if(k==='documentId'&&v&&v.value!=='CONFIGURAR_ID_SHEETS')findings.push({file,problema:'Referencia privada de spreadsheet'});
    if(k==='workflowJson'&&typeof v==='string'){
      try{scanObject(JSON.parse(v),file+' (borrador embebido)');}
      catch{findings.push({file,problema:'Borrador embebido no parseable'});}
    }else scanObject(v,file);
  }
}
function walk(dir){
  for(const d of fs.readdirSync(dir,{withFileTypes:true})){
    if(['.git','node_modules','tmp','.local'].includes(d.name))continue;
    const p=path.join(dir,d.name),relative=path.relative(root,p);
    if(d.isSymbolicLink()){findings.push({file:relative,problema:'Enlace simbólico: revisar destino'});continue;}
    if(d.isDirectory()){walk(p);continue;}
    files++;
    if(/\.env(?:\.|$)|\.sqlite|\.log$|\.zip$|credentials|credenciales/i.test(d.name))findings.push({file:relative,problema:'Archivo excluible del repositorio público'});
    if(!/\.(json|md|txt|js|cjs|csv|py|yml|yaml)$/.test(d.name))continue;
    const text=fs.readFileSync(p,'utf8');
    if(/AIza[0-9A-Za-z_-]{30,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|Bearer\s+[A-Za-z0-9_.-]{30,}|ya29\.[A-Za-z0-9_-]{15,}/.test(text))findings.push({file:relative,problema:'Patrón de secreto'});
    if(/https:\/\/docs\.google\.com\/spreadsheets\/d\/[A-Za-z0-9_-]{20,}/.test(text))findings.push({file:relative,problema:'URL privada de spreadsheet'});
    if(/\b[A-Za-z]:[\\/](?:Users|n8n-local|Program Files)[\\/]/i.test(text))findings.push({file:relative,problema:'Ruta local absoluta innecesaria'});
    if(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text))findings.push({file:relative,problema:'Dirección de correo: requiere revisión'});
    if(/\d{8,}-[a-z0-9_-]+\.apps\.googleusercontent\.com/i.test(text))findings.push({file:relative,problema:'Identificador OAuth privado'});
    if(d.name.endsWith('.json'))scanObject(JSON.parse(text),relative);
  }
}
walk(root);
console.log(JSON.stringify({archivos_revisados:files,hallazgos:findings,alcance:'Campos estructurados, borradores embebidos, patrones de secretos, emails y rutas locales. Las capturas requieren revisión visual; no demuestra ausencia universal de secretos.'},null,2));
if(findings.length)process.exitCode=1;
