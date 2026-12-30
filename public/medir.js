// Estadísticas con Vercel Web Analytics (sin cookies). Se activa en Vercel → proyecto → Analytics → Enable.
// Nunca se envían nombres, direcciones ni mensajes: solo qué se tocó.
window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments) }
window.medir = (name, data) => window.va('event', { name, data })
const s = document.createElement('script'); s.defer = true; s.src = '/_vercel/insights/script.js'; document.head.append(s)
addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href]')
  if (!a) return
  const u = new URL(a.href, location.href)
  window.medir('clic', { destino: u.host === location.host ? u.pathname : u.host === 'wa.me' ? 'WhatsApp' : u.host + u.pathname })
}, true)
