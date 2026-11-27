<template>
  <footer class="footer">
    <div class="shell footer-grid">
      <div>
        <NuxtLink to="/" class="footer-brand">WFK<span>services</span></NuxtLink>
        <p>Thoughtful cleaning.<br>More room for life.</p>
      </div>
      <div><h3>Explore</h3><NuxtLink to="/about">About us</NuxtLink><NuxtLink to="/services">Services</NuxtLink><NuxtLink to="/contact">Contact</NuxtLink></div>
      <div><h3>Customer care</h3><NuxtLink to="/payments">Make a payment</NuxtLink><NuxtLink to="/policies">Policies</NuxtLink></div>
      <div class="footer-note"><span class="eyebrow">A fresh perspective</span><p>For the spaces where you live, work and make memories.</p></div>
    </div>
    <div class="shell footer-bottom"><span>© {{ new Date().getFullYear() }} WFK Services Ltd.</span><span>Cleaning, considered.</span></div>
  </footer>
</template>
