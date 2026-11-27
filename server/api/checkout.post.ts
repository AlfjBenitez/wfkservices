export default defineEventHandler(async (event) => {
  const key = process.env.STRIPE_SECRET_KEY?.trim()

  if (!key) {
    throw createError({ statusCode: 503, statusMessage: 'Stripe not configured' })
  }

  const { amount, reference } = await readBody(event) ?? {}
  const origin = getRequestURL(event, {
    xForwardedHost: true,
    xForwardedProto: true
  }).origin

  if (getHeader(event, 'origin') !== origin) {
    throw createError({ statusCode: 403, statusMessage: 'Invalid origin' })
  }

  if (
    typeof amount !== 'string' ||
    !/^\d{1,5}(\.\d{1,2})?$/.test(amount) ||
    Number(amount) < 1 ||
    Number(amount) > 10000
  ) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid amount' })
  }

  if (typeof reference !== 'string' || reference.trim().length < 2 ||
      reference.length > 80) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid reference' })
  }

  try {
    const session = await $fetch<{ url: string }>(
      'https://api.stripe.com/v1/checkout/sessions',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          mode: 'payment',
          'allowed_payment_method_types[0]': 'card',
          'allowed_payment_method_types[1]': 'bacs_debit',
          'line_items[0][price_data][currency]': 'gbp',
          'line_items[0][price_data][unit_amount]':
            String(Math.round(Number(amount) * 100)),
          'line_items[0][price_data][product_data][name]':
            'WFKservices Cleaning Payment',
          'line_items[0][quantity]': '1',
          client_reference_id: reference.trim(),
          'metadata[site]': 'wfkservices',
          success_url: `${origin}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${origin}/payments?cancelled=1`
        }).toString(),
        retry: 0
      }
    )

    if (!session.url?.startsWith('https://checkout.stripe.com/')) {
      throw new Error('Invalid Stripe checkout URL')
    }

    return { url: session.url }

  } catch (error: any) {
    const message = error?.data?.error?.message || error.message
    console.error('Stripe:', String(message).replaceAll(key, '[REDACTED]'))

    throw createError({
      statusCode: 502,
      statusMessage: 'Stripe checkout failed'
    })
  }
})
