// Portada de byroncujano.company: carrusel horizontal que avanza con el scroll vertical. Cada panel cabe en una pantalla.
// Textos y enlaces arriba; diseño en ../public/hub.css. Genera public/index.html y public/en/index.html.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const aqui = path.dirname(fileURLToPath(import.meta.url))
const I = JSON.parse(readFileSync(path.join(aqui, 'iconos.json')))
I.Tiktok = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 2h-3.2v13.4a2.9 2.9 0 1 1-2.1-2.8V9.3a6.1 6.1 0 1 0 5.3 6.1V8.7a7.6 7.6 0 0 0 4.4 1.4V6.9A4.4 4.4 0 0 1 16.6 2Z"/></svg>'

const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
I.ShoppingCart = svg('<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h2l2.7 12.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6L22 7H5.1"/>')
I.Sofa = svg('<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0Z"/><path d="M4 18v2M20 18v2"/>')
I.Shirt = svg('<path d="M20.4 3.5 16 2a4 4 0 0 1-8 0L3.6 3.5a2 2 0 0 0-1.3 2.2l.6 3.5a1 1 0 0 0 1 .8H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.1a1 1 0 0 0 1-.8l.6-3.5a2 2 0 0 0-1.3-2.2Z"/>')
const TIENDA = JSON.parse(readFileSync(path.join(aqui, '..', 'public', 'tienda', 'productos.json')))
const SITIO = 'https://byroncujano.company', CRM = 'https://crm.321archlab.com'
const WA = (m) => `https://wa.me/593963987124?text=${encodeURIComponent(m)}`
const REDES = [
  ['Instagram', 'https://www.instagram.com/soybyroncujano.ia/', 'Instagram @soybyroncujano.ia'],
  ['Tiktok', 'https://www.tiktok.com/@soybyroncujano.ia', 'TikTok @soybyroncujano.ia'],
  ['Youtube', 'https://www.youtube.com/@inmoholic', 'YouTube @inmoholic'],
  ['MessageCircle', WA('Hola Byron, te escribo desde tu página.'), 'WhatsApp'],
  ['ShoppingCart', '/tienda/', 'Tienda en línea'],
]
const T = {
  es: { titulo: 'Byron Cujano · Inmobiliario + inteligencia artificial', desc: 'Byron Cujano, empresario inmobiliario en Quito: creó su propio sistema de inteligencia artificial y enseña a armarlo.',
    otro: ['/en/', 'EN'], chip: 'Empresario <br>inmobiliario', frase: 'Junté el desarrollo inmobiliario con la IA <em>y creé mi propio sistema superinteligente.</em>', lema: ['Inmobiliario', 'IA', 'Formación'], bio: 'Construí mi propio sistema de IA para vender y construir. Hoy enseño a armarlo.',
    trabaja: 'Trabaja conmigo', historia: 'Mi historia', destacado: 'Mi empresa', g: ['321 Soluciones Inmobiliarias', 'Del predio a la llave'],
    l: [['Tu Hotel Container', 'Para tu Airbnb'], ['321 CRM IA', 'Negocios inteligentes'], ['AiUDA', 'IA para tu empresa']],
    ia: ['Muy pronto en Skool', 'iAcademy', 'Cursos, libros y reels'], m: ['Mentoría y consultoría', 'Diseñemos tu sistema de IA', 'Conocer'],
    fotos: 'Fotos: mi historia', desarrollo: 'Desarrollo', servicios: 'Servicios', sub: 'Negocios inmobiliarios inteligentes',
    dev: [['Aportante', 'Aporta tu terreno'], ['Inversionista', 'Invierte en proyectos']], ser: [['Llave en mano', 'Construimos todo'], ['Corretaje', 'Vende o compra'], ['Administración', 'Cuidamos tu inmueble']],
    tienda: ['Mi tienda', 'Ver todo', ['Muebles', 'Ropa', 'Novedades', 'Tienda']],
    form: { titulo: 'Trabajemos juntos', sub: 'Elige el servicio y responde. Si calificas, agendamos una videollamada.', nombre: 'Tu nombre', para: '¿Qué necesitas?', elige: 'Elige una opción', enviar: 'Continuar', cerrar: 'Cerrar', saludo: 'Hola Byron, califiqué en tu página y quiero agendar una videollamada.', siTitulo: 'Calificas', siTexto: 'Primero agenda tu videollamada y después conoce el servicio.', agendar: '1. Agendar videollamada', ver: '2. Ver el servicio', noTitulo: 'Todavía no es el momento', noBoton: 'Seguirme en Instagram',
      motivos: { serio: 'Buscamos proyectos serios que quieran arrancar en máximo 8 semanas y que tengan el 50 % del presupuesto disponible de inmediato.', tiempo: 'Buscamos proyectos serios que quieran arrancar en máximo 8 semanas, con los papeles listos.', corretaje: 'En corretaje trabajamos solo con exclusiva, avalúo nuestro, precio de mercado, costo desde USD 500 y comisión del 4 al 5 % más IVA.', monto: 'Todavía no alcanzas el monto mínimo para este servicio. Cuando lo tengas, escríbeme.' } } },
  en: { titulo: 'Byron Cujano · Real estate + artificial intelligence', desc: 'Byron Cujano, real estate entrepreneur in Quito: built his own AI system and teaches how to build it.',
    otro: ['/', 'ES'], chip: 'Real estate <br>entrepreneur', frase: 'I joined real estate development with AI <em>and built my own super-intelligent system.</em>', lema: ['Real estate', 'AI', 'Training'], bio: 'I built my own AI system to sell and build. Now I teach how to build it.',
    trabaja: 'Work with me', historia: 'My story', destacado: 'My company', g: ['321 Soluciones Inmobiliarias', 'From land to keys'],
    l: [['Your Container Hotel', 'For your Airbnb'], ['321 CRM IA', 'Smart business'], ['AiUDA', 'AI for your company']],
    ia: ['Coming soon on Skool', 'iAcademy', 'Courses, books and reels'], m: ['Mentoring and consulting', 'Let us design your AI system', 'Explore'],
    fotos: 'Photos: my story', desarrollo: 'Development', servicios: 'Services', sub: 'Smart real estate business',
    dev: [['Land partner', 'Contribute your land'], ['Investor', 'Invest in projects']], ser: [['Turnkey', 'We build it all'], ['Brokerage', 'Sell or buy'], ['Management', 'We care for your property']],
    tienda: ['My store', 'See all', ['Furniture', 'Clothing', 'New in', 'Store']],
    form: { titulo: 'Let’s work together', sub: 'Pick a service and answer. If you qualify, we book a video call.', nombre: 'Your name', para: 'What do you need?', elige: 'Choose one', enviar: 'Continue', cerrar: 'Close', saludo: 'Hi Byron, I qualified on your page and want to book a video call.', siTitulo: 'You qualify', siTexto: 'First book your video call, then see the service.', agendar: '1. Book video call', ver: '2. See the service', noTitulo: 'Not the right time yet', noBoton: 'Follow me on Instagram',
      motivos: { serio: 'We look for serious projects that start within 8 weeks and have 50% of the budget available right now.', tiempo: 'We look for serious projects that start within 8 weeks, with paperwork ready.', corretaje: 'For brokerage we only work with an exclusive agreement, our appraisal, market price, a fee from USD 500 and a 4–5% commission plus VAT.', monto: 'You do not reach the minimum for this service yet. Message me when you do.' } } },
}

