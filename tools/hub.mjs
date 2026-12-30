// Genera la portada (link tree) en public/index.html y public/en/index.html a partir de src/Hub.tsx y src/lineas.ts.
import { build } from 'esbuild'
import { mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const aqui = path.dirname(fileURLToPath(import.meta.url))
const salida = path.join(aqui, '.render.mjs')
await build({
  stdin: { resolveDir: path.join(aqui, 'src'), loader: 'tsx', contents: `
    import { renderToStaticMarkup } from 'react-dom/server'
    import Hub from './Hub'
    import { HUB, LINEAS_BASE } from './lineas'
    export { HUB }
    export const pintar = (idioma) => renderToStaticMarkup(<Hub lineas={LINEAS_BASE} idioma={idioma} whatsapp="593963970078" />)` },
  bundle: true, platform: 'node', format: 'esm', jsx: 'automatic', outfile: salida,
  banner: { js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);" },
})
const { HUB, pintar } = await import(pathToFileURL(salida))
const SITIO = `https://${HUB.dominio}`
const FUENTES = `@font-face{font-family:Inter;src:url(/fonts/inter-latin-wght-normal.woff2) format('woff2');font-weight:100 900;font-display:swap}
@font-face{font-family:'Instrument Serif';src:url(/fonts/instrument-serif-latin-400-normal.woff2) format('woff2');font-display:swap}
:root{--font-inter:Inter;--font-serif-cine:'Instrument Serif'}*{box-sizing:border-box}body{margin:0;background:#f3eee6}img{display:block;max-width:100%}h1,p{margin:0}`

for (const [idioma, ruta] of [['es', '/'], ['en', '/en/']]) {
  const t = HUB[idioma]
  const html = `<!DOCTYPE html>
<html lang="${idioma}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${t.titulo_seo}</title>
<meta name="description" content="${t.descripcion}">
<link rel="canonical" href="${SITIO}${ruta}">
<link rel="alternate" hreflang="es" href="${SITIO}/">
<link rel="alternate" hreflang="en" href="${SITIO}/en/">
<meta property="og:type" content="website">
<meta property="og:title" content="${t.titulo_seo}">
<meta property="og:description" content="${t.descripcion}">
<meta property="og:url" content="${SITIO}${ruta}">
<meta property="og:image" content="${SITIO}${HUB.compartir}">
<meta name="twitter:card" content="summary_large_image">
<style>${FUENTES}</style>
</head>
<body>
${pintar(idioma)}
</body>
</html>
`
  const dir = path.join(aqui, '..', 'public', ruta)
  mkdirSync(dir, { recursive: true })
  writeFileSync(path.join(dir, 'index.html'), html)
}
rmSync(salida)
