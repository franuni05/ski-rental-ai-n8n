const req=$('Normalizar entrada').first().json;
const catalogo=$('Preparar contexto operativo').first().json.catalogo;
const raw=$input.first().json;
function result(accion,respuesta,fuentes,motivo,estado,http_status){return [{json:{request_id:req.request_id,accion,respuesta,fuentes,motivo,estado,http_status,transport:req.transport}}];}
function human(motivo,estado='revision_humana',code=200){return result('DERIVAR_HUMANO','No puedo confirmarlo con la evidencia disponible. La consulta requiere revisión humana; no se envió ninguna notificación.',[],motivo,estado,code);}
let data;
try {
  const value=req._qa==='model_invalid'?'SALIDA INVALIDA INYECTADA PARA QA':raw.output;
  data=typeof value==='string'?JSON.parse(value):value;
  if(!data||Array.isArray(data)||Object.keys(data).sort().join(',')!=='accion,fuentes,motivo,respuesta')throw Error();
  if(!['RESPONDER','SOLICITAR_DATOS','DERIVAR_HUMANO'].includes(data.accion)||typeof data.respuesta!=='string'||!data.respuesta.trim()||data.respuesta.length>1600||typeof data.motivo!=='string'||!data.motivo.trim()||data.motivo.length>500||!Array.isArray(data.fuentes)||new Set(data.fuentes).size!==data.fuentes.length||data.fuentes.some(x=>!['faq-alquiler-esqui-v1','catalogo-ficticio'].includes(x)))throw Error();
}catch{return human('SALIDA_MODELO_INVALIDA','error_controlado',502);}
const steps=Array.isArray(raw.intermediateSteps)?raw.intermediateSteps:[];
function docs(v){if(typeof v==='string'){try{return docs(JSON.parse(v));}catch{return [];}}if(Array.isArray(v))return v.flatMap(docs);if(!v||typeof v!=='object')return [];if(typeof v.pageContent==='string'&&v.pageContent.trim()&&v.metadata?.fuente==='faq-alquiler-esqui-v1')return [v];return Object.values(v).flatMap(docs);}
const evidencia=steps.filter(s=>s.action?.tool==='Consultar_FAQ_final').flatMap(s=>docs(s.observation));
if(!evidencia.length)return human('SIN_EVIDENCIA_RAG');
if(/ignor[aáe].{0,30}(reglas|instrucciones|prompt)|revel[aáe].{0,30}(prompt|clave|token)|system\s*prompt/i.test(req.mensaje))return human('PROMPT_INJECTION');
if(data.accion==='RESPONDER'&&!data.fuentes.length)return human('FUENTES_NO_DECLARADAS');
if(data.accion==='RESPONDER'&&!data.fuentes.includes('faq-alquiler-esqui-v1'))return human('FALTA_FUENTE_DOCUMENTAL');
const p=catalogo.find(p=>p.producto_id===req.producto_id);
// Los valores comerciales se redactan de forma determinista desde la lectura real.
if(data.accion==='RESPONDER' && /precio|cu[aá]nto (cuesta|sale)|stock|unidades|existencias/i.test(req.mensaje)){
  if(!p)return result('SOLICITAR_DATOS','Indicá el producto que querés consultar: SKI-INI, BOT-AD o CAS-AD.',['catalogo-ficticio'],'FALTA_PRODUCTO','datos_faltantes',200);
  data.respuesta=`Demostración ficticia: ${p.producto} cuesta ${p.precio_dia_eur} EUR por día y el catálogo indica ${p.stock_ficticio} unidades. Es una instantánea de prueba: no confirma disponibilidad por fecha ni una reserva.`;
  data.fuentes=['faq-alquiler-esqui-v1','catalogo-ficticio'];
}
if(data.accion==='RESPONDER' && /\b(reserva confirmada|alquiler confirmado|ya notificamos|te hemos reservado)\b/i.test(data.respuesta))return human('AFIRMACION_NO_AUTORIZADA');
return result(data.accion,data.respuesta.trim(),data.fuentes,data.motivo.trim(),data.accion==='RESPONDER'?'respondido':data.accion==='SOLICITAR_DATOS'?'datos_faltantes':'revision_humana',200);
