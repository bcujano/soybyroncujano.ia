// Formulario filtro: cada servicio tiene sus preguntas. Si califica: 1) agenda la videollamada por WhatsApp, 2) va a la landing.
const d = document.getElementById('filtro'), form = d.querySelector('form'), si = d.querySelector('.si'), no = d.querySelector('.no')
const agendar = si.querySelector('.agendar'), landing = si.querySelector('.landing')
const grupos = [...form.querySelectorAll('fieldset')]
const elegir = () => grupos.forEach((g) => { const on = g.dataset.s === form.elements.servicio.value; g.hidden = !on; g.disabled = !on })
form.elements.servicio.addEventListener('change', elegir)
document.querySelectorAll('[data-filtro]').forEach((b) => b.addEventListener('click', () => {
  form.hidden = false; si.hidden = true; no.hidden = true
  landing.setAttribute('aria-disabled', 'true'); landing.removeAttribute('href'); elegir(); d.showModal(); window.medir?.('filtro_abierto')
}))
d.querySelector('.cerrar').addEventListener('click', () => d.close())
d.addEventListener('click', (e) => { if (e.target === d) d.close() })
// Las landings enlazan a /?servicio=N para abrir el formulario con ese servicio elegido.
const pedido = new URLSearchParams(location.search).get('servicio')
if (pedido !== null && grupos.some((g) => g.dataset.s === pedido)) {
  form.elements.servicio.value = pedido; elegir(); d.showModal(); window.medir?.('filtro_abierto')
}
form.addEventListener('submit', (e) => {
  e.preventDefault()
  const g = grupos.find((x) => !x.disabled)
  if (!g) return
  const preguntas = [...g.querySelectorAll('select')]
  const motivos = preguntas.map((s) => s.selectedOptions[0].dataset.no).filter(Boolean)
  form.hidden = true
  const servicio = form.elements.servicio.selectedOptions[0].text
  window.medir?.('filtro_resultado', { servicio, resultado: motivos.length ? motivos.join(',') : 'califica' })
  if (motivos.length) {
    const m = ['serio', 'corretaje', 'tiempo', 'monto'].find((x) => motivos.includes(x))
    no.querySelectorAll('[data-m]').forEach((p) => { p.hidden = p.dataset.m !== m })
    no.hidden = false
    return
  }
  const lineas = [d.dataset.saludo, `Nombre: ${form.elements.nombre.value}`, `Servicio: ${form.elements.servicio.selectedOptions[0].text}`,
    ...preguntas.map((s) => `${s.parentElement.firstChild.textContent} ${s.value}`)]
  agendar.href = `https://wa.me/593963987124?text=${encodeURIComponent(lineas.join('\n'))}`
  landing.dataset.url = g.dataset.url
  si.hidden = false
})
agendar.addEventListener('click', () => { landing.href = landing.dataset.url; landing.removeAttribute('aria-disabled') })