// Filtro por servicio. Cada opción: [español, inglés, motivo de descarte]. Sin motivo = califica.
// Motivos: 'serio' (plazo o 50%), 'tiempo', 'monto', 'corretaje'. El texto de cada uno está en T[idioma].form.motivos.
const PLAZOS = [['En máximo 4 semanas', 'Within 4 weeks'], ['En 5 a 8 semanas', 'In 5 to 8 weeks'], ['En más de 8 semanas', 'In more than 8 weeks', 'serio'], ['Solo estoy averiguando', 'Just looking', 'serio']]
const siNo = (motivo) => [['Sí', 'Yes'], ['No', 'No', motivo]]
const OBRA = [['Menos de 15.000', 'Under 15,000', 'monto'], ['15.000 a 50.000', '15,000 to 50,000'], ['50.000 a 150.000', '50,000 to 150,000'], ['Más de 150.000', 'Over 150,000']]
const MITAD = [['¿Tienes el 50 % del presupuesto disponible de inmediato?', 'Do you have 50% of the budget available right now?'], siNo('serio')]
const conDinero = (cuanto, montos, cuando) => [[cuanto, montos], MITAD, [cuando, PLAZOS]]
const SERVICIOS = [
  { n: ['Desarrollo inmobiliario desde 0', 'Real estate development from scratch'], url: '/desarrollo/',
    q: conDinero(['¿Con cuánto cuentas para arrancar? (USD)', 'How much can you start with? (USD)'], OBRA, ['¿Cuándo quieres arrancar el proyecto?', 'When do you want to start?']) },
  { n: ['Aportar mi terreno', 'Contribute my land'], url: `${CRM}/aportantes`,
    q: [[['¿Cuánto vale tu terreno? (USD)', 'What is your land worth? (USD)'], [['Menos de 15.000', 'Under 15,000', 'monto'], ['15.000 a 80.000', '15,000 to 80,000'], ['80.000 a 200.000', '80,000 to 200,000'], ['Más de 200.000', 'Over 200,000']]],
      [['¿Cuándo podrías aportarlo?', 'When could you contribute it?'], [['Ya, tiene escrituras', 'Now, the title is ready'], ['En máximo 8 semanas', 'Within 8 weeks'], ['En más de 8 semanas', 'In more than 8 weeks', 'tiempo'], ['Tiene temas legales pendientes', 'It has pending legal issues', 'tiempo']]]] },
  { n: ['Invertir en un proyecto', 'Invest in a project'], url: '/inversion/',
    q: conDinero(['¿Cuánto quieres invertir? (USD)', 'How much do you want to invest? (USD)'], [['Menos de 15.000', 'Under 15,000', 'monto'], ['15.000 a 50.000', '15,000 to 50,000'], ['50.000 a 100.000', '50,000 to 100,000'], ['Más de 100.000', 'Over 100,000']], ['¿Cuándo quieres invertir?', 'When do you want to invest?']) },
  { n: ['Construcción llave en mano', 'Turnkey construction'], url: '/llave-en-mano/',
    q: conDinero(['¿Qué presupuesto tienes para la obra? (USD)', 'What is your construction budget? (USD)'], OBRA, ['¿Cuándo quieres iniciar la obra?', 'When do you want to break ground?']) },
  { n: ['Sistema IA para mi empresa', 'AI system for my company'], url: `${CRM}/sistema`,
    q: conDinero(['¿Cuánto puedes invertir en el sistema? (USD)', 'How much can you invest in the system? (USD)'], [['Menos de 1.000', 'Under 1,000', 'monto'], ['1.000 a 3.000', '1,000 to 3,000'], ['3.000 a 10.000', '3,000 to 10,000'], ['Más de 10.000', 'Over 10,000']], ['¿Cuándo quieres implementarlo?', 'When do you want to deploy it?']) },
  { n: ['Corretaje (vender mi propiedad)', 'Brokerage (sell my property)'], url: '/corretaje/',
    q: [[['¿Nos das la exclusiva? (obligatorio)', 'Will you sign an exclusive agreement? (required)'], siNo('corretaje')],
      [['¿Aceptas nuestro avalúo? (obligatorio)', 'Do you accept our appraisal? (required)'], siNo('corretaje')],
      [['¿Aceptas publicar al precio de mercado, no al precio que tú quieras?', 'Do you accept listing at market price, not your own price?'], siNo('corretaje')],
      [['¿Aceptas el costo obligatorio desde USD 500?', 'Do you accept the required fee from USD 500?'], siNo('corretaje')],
      [['¿Aceptas la comisión del 4 al 5 % más IVA?', 'Do you accept a 4–5% commission plus VAT?'], siNo('corretaje')],
      [['¿Cuándo quieres ponerla en venta?', 'When do you want to list it?'], PLAZOS]] },
]

