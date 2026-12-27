"""Genera public/index.html (es) y public/en/index.html. Uso: python3 build.py"""
from html import escape
from pathlib import Path
from urllib.parse import quote

SITIO = "https://byroncujano.company"
WHATSAPP = "593963970078"
INSTAGRAM = "https://www.instagram.com/soybyroncujano/"

def wa(mensaje):
    return f"https://wa.me/{WHATSAPP}?text={quote(mensaje)}"

TEXTOS = {
 "es": dict(
  ruta="/", otro="/en/", otro_txt="EN",
  titulo="Byron Cujano · Desarrollador inmobiliario experto en IA",
  desc="Desarrollo inmobiliario, construcción e inteligencia artificial desde Quito, Ecuador. Agenda una consultoría con Byron Cujano.",
  nav=("Lo que hago", "Obra", "Comprar", "Agendar"),
  rotulo="Quito, Ecuador",
  h1="Desarrollador inmobiliario experto en inteligencia artificial",
  entrada="Soy Byron Cujano. Diseño, construyo y vendo proyectos inmobiliarios, y creo los sistemas de IA que los hacen avanzar.",
  agendar="Agendar una consultoría", comprar="Ver qué puedes comprar",
  msg_agenda="Hola Byron, quiero agendar una consultoría.",
  cifras=(("$480.000","Le Paysage, proyecto terminado y entregado"),("ACBR-B 280","Licencia profesional de corredor de bienes raíces"),("Maestro","en Construcción Civil")),
  hago="Lo que hago", hago_h="Del terreno al sistema",
  pilares=(("propiedad-edificio","Desarrollo y corretaje","Estructuro proyectos residenciales y comerciales, y acompaño compras, ventas y arriendos."),
           ("obra-equipo-planos","Construcción","Planos, presupuesto y dirección de obra, con el detalle revisado en el sitio."),
           ("reunion-cliente","Sistemas de IA","Con AiUDA creo agentes y automatizaciones para que las empresas atiendan y vendan mejor.")),
  proy="Obra", proy_h="En el terreno, no solo en pantalla",
  alts=("Acceso al edificio Le Paysage","Byron revisando planos en obra","Losa en construcción frente a las montañas","Byron explicando en una pizarra durante un taller"),
  tienda="Comprar", tienda_h="Elige cómo empezar",
  productos=(("Informe de tu lote","Normativa y datos clave de un terreno en Quito."),
             ("Estudio de factibilidad","Escenarios para saber qué conviene construir."),
             ("Sistema de IA para tu empresa","Atención, seguimiento y ventas automatizadas."),
             ("Formación en IA","Talleres y cursos de iAcademy.")),
  pedir="Comprar por WhatsApp", msg_compra="Hola Byron, quiero comprar: ",
  cierre="Hablemos de tu proyecto", cierre_p="Cuéntame si es un terreno, una obra, una propiedad o tu empresa. Coordinamos día y hora por WhatsApp.",
 ),
 "en": dict(
  ruta="/en/", otro="/", otro_txt="ES",
  titulo="Byron Cujano · Real estate developer and AI expert",
  desc="Real estate development, construction and artificial intelligence from Quito, Ecuador. Book a consultation with Byron Cujano.",
  nav=("What I do", "On site", "Buy", "Book"),
  rotulo="Quito, Ecuador",
  h1="Real estate developer with deep AI expertise",
  entrada="I'm Byron Cujano. I design, build and sell real estate projects, and I create the AI systems that move them forward.",
  agendar="Book a consultation", comprar="See what you can buy",
  msg_agenda="Hi Byron, I'd like to book a consultation.",
  cifras=(("$480,000","Le Paysage, completed and delivered"),("ACBR-B 280","Licensed real estate broker (Ecuador)"),("Master","Craftsman in Civil Construction")),
  hago="What I do", hago_h="From land to system",
  pilares=(("propiedad-edificio","Development and brokerage","I structure residential and commercial projects and support sales, purchases and rentals."),
           ("obra-equipo-planos","Construction","Drawings, budgeting and site management, with every detail checked on site."),
           ("reunion-cliente","AI systems","Through AiUDA I build agents and automations that help companies serve and sell better.")),
  proy="On site", proy_h="On the ground, not just on screen",
  alts=("Entrance to the Le Paysage building","Byron reviewing drawings on site","Slab under construction facing the mountains","Byron at a whiteboard during a workshop"),
  tienda="Buy", tienda_h="Choose where to start",
  productos=(("Land plot report","Zoning rules and key data for a plot in Quito."),
             ("Feasibility study","Scenarios to decide what is worth building."),
             ("AI system for your company","Automated service, follow-up and sales."),
             ("AI training","iAcademy workshops and courses.")),
  pedir="Buy via WhatsApp", msg_compra="Hi Byron, I'd like to buy: ",
  cierre="Let's talk about your project", cierre_p="Tell me whether it's land, a build, a property or your company. We'll set a date and time on WhatsApp.",
 ),
}

