// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    baseURL: '/muhammad-ans-portfolio/',
    // The site is a static SPA, so title and social tags must live in the HTML shell
    // for link previews (LinkedIn, WhatsApp) to see them.
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Muhammad Ans, Full-Stack Developer (Laravel, Nuxt, Vue 3, React)',
      meta: [
        { name: 'description', content: 'Full-stack developer with 12 years of experience building Laravel back-ends, Nuxt and Vue 3 front-ends, and production AI features. Live products, experience and CV.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Muhammad Ans, Full-Stack Developer' },
        { property: 'og:description', content: '12 years building Laravel and Vue products, and keeping them running in production.' },
        { property: 'og:url', content: 'https://ans1.github.io/muhammad-ans-portfolio/' },
        { property: 'og:image', content: 'https://ans1.github.io/muhammad-ans-portfolio/images/projects/safareva/01-umrah-listing.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ]
    }
  },
  modules: ['@nuxt/ui', 'nuxt-swiper'],
  css: ['~/assets/css/main.css'],
  // Bundle the icons we use so they don't depend on the Iconify API at runtime.
  icon: {
    clientBundle: { scan: true }
  },
  fonts: {
    families: [{ name: 'Schibsted Grotesk', provider: 'google', weights: [400, 600, 700] }]
  },
  swiper: {
    modules: ['navigation', 'pagination', 'a11y']
  },
  vite: {
    resolve: {
      dedupe: ['swiper']
    },
    optimizeDeps: {
      include: ['swiper/element/bundle', 'swiper/element']
    },
    plugins: [
      (await import('@tailwindcss/vite')).default()
    ]
  },
  ssr: false
})
