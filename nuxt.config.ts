// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/seo',
    'nuxt-security'
  ],

  site: {
    url: 'https://amai.design',
    name: 'AMAI',
    description: 'AMAI is an AI animation studio by Adsomenoise. Animation. Motion. Studio.',
    defaultLocale: 'en',
    indexable: true
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#000000' },
        { name: 'format-detection', content: 'telephone=no' }
      ],
      link: [
        { rel: 'stylesheet', href: 'https://use.typekit.net/jsq7skm.css' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'canonical', href: 'https://amai.design/' }
      ]
    }
  },

  security: {
    strict: false,
    headers: {
      contentSecurityPolicy: {
        'default-src': ["'self'"],
        'script-src': ["'self'", "'unsafe-inline'", "'nonce-{{nonce}}'"],
        'style-src': ["'self'", "'unsafe-inline'", 'https://use.typekit.net', 'https://p.typekit.net'],
        'font-src': ["'self'", 'https://use.typekit.net', 'https://p.typekit.net', 'data:'],
        'img-src': ["'self'", 'data:', 'https:'],
        'media-src': ["'self'", 'blob:'],
        'connect-src': ["'self'", 'https://performance.typekit.net', 'https://p.typekit.net'],
        'frame-ancestors': ["'none'"],
        'base-uri': ["'self'"],
        'form-action': ["'self'"],
        'object-src': ["'none'"],
        'upgrade-insecure-requests': true
      },
      strictTransportSecurity: {
        maxAge: 31536000,
        includeSubdomains: true,
        preload: true
      },
      xContentTypeOptions: 'nosniff',
      xFrameOptions: 'DENY',
      referrerPolicy: 'strict-origin-when-cross-origin',
      permissionsPolicy: {
        camera: [],
        microphone: [],
        geolocation: [],
        'interest-cohort': []
      },
      crossOriginOpenerPolicy: 'same-origin',
      crossOriginResourcePolicy: 'same-origin',
      crossOriginEmbedderPolicy: 'unsafe-none',
      xXSSProtection: '0',
      xPermittedCrossDomainPolicies: 'none',
      xDNSPrefetchControl: 'off'
    },
    rateLimiter: false,
    requestSizeLimiter: false,
    xssValidator: false,
    corsHandler: false
  },

  robots: {
    sitemap: 'https://amai.design/sitemap.xml',
    groups: [
      { userAgent: ['*'], allow: ['/'] },
      { userAgent: ['GPTBot'], allow: ['/'] },
      { userAgent: ['ClaudeBot'], allow: ['/'] },
      { userAgent: ['Claude-Web'], allow: ['/'] },
      { userAgent: ['anthropic-ai'], allow: ['/'] },
      { userAgent: ['PerplexityBot'], allow: ['/'] },
      { userAgent: ['Perplexity-User'], allow: ['/'] },
      { userAgent: ['Google-Extended'], allow: ['/'] },
      { userAgent: ['OAI-SearchBot'], allow: ['/'] },
      { userAgent: ['ChatGPT-User'], allow: ['/'] },
      { userAgent: ['Applebot-Extended'], allow: ['/'] },
      { userAgent: ['Bingbot'], allow: ['/'] },
      { userAgent: ['CCBot'], allow: ['/'] }
    ]
  },

  sitemap: {
    sources: ['/api/__sitemap__/urls'],
    autoLastmod: true
  },

  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'AMAI',
      alternateName: 'AMAI Studio',
      url: 'https://amai.design',
      logo: 'https://amai.design/og.jpg',
      description: 'AI animation studio by Adsomenoise. Animation. Motion. Studio.',
      sameAs: []
    }
  },

  ogImage: {
    enabled: false
  }
})
