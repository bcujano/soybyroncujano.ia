#!/usr/bin/env python3
"""Genera la página «Mi historia»: byron/index.html (español) y byron/en/index.html (inglés). Edita los textos aquí y corre: python3 build.py"""
from pathlib import Path
from urllib.parse import quote

WHATSAPP = "593963970078"
SITE = "https://byroncujano.company"
INSTAGRAM = "https://www.instagram.com/soybyroncujano"
LINKEDIN = "https://www.linkedin.com/in/byroncujano"

ES = dict(
    lang="es", url="/byron/", other="/byron/en/", other_label="EN",
    title="Byron Cujano · Empresario inmobiliario con IA propia",
    desc="Empresario inmobiliario en Quito. Creé mi propio sistema de inteligencia artificial y enseño a hacerlo.",
    nav=["Trayectoria", "Qué hago", "Contacto"],
    kicker="Quito, Ecuador · Empresario inmobiliario",
    h1="Creé mi propio sistema de IA superinteligente. <em>Y enseño a hacerlo.</em>",
    lead="Analizo el predio, diseño, construyo y vendo con sistemas de inteligencia artificial que creé para mi propia operación.",
    cta1="Hablemos por WhatsApp", cta2="Ver qué hago",
    hello="Hola Byron, vi tu página y quiero conversar.",
    about_t="Quién soy",
    about="Empresario, constructor y corredor de bienes raíces. Llevo cada proyecto <em>de la idea a la venta y la entrega</em> con sistemas de inteligencia artificial que yo mismo diseñé. Así trabajo, y así lo enseño.",
    creds=[("321", "Fundador de 321 Soluciones Inmobiliarias"), ("ACBR-B 280", "Licencia profesional de corredor de bienes raíces"), ("Obra", "Maestro en Construcción Civil"), ("AiUDA", "Sistemas de IA para empresas")],
    turn="Ninguna herramienta del mercado estaba a la altura de mi operación. <em>Así que construí las mías.</em>",
    do_t="Qué puedo hacer por ti",
    cards=[
        ("propiedad-edificio", "Proyectos inmobiliarios", "¿Tienes un predio, capital para invertir o un inmueble para vender? Primero validamos normativa, factibilidad y rentabilidad. Después construimos.", "Hablar de un proyecto", "Hola Byron, quiero hablar de un proyecto inmobiliario."),
        ("reunion-cliente", "IA para tu empresa", "Con AiUDA pongo a trabajar en tu empresa sistemas que atienden, dan seguimiento y ordenan tu operación todos los días.", "Quiero IA en mi empresa", "Hola Byron, quiero sistemas de IA para mi empresa."),
        ("taller-pizarra", "Aprende a hacerlo", "En iAcademy enseño a usar y construir sistemas de inteligencia artificial aplicados a negocios reales.", "Quiero aprender", "Hola Byron, quiero aprender a construir con IA."),
        ("retrato-calle", "Charlas y alianzas", "Conferencias, entrevistas y alianzas sobre inmobiliaria, construcción e inteligencia artificial.", "Invitarme o proponer", "Hola Byron, quiero invitarte a una charla o proponerte una alianza."),
    ],
    work_t="En obra", captions=["Revisando planos en obra", "Leyendo el predio", "Le Paysage"],
    end_t="Tu próximo proyecto empieza con una conversación",
    photo="Byron Cujano",
)

EN = dict(
    lang="en", url="/byron/en/", other="/byron/", other_label="ES",
    title="Byron Cujano · Real estate entrepreneur with his own AI",
    desc="Real estate entrepreneur in Quito. I built my own artificial intelligence system and I teach how to build it.",
    nav=["Background", "What I do", "Contact"],
    kicker="Quito, Ecuador · Real estate entrepreneur",
    h1="I built my own super-intelligent AI system. <em>And I teach how to build it.</em>",
    lead="I analyze the land, design, build and sell with artificial intelligence systems I created for my own operation.",
    cta1="Message me on WhatsApp", cta2="See what I do",
    hello="Hi Byron, I saw your website and would like to talk.",
    about_t="Who I am",
    about="Entrepreneur, builder and licensed real estate broker. I take every project <em>from the idea to the sale and handover</em> with artificial intelligence systems I designed myself. That is how I work, and how I teach it.",
    creds=[("321", "Founder of 321 Soluciones Inmobiliarias"), ("ACBR-B 280", "Licensed real estate broker (Ecuador)"), ("Build", "Master craftsman in civil construction"), ("AiUDA", "AI systems for companies")],
    turn="No tool on the market was up to the level of my operation. <em>So I built my own.</em>",
    do_t="What I can do for you",
    cards=[
        ("propiedad-edificio", "Real estate projects", "Do you have land, capital to invest or a property to sell? First we validate zoning, feasibility and profitability. Then we build.", "Discuss a project", "Hi Byron, I want to discuss a real estate project."),
        ("reunion-cliente", "AI for your company", "Through AiUDA I put systems to work in your company that answer, follow up and organize your operation every day.", "I want AI in my company", "Hi Byron, I want AI systems for my company."),
        ("taller-pizarra", "Learn to build it", "At iAcademy I teach how to use and build artificial intelligence systems for real businesses.", "I want to learn", "Hi Byron, I want to learn to build with AI."),
        ("retrato-calle", "Talks and partnerships", "Conferences, interviews and partnerships on real estate, construction and artificial intelligence.", "Invite me or propose", "Hi Byron, I want to invite you to speak or propose a partnership."),
    ],
    work_t="On site", captions=["Reviewing drawings on site", "Reading the land", "Le Paysage"],
    end_t="Your next project starts with a conversation",
    photo="Byron Cujano",
)


