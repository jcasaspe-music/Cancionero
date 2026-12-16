# Cancionero 1.1.6 – Corrección de inicio

## Corrección
- Corrige un error de orden de inicialización en JavaScript: AutoScroll intentaba registrar eventos sobre el área de lectura antes de que esa referencia estuviera definida.
- Ese error detenía la ejecución del script principal y dejaba sin conectar los botones de biblioteca, importación, ajustes, menú, temas y AutoScroll.
- La referencia al área de lectura ahora se inicializa antes de registrar los eventos.
- Se incrementa la versión del Service Worker para invalidar la caché anterior.

## Incluye
- Proyecto completo: `index.html`, `manifest.webmanifest`, `sw.js`, `version.json`, `README.md`.
- Carpeta `icons/` con iconos iOS y Android.

## Publicación
1. Descomprime el ZIP.
2. Sube/reemplaza todos los archivos y la carpeta `icons` en la raíz del repositorio.
3. Publica en `main`.
4. Espera a que GitHub Pages termine el despliegue.
5. Cierra completamente la webapp del iPhone y vuelve a abrirla con conexión.

No elimina ni modifica la biblioteca local IndexedDB.
