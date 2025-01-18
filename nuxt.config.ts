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
      apiKey: 'AIzaSyCKVeXNzf9XtcjgdCLiH-tQ0_aTsgTQi-E',
      authDomain: 'can-dbc-decoder.firebaseapp.com',
      projectId: 'can-dbc-decoder',
      storageBucket: 'can-dbc-decoder.firebasestorage.app',
      messagingSenderId: '174424656882',
      appId: '1:174424656882:web:adb2a885ddde1978ee796b',
      measurementId: 'G-RGX1WM5FSK',
    },
  },

  modules: ['@nuxt/icon'],
});
