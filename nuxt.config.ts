const apiBase = process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:4000'
const apiOrigin = (() => {
  try {
    return new URL(apiBase).origin
  } catch {
    return ''
  }
})()
// Real-time chat (Socket.IO) connects to the API over ws:// or wss://.
const apiSocketOrigin = apiOrigin.replace(/^http/, 'ws')

// Applied in every environment.
const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
}

// Production only: Vite's dev server needs eval/websockets that this CSP blocks.
// 'unsafe-inline' scripts are required for Nuxt's inline hydration payload.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  `connect-src 'self' ${apiOrigin} ${apiSocketOrigin}`.trim(),
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ')

export default defineNuxtConfig({
  compatibilityDate: '2026-11-18',
  modules: ['@nuxtjs/tailwindcss'],
  runtimeConfig: {
    public: {
      apiBase,
    },
  },
  routeRules: {
    '/**': { headers: securityHeaders },
  },
  postcss: {
    plugins: {
      'tailwindcss/nesting': false,
    },
  },
  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap',
        },
      ],
    },
  },
  tailwindcss: {
    cssPath: ['~/assets/css/tailwind.css', { injectPosition: 'first' }],
  },
  $production: {
    routeRules: {
      '/**': {
        isr: true,
        headers: {
          ...securityHeaders,
          'Content-Security-Policy': contentSecurityPolicy,
          'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
        },
      },
      '/': { isr: false, headers: { 'cache-control': 'no-store' } },
      '/marketplace': { isr: false, headers: { 'cache-control': 'no-store' } },
      '/marketplace/**': { isr: false, headers: { 'cache-control': 'no-store' } },
    },
  },
  $development: {
    //
  },
  $env: {
    staging: {
      //
    },
  },
})
