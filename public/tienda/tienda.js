// Tienda: productos en productos.json, carrito en el navegador, cobro en /api/pago (solo si hay claves) o pedido por WhatsApp.
const $ = (s) => document.querySelector(s)
const WA = (m) => `https://wa.me/593963987124?text=${encodeURIComponent(m)}`
const plata = (n) => `$${n.toFixed(2)}`
let datos = { categorias: [], productos: [] }, carro = {}, categoria = new URLSearchParams(location.search).get('c') || ''
try { carro = JSON.parse(localStorage.getItem('carro')) || {} } catch { /* sin almacenamiento */ }

const elegidos = () => datos.productos.filter((p) => carro[p.id]).map((p) => ({ ...p, q: carro[p.id] }))
const total = () => elegidos().reduce((t, p) => t + p.precio * p.q, 0)
const nodo = (tag, props = {}, ...hijos) => { const n = Object.assign(document.createElement(tag), props); n.append(...hijos); return n }
const poner = (id, q) => { if (q > (carro[id] || 0)) window.medir?.('agregar_al_carrito', { producto: id }); if (q > 0) carro[id] = Math.min(q, 20); else delete carro[id]; try { localStorage.setItem('carro', JSON.stringify(carro)) } catch { /* igual funciona */ } pintar() }

function pintar() {
  $('#categorias').replaceChildren(...['', ...datos.categorias].map((c) => {
    const b = nodo('button', { type: 'button', textContent: c || 'Todo', onclick: () => { categoria = c; pintar() } })
    b.setAttribute('aria-pressed', c === categoria)
    return b
  }))
  const lista = datos.productos.filter((p) => !categoria || p.categoria === categoria)
  $('#productos').replaceChildren(...(lista.length ? lista.map((p) => nodo('article', {},
    nodo('img', { src: p.foto, alt: p.nombre, loading: 'lazy' }),
    nodo('div', {}, nodo('h3', { textContent: p.nombre }), nodo('span', { textContent: plata(p.precio) }),
      nodo('button', { type: 'button', textContent: 'Agregar', onclick: () => poner(p.id, (carro[p.id] || 0) + 1) }))))
    : [nodo('p', { className: 'vacio', textContent: 'Muy pronto: estamos cargando los primeros productos.' })]))
  $('#cuenta').textContent = elegidos().reduce((t, p) => t + p.q, 0)
  $('#lineas').replaceChildren(...elegidos().map((p) => nodo('li', {}, nodo('span', { textContent: `${p.q} × ${p.nombre} · ${plata(p.precio * p.q)}` }),
    nodo('button', { type: 'button', textContent: '−', ariaLabel: `Quitar ${p.nombre}`, onclick: () => poner(p.id, p.q - 1) }))))
  $('#total').textContent = elegidos().length ? `Total: ${plata(total())}` : 'Todavía no agregas nada.'
  $('#datos').hidden = !elegidos().length
  $('#banco').hidden = true
}

const pedido = (extra) => [extra, ...elegidos().map((p) => `${p.q} × ${p.nombre} (${plata(p.precio * p.q)})`), `Total: ${plata(total())}`,
  `Nombre: ${$('#datos').elements.nombre.value}`, `Entrega: ${$('#datos').elements.direccion.value}`].join('\n')

function avisar(texto, enlace) {
  const a = $('#aviso')
  a.replaceChildren(texto, ...(enlace ? [' ', nodo('a', { href: enlace[1], textContent: enlace[0], target: '_blank', rel: 'noopener' })] : []))
  a.hidden = false
}
const pago = async (cuerpo) => { const r = await fetch('/api/pago/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) }); const j = await r.json(); if (!r.ok) throw new Error(j.error); return j }

$('#abrir').onclick = () => $('#carrito').showModal()
$('.cerrar').onclick = () => $('#carrito').close()
$('#datos').onsubmit = async (e) => {
  e.preventDefault()
  const metodo = e.submitter.value
  window.medir?.('pagar', { metodo })
  if (metodo === 'whatsapp') { location.href = WA(pedido('Hola Byron, quiero hacer este pedido:')); return }
  if (metodo === 'transferencia') {
    const ref = `TB-${Date.now().toString(36).slice(-6).toUpperCase()}`
    $('#valor').textContent = plata(total())
    $('#ref').textContent = ref
    $('#comprobante').href = WA(pedido(`Hola Byron, pago por transferencia este pedido (ref. ${ref}). Adjunto el comprobante:`))
    $('#banco').hidden = false
    $('#banco').scrollIntoView({ behavior: 'smooth' })
    return
  }
  e.submitter.disabled = true
  try {
    const j = await pago({ metodo, items: elegidos().map((p) => ({ id: p.id, q: p.q })) })
    try { localStorage.setItem('pedido', pedido(`Hola Byron, pagué este pedido (ref. ${j.referencia}):`)) } catch { /* sin resumen */ }
    location.href = j.url
  } catch {
    $('#carrito').close()
    avisar('No se pudo abrir el pago.', ['Pide por WhatsApp', WA(pedido('Hola Byron, quiero hacer este pedido:'))])
  }
  e.submitter.disabled = false
}

async function iniciar() {
  datos = await (await fetch('/tienda/productos.json', { cache: 'no-cache' })).json()
  pintar()
  try {
    const metodos = await (await fetch('/api/pago/')).json()
    for (const m of ['paypal', 'payphone']) $(`#datos [value=${m}]`).hidden = !metodos[m]
  } catch { /* sin pasarelas: queda WhatsApp */ }
  const q = new URLSearchParams(location.search)
  if (q.get('paypal') === 'ok' && q.get('token')) {
    let resumen = 'Hola Byron, pagué un pedido en tu tienda.'
    try { resumen = localStorage.getItem('pedido') || resumen } catch { /* sin resumen */ }
    try {
      await pago({ metodo: 'paypal-capturar', orden: q.get('token') })
      carro = {}; try { localStorage.removeItem('carro') } catch { /* nada */ }
      pintar(); avisar('Pago recibido. Envía tu pedido para coordinar la entrega:', ['Enviar por WhatsApp', WA(resumen)])
    } catch { avisar('No pudimos confirmar el pago.', ['Escríbenos', WA(resumen)]) }
    history.replaceState(null, '', '/tienda/')
  }
}
iniciar()
