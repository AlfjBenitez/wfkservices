<script setup lang="ts">
const menu = ref(false)
const route = useRoute()
watch(() => route.path, () => { menu.value = false })
const links = [
  ['Home', '/'], ['About us', '/about'], ['Services', '/services'], ['Contact', '/contact']
]
</script>
<template>
  <header class="site-header">
    <div class="shell nav-inner">
      <NuxtLink to="/" class="wordmark" aria-label="WFKservices home">
        <span class="logo-mark"><svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M7 12l5 17 8-12 8 12 5-17" stroke="currentColor" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 3v8M26 7h8" stroke="#d8efb9" stroke-width="1.5" stroke-linecap="round"/></svg></span>
        <span>WFK<span class="brand-light">services</span><small>PROFESSIONAL CLEANING</small></span>
      </NuxtLink>
      <button class="menu-toggle" type="button" :aria-expanded="menu" aria-controls="site-navigation" @click="menu = !menu">{{ menu ? 'Close' : 'Menu' }} <span>{{ menu ? '×' : '☰' }}</span></button>
      <nav id="site-navigation" :class="['nav-links', { open: menu }]" aria-label="Main navigation">
        <NuxtLink v-for="[label, path] in links" :key="path" :to="path">{{ label }}</NuxtLink>
        <NuxtLink to="/payments" class="btn btn-small">Make a payment <span aria-hidden="true">↗</span></NuxtLink>
      </nav>
    </div>
  </header>
</template>
