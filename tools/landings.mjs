// Landings de los servicios que no tenían página propia. Genera public/<slug>/index.html. Textos aquí.
// Fuente: textos de 321 en el CRM y las condiciones que dio Byron. No poner cifras, plazos de obra ni rentabilidades sin confirmar.
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const aqui = path.dirname(fileURLToPath(import.meta.url))
const SERIO = ['Quieres arrancar en máximo 8 semanas', 'Tienes disponible de inmediato el 50 % del presupuesto']
export const PAGINAS = [
  { slug: 'desarrollo', n: 0, titulo: 'Desarrollo inmobiliario desde cero', h1: ['Del terreno', 'al proyecto vendido.'], foto: 'obra-equipo-planos',
    bajada: 'Tienes una idea o un predio. Leemos la tierra, comprobamos que el negocio exista, dibujamos, vendemos y construimos.',
    pasos: [['Leemos la tierra', 'Lo que dice el municipio de tu predio y lo que realmente cabe en él.'], ['Probamos el negocio', 'Estudio de mercado y factibilidad: costos, ingresos, rentabilidad y escenarios, con los supuestos a la vista.'], ['Dibujamos', 'Diseño y presupuesto del proyecto.'], ['Primero vendemos', 'Nuestro método: la venta valida el proyecto antes de construir.'], ['Construimos y entregamos', 'Con el avance de obra en línea, con fotos.']],
    requisitos: ['Presupuesto de arranque desde USD 15.000', ...SERIO] },
  { slug: 'inversion', n: 2, titulo: 'Invertir en un proyecto', h1: ['Invierte con', 'las cifras a la vista.'], foto: 'propiedad-edificio',
    bajada: 'Estructuramos cada proyecto para que inviertas con información clara, de la primera cifra a la entrega.',
    pasos: [['Conversamos', 'Cuánto quieres invertir, en qué plazo y con qué expectativa.'], ['Revisas la factibilidad', 'Costos, ingresos, rentabilidad estimada y escenarios, con todos los supuestos.'], ['Revisión legal', 'El esquema y los documentos, antes de poner un dólar.'], ['Sigues la obra', 'Avance en línea, con fotos.'], ['Cierre de cuentas', 'Informe final del proyecto.']],
    requisitos: ['Inversión desde USD 15.000', ...SERIO],
    aviso: 'Toda inversión tiene riesgo. Las proyecciones son estimaciones y no garantizan rentabilidad. Esta página no es una oferta pública de valores.' },
  { slug: 'llave-en-mano', n: 3, titulo: 'Construcción llave en mano', h1: ['Diseñamos, construimos', 'y entregamos la llave.'], foto: 'obra-losa-montanas',
    bajada: 'Tu casa o tu proyecto por encargo, con el avance de obra en línea para que lo sigas desde donde estés.',
    pasos: [['Diagnóstico', 'Tu predio, lo que necesitas y tu presupuesto.'], ['Diseño y presupuesto', 'Antes de empezar sabes qué se construye y cuánto cuesta.'], ['Permisos', 'Trámites y revisión legal.'], ['Obra', 'Con avance en línea, con fotos.'], ['Entrega', 'Recibes la llave.']],
    requisitos: ['Presupuesto de obra desde USD 15.000', ...SERIO] },
  { slug: 'corretaje', n: 5, titulo: 'Corretaje exclusivo', h1: ['Tu propiedad,', 'al precio del mercado.'], foto: 'paysage-acceso',
    bajada: 'Captamos tu propiedad en venta o renta, en exclusiva, y la publicamos en los portales del mercado.',
    pasos: [['Avalúo nuestro', 'Valoramos tu propiedad con comparables y costo de reposición.'], ['Precio de mercado', 'Se publica al precio que dice el mercado, no al que uno quisiera.'], ['Firma de exclusiva', 'Un solo responsable de la venta.'], ['Publicación y atención', 'Portales, fotos y filtro de interesados.'], ['Cierre', 'Acompañamos la firma y la entrega.']],
    requisitos: ['Contrato de exclusividad (obligatorio)', 'Avalúo realizado por nosotros (obligatorio)', 'Publicar al precio de mercado', 'Costo obligatorio desde USD 500', 'Comisión del 4 al 5 % más IVA'] },
]

for (const p of PAGINAS) {
  const url = `https://byroncujano.company/${p.slug}/`
  const cta = `<a class="cta" href="/?servicio=${p.n}">Quiero calificar <span aria-hidden="true">→</span></a>`
  const dir = path.join(aqui, '..', 'public', p.slug)
  mkdirSync(dir, { recursive: true })
  writeFileSync(path.join(dir, 'index.html'), `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#08090f">
<title>${p.titulo} en Ecuador · Byron Cujano</title>
<meta name="description" content="${p.bajada}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${p.titulo} · Byron Cujano">
<meta property="og:description" content="${p.bajada}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="https://byroncujano.company/img/compartir.jpg">
<link rel="stylesheet" href="/landing.css">
</head>
<body>
<header><a href="/">← Byron Cujano</a></header>
<main>
  <p class="sobre">${p.titulo}</p>
  <h1>${p.h1[0]} <em>${p.h1[1]}</em></h1>
  <p class="bajada">${p.bajada}</p>
  ${cta}
  <img src="/img/${p.foto}.webp" alt="">
  <h2>Cómo trabajamos</h2>
  <ol>${p.pasos.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join('')}</ol>
  <h2>Para empezar</h2>
  <ul>${p.requisitos.map((r) => `<li>${r}</li>`).join('')}</ul>
  ${cta}
  ${p.aviso ? `<p class="aviso">${p.aviso}</p>` : ''}
  <p class="aviso">Con 321 Soluciones Inmobiliarias, Quito. <a href="/privacidad/">Privacidad</a></p>
</main>
<script src="/medir.js"></script>
</body>
</html>
`)
}