function formulario(t, en) {
  const f = t.form, k = en ? 1 : 0
  const sel = (n, [label, ops]) => `<label>${label[k]}<select name="${n}" required><option value="" disabled selected>${f.elige}</option>${ops.map(([es, e, m]) => `<option${m ? ` data-no="${m}"` : ''}>${en ? e : es}</option>`).join('')}</select></label>`
  return `<dialog id="filtro" aria-label="${f.titulo}" data-saludo="${f.saludo}">
  <button type="button" class="cerrar" aria-label="${f.cerrar}">×</button>
  <form>
    <h2>${f.titulo}</h2><p>${f.sub}</p>
    <label>${f.nombre}<input name="nombre" required autocomplete="name"></label>
    <label>${f.para}<select name="servicio" required><option value="" disabled selected>${f.elige}</option>${SERVICIOS.map((x, i) => `<option value="${i}">${x.n[k]}</option>`).join('')}</select></label>
    ${SERVICIOS.map((x, i) => `<fieldset data-s="${i}" data-url="${x.url}" hidden disabled>${x.q.map((q, n) => sel(`p${n}`, q)).join('')}</fieldset>`).join('\n    ')}
    <button type="submit" class="boton naranja"><span>${f.enviar}</span>${I.ArrowRight}</button>
  </form>
  <div class="si" hidden><h2>${f.siTitulo}</h2><p>${f.siTexto}</p>
    <a class="boton naranja agendar" target="_blank" rel="noopener"><span>${f.agendar}</span>${I.CalendarCheck}</a>
    <a class="boton vidrio landing" aria-disabled="true"><span>${f.ver}</span>${I.ArrowRight}</a></div>
  <div class="no" hidden><h2>${f.noTitulo}</h2>${Object.entries(f.motivos).map(([m, x]) => `<p data-m="${m}" hidden>${x}</p>`).join('')}${a(REDES[0][1], 'boton naranja', `<span>${f.noBoton}</span>${I.ArrowRight}`)}</div>
</dialog>`
}

const a = (url, cls, html, extra = '') => `<a href="${url}" class="${cls}"${url.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}${extra}>${html}</a>`
const item = (url, icono, [n, s], cls = '') => a(url, `item vidrio ${cls}`, `<span class="ico">${I[icono]}</span><span class="tx"><b>${n}</b><small>${s}</small></span><span class="ir">${I.ChevronRight}</span>`)
const marca = '<span class="logo"><i><b></b></i>Byron Cujano</span>'

function pagina(idioma) {
  const t = T[idioma], ruta = idioma === 'es' ? '/' : '/en/'
  const historia = `${CRM}/byroncujano${idioma === 'en' ? '?lang=en' : ''}`
  const cabeza = (der) => `<header>${marca}${der}</header>`
  // Los cuatro cuadros 1:1: los primeros productos con foto; los huecos muestran la categoría.
  const cuadros = [['Sofa', '?c=Muebles'], ['Shirt', '?c=Ropa'], ['Sparkles', ''], ['ShoppingCart', '']].map(([icono, q], i) => {
    const p = TIENDA.productos.filter((x) => x.foto)[i]
    return p ? a('/tienda/', 'cuadro', `<img src="${p.foto}" alt="${p.nombre}"><b>${p.nombre}</b>`) : a(`/tienda/${q}`, 'cuadro vidrio', `${I[icono]}<b>${t.tienda[2][i]}</b>`)
  }).join('')

  const p1 = `${cabeza(a(t.otro[0], 'redondo vidrio', t.otro[1]))}
  <div class="heroe">
    <b class="gigante" aria-hidden="true">BYRON</b>
    <img src="/img/byron-hero.webp" alt="Byron Cujano" fetchpriority="high">
    <span class="chip">${t.chip}${I.Sparkles}</span>
  </div>
  <div class="texto">
    <h1><span>Byron</span> Cujano<span class="check">${I.BadgeCheck}</span></h1>
    <p class="frase">${t.frase}</p>
    <p class="lema">${t.lema.join('<i>/</i>')}</p>
    <div class="botones">
      <button type="button" class="boton naranja" data-filtro>${I.CalendarCheck}<span>${t.trabaja}</span>${I.ArrowRight}</button>
      ${a(historia, 'boton vidrio', `${I.User}<span>${t.historia}</span>`)}
    </div>
  </div>
  <div class="bento">
    ${a('https://www.321archlab.com', 'grande', `<span class="pastilla">${I.Sparkles}${t.destacado}</span><strong>${t.g[0]}</strong><small>${t.g[1]}</small><i>${I.ArrowRight}</i>`)}
    <div class="lista">
      ${item(`${CRM}/cargotectura`, 'Hotel', t.l[0])}
      ${item(`${CRM}/sistema`, 'Handshake', t.l[1], 'activo')}
      ${item('https://creator.byroncujano.company', 'Cpu', t.l[2])}
    </div>
  </div>
  <div class="oscura">
    <img src="/img/taller-pizarra.webp" alt="">
    <span class="tx"><small>${t.ia[0]}</small><b>${t.ia[1]}</b><em>${t.ia[2]}</em></span>
    <span class="onda" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="--d:${(i * 0.09).toFixed(2)}s;--h:${[35, 60, 90, 55, 100, 70, 40][i % 7]}%"></i>`).join('')}</span>
    <span class="play">${I.GraduationCap}</span>
  </div>
  <div class="news vidrio"><span class="ico">${I.Sparkles}</span><span class="tx"><b>${t.m[0]}</b><small>${t.m[1]}</small></span><button type="button" class="sub" data-filtro>${t.m[2]}${I.ArrowRight}</button></div>
  <section class="tienda"><h2>${t.tienda[0]}${a('/tienda/', '', `${t.tienda[1]}${I.ArrowRight}`)}</h2><div class="cuadros">${cuadros}</div><p class="legal">${a('/privacidad/', '', idioma === 'es' ? 'Privacidad' : 'Privacy (in Spanish)')}</p></section>
  <nav class="redes vidrio">${REDES.map(([i, u, n]) => a(u, '', I[i], ` aria-label="${n}"`)).join('')}<hr>${a('https://www.instagram.com/tresdosuno.inmo/', '', I.Building2, ' aria-label="Instagram @tresdosuno.inmo"')}</nav>`

  return `<!DOCTYPE html>
