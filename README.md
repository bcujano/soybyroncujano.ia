# byroncujano.company

Marca personal de Byron Cujano. Sitio estático, propio, sin base de datos ni CRM. Vercel publica `public/` desde `main`.

Los requisitos del formulario (quién pasa a WhatsApp) están en `MONTOS` y `PLAZOS` de `tools/hub.mjs`.

| Ruta | Qué es | Dónde se edita |
|---|---|---|
| `/`, `/en/` | Portada (una sola pantalla) y formulario | `tools/hub.mjs` (textos y enlaces), `public/hub.css` (diseño) |
| `/byron/`, `/byron/en/` | Mi historia | `build.py`, `public/estilos.css` |

Para regenerar: `cd tools && npm install && npm run build`.
