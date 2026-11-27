export default defineEventHandler(async (event) => {
  const key = process.env.STRIPE_SECRET_KEY?.trim()
  if (!key) throw createError({ statusCode: 503, statusMessage: 'Online payments are not configured yet.' })
  const id = getQuery(event).session_id
  if (typeof id !== 'string' || !/^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(id))
    throw createError({ statusCode: 400, statusMessage: 'Invalid checkout session.' })
  let session: {
    status?: string; payment_status?: string; mode?: string; amount_total?: number; currency?: string
    client_reference_id?: string; metadata?: { site?: string }
  }
  try {
    session = await $fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(id)}`, {
      headers: { Authorization: `Bearer ${key}` }, timeout: 15000, retry: 0
    })
  } catch (error: any) {
    throw createError({ statusCode: error?.response?.status === 404 ? 404 : 502, statusMessage: 'Unable to verify this Checkout session.' })
  }
  if (session.metadata?.site !== 'wfkservices' || session.mode !== 'payment' || session.currency !== 'gbp')
    throw createError({ statusCode: 404, statusMessage: 'Checkout session not found.' })
  return {
    status: session.status === 'complete' && session.payment_status === 'paid' ? 'paid' : session.status === 'expired' ? 'unpaid' : 'pending',
    amount: session.amount_total ?? 0,
    currency: session.currency,
    reference: session.client_reference_id || ''
  }
})
