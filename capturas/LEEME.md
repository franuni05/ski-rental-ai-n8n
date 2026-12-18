# Evidencias visuales auténticas

Capturas reales de n8n. No se generaron imágenes del workflow ni se alteraron resultados. Las versiones públicas excluyen los 86 píxeles superiores de Chrome para retirar pestañas y barra de direcciones. El contenido del editor se conserva intacto. Originales privados fuera del repositorio; huellas SHA-256 en evidencias/procedencia-capturas.json.

- ingesta-editor.png: ingesta real del editor #73, cinco fragmentos.
- canvas-completo.png: consulta con 26 nodos y recorrido exitoso de #75. Es una vista panorámica; complementar con los detalles siguientes.
- consulta-editor.png: mensaje de ejecución exitosa del POST #75.
- ejecucion75.png: ejecución guardada con ID #75 y estado Succeeded.
- agente-rag.png: salida auténtica del agente e intermediateSteps con herramienta Consultar_FAQ_final.
- json-webhook.png: item interno del nodo Respond to Webhook y código 200. El item tiene campos internos adicionales; el cuerpo recibido por HTTP contiene seis campos, comprobados en evidencias/http-resultado.json.
- error-sheets.png: salida controlada de #67 ante pestaña inexistente provocada deliberadamente. El estado Succeeded de n8n indica que se manejó el error; no que Sheets respondiera correctamente.

Las horas visibles en n8n pertenecen a la configuración local del editor. Los archivos de evidencia registran UTC cuando se informa una marca temporal.
