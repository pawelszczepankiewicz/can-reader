// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  css: ['~/assets/css/main.scss'],

  app: {
    head: {
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com',
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: 'anonymous',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Rajdhani:wght@300;400;500;600;700&display=swap',
        },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "~/assets/css/_mixins.scss" as *;',
        },
      },
    },
  },

  nitro: {
    firebase: {
      gen: 2,
    },
  },

  runtimeConfig: {
    public: {
      // Values come from .env (see .env.example)
      apiKey: process.env.NUXT_PUBLIC_API_KEY || '',
      authDomain: process.env.NUXT_PUBLIC_AUTH_DOMAIN || '',
      projectId: process.env.NUXT_PUBLIC_PROJECT_ID || '',
      storageBucket: process.env.NUXT_PUBLIC_STORAGE_BUCKET || '',
      messagingSenderId: process.env.NUXT_PUBLIC_MESSAGING_SENDER_ID || '',
      appId: process.env.NUXT_PUBLIC_APP_ID || '',
      measurementId: process.env.NUXT_PUBLIC_MEASUREMENT_ID || '',
    },
  },

  modules: ['@nuxt/icon'],
});
