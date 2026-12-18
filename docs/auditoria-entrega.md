# Auditoría final de entrega — comisión 97435

Autor: Francisco Gómez. Fecha: 18 de diciembre de 2026.

**Resultado: aprobada para revisión local y empaquetado. No publicada ni enviada a Ticher.**

| Requisito | Resultado comprobado |
|---|---|
| README | Incluye ROI calculado, nube frente a modelo local, justificación de RAG/Vector Store y AI Agent, prompt exacto, errores y reproducción. |
| ROI | 21 h/mes; beneficio 252 EUR; mantenimiento 48 EUR; neto 204 EUR; ROI operativo 425%; primer mes 31,25%; recupero 0,71 meses. Son supuestos, no ahorro medido. |
| Exports probados | Consulta contrastada con ejecución #75, ingesta con #73 y QA con #58. Coinciden con la configuración guardada y todos sus campos explícitos coinciden con los snapshots. |
| Capturas | 7/7 PNG decodificados por completo, abiertos visualmente, enlazados desde README y con SHA-256 coincidente. |
| Privacidad | Sin hallazgos en campos de credenciales, secretos conocidos, emails, IDs privados de Sheets y rutas absolutas innecesarias. Revisión visual de las siete capturas. |
| Escenarios | 13/13 identificables en ejecuciones #60–72; errores deliberados rotulados como tales. HTTP real #75 con seis campos exactos. |
| Reconstrucción | Constructor ejecutado en carpeta aislada, sin preentregas ni dependencias npm; tres JSON funcionalmente equivalentes salvo UUID. Preparación del QA comprobada. 18 pruebas locales aprobadas. |

## Ajustes de auditoría
- Agregado enlace faltante a consulta-editor.png: ahora README enlaza las siete capturas.
- Ampliada la justificación de RAG y Simple Vector Store.
- Detallados carga de Catalogo Final, A1:F100, OAuth, tres nodos Gemini, ingesta en el proceso servidor y uso del Webhook completo.
- Retirado fragmento del identificador privado de Sheets de un test.
- Constructor independiente de preentregas; sus borradores no incluyen IDs de workflow que pudieran reemplazar otros al importarlos. Los exports ya probados no se regeneraron.
- Revisión pública ampliada a todos los JSON, incluidos evidencia y workflows anidados.

## Precisiones de evidencia
Los snapshots del editor incorporan campos predeterminados y avisos no materializados en el export guardado; por eso no son idénticos byte a byte. Se comprobó que cada campo explícito exportado coincide, sin diferencias de valores, además de la coincidencia con el workflow guardado actual. Solo se retiran referencias privadas al preparar el export público.

La reconstrucción aislada verifica archivos, código y configuración; no equivale a instalar y probar una instancia nueva con otra cuenta. Las credenciales y la hoja deben ser propias, configuradas como indica README. Los resultados reales acreditados son los de las ejecuciones identificadas, no una nueva corrida durante esta auditoría.

Se conserva el nombre del estudiante para atribución académica. Las consultas y productos son ficticios. No se incluyen secretos, respaldos privados, originales con interfaz de Chrome, dependencias ni archivos de instalación. Las capturas públicas solo recortan pestañas y barra de direcciones; los resultados no se alteraron.

## Observaciones pendientes
Timeout global y concurrencia **no probados**. El RAG en memoria exige recarga después de reiniciar n8n; no es almacenamiento persistente. El canvas es panorámico: complementar con capturas de detalle y JSON. Antes de cualquier prueba con otra cuenta, comprobar cuotas gratuitas. Publicación y envío siguen pendientes de autorización del autor.

Detalle verificable: [auditoria-entrega.json](../evidencias/auditoria-entrega.json), [resultados de los 13 casos](resultados-pruebas.md), [evaluación](../evidencias/evaluacion-pruebas.json).
