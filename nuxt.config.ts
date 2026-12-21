import process from 'node:process'

export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxt/ui',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    '@nuxt/image',
    '@sentry/nuxt/module',
  ],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      link: [
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
      ],
      meta: [
        { name: 'theme-color', content: '#1F71B8' },
        { property: 'og:image', content: 'https://cartoguide.teritorio.xyz/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { name: 'twitter:image', content: 'https://cartoguide.teritorio.xyz/og-image.png' },
      ],
    },
  },

  site: {
    url: 'https://cartoguide.teritorio.xyz',
    name: 'CartoGuide',
    defaultLocale: 'fr',
    trailingSlash: true,
  },

  schemaOrg: false,

  sitemap: {
    autoLastmod: true,
  },

  linkChecker: {
    runOnBuild: true,
    failOnError: true,
  },

  ogImage: {
    enabled: false,
  },

  i18n: {
    baseUrl: 'https://cartoguide.teritorio.xyz',
    strategy: 'prefix_and_default',
    defaultLocale: 'fr',
    trailingSlash: true,
    langDir: 'locales',
    locales: [
      { code: 'en', name: 'English', language: 'en-US', file: 'en.ts' },
      { code: 'fr', name: 'Français', language: 'fr-FR', file: 'fr.ts' },
      { code: 'es', name: 'Español', language: 'es-ES', file: 'es.ts' },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      redirectOn: 'root',
    },
  },

  typescript: {
    strict: true,
    typeCheck: 'build',
  },

  nitro: {
    prerender: {
      routes: [
        // Root routes for default locale (prefix_and_default strategy)
        '/',
        '/features',
        '/contact',
        '/news',
        // Prefixed routes for all locales
        // Use-cases page
        '/use-cases',
        ...(['fr', 'en', 'es'].flatMap(locale => [
          `/${locale}`,
          `/${locale}/features`,
          `/${locale}/contact`,
          `/${locale}/news`,
          `/${locale}/use-cases`,
        ])),
      ],
    },
  },

  content: {
    renderer: {
      anchorLinks: false,
    },
  },

  colorMode: {
    preference: 'light',
  },

  sourcemap: {
    client: 'hidden',
  },

  runtimeConfig: {
    public: {
      sentryDsn: '',
      matomoSiteId: '',
    },
  },

  sentry: {
    sentryUrl: process.env.SENTRY_URL,
    org: process.env.SENTRY_ORG,
    project: process.env.SENTRY_PROJECT,
    authToken: process.env.SENTRY_AUTH_TOKEN,
    telemetry: false,
    sourcemaps: {
      // Delete source map files after Sentry upload so they're not published to GitHub Pages
      filesToDeleteAfterUpload: '.output/public/_nuxt/**/*.map',
    },
  },

  compatibilityDate: '2025-03-24',
  devtools: { enabled: true },
})
