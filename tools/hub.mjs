// Portada de byroncujano.company: carrusel horizontal que avanza con el scroll vertical. Cada panel cabe en una pantalla.
// Textos y enlaces arriba; diseño en ../public/hub.css. Genera public/index.html y public/en/index.html.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const aqui = path.dirname(fileURLToPath(import.meta.url))
const I = JSON.parse(readFileSync(path.join(aqui, 'iconos.json')))
I.Tiktok = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 2h-3.2v13.4a2.9 2.9 0 1 1-2.1-2.8V9.3a6.1 6.1 0 1 0 5.3 6.1V8.7a7.6 7.6 0 0 0 4.4 1.4V6.9A4.4 4.4 0 0 1 16.6 2Z"/></svg>'

const SITIO = 'https://byroncujano.company', CRM = 'https://crm.321archlab.com'
const WA = (m) => `https://wa.me/593963987124?text=${encodeURIComponent(m)}`
const REDES = [
  ['Instagram', 'https://www.instagram.com/soybyroncujano.ia/', 'Instagram @soybyroncujano.ia'],
  ['Tiktok', 'https://www.tiktok.com/@soybyroncujano.ia', 'TikTok @soybyroncujano.ia'],
  ['Youtube', 'https://www.youtube.com/@inmoholic', 'YouTube @inmoholic'],
  ['MessageCircle', WA('Hola Byron, te escribo desde tu página.'), 'WhatsApp'],
]
const T = {
  es: { titulo: 'Byron Cujano · Inmobiliario + inteligencia artificial', desc: 'Byron Cujano, empresario inmobiliario en Quito: creó su propio sistema de inteligencia artificial y enseña a armarlo.',
    otro: ['/en/', 'EN'], chip: 'Empresario <br>inmobiliario', frase: 'Junté el desarrollo inmobiliario con la IA <em>y creé mi propio sistema superinteligente.</em>', lema: ['Inmobiliario', 'IA', 'Formación'], bio: 'Construí mi propio sistema de IA para vender y construir. Hoy enseño a armarlo.',
    trabaja: 'Trabaja conmigo', historia: 'Mi historia', destacado: 'Mi empresa', g: ['321 Soluciones Inmobiliarias', 'Del predio a la llave'],
    l: [['Tu Hotel Container', 'Para tu Airbnb'], ['321 CRM IA', 'Negocios inteligentes'], ['AiUDA', 'IA para tu empresa']],
    ia: ['Muy pronto en Skool', 'iAcademy', 'Cursos, libros y reels'], m: ['Mentoría y consultoría', 'Diseñemos tu sistema de IA', 'Conocer'],
    fotos: 'Fotos: mi historia', desarrollo: 'Desarrollo', servicios: 'Servicios', sub: 'Negocios inmobiliarios inteligentes',
    dev: [['Aportante', 'Aporta tu terreno'], ['Inversionista', 'Invierte en proyectos']], ser: [['Llave en mano', 'Construimos todo'], ['Corretaje', 'Vende o compra'], ['Administración', 'Cuidamos tu inmueble']],
    hablemos: 'Hablemos', hsub: 'Elige por dónde seguirme o escríbeme.', volver: 'Inicio', msg: (x) => `Hola Byron, quiero información de ${x}.`, form: { titulo: 'Trabajemos juntos', sub: 'Elige el servicio y responde dos preguntas.', para: '¿Qué necesitas?', elige: 'Elige una opción', enviar: 'Continuar', cerrar: 'Cerrar', noTitulo: 'Todavía no es el momento', noTexto: 'Cuando tengas el presupuesto y la fecha definidos, vuelve. Mientras tanto, sígueme: comparto lo que construyo.', noBoton: 'Seguirme en Instagram' } },
  en: { titulo: 'Byron Cujano · Real estate + artificial intelligence', desc: 'Byron Cujano, real estate entrepreneur in Quito: built his own AI system and teaches how to build it.',
    otro: ['/', 'ES'], chip: 'Real estate <br>entrepreneur', frase: 'I joined real estate development with AI <em>and built my own super-intelligent system.</em>', lema: ['Real estate', 'AI', 'Training'], bio: 'I built my own AI system to sell and build. Now I teach how to build it.',
    trabaja: 'Work with me', historia: 'My story', destacado: 'My company', g: ['321 Soluciones Inmobiliarias', 'From land to keys'],
    l: [['Your Container Hotel', 'For your Airbnb'], ['321 CRM IA', 'Smart business'], ['AiUDA', 'AI for your company']],
    ia: ['Coming soon on Skool', 'iAcademy', 'Courses, books and reels'], m: ['Mentoring and consulting', 'Let us design your AI system', 'Explore'],
    fotos: 'Photos: my story', desarrollo: 'Development', servicios: 'Services', sub: 'Smart real estate business',
    dev: [['Land partner', 'Contribute your land'], ['Investor', 'Invest in projects']], ser: [['Turnkey', 'We build it all'], ['Brokerage', 'Sell or buy'], ['Management', 'We care for your property']],
    hablemos: 'Let’s talk', hsub: 'Follow me or send me a message.', volver: 'Home', msg: (x) => `Hi Byron, I want information about ${x}.`, form: { titulo: 'Let’s work together', sub: 'Pick a service and answer two questions.', para: 'What do you need?', elige: 'Choose one', enviar: 'Continue', cerrar: 'Close', noTitulo: 'Not the right time yet', noTexto: 'Come back when your budget and date are set. Meanwhile, follow what I am building.', noBoton: 'Follow me on Instagram' } },
}

