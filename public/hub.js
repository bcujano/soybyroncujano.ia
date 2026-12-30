// Formulario filtro por servicio: cada uno muestra su propio «cuánto» y «cuándo»; si califica, va a la landing del servicio.
const d = document.getElementById('filtro'), form = d.querySelector('form'), no = d.querySelector('.no')
const grupos = [...form.querySelectorAll('fieldset')]
const elegir = () => grupos.forEach((g) => { const on = g.dataset.s === form.elements.servicio.value; g.hidden = !on; g.disabled = !on })
form.elements.servicio.addEventListener('change', elegir)
document.querySelectorAll('[data-filtro]').forEach((b) => b.addEventListener('click', () => { form.hidden = false; no.hidden = true; elegir(); d.showModal() }))
d.querySelector('.cerrar').addEventListener('click', () => d.close())
d.addEventListener('click', (e) => { if (e.target === d) d.close() })
form.addEventListener('submit', (e) => {
  e.preventDefault()
  const g = grupos.find((x) => !x.disabled)
  if (!g) return
  if ([...g.querySelectorAll('select')].some((s) => s.selectedOptions[0].hasAttribute('data-no'))) { form.hidden = true; no.hidden = false; return }
  location.href = g.dataset.url
})
