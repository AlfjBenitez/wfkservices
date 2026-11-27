import test from 'node:test'
import assert from 'node:assert/strict'
globalThis.defineEventHandler = fn => fn
globalThis.createError = data => Object.assign(new Error(data.statusMessage), data)
globalThis.getRequestURL = () => new URL('https://wfk.example/payments')
globalThis.getHeader = (e,k) => e.headers?.[k]
globalThis.readBody = async e => e.body
globalThis.getQuery = e => e.query
const create = (await import('../server/api/checkout.post.ts')).default
const verify = (await import('../server/api/payment-status.get.ts')).default
const event = (body, origin = 'https://wfk.example') => ({ context: {}, headers: { origin, 'content-type': 'application/json' }, body })
const queryEvent = session_id => ({ context: {}, query: { session_id } })
const sessionId = 'cs_test_0123456789abcdef'
test('missing key returns friendly 503', async () => {
  delete process.env.STRIPE_SECRET_KEY
  await assert.rejects(create(event({reference:'WFK-01',amount:'10.00'})), {statusCode:503})
  await assert.rejects(verify(queryEvent(sessionId)), {statusCode:503})
})
test('checkout validates origin and converts pounds exactly to integer pence', async () => {
  process.env.STRIPE_SECRET_KEY = 'sk_test_mock'
  globalThis.$fetch = async (url,options) => {
    assert.equal(url,'https://api.stripe.com/v1/checkout/sessions')
    assert.equal(options.headers.Authorization,'Bearer sk_test_mock')
    const params = new URLSearchParams(options.body)
    assert.equal(params.get('line_items[0][price_data][unit_amount]'),'1999')
    assert.equal(params.get('line_items[0][price_data][currency]'),'gbp')
    assert.equal(params.get('allowed_payment_method_types[0]'),'card')
    assert.equal(params.get('allowed_payment_method_types[1]'),'bacs_debit')
    assert.equal(params.get('success_url'),'https://wfk.example/payment-success?session_id={CHECKOUT_SESSION_ID}')
    return {url:'https://checkout.stripe.com/c/pay/cs_test_mock'}
  }
  await assert.rejects(create(event({reference:'WFK-01',amount:'19.99'},'https://other.example')), {statusCode:403})
  assert.equal((await create(event({reference:'WFK-01',amount:'19.99'}))).url,'https://checkout.stripe.com/c/pay/cs_test_mock')
})
test('rejects invalid payment amounts and reference', async () => {
  globalThis.$fetch = async () => { throw Error('Unexpected Stripe request') }
  for (const amount of ['0','-5','0.99','1.001','1e3','10000.01','NaN',19.99])
    await assert.rejects(create(event({reference:'WFK-01',amount})), {statusCode:400})
  await assert.rejects(create(event({reference:'',amount:'10'})), {statusCode:400})
})
test('only report success for a paid, completed WFK checkout session', async () => {
  const session = { metadata:{site:'wfkservices'}, mode:'payment', currency:'gbp', status:'complete', payment_status:'paid', amount_total:1999, client_reference_id:'WFK-01' }
  globalThis.$fetch = async () => session
  assert.deepEqual(await verify(queryEvent(sessionId)),{status:'paid',amount:1999,currency:'gbp',reference:'WFK-01'})
  session.payment_status='unpaid'
  assert.equal((await verify(queryEvent(sessionId))).status,'pending')
  session.status='expired'
  assert.equal((await verify(queryEvent(sessionId))).status,'unpaid')
  session.metadata.site='another'
  await assert.rejects(verify(queryEvent(sessionId)),{statusCode:404})
  await assert.rejects(verify(queryEvent('fake')),{statusCode:400})
})
test('does not expose Stripe errors or accept non-Stripe redirect', async () => {
  globalThis.$fetch = async () => {throw Error('private error')}
  await assert.rejects(create(event({reference:'WFK-01',amount:'10'})),{statusCode:502})
  globalThis.$fetch = async () => ({url:'https://evil.example/'})
  await assert.rejects(create(event({reference:'WFK-01',amount:'10'})),{statusCode:502})
})
