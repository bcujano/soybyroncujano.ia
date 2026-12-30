// Formulario filtro: solo abre WhatsApp si el presupuesto y la fecha califican (las opciones con data-no no pasan).
const d = document.getElementById('filtro'), form = d.querySelector('form'), no = d.querySelector('.no')
document.querySelectorAll('[data-filtro]').forEach((b) => b.addEventListener('click', () => { form.hidden = false; no.hidden = true; d.showModal() }))
d.querySelector('.cerrar').addEventListener('click', () => d.close())
d.addEventListener('click', (e) => { if (e.target === d) d.close() })
form.addEventListener('submit', (e) => {
  e.preventDefault()
  const { nombre, para, cuanto, cuando } = form.elements
  if (!nombre.value.trim()) { nombre.value = ''; form.reportValidity(); return }
  if (cuanto.selectedOptions[0].hasAttribute('data-no') || cuando.selectedOptions[0].hasAttribute('data-no')) { form.hidden = true; no.hidden = false; return }
  const [saludo, ...rotulos] = JSON.parse(form.dataset.msg)
  const texto = [saludo, ...[nombre, para, cuanto, cuando].map((c, i) => `${rotulos[i]}: ${c.value.trim()}${c === cuanto ? ' USD' : ''}`)].join('\n')
  location.href = `https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(texto)}`
})