// Filtro por servicio. Cada opción: [español, inglés, califica]. Solo quien califica en cuánto Y cuándo pasa a la landing del servicio.
const no = false
const PLAZOS = [['Este mes', 'This month'], ['En 1 a 2 meses', 'In 1 to 2 months'], ['En 3 a 6 meses', 'In 3 to 6 months', no], ['Solo estoy averiguando', 'Just looking', no]]
const OBRA = [['Menos de 15.000', 'Under 15,000', no], ['15.000 a 50.000', '15,000 to 50,000'], ['50.000 a 150.000', '50,000 to 150,000'], ['Más de 150.000', 'Over 150,000']]
const SERVICIOS = [
  { n: ['Desarrollo inmobiliario desde 0', 'Real estate development from scratch'], url: 'https://www.321archlab.com',
    cuanto: ['¿Con cuánto cuentas para arrancar? (USD)', 'How much can you start with? (USD)'], montos: OBRA,
    cuando: ['¿Cuándo quieres arrancar el proyecto?', 'When do you want to start the project?'], plazos: PLAZOS },
  { n: ['Aportar mi terreno', 'Contribute my land'], url: `${CRM}/aportantes`,
    cuanto: ['¿Cuánto vale tu terreno? (USD)', 'What is your land worth? (USD)'],
    montos: [['Menos de 15.000', 'Under 15,000', no], ['15.000 a 80.000', '15,000 to 80,000'], ['80.000 a 200.000', '80,000 to 200,000'], ['Más de 200.000', 'Over 200,000']],
    cuando: ['¿Cuándo podrías aportarlo?', 'When could you contribute it?'],
    plazos: [['Ya, tiene escrituras', 'Now, the title is ready'], ['En 1 a 2 meses', 'In 1 to 2 months'], ['En 3 a 6 meses', 'In 3 to 6 months', no], ['Tiene temas legales pendientes', 'It has pending legal issues', no]] },
  { n: ['Invertir en un proyecto', 'Invest in a project'], url: 'https://www.321archlab.com',
    cuanto: ['¿Cuánto quieres invertir? (USD)', 'How much do you want to invest? (USD)'],
    montos: [['Menos de 15.000', 'Under 15,000', no], ['15.000 a 50.000', '15,000 to 50,000'], ['50.000 a 100.000', '50,000 to 100,000'], ['Más de 100.000', 'Over 100,000']],
    cuando: ['¿Cuándo quieres invertir?', 'When do you want to invest?'], plazos: PLAZOS },
  { n: ['Construcción llave en mano', 'Turnkey construction'], url: 'https://www.321archlab.com',
    cuanto: ['¿Qué presupuesto tienes para la obra? (USD)', 'What is your construction budget? (USD)'], montos: OBRA,
    cuando: ['¿Cuándo quieres iniciar la obra?', 'When do you want to break ground?'], plazos: PLAZOS },
  { n: ['Sistema IA para mi empresa', 'AI system for my company'], url: `${CRM}/sistema`,
    cuanto: ['¿Cuánto puedes invertir en el sistema? (USD)', 'How much can you invest in the system? (USD)'],
    montos: [['Menos de 1.000', 'Under 1,000', no], ['1.000 a 3.000', '1,000 to 3,000'], ['3.000 a 10.000', '3,000 to 10,000'], ['Más de 10.000', 'Over 10,000']],
    cuando: ['¿Cuándo quieres implementarlo?', 'When do you want to deploy it?'], plazos: PLAZOS },
]

