<script setup lang="ts">
useSeoMeta({ title: 'Home', description: 'Professional cleaning for homes, workplaces and properties. Explore WFKservices cleaning solutions.' })
</script>
<template>
  <section class="hero">
    <div class="shell hero-grid">
      <div class="hero-copy"><div class="eyebrow intro-label"><span></span> A cleaner space. A clearer mind.</div><h1>Clean spaces.<br><em>Better days.</em></h1><p>Professional cleaning for homes, workplaces and everything in between. Thoughtful service, a fresh finish, and one less thing on your mind.</p><div class="hero-actions"><NuxtLink to="/contact" class="btn">Discuss your clean <span aria-hidden="true">↗</span></NuxtLink><NuxtLink to="/services" class="text-link">Explore services <span aria-hidden="true">↓</span></NuxtLink></div><div class="hero-note"><span class="tiny-spark">✳</span> A brighter approach to everyday cleaning.</div></div>
      <div class="hero-visual"><img src="/images/cleaning-hero.webp" alt="Cleaner carefully wiping a bright kitchen surface" fetchpriority="high"><div class="image-tag"><span class="spark">✳</span><div><b>Fresh starts.</b><small>Every space deserves one.</small></div></div><span class="photo-label">WFK / THE CARE IN CLEANING</span></div>
    </div>
  </section>
  <div class="trust-strip"><div class="shell trust-inner"><span>✦ &nbsp; Homes &amp; workplaces</span><span>✦ &nbsp; Flexible cleaning needs</span><span>✦ &nbsp; Clear, agreed scope</span><span>✦ &nbsp; Secure online payments</span></div></div>
  <section class="section shell"><div class="section-heading"><div><span class="eyebrow">01 / WHAT WE DO</span><h2>Cleaning that fits<br><em>your everyday.</em></h2></div><p>From a regular home clean to a more detailed property reset, choose a service that suits your space.</p></div><ServiceCards /></section>
  <section class="section approach"><div class="shell two-col"><div><span class="eyebrow">02 / OUR APPROACH</span><h2>Simple from<br><em>the start.</em></h2><p>Good cleaning begins with understanding what your space needs. We keep the process clear so you know what's agreed before work begins.</p><NuxtLink to="/about" class="text-link">Our approach ↗</NuxtLink></div><ol class="steps"><li><span>01</span><div><h3>Tell us what you need</h3><p>Discuss your property, priorities and preferred timing.</p></div></li><li><span>02</span><div><h3>Agree on your clean</h3><p>Confirm the scope, availability and price for your service.</p></div></li><li><span>03</span><div><h3>Enjoy your fresh space</h3><p>Receive your cleaning service and pay securely online.</p></div></li></ol></div></section>
  <CallToAction />
</template>
