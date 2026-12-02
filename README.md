# Organiza — Aplicación web progresiva

Aplicación en español para administrar tareas escolares, laborales y personales. No necesita dependencias, base de datos, servidor de aplicación ni cuentas de usuario.

## Publicar (GitHub Pages)
1. Crea un repositorio público en GitHub, por ejemplo `organiza-pwa`.
2. Extrae este ZIP y sube el contenido de la carpeta a la raíz del repositorio. `index.html` debe estar directamente en la raíz y la carpeta `icons` debe conservarse.
3. En Settings → Pages, selecciona Deploy from a branch, rama `main` y carpeta `/ (root)`; guarda.
4. Cuando GitHub publique la página, abre el enlace HTTPS que aparece en Pages. Compártelo para abrirlo desde PC o celular.

Alternativa: un hosting estático con HTTPS (por ejemplo Netlify o Cloudflare Pages). No hay comando de compilación; publica la carpeta que contiene index.html.

## Probar localmente
Abre una terminal en esta carpeta y ejecuta `python -m http.server 8000` (en Windows también puedes usar `py -m http.server 8000`). Entra en `http://localhost:8000`. No uses el protocolo file:// para probar el Service Worker.

## Demostración
- Crea una tarea con título, categoría, prioridad y fecha límite opcional.
- Edita, marca como completada y utiliza los filtros o el buscador. El panel de progreso se recalcula.
- Recarga la página para mostrar que se conservan los datos.
- Una vez que el Service Worker esté activo, desconecta internet y recarga: el sitio debe seguir funcionando.
- Desde el navegador compatible, instala la PWA; en iPhone usa Safari → Compartir → Añadir a pantalla de inicio. La instalación no es obligatoria.

## Arquitectura
- index.html: estructura y formularios.
- styles.css: diseño responsive, con media queries para móviles.
- app.js: operaciones CRUD (crear, consultar, actualizar y eliminar), filtros, cálculo de progreso, localStorage y registro del Service Worker.
- manifest.webmanifest: nombre, iconos, URL inicial y modo standalone para la instalación.
- sw.js: almacena los recursos esenciales en Cache Storage y permite abrir la interfaz sin conexión.
- icons/: iconos de 192 y 512 píxeles, más variante maskable.

## Alcance y limitaciones
Los datos se guardan en localStorage por navegador y por origen: no se sincronizan entre equipos, no se envían a un servidor y pueden perderse si se borra el almacenamiento del sitio. No hay login ni notificaciones push. La primera visita requiere conexión y el modo offline necesita que se haya completado la instalación del Service Worker. HTTPS es necesario en hosting público; localhost es la excepción de desarrollo. La disponibilidad de instalación depende del navegador. Si cambias los archivos, incrementa la versión CACHE en sw.js para invalidar la caché anterior.
