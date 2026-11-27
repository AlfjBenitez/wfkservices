<script setup lang="ts">
const services = useServices()
useSeoMeta({ title: 'Services', description: 'Explore domestic, commercial, deep and end-of-tenancy cleaning services.' })
</script>
<template>
  <section class="page-hero"><div class="shell narrow"><span class="eyebrow">OUR CLEANING SERVICES</span><h1>A fresh start for<br><em>every kind of space.</em></h1><p>Explore our cleaning options. Every service starts with a discussion about your requirements and an agreed quotation.</p></div></section>
  <section class="section shell"><div class="detail-grid"><article v-for="service in services" :key="service.title" class="detail-card"><div class="service-icon"><ServiceIcon :name="service.icon" /></div><span class="eyebrow">{{ service.tag }}</span><h2>{{ service.title }}</h2><p>{{ service.desc }}</p><ul class="check-list"><li v-for="detail in service.details" :key="detail">{{ detail }}</li></ul><NuxtLink to="/contact" class="text-link">Discuss your requirements ↗</NuxtLink></article></div></section><CallToAction />
</template>
