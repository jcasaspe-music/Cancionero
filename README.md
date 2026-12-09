# Cancionero v1.1.0

## Cambios incluidos
- Se oculta la extensión del nombre del documento.
- Se evita mostrar dos veces el título cuando el documento DOCX repite el nombre como primer encabezado.
- El menú de tres puntos funciona: biblioteca, reiniciar lectura y buscar actualizaciones.
- Progreso compacto: línea de avance y porcentaje en una sola fila, en la parte inferior.
- Encabezado reducido a 54 px.
- Se añade comprobación de versiones al abrir, al volver a primer plano y cada 5 minutos.
- Si hay una versión nueva, aparece un aviso con **ACTUALIZAR AHORA** y **Más tarde**.
- El Service Worker usa cachés versionadas y activa la versión nueva automáticamente al actualizar.

## Publicación
1. Descomprime este ZIP.
2. Reemplaza en la raíz del repositorio `index.html`, `manifest.webmanifest` y `sw.js`.
3. Añade también `version.json` a la raíz.
4. Publica en GitHub Pages desde `main` / root.
5. Espera a que termine el despliegue y abre la web con conexión a internet.

## Para futuras versiones
Cada vez que publiques una versión nueva:
- Cambia `APP_VERSION` en `index.html` y `sw.js`.
- Actualiza `version` en `version.json`.
- Incrementa la versión de caché del Service Worker (se genera a partir de `APP_VERSION`).
- Sube los archivos juntos en el mismo despliegue.

La actualización requiere conexión a internet. Sin conexión, Cancionero continúa usando los recursos almacenados en caché.
