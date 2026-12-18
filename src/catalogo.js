const req=$('Normalizar entrada').first().json;
const rows=$input.all().map(i=>i.json);
if(!rows.length || rows.some(r=>typeof r.producto_id!=='string'||typeof r.producto!=='string'||!Number.isFinite(Number(r.precio_dia_eur))||Number(r.precio_dia_eur)<0||!Number.isInteger(Number(r.stock_ficticio))||Number(r.stock_ficticio)<0))throw new Error('Catálogo vacío o esquema inválido');
const catalogo=rows.map(r=>({producto_id:r.producto_id,producto:r.producto,precio_dia_eur:Number(r.precio_dia_eur),stock_ficticio:Number(r.stock_ficticio),estado:r.estado,condicion:r.condicion}));
return [{json:{...req,catalogo}}];
