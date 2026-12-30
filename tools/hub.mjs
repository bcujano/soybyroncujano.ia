// Portada de byroncujano.company: carrusel horizontal que avanza con el scroll vertical. Cada panel cabe en una pantalla.
// Textos y enlaces arriba; diseño en ../public/hub.css. Genera public/index.html y public/en/index.html.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const aqui = path.dirname(fileURLToPath(import.meta.url))
const I = JSON.parse(readFileSync(path.join(aqui, 'iconos.json')))
I.Tiktok = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 2h-3.2v13.4a2.9 2.9 0 1 1-2.1-2.8V9.3a6.1 6.1 0 1 0 5.3 6.1V8.7a7.6 7.6 0 0 0 4.4 1.4V6.9A4.4 4.4 0 0 1 16.6 2Z"/></svg>'

const SITIO = 'https://byroncujano.company', CRM = 'https://crm.321archlab.com'
const WA = (m) => `https://wa.me/593963970078?text=${encodeURIComponent(m)}`
const REDES = [
  ['Instagram', 'https://www.instagram.com/soybyroncujano.ia/', 'Instagram @soybyroncujano.ia'],
  ['Tiktok', 'https://www.tiktok.com/@soybyroncujano.ia', 'TikTok @soybyroncujano.ia'],
  ['Youtube', 'https://www.youtube.com/@inmoholic', 'YouTube @inmoholic'],
  ['Linkedin', 'https://www.linkedin.com/in/byroncujano', 'LinkedIn'],
  ['MessageCircle', WA('Hola Byron, te escribo desde tu página.'), 'WhatsApp'],
]
const T = {
  es: { titulo: 'Byron Cujano · Inmobiliario + inteligencia artificial', desc: 'Byron Cujano, empresario inmobiliario en Quito: creó su propio sistema de inteligencia artificial y enseña a armarlo.',
    otro: ['/en/', 'EN'], chip: 'Empresario<br>inmobiliario', lema: ['Inmobiliario', 'IA', 'Formación'], bio: 'Construí mi propio sistema de IA para vender y construir. Hoy enseño a armarlo.',
    trabaja: 'Trabaja conmigo', historia: 'Mi historia', destacado: 'Destacado', g: ['321 Soluciones Inmobiliarias', 'Del predio a la llave'],
    l: [['Tu Hotel Container', 'Para tu Airbnb'], ['321 INMO', 'Negocios inteligentes'], ['AiUDA', 'IA para tu empresa']],
    ia: ['Muy pronto en Skool', 'iAcademy', 'Cursos, libros y reels'], m: ['Mentoría y consultoría', 'Diseñemos tu sistema de IA', 'Conocer'],
    fotos: 'Fotos: mi historia', desarrollo: 'Desarrollo', servicios: 'Servicios', sub: 'Negocios inmobiliarios inteligentes',
    dev: [['Aportante', 'Aporta tu terreno'], ['Inversionista', 'Invierte en proyectos']], ser: [['Llave en mano', 'Construimos todo'], ['Corretaje', 'Vende o compra'], ['Administración', 'Cuidamos tu inmueble']],
    hablemos: 'Hablemos', hsub: 'Elige por dónde seguirme o escríbeme.', volver: 'Inicio', msg: (x) => `Hola Byron, quiero información de ${x}.`, agenda: 'Hola Byron, quiero agendar una reunión para contratarte.' },
  en: { titulo: 'Byron Cujano · Real estate + artificial intelligence', desc: 'Byron Cujano, real estate entrepreneur in Quito: built his own AI system and teaches how to build it.',
    otro: ['/', 'ES'], chip: 'Real estate<br>entrepreneur', lema: ['Real estate', 'AI', 'Training'], bio: 'I built my own AI system to sell and build. Now I teach how to build it.',
    trabaja: 'Work with me', historia: 'My story', destacado: 'Featured', g: ['321 Soluciones Inmobiliarias', 'From land to keys'],
    l: [['Your Container Hotel', 'For your Airbnb'], ['321 INMO', 'Smart real estate'], ['AiUDA', 'AI for your company']],
    ia: ['Coming soon on Skool', 'iAcademy', 'Courses, books and reels'], m: ['Mentoring and consulting', 'Let us design your AI system', 'Explore'],
    fotos: 'Photos: my story', desarrollo: 'Development', servicios: 'Services', sub: 'Smart real estate business',
    dev: [['Land partner', 'Contribute your land'], ['Investor', 'Invest in projects']], ser: [['Turnkey', 'We build it all'], ['Brokerage', 'Sell or buy'], ['Management', 'We care for your property']],
    hablemos: 'Let’s talk', hsub: 'Follow me or send me a message.', volver: 'Home', msg: (x) => `Hi Byron, I want information about ${x}.`, agenda: 'Hi Byron, I would like to book a meeting to hire you.' },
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
    <div class="orbita" aria-hidden="true"><i></i><i></i></div>
    <div class="marco" aria-hidden="true"><i class="g1"></i><i class="g2"></i></div>
    <div class="cara"><img src="/img/byron-hero.webp" alt="Byron Cujano" width="720" height="880" fetchpriority="high"></div>
    <div class="brillo" aria-hidden="true"></div>
    <span class="bola b1"></span><span class="bola b2"></span><span class="bola b3"></span><span class="bola b4"></span>
    <span class="chip vidrio">${t.chip}${I.Sparkles}</span>
  </div>
  <nav class="redes">${REDES.map(([i, u, n]) => a(u, '', I[i], ` aria-label="${n}"`)).join('')}<hr>${a('https://www.instagram.com/tresdosuno.inmo/', '', I.Building2, ' aria-label="Instagram @tresdosuno.inmo"')}</nav>
  <h1>Byron Cujano<span class="check">${I.BadgeCheck}</span></h1>
  <p class="lema">${t.lema.join('<i>•</i>')}</p>
  <p class="bio">${t.bio}</p>
  <div class="botones">
    ${a(WA(t.agenda), 'boton azul', `${I.CalendarCheck}<span>${t.trabaja}</span>${I.ArrowRight}`)}
    ${a(historia, 'boton vidrio', `${I.User}<span>${t.historia}</span>`)}
  </div>
  <div class="bento">
    ${a('https://www.321archlab.com', 'grande', `<span class="pastilla">${I.Sparkles}${t.destacado}</span><strong>${t.g[0]}</strong><small>${t.g[1]}</small><i>${I.ArrowRight}</i>`)}
    <div class="lista">
      ${item(`${CRM}/cargotectura`, 'Hotel', t.l[0])}
      ${item('#inmo', 'Handshake', t.l[1], 'activo')}
      ${item(`${CRM}/sistema`, 'Cpu', t.l[2])}
    </div>
  </div>
  <div class="oscura">
    <img src="/img/taller-pizarra.webp" alt="">
    <span class="tx"><small>${t.ia[0]}</small><b>${t.ia[1]}</b><em>${t.ia[2]}</em></span>
    <span class="onda" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="--d:${(i * 0.09).toFixed(2)}s;--h:${[35, 60, 90, 55, 100, 70, 40][i % 7]}%"></i>`).join('')}</span>
    <span class="play">${I.GraduationCap}</span>
  </div>
  <div class="news vidrio"><span class="ico">${I.Sparkles}</span><span class="tx"><b>${t.m[0]}</b><small>${t.m[1]}</small></span>${a('https://creator.byroncujano.company', 'sub', t.m[2] + I.ArrowRight)}</div>
  ${a(historia, 'fotos', fotos.map(([f, pos]) => `<img src="/img/${f}.webp" alt="" style="object-position:${pos}">`).join(''), ` aria-label="${t.fotos}"`)}`

  const grupo = (tit, filas) => `<h3>${tit}</h3>${filas.join('')}`
  const p2 = `${cabeza(a('#inicio', 'redondo vidrio', '‹', ` aria-label="${t.volver}"`))}
  <h2>321 INMO</h2><p class="lema">${t.sub}</p>
  ${grupo(t.desarrollo, [item(`${CRM}/aportantes`, 'Landmark', t.dev[0]), item(WA(t.msg(t.dev[1][0])), 'TrendingUp', t.dev[1])])}
  ${grupo(t.servicios, ['Key', 'Handshake', 'ClipboardList'].map((ic, i) => item(WA(t.msg(t.ser[i][0])), ic, t.ser[i])))}
  <img class="ancha" src="/img/obra-equipo-planos.webp" alt="" loading="lazy">`

  const p3 = `${cabeza(a('#inicio', 'redondo vidrio', '‹', ` aria-label="${t.volver}"`))}
  <h2>${t.hablemos}</h2><p class="lema">${t.hsub}</p>
  ${REDES.map(([i, u, n]) => item(u, i, [n.split(' ')[0], n.split(' ')[1] || (i === 'MessageCircle' ? '+593 96 397 0078' : 'byroncujano')])).join('')}
  <img class="ancha" src="/img/reunion-cliente.webp" alt="" loading="lazy">`

  const paneles = [['inicio', p1], ['inmo', p2], ['hablemos', p3]]
  return `<!DOCTYPE html>
<html lang="${idioma}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#f5f0e8">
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
<div class="pista" style="--n:${paneles.length}">
  <div class="vista">
    <div class="fondo" aria-hidden="true"><i class="o1"></i><i class="o2"></i><i class="o3"></i><i class="h1"></i><i class="h2"></i></div>
    <main class="riel">${paneles.map(([id, h]) => `<section class="panel" id="p-${id}"><div class="lienzo">${h}</div></section>`).join('\n')}</main>
    <div class="puntos">${paneles.map(([id], i) => `<a href="#${id}" aria-label="${i + 1}"></a>`).join('')}</div>
  </div>
  ${paneles.map(([id], i) => `<span class="ancla" id="${id}" style="--i:${i}"></span>`).join('')}
</div>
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
