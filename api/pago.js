// Cobros de la tienda (PayPal y PayPhone), con las mismas variables que usa el CRM. Las claves van en Vercel, nunca en el repo.
// PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET, (PAYPAL_MODE=sandbox para pruebas) · PAYPHONE_TOKEN, (PAYPHONE_STORE_ID)
// El precio SIEMPRE se calcula aquí desde productos.json: lo que mande el navegador no cuenta. Precios con IVA incluido.
const catalogo = require('../public/tienda/productos.json')
const { randomBytes } = require('crypto')

const SITIO = 'https://byroncujano.company'
const hay = () => ({ paypal: !!(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET), payphone: !!process.env.PAYPHONE_TOKEN })
const paypal = () => (process.env.PAYPAL_MODE === 'sandbox' ? 'https://api-m.sandbox.paypal.com' : 'https://api-m.paypal.com')

async function tokenPaypal() {
  const cred = Buffer.from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`).toString('base64')
  const r = await fetch(`${paypal()}/v1/oauth2/token`, { method: 'POST', headers: { Authorization: `Basic ${cred}`, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=client_credentials' })
  const j = await r.json()
  if (!j.access_token) throw new Error(`PayPal auth ${r.status}`)
  return j.access_token
}

function cotizar(items) {
  if (!Array.isArray(items) || !items.length || items.length > 50) return null
  let centavos = 0
  for (const it of items) {
    const p = catalogo.productos.find((x) => x.id === it?.id)
    if (!p || !(p.precio > 0) || !Number.isInteger(it.q) || it.q < 1 || it.q > 20) return null
    centavos += Math.round(p.precio * 100) * it.q
  }
  return centavos
}

module.exports = async (req, res) => {
  if (req.method === 'GET') return res.status(200).json(hay())
  if (req.method !== 'POST') return res.status(405).json({ error: 'método' })
  const { metodo, items, orden } = req.body || {}
  try {
    if (metodo === 'paypal-capturar' && hay().paypal && /^[A-Z0-9]{10,25}$/.test(orden || '')) {
      const r = await fetch(`${paypal()}/v2/checkout/orders/${orden}/capture`, { method: 'POST', headers: { Authorization: `Bearer ${await tokenPaypal()}`, 'Content-Type': 'application/json' } })
      const j = await r.json()
      if (j.status !== 'COMPLETED' || j.purchase_units?.[0]?.payments?.captures?.[0]?.status !== 'COMPLETED') return res.status(402).json({ error: 'sin cobro' })
      return res.status(200).json({ ok: true })
    }
    const centavos = cotizar(items)
    if (!centavos || !hay()[metodo]) return res.status(400).json({ error: 'pedido no válido' })
    const referencia = 'TB' + randomBytes(7).toString('hex').slice(0, 13)
    if (metodo === 'paypal') {
      const r = await fetch(`${paypal()}/v2/checkout/orders`, {
        method: 'POST', headers: { Authorization: `Bearer ${await tokenPaypal()}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ intent: 'CAPTURE', purchase_units: [{ reference_id: referencia, description: `Tienda Byron Cujano ${referencia}`, amount: { currency_code: 'USD', value: (centavos / 100).toFixed(2) } }],
          payment_source: { paypal: { experience_context: { return_url: `${SITIO}/tienda/?paypal=ok`, cancel_url: `${SITIO}/tienda/`, user_action: 'PAY_NOW' } } } }),
      })
      const j = await r.json()
      const url = j.links?.find((l) => l.rel === 'payer-action' || l.rel === 'approve')?.href
      if (!url) throw new Error(`PayPal orden ${r.status}`)
      return res.status(200).json({ url, referencia })
    }
    const base = Math.round(centavos / 1.15)
    const r = await fetch('https://pay.payphonetodoesposible.com/api/Links', {
      method: 'POST', headers: { Authorization: `Bearer ${process.env.PAYPHONE_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: centavos, amountWithoutTax: 0, amountWithTax: base, tax: centavos - base, service: 0, tip: 0, currency: 'USD', reference: `Tienda Byron Cujano ${referencia}`, clientTransactionId: referencia, oneTime: true, expireIn: 24,
        ...(process.env.PAYPHONE_STORE_ID ? { storeId: process.env.PAYPHONE_STORE_ID } : {}) }),
    })
    const url = await r.json().catch(() => null)
    if (!r.ok || typeof url !== 'string') throw new Error(`PayPhone ${r.status}`)
    return res.status(200).json({ url, referencia })
  } catch (e) {
    console.error(e.message)
    return res.status(502).json({ error: 'no se pudo cobrar' })
  }
}
