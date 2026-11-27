<script setup lang="ts">
useSeoMeta({ title: 'Payment confirmation', robots: 'noindex,nofollow' })
const route = useRoute()
type Receipt = { status: 'paid' | 'pending' | 'unpaid'; amount: number; currency: string; reference: string }
const receipt = ref<Receipt>()
const state = ref<'loading'|'error'|'done'>('loading')
const message = ref('')
async function verify() {
  state.value = 'loading'
  receipt.value = undefined
  const id = route.query.session_id
  if (typeof id !== 'string' || !id) { message.value = 'No checkout session was provided.'; state.value = 'error'; return }
  try {
    receipt.value = await $fetch<Receipt>('/api/payment-status', { query: { session_id: id } })
    state.value = 'done'
  } catch (e: any) { message.value = e?.data?.statusMessage || 'We could not verify your payment right now.'; state.value = 'error' }
}
onMounted(verify)
const total = computed(() => receipt.value ? (receipt.value.amount / 100).toLocaleString('en-GB', { style: 'currency', currency: receipt.value.currency.toUpperCase() }) : '')
</script>
<template>
  <section class="section success-section"><div class="shell"><div class="panel receipt">
    <template v-if="state === 'loading'"><div class="receipt-symbol">…</div><h1>Checking your payment</h1><p>We're verifying the status securely with Stripe.</p></template>
    <template v-else-if="state === 'done' && receipt?.status === 'paid'"><div class="receipt-symbol paid">✓</div><span class="eyebrow">PAYMENT CONFIRMED</span><h1>Payment successful.</h1><p>Thank you for choosing WFKservices. Your payment has been verified.</p><div class="receipt-details"><div><span>Amount paid</span><strong>{{ total }}</strong></div><div><span>Booking or invoice reference</span><strong>{{ receipt.reference }}</strong></div><div><span>Status</span><strong class="paid-text">Paid</strong></div></div><NuxtLink to="/" class="btn">Return home ↗</NuxtLink></template>
    <template v-else-if="state === 'done' && receipt?.status === 'pending'"><div class="receipt-symbol">…</div><span class="eyebrow">PAYMENT PROCESSING</span><h1>Payment processing.</h1><p>Stripe is still processing this payment. Bacs Direct Debit can take up to three business days. Don’t submit another payment while this one is pending.</p><div class="receipt-details"><div><span>Amount submitted</span><strong>{{ total }}</strong></div><div><span>Booking or invoice reference</span><strong>{{ receipt.reference }}</strong></div><div><span>Status</span><strong>Processing</strong></div></div><div class="receipt-actions"><button class="btn" @click="verify">Check again</button><NuxtLink to="/" class="text-link">Return home</NuxtLink></div></template>
    <template v-else><div class="receipt-symbol">!</div><h1>Payment not confirmed</h1><p>{{ state === 'error' ? message : 'Stripe has not confirmed a completed payment. If you were charged, do not pay again; check the status or contact WFKservices.' }}</p><div class="receipt-actions"><button class="btn" @click="verify">Check again</button><NuxtLink to="/payments" class="text-link">Back to payments</NuxtLink></div></template>
  </div></div></section>
</template>
