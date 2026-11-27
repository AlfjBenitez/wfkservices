export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],
  tailwindcss: { cssPath: '~/assets/css/main.css' },
  devtools: { enabled: false },
  app: {
    head: {
      htmlAttrs: { lang: 'en-GB' },
      titleTemplate: '%s | WFKservices',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#163c32' },
        { name: 'description', content: 'Considered cleaning for homes, workplaces and everyday life.' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },
  routeRules: {
    '/api/**': { headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } },
    '/payment-success': { headers: { 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' } }
  }
})
