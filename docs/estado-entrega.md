# Estado verificable — Proyecto Final 97435

Autor: Francisco Gómez. Comprobación: 18 de diciembre de 2026.

## Integración comprobada
- Tres workflows finales importados y sin publicar: ingesta, consulta y QA.
- OAuth reconectado: lectura real del catálogo desde el mismo núcleo de consulta, tres productos y seis columnas.
- Suite real #58: ingesta #59 y consultas #60–72; 13/13 escenarios aprobados. Gemini 3.1 Flash Lite, embeddings Gemini y herramienta RAG ejecutados realmente.
- RESPONDER #60/#62/#63; SOLICITAR_DATOS #61; DERIVAR_HUMANO #64/#65. Precio validado #62: SKI-INI, 25 EUR/día, stock ficticio 4.
- Fallos controlados: entrada inválida #66 (400), pestaña inexistente #67 (503), duplicado #68 (409 sin Sheets ni agente), injection #69, índice vacío #70, JSON inválido inyectado #71 (502), modelo inexistente #72 (503).
- Salidas auténticas del agente, documentos recuperados y resultado validado conservados en evidencias/ejecuciones-reales.json. Evaluación: evidencias/evaluacion-pruebas.json.
- Exports públicos obtenidos de la configuración real probada y saneados: sin credenciales ni ID privado de Sheets.
- Cuatro workflows anteriores comparados con respaldo: configuración idéntica.

## Correcciones aplicadas
1. QA utiliza borradores embebidos mediante el modo oficial parameter; las llamadas por ID exigían publicación en esta versión.
2. Se sustituyó Data Table por Remove Duplicates nativo, sin modificar la instalación.
3. Se corrigió la propagación de errores de Sheets para generar una única salida controlada.
4. La primera suite posterior a OAuth detectó contradicción entre FAQ y precios de Sheets. Se corrigieron FAQ y prompt y se repitió la suite completa: 13/13.

## Límites y pendientes explícitos
- La suite ejecuta el núcleo por subworkflow; el transporte HTTP se comprobó adicionalmente con la ejecución #75. Respuesta de red: HTTP 200 y seis campos exactos, sin campos internos de transporte.
- Índice RAG temporal y por proceso. Ingesta #73 desde el editor generó cinco fragmentos y el POST #75 recuperó evidencia real. Repetir la ingesta tras reiniciar n8n.
- Siete capturas auténticas guardadas. Se recortó únicamente la interfaz del navegador (86 píxeles superiores); se conservaron originales privados y huellas SHA-256. El canvas general es panorámico; las capturas de nodos permiten leer las salidas.
- Timeout global y concurrencia no probados. No se afirma garantía de respuesta HTTP ante cancelación global ni deduplicación transaccional.
- Las fallas de pestaña, índice vacío, salida JSON y modelo inexistente fueron inyecciones deliberadas; la llamada al proveedor y las ramas de control sí se ejecutaron.
- No se publicó GitHub ni se envió nada a Ticher. No se activó facturación. La cuenta gratuita fue confirmada por el autor.

## Verificación HTTP adicional
- #74 ejecutó solo el nodo Webhook y devolvió cuerpo vacío: no se considera integración exitosa.
- Al iniciar Execute workflow desde el canvas se ejecutó #75 con 15 nodos: Webhook, normalización, IF de entrada, deduplicación, IF de registro, Sheets, contexto, Gemini, herramienta RAG, agente, validación, IF RESPONDER, rama responder, IF de transporte y Respond to Webhook.
- El cuerpo HTTP real se conserva en evidencias/http-resultado.json. Precio 25 EUR/día y stock 4, coincidentes con la lectura del catálogo.
