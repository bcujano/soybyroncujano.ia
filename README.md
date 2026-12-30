# byroncujano.company

Marca personal de Byron Cujano. Sitio estático, propio, sin base de datos ni CRM. Vercel publica `public/`.

| Ruta | Qué es | Dónde se edita |
|---|---|---|
| `/`, `/en/` | Link tree | `tools/hub.mjs` (textos y enlaces), `public/hub.css` (diseño) |
| `/byron/`, `/byron/en/` | Mi historia | `build.py`, `public/estilos.css` |

Para regenerar: `cd tools && npm install && npm run build`.
