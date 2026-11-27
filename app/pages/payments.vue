<script setup lang="ts">
useSeoMeta({ title: 'Make a payment', description: 'Pay your WFKservices invoice securely through Stripe Checkout.' })
const route = useRoute()
const reference = ref('')
const amount = ref('')
const busy = ref(false)
const error = ref('')
const cancelled = computed(() => route.query.cancelled === '1')
const money = computed(() => /^\d{1,5}(?:\.\d{1,2})?$/.test(amount.value.trim()) ? Number(amount.value).toLocaleString('en-GB', { style: 'currency', currency: 'GBP' }) : '£0.00')
async function checkout() {
  if (busy.value) return
  error.value = ''
  busy.value = true
  try {
    const result = await $fetch<{ url: string }>('/api/checkout', { method: 'POST', body: { reference: reference.value.trim(), amount: amount.value.trim() } })
    window.location.assign(result.url)
  } catch (e: any) {
    error.value = e?.data?.statusMessage || 'Unable to start checkout. Please try again.'
    busy.value = false
  }
}
</script>
<template>
  <section class="page-hero compact"><div class="shell narrow"><span class="eyebrow">SECURE ONLINE PAYMENT</span><h1>Make a <em>payment.</em></h1><p>Pay an agreed WFKservices invoice quickly and securely.</p></div></section>
  <section class="section payment-section shell">
    <div class="payment-grid"><div class="payment-intro"><span class="eyebrow">CUSTOMER PAYMENTS</span><h2>Simple.<br>Secure. Sorted.</h2><p>Have your booking or invoice reference ready, along with the exact amount agreed with WFKservices.</p><div class="payment-feature"><span>✓</span><div><strong>Hosted by Stripe</strong><p>Your card or bank details are entered directly on Stripe's secure checkout.</p></div></div><div class="payment-feature"><span>✓</span><div><strong>Pay in GBP</strong><p>Enter the amount from your invoice, including any pence.</p></div></div><div class="payment-feature"><span>✓</span><div><strong>Verified confirmation</strong><p>Return to WFKservices to see your payment status.</p></div></div></div>
    <form class="payment-form panel" @submit.prevent="checkout"><div class="form-top"><h3>Payment details</h3><span class="secure-label">▣ Secure checkout</span></div><p class="muted">Enter the details as shown on your invoice.</p><div v-if="cancelled" class="notice">Checkout cancelled. No payment was confirmed. You may try again.</div><label for="reference">Invoice or booking reference</label><input id="reference" v-model="reference" type="text" required minlength="2" maxlength="80" placeholder="e.g. WFK-001" autocomplete="off"><label for="amount">Amount due (GBP)</label><div class="money-input"><span>£</span><input id="amount" v-model="amount" type="text" required inputmode="decimal" pattern="[0-9]{1,5}(\.[0-9]{1,2})?" placeholder="0.00" autocomplete="off"></div><p class="field-note">£1.00–£10,000.00. Use the agreed amount only.</p><div class="payment-total"><span>Total to pay</span><strong>{{ money }}</strong></div><p v-if="error" class="error-message" role="alert">{{ error }}</p><button class="btn pay-button" type="submit" :disabled="busy">{{ busy ? 'Opening secure checkout…' : 'Continue to Stripe' }} <span aria-hidden="true">↗</span></button><p class="form-foot">You'll be redirected to Stripe. See our <NuxtLink to="/policies">payment policy</NuxtLink>.</p></form>
    </div>
  </section>
</template>