def pagina(lang, t):
    e = escape
    r = "../" if lang == "en" else ""  # rutas relativas: sirven con o sin dominio propio
    otro = "../" if lang == "en" else "en/"
    agenda = wa(t["msg_agenda"])
    cifras = "".join(f"<div><b>{e(a)}</b><span>{e(b)}</span></div>" for a, b in t["cifras"])
    pilares = "".join(f'<article><figure><img src="{r}img/{i}.webp" alt="" loading="lazy"></figure><div><h3>{e(a)}</h3><p>{e(b)}</p></div></article>' for i, a, b in t["pilares"])
    fotos = ("paysage-acceso", "obra-maestro-planos", "obra-losa-montanas", "taller-pizarra")
    obras = "".join(f'<figure><img src="{r}img/{f}.webp" alt="{e(a)}" loading="lazy"></figure>' for f, a in zip(fotos, t["alts"]))
    productos = "".join(f'<li><div><h3>{e(a)}</h3><p>{e(b)}</p></div><a class="boton lima" href="{wa(t["msg_compra"] + a)}">{e(t["pedir"])}</a></li>' for a, b in t["productos"])
    n = t["nav"]
    return f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(t["titulo"])}</title>
<meta name="description" content="{e(t["desc"])}">
<link rel="canonical" href="{SITIO}{t["ruta"]}">
<link rel="alternate" hreflang="es" href="{SITIO}/">
<link rel="alternate" hreflang="en" href="{SITIO}/en/">
<meta property="og:title" content="{e(t["titulo"])}">
<meta property="og:description" content="{e(t["desc"])}">
<meta property="og:image" content="{SITIO}/img/compartir.jpg">
<meta property="og:url" content="{SITIO}{t["ruta"]}">
<link rel="stylesheet" href="{r}estilos.css">
<script type="application/ld+json">{{"@context":"https://schema.org","@type":"Person","name":"Byron Cujano","url":"{SITIO}","image":"{SITIO}/img/retrato.webp","sameAs":["{INSTAGRAM}"]}}</script>
</head>
<body>
<header class="caja"><strong>Byron Cujano</strong><nav><a href="#hago">{e(n[0])}</a><a href="#obra">{e(n[1])}</a><a href="#comprar">{e(n[2])}</a><a href="#agendar">{e(n[3])}</a><a class="idioma" href="{otro}">{t["otro_txt"]}</a></nav></header>
<main>
<div class="caja portada">
<div><p class="rotulo">{e(t["rotulo"])}</p><h1>{e(t["h1"])}</h1><p class="entrada">{e(t["entrada"])}</p>
<div class="botones"><a class="boton" href="{agenda}">{e(t["agendar"])}</a><a class="boton claro" href="#comprar">{e(t["comprar"])}</a></div></div>
<figure><img src="{r}img/retrato.webp" alt="Byron Cujano" fetchpriority="high"></figure>
</div>
<div class="caja"><div class="cifras">{cifras}</div></div>
<section id="hago"><div class="caja"><p class="rotulo">{e(t["hago"])}</p><h2>{e(t["hago_h"])}</h2><div class="tres">{pilares}</div></div></section>
<section id="obra"><div class="caja"><p class="rotulo">{e(t["proy"])}</p><h2>{e(t["proy_h"])}</h2><div class="obras">{obras}</div></div></section>
<section id="comprar" class="oscuro"><div class="caja"><p class="rotulo">{e(t["tienda"])}</p><h2>{e(t["tienda_h"])}</h2><ul class="lista">{productos}</ul></div></section>
<section id="agendar" class="agenda"><div class="caja"><h2>{e(t["cierre"])}</h2><p>{e(t["cierre_p"])}</p><a class="boton" href="{agenda}">{e(t["agendar"])}</a></div></section>
</main>
<footer><div class="caja"><span>© Byron Cujano</span><a href="{INSTAGRAM}">Instagram @soybyroncujano</a></div></footer>
</body>
</html>
"""

raiz = Path(__file__).parent / "public"
for lang, t in TEXTOS.items():
    destino = raiz / t["ruta"].strip("/")
    destino.mkdir(parents=True, exist_ok=True)
    (destino / "index.html").write_text(pagina(lang, t), encoding="utf-8")
(raiz / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {SITIO}/sitemap.xml\n")
(raiz / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + "".join(f"<url><loc>{SITIO}{t['ruta']}</loc></url>" for t in TEXTOS.values()) + "</urlset>\n")
