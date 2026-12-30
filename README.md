# byroncujano.company

Marca personal de Byron Cujano. Sitio estático, propio, sin base de datos ni CRM. Vercel publica `public/`.

| Ruta | Qué es | Dónde se edita |
|---|---|---|
| `/`, `/en/` | Link tree | `tools/src/lineas.ts` (textos y enlaces), `tools/src/Hub.tsx` (diseño) |
| `/byron/`, `/byron/en/` | Mi historia | `build.py`, `public/estilos.css` |

Para regenerar: `cd tools && npm install && npm run build`.
