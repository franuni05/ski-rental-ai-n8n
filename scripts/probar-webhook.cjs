'use strict';
// Una sola petición ficticia. No reintenta ante timeout o resultado incierto.
async function probar(url='http://127.0.0.1:5678/webhook-test/ski-rental-ai-final-97435'){
  const endpoint=new URL(url);
  if(!['localhost','127.0.0.1'].includes(endpoint.hostname)||endpoint.protocol!=='http:'||endpoint.port!=='5678'||!endpoint.pathname.startsWith('/webhook-test/'))throw new Error('Solo se admite el listener de prueba local de n8n en puerto 5678');
  const entrada={request_id:'WEB-'+Date.now(),mensaje:'¿Cuál es el precio por día y stock del producto SKI-INI?',producto_id:'SKI-INI'};
  const inicio=new Date().toISOString();
  try{
    const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(entrada),signal:AbortSignal.timeout(60000)});
    const texto=await response.text();let salida;try{salida=JSON.parse(texto);}catch{salida={respuesta_no_json:texto.slice(0,1000)};}
    const campos=['request_id','accion','respuesta','fuentes','motivo','estado'];
    const contrato=!!salida&&Object.keys(salida).sort().join(',')===campos.sort().join(',')&&salida.request_id===entrada.request_id;
    return {tipo:'Petición HTTP real, sin reintentos',inicio_utc:inicio,fin_utc:new Date().toISOString(),entrada,http_status:response.status,contrato_seis_campos:contrato,salida};
  }catch(error){return {tipo:'Petición HTTP real, resultado incierto; comprobar ejecución antes de otro intento',inicio_utc:inicio,fin_utc:new Date().toISOString(),entrada,error:error.name,resultado_incierto:true};}
}
module.exports=probar;
if(require.main===module)probar(process.argv[2]).then(r=>{console.log(JSON.stringify(r,null,2));if(r.http_status!==200||!r.contrato_seis_campos)process.exitCode=1;});