def wa(msg):
    return f"https://wa.me/{WHATSAPP}?text={quote(msg)}"


def ancla(img):
    return ' id="sistema"' if img == "reunion-cliente" else ""


def render(t):
    creds = "".join(f"<li><b>{a}</b><span>{b}</span></li>" for a, b in t["creds"])
    cards = "".join(
        f'<article{ancla(img)}><img src="/img/{img}.webp" alt="" loading="lazy"><div><h3>{h}</h3><p>{p}</p>'
        f'<a class="link" href="{wa(m)}" target="_blank" rel="noopener">{b} →</a></div></article>'
        for img, h, p, b, m in t["cards"])
    shots = "".join(
        f'<figure><img src="/img/{img}.webp" alt="{c}" loading="lazy"><figcaption>{c}</figcaption></figure>'
        for img, c in zip(["obra-maestro-planos", "obra-losa-montanas", "paysage-acceso"], t["captions"]))
    hello = wa(t["hello"])
    return f"""<!DOCTYPE html>
<html lang="{t['lang']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t['title']}</title>
<meta name="description" content="{t['desc']}">
<link rel="canonical" href="{SITE}{t['url']}">
<link rel="alternate" hreflang="es" href="{SITE}/byron/">
<link rel="alternate" hreflang="en" href="{SITE}/byron/en/">
<meta property="og:type" content="profile">
<meta property="og:title" content="{t['title']}">
<meta property="og:description" content="{t['desc']}">
<meta property="og:url" content="{SITE}{t['url']}">
<meta property="og:image" content="{SITE}/img/compartir.jpg">
<link rel="stylesheet" href="/estilos.css">
<script type="application/ld+json">{{"@context":"https://schema.org","@type":"Person","name":"Byron Cujano","url":"{SITE}","sameAs":["{INSTAGRAM}","{LINKEDIN}"]}}</script>
</head>
<body>
<header>
<a class="brand" href="{'/en/' if t['lang'] == 'en' else '/'}">Byron Cujano</a>
<nav><a href="#about">{t['nav'][0]}</a><a href="#do">{t['nav'][1]}</a><a href="#contact">{t['nav'][2]}</a><a class="lang" href="{t['other']}">{t['other_label']}</a></nav>
</header>
<main>
<section class="hero">
<div><p class="kicker">{t['kicker']}</p><h1>{t['h1']}</h1><p class="lead">{t['lead']}</p>
<p class="actions"><a class="btn" href="{hello}" target="_blank" rel="noopener">{t['cta1']}</a><a class="btn ghost" href="#do">{t['cta2']}</a></p></div>
<img src="/img/retrato.webp" alt="{t['photo']}" fetchpriority="high">
</section>
<section id="about"><h2>{t['about_t']}</h2><p class="big">{t['about']}</p><ul class="creds">{creds}</ul></section>
<section class="turn"><p>{t['turn']}</p></section>
<section id="do"><h2>{t['do_t']}</h2><div class="cards">{cards}</div></section>
<section><h2>{t['work_t']}</h2><div class="shots">{shots}</div></section>
<section id="contact" class="end"><h2>{t['end_t']}</h2>
<p class="actions"><a class="btn" href="{hello}" target="_blank" rel="noopener">{t['cta1']}</a><a class="btn ghost" href="{LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a><a class="btn ghost" href="{INSTAGRAM}" target="_blank" rel="noopener">Instagram</a></p>
</section>
</main>
<footer>© Byron Cujano · Quito, Ecuador</footer>
</body>
</html>
"""


root = Path(__file__).parent / "public"
(root / "byron").mkdir(exist_ok=True)
(root / "byron" / "index.html").write_text(render(ES), encoding="utf-8")
(root / "byron" / "en").mkdir(exist_ok=True)
(root / "byron" / "en" / "index.html").write_text(render(EN), encoding="utf-8")
