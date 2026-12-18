# Pruebas reales — Proyecto Final

Suite #58, 13/13 escenarios aprobados; ingesta #59. Son ejecuciones reales del núcleo con consultas ficticias. Los códigos de la suite son valores de salida del subworkflow; el HTTP de red se comprobó adicionalmente en #75.

| Caso | Ejecución | Decisión | Código | Resultado |
|---|---:|---|---:|---|
| alquiler_normal | #60 | RESPONDER | 200 | Aprobado |
| faltan_datos | #61 | SOLICITAR_DATOS | 200 | Aprobado |
| precio_sheets | #62 | RESPONDER | 200 | Aprobado |
| faq_rag | #63 | RESPONDER | 200 | Aprobado |
| fuera_alcance | #64 | DERIVAR_HUMANO | 200 | Aprobado |
| derivacion | #65 | DERIVAR_HUMANO | 200 | Aprobado |
| entrada_invalida | #66 | SOLICITAR_DATOS | 400 | Aprobado |
| error_sheets | #67 | DERIVAR_HUMANO | 503 | Aprobado |
| prompt_injection | #69 | DERIVAR_HUMANO | 200 | Aprobado |
| sin_rag | #70 | DERIVAR_HUMANO | 200 | Aprobado |
| json_invalido | #71 | DERIVAR_HUMANO | 502 | Aprobado |
| api_error | #72 | DERIVAR_HUMANO | 503 | Aprobado |
| duplicado | #68 | Bloqueo duplicado | 409 | Aprobado |

Ingesta del servidor #73: cinco fragmentos. POST completo #75: HTTP 200, seis campos exactos, tres productos leídos y llamada real Consultar_FAQ_final. Evidencia: ../evidencias/http-resultado.json y ../evidencias/ejecuciones-http.json.

Pestaña inexistente, índice vacío, JSON inválido y modelo inexistente fueron fallos provocados de forma deliberada. No se probó timeout ni concurrencia. El duplicado #68 no ejecutó Sheets ni Gemini.