<html lang="${idioma}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#08090f">
<meta name="google-site-verification" content="KYsK0Q17m4CzGy5sDNNaDGvKNH6ZG-vcgqJyQpNnjuE" />
<title>${t.titulo}</title>
<meta name="description" content="${t.desc}">
<link rel="canonical" href="${SITIO}${ruta}">
<link rel="alternate" hreflang="es" href="${SITIO}/">
<link rel="alternate" hreflang="en" href="${SITIO}/en/">
<meta property="og:type" content="website">
<meta property="og:title" content="${t.titulo}">
<meta property="og:description" content="${t.desc}">
<meta property="og:url" content="${SITIO}${ruta}">
<meta property="og:image" content="${SITIO}/img/compartir.jpg">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'WebSite', '@id': `${SITIO}/#web`, url: `${SITIO}/`, name: 'Byron Cujano' },
  { '@type': 'ProfilePage', url: `${SITIO}${ruta}`, inLanguage: idioma, mainEntity: { '@id': `${SITIO}/#byron` } },
  { '@type': 'Person', '@id': `${SITIO}/#byron`, name: 'Byron Cujano', alternateName: 'soybyroncujano.ia', url: `${SITIO}/`, image: `${SITIO}/img/compartir.jpg`, description: t.desc,
    jobTitle: idioma === 'es' ? 'Empresario inmobiliario' : 'Real estate entrepreneur', address: { '@type': 'PostalAddress', addressLocality: 'Quito', addressCountry: 'EC' },
    worksFor: { '@type': 'Organization', name: '321 Soluciones Inmobiliarias', url: 'https://www.321archlab.com' }, sameAs: REDES.slice(0, 3).map((r) => r[1]) },
] })}</script>
<link rel="stylesheet" href="/hub.css">
</head>
<body>
<div class="fondo" aria-hidden="true"><i class="o1"></i><i class="o2"></i><i class="o3"></i></div>
<main><div class="lienzo">${p1}</div></main>
${formulario(t, idioma === 'en')}
<script src="/medir.js"></script>
<script src="/hub.js"></script>
</body>
</html>
`
}

for (const [idioma, ruta] of [['es', ''], ['en', 'en']]) {
  const dir = path.join(aqui, '..', 'public', ruta)
  mkdirSync(dir, { recursive: true })
  writeFileSync(path.join(dir, 'index.html'), pagina(idioma))
}