function formulario(t, en) {
  const f = t.form, k = en ? 1 : 0
  const sel = (n, label, ops) => `<label>${label}<select name="${n}" required><option value="" disabled selected>${f.elige}</option>${ops.map(([es, e, ok]) => `<option${ok === false ? ' data-no' : ''}>${en ? e : es}</option>`).join('')}</select></label>`
  return `<dialog id="filtro" aria-label="${f.titulo}">
  <button type="button" class="cerrar" aria-label="${f.cerrar}">×</button>
  <form>
    <h2>${f.titulo}</h2><p>${f.sub}</p>
    <label>${f.para}<select name="servicio" required><option value="" disabled selected>${f.elige}</option>${SERVICIOS.map((x, i) => `<option value="${i}">${x.n[k]}</option>`).join('')}</select></label>
    ${SERVICIOS.map((x, i) => `<fieldset data-s="${i}" data-url="${x.url}" hidden disabled>${sel('cuanto', x.cuanto[k], x.montos)}${sel('cuando', x.cuando[k], x.plazos)}</fieldset>`).join('\n    ')}
    <button type="submit" class="boton naranja"><span>${f.enviar}</span>${I.ArrowRight}</button>
  </form>
  <div class="no" hidden><h2>${f.noTitulo}</h2><p>${f.noTexto}</p>${a(REDES[0][1], 'boton naranja', `<span>${f.noBoton}</span>${I.ArrowRight}`)}</div>
</dialog>`
}

const a = (url, cls, html, extra = '') => `<a href="${url}" class="${cls}"${url.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}${extra}>${html}</a>`
const item = (url, icono, [n, s], cls = '') => a(url, `item vidrio ${cls}`, `<span class="ico">${I[icono]}</span><span class="tx"><b>${n}</b><small>${s}</small></span><span class="ir">${I.ChevronRight}</span>`)
const marca = '<span class="logo"><i><b></b></i>Byron Cujano</span>'

function pagina(idioma) {
  const t = T[idioma], ruta = idioma === 'es' ? '/' : '/en/'
  const historia = `${CRM}/byroncujano${idioma === 'en' ? '?lang=en' : ''}`
  const cabeza = (der) => `<header>${marca}${der}</header>`
  const fotos = [['retrato-silla', '50% 20%'], ['taller-pizarra', '50% 25%'], ['speaker-escenario', '50% 20%'], ['obra-losa-terminada', '50% 40%']]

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
  ${a(historia, 'fotos', fotos.map(([f, pos]) => `<img src="/img/${f}.webp" alt="" style="object-position:${pos}">`).join(''), ` aria-label="${t.fotos}"`)}
  <nav class="redes vidrio">${REDES.map(([i, u, n]) => a(u, '', I[i], ` aria-label="${n}"`)).join('')}<hr>${a('https://www.instagram.com/tresdosuno.inmo/', '', I.Building2, ' aria-label="Instagram @tresdosuno.inmo"')}</nav>`

  return `<!DOCTYPE html>
<html lang="${idioma}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#08090f">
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
<link rel="stylesheet" href="/hub.css">
</head>
<body>
<div class="fondo" aria-hidden="true"><i class="o1"></i><i class="o2"></i><i class="o3"></i></div>
<main><div class="lienzo">${p1}</div></main>
${formulario(t, idioma === 'en')}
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
