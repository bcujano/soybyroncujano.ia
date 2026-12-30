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
    hablemos: 'Hablemos', hsub: 'Elige por dónde seguirme o escríbeme.', volver: 'Inicio', msg: (x) => `Hola Byron, quiero información de ${x}.`, form: { titulo: 'Agendemos una llamada', sub: 'Cuatro datos para saber si puedo ayudarte.', nombre: 'Tu nombre', para: '¿En qué quieres trabajar conmigo?', paraOp: ['Construir o desarrollar', 'Invertir en un proyecto', 'Sistema de IA para mi empresa', 'Mentoría'], cuanto: '¿Cuánto tienes para empezar? (USD)', cuando: '¿Cuándo quieres empezar?', elige: 'Elige una opción', enviar: 'Continuar a WhatsApp', cerrar: 'Cerrar', noTitulo: 'Todavía no es momento de una llamada', noTexto: 'Cuando tengas el presupuesto y la fecha definidos, vuelve. Mientras tanto, sígueme: comparto lo que construyo.', noBoton: 'Seguirme en Instagram', msg: ['Hola Byron, quiero agendar una llamada.', 'Nombre', 'Quiero', 'Tengo para empezar', 'Quiero empezar'] } },
  en: { titulo: 'Byron Cujano · Real estate + artificial intelligence', desc: 'Byron Cujano, real estate entrepreneur in Quito: built his own AI system and teaches how to build it.',
    otro: ['/', 'ES'], chip: 'Real estate <br>entrepreneur', frase: 'I joined real estate development with AI <em>and built my own super-intelligent system.</em>', lema: ['Real estate', 'AI', 'Training'], bio: 'I built my own AI system to sell and build. Now I teach how to build it.',
    trabaja: 'Work with me', historia: 'My story', destacado: 'My company', g: ['321 Soluciones Inmobiliarias', 'From land to keys'],
    l: [['Your Container Hotel', 'For your Airbnb'], ['321 CRM IA', 'Smart business'], ['AiUDA', 'AI for your company']],
    ia: ['Coming soon on Skool', 'iAcademy', 'Courses, books and reels'], m: ['Mentoring and consulting', 'Let us design your AI system', 'Explore'],
    fotos: 'Photos: my story', desarrollo: 'Development', servicios: 'Services', sub: 'Smart real estate business',
    dev: [['Land partner', 'Contribute your land'], ['Investor', 'Invest in projects']], ser: [['Turnkey', 'We build it all'], ['Brokerage', 'Sell or buy'], ['Management', 'We care for your property']],
    hablemos: 'Let’s talk', hsub: 'Follow me or send me a message.', volver: 'Home', msg: (x) => `Hi Byron, I want information about ${x}.`, form: { titulo: 'Let’s book a call', sub: 'Four details so I know if I can help.', nombre: 'Your name', para: 'What do you want to work on?', paraOp: ['Build or develop', 'Invest in a project', 'AI system for my company', 'Mentoring'], cuanto: 'How much do you have to start? (USD)', cuando: 'When do you want to start?', elige: 'Choose one', enviar: 'Continue to WhatsApp', cerrar: 'Close', noTitulo: 'Not the time for a call yet', noTexto: 'Come back when your budget and date are set. Meanwhile, follow what I am building.', noBoton: 'Follow me on Instagram', msg: ['Hi Byron, I would like to book a call.', 'Name', 'I want', 'I have to start', 'I want to start'] } },
}

// Filtro de la llamada: solo pasa a WhatsApp quien cumple los dos requisitos (true = califica). Ajustar aquí.
const MONTOS = [['Menos de 1.000', 'Under 1,000', false], ['1.000 a 5.000', '1,000 to 5,000', false], ['5.000 a 20.000', '5,000 to 20,000', true], ['Más de 20.000', 'Over 20,000', true]]
const PLAZOS = [['Este mes', 'This month', true], ['En 1 a 3 meses', 'In 1 to 3 months', true], ['En más de 3 meses', 'In more than 3 months', false], ['Solo estoy averiguando', 'Just looking', false]]

function formulario(t, en) {
  const f = t.form
  const sel = (n, label, ops) => `<label>${label}<select name="${n}" required><option value="" disabled selected>${f.elige}</option>${ops.map(([es, e, ok]) => `<option${ok === false ? ' data-no' : ''}>${en ? e : es}</option>`).join('')}</select></label>`
  return `<dialog id="filtro" aria-label="${f.titulo}">
  <button type="button" class="cerrar" aria-label="${f.cerrar}">×</button>
  <form data-msg='${JSON.stringify(f.msg).replace(/'/g, '&#39;')}' data-wa="593963987124">
    <h2>${f.titulo}</h2><p>${f.sub}</p>
    <label>${f.nombre}<input name="nombre" required autocomplete="name" maxlength="80"></label>
    ${sel('para', f.para, f.paraOp.map((x) => [x, x]))}
    ${sel('cuanto', f.cuanto, MONTOS)}
    ${sel('cuando', f.cuando, PLAZOS)}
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
