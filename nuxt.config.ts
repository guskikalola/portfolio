// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      title: '/home/guskikalola',
      link: [
        {
          rel: 'icon',
          type: 'image/x-icon',
          href: '/favicon.ico'
        }
      ],
      meta: [
        {
          name: 'description',
          content:
            "Guskikalola's own personal site, used as a portfolio. Discover my projects and enjoy my site."
        },
        {
          name: 'keywords',
          content: 'portfolio, personal site, software developer, engineer, job'
        },
        {
          charset: 'utf-8'
        },
        {
          name: 'robots',
          content: 'noindex, nofollow'
        }
      ],
      script: [
        {
          defer: true,
          src: 'https://umami.guskikalola.com/lib.js',
          'data-website-id': '63ad4bde-d94b-463e-8d3c-5d7784a2c902'
        },
        {
          defer: true,
          src: 'https://umami.guskikalola.com/recorder.js',
          'data-website-id': '63ad4bde-d94b-463e-8d3c-5d7784a2c902'
        }
      ]
    }
  },
  modules: ['@nuxt/ui', '@nuxtjs/i18n'],
  css: ['~/assets/css/main.css'],
  ui: {
    colorMode: false
  },
  i18n: {
    strategy: 'no_prefix',
    defaultLocale: 'en-US',
    locales: [
      {code: 'es-ES', name: 'Español', file: 'es-ES.json'},
      {code: 'en-US', name: 'English', file: 'en-US.json'}
    ],
  }
})