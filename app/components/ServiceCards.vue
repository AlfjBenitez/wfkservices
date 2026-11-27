<script setup lang="ts">
const services = useServices()
</script>
<template>
  <div class="service-grid">
    <article v-for="service in services" :key="service.title" class="service-card">
      <div class="service-icon"><ServiceIcon :name="service.icon" /></div>
      <span class="eyebrow">{{ service.tag }}</span>
      <h3>{{ service.title }}</h3>
      <p>{{ service.desc }}</p>
      <NuxtLink to="/services" class="text-link">Explore service <span aria-hidden="true">↗</span></NuxtLink>
    </article>
  </div>
</template>
