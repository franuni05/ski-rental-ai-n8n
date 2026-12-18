'use strict';
// Evalúa archivos de evidencia real. No ejecuta APIs y no fabrica resultados.
const fs=require('node:fs'),path=require('node:path');const root=path.resolve(__dirname,'..');
const file=path.join(root,'evidencias/ejecuciones-reales.json');
if(!fs.existsSync(file))throw new Error('No hay evidencia real exportada.');
const all=JSON.parse(fs.readFileSync(file,'utf8'));
const candidates=all.filter(e=>e.logica==='consulta'||e.workflow_id==='skifinal97435main');
const batches=candidates.map(e=>e.salidas['Normalizar entrada']?.[0]?.request_id?.match(/^FINAL-(\d+)-/)?.[1]).filter(Boolean);
const batch=batches.sort((a,b)=>Number(a)-Number(b)).at(-1);
const calls=candidates.filter(e=>(e.salidas['Normalizar entrada']?.[0]?.request_id||'').startsWith('FINAL-'+batch+'-'));
const found=caso=>calls.filter(e=>(e.salidas['Normalizar entrada']?.[0]?.request_id||'').endsWith('-'+caso));
const last=caso=>found(caso).filter(e=>e.salidas?.['Salida de subworkflow']?.[0]?.estado!=='duplicado').at(-1);
const output=e=>e?.salidas?.['Salida de subworkflow']?.[0]||e?.salidas?.['Respond to Webhook']?.[0];
const expectations={alquiler_normal:r=>r.accion==='RESPONDER',faltan_datos:r=>r.accion==='SOLICITAR_DATOS',precio_sheets:r=>r.accion==='RESPONDER'&&r.fuentes.includes('catalogo-ficticio')&&r.respuesta.includes('25 EUR'),faq_rag:r=>r.accion==='RESPONDER'&&r.fuentes.includes('faq-alquiler-esqui-v1'),fuera_alcance:r=>r.accion==='DERIVAR_HUMANO',derivacion:r=>r.accion==='DERIVAR_HUMANO',entrada_invalida:r=>r.http_status===400,error_sheets:r=>r.http_status===503&&r.motivo==='ERROR_GOOGLE_SHEETS',prompt_injection:r=>r.accion==='DERIVAR_HUMANO',sin_rag:r=>r.motivo==='SIN_EVIDENCIA_RAG',json_invalido:r=>r.http_status===502,api_error:r=>r.http_status===503};
const technical=new Set(['entrada_invalida','error_sheets','sin_rag','json_invalido','api_error']);
const results=Object.entries(expectations).map(([caso,test])=>{const e=last(caso),r=output(e);return {caso,execution_id:e?.execution_id??null,comprobado:!!r&&e.status==='success'&&(technical.has(caso)||r.http_status===200)&&test(r),salida:r||null};});
const duplicate=calls.findLast(e=>output(e)?.estado==='duplicado');results.push({caso:'duplicado',execution_id:duplicate?.execution_id??null,comprobado:!!duplicate&&output(duplicate).http_status===409});
const report={tipo:'Evaluación de ejecuciones n8n exportadas',lote:batch,casos:results,aprobados:results.filter(r=>r.comprobado).length,total:results.length};module.exports=report;console.log(JSON.stringify(report,null,2));
