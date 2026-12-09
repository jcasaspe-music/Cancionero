CANcionero - prototipo funcional v0.1

Archivos:
- index.html: aplicación
- manifest.webmanifest: configuración PWA
- sw.js: caché básica para funcionamiento offline

Cómo probar:
1. Sirve esta carpeta desde un servidor HTTPS (o localhost). Por ejemplo, con VS Code Live Server.
2. Abre la URL en Safari/Chrome.
3. Importa TXT, DOCX, EPUB o PDF con texto seleccionable.
4. En iPhone/iPad: Compartir > Añadir a pantalla de inicio.

Notas de esta primera versión:
- Los documentos y preferencias se guardan localmente en IndexedDB.
- TXT, DOCX, EPUB se convierten a contenido HTML fluido.
- PDF extrae texto seleccionable y lo convierte a párrafos; los PDF escaneados requieren OCR y todavía no están soportados.
- Las librerías de importación se cargan desde CDN; para uso totalmente offline habría que empaquetarlas localmente.
- Es un prototipo inicial: conviene probarlo con documentos reales y dispositivos físicos antes de publicarlo.
