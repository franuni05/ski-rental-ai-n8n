'use strict';
// Configura el QA a partir de dos exports de workflows propios. No lee claves de n8n.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
if(process.argv.length!==4)throw new Error('Uso: node scripts/preparar-qa.cjs .local/ingesta-configurada.json .local/consulta-configurada.json');
function load(p){const value=JSON.parse(fs.readFileSync(path.resolve(p),'utf8'));const w=Array.isArray(value)?value[0]:value;if(!Array.isArray(w.nodes)||!w.connections)throw new Error('Se requiere export JSON de un workflow');return w;}
const ingestion=load(process.argv[2]),main=load(process.argv[3]);
if(!main.nodes.some(n=>n.name==='AI Agent')||!ingestion.nodes.some(n=>n.name==='Insertar conocimiento'))throw new Error('Revisar qué export corresponde a ingesta y consulta');
const qa=JSON.parse(fs.readFileSync(path.join(root,'tests/ejecutor-n8n.json'),'utf8'));
for(const [name,w]of [['Reindexar antes de probar',ingestion],['Ejecutar consulta',main]])qa.nodes.find(n=>n.name===name).parameters.workflowJson=JSON.stringify(w);
delete qa.id;qa.active=false;
const target=path.join(root,'.local','qa-configurado.json');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,JSON.stringify(qa,null,2));
console.log('QA guardado en .local/qa-configurado.json. Contiene referencias privadas: importar localmente, no subir a GitHub.');
