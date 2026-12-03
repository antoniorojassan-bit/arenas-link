# ARENAS Digital Experience (link in bio)

Proyecto estático para Netlify. Arrastrar la carpeta completa a Netlify (o conectar el repositorio): no requiere build.

## Qué editar
Todo vive en `js/config.js`:
- `links`: tienda, WhatsApp (solo dígitos con código de país), catálogo e Instagram. Lo que está vacío no se publica ni se inventa.
- `utm`: parámetros de campaña para los enlaces a tienda y catálogo.
- `slides`: secuencia de fotos. Cada foto es vertical (1080 x 2160 px recomendado, motivo en el tercio central), en WebP. La misma se usa en celular y en computadora, donde la página se muestra como una columna vertical centrada. Una foto que no cargue se omite sola.
- `slideInterval`, `phraseOrder`, `phraseHold`: tiempos.

Las frases animadas se editan en `index.html` (bloque `.phrases`).

## Pendiente antes de publicar
1. Reemplazar la foto provisoria `slide-01` por las fotos reales.
2. Completar WhatsApp, catálogo e Instagram en `config.js`.
3. En `index.html`, cambiar `og:image` por la URL absoluta del sitio ya publicado.

## Estructura
```
index.html
netlify.toml
assets/  images, logos, icons, fonts (autoalojadas)
css/styles.css
js/config.js  carousel.js  animations.js  main.js
```
