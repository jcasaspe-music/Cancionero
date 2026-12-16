# Cancionero 1.1.9 – Actualizaciones

## Novedades
- Ventana de actualización con estilo visual de Cancionero.
- Mensaje con la versión disponible y botones **ACTUALIZAR AHORA** y **Más tarde**.
- Comprobación al iniciar, al regresar a primer plano, al recuperar conexión y cada cinco minutos.
- Comprobación adicional cuando el Service Worker detecta una versión nueva.
- Actualización reforzada: solicita la actualización del Service Worker, activa el worker pendiente y recarga con una URL renovada.
- Conserva la opción manual «Buscar actualizaciones» del menú.

## Incluye
`index.html`, `manifest.webmanifest`, `sw.js`, `version.json`, este README y la carpeta `icons/` completa para iOS y Android. Conserva AutoScroll, zoom con anclaje por palabra, temas y biblioteca local.

## Publicación
Descomprime y sube/reemplaza todos los archivos y la carpeta `icons` en la raíz del repositorio. Publica en `main` y espera a GitHub Pages.


### Versión 1.1.8
- AutoScroll ya no exige tener una canción guardada en la biblioteca: puede iniciar sobre el contenido visible.
- Se evita que los gestos de zoom del navegador iniciados sobre los controles del AutoScroll bloqueen la interfaz. El zoom táctil personalizado del texto se mantiene.


### Versión 1.1.9
- Se corrigió el cálculo del AutoScroll para que las velocidades 1x a 5x sean realmente distintas.
- 3x conserva la velocidad que tenía en la versión anterior.
- Se acumulan los avances fraccionarios de cada cuadro para evitar que el navegador redondee los movimientos pequeños y anule 1x/2x.


### Versión 1.2.0
- AutoScroll cede el control al usuario al deslizar manualmente hacia atrás o adelante.
- La reanudación espera a que termine la inercia del desplazamiento (especialmente en iOS), evitando que el avance automático compita con el gesto.


### Versión 1.2.1
- Se corrigió la opción «Buscar actualizaciones»: faltaba la función que compara la versión instalada con la publicada.
- Se añadió control de consultas simultáneas y feedback al usuario.
