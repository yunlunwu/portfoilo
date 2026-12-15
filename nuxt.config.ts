import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },

  app: {
    head: {
      // Same <head> as the old Vue CLI public/index.html
      htmlAttrs: { lang: 'en' },
      title: 'aaronwu-portfolio',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width,initial-scale=1.0' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900' },
      ],
    },
    // Same fade/blur page transition the old layout used
    pageTransition: { name: 'fade-transform', mode: 'out-in' },
    // Old router kept every page alive (meta.keepAlive)
    keepalive: true,
  },

  css: ['vuetify/styles', '@mdi/font/css/materialdesignicons.css'],

  build: {
    transpile: ['vuetify'],
  },

  routeRules: {
    // Old router redirected / to /home
    '/': { redirect: '/home' },
    '/home': { prerender: true },
    '/projects': { prerender: true },
    '/resume': { prerender: true },
    '/contact': { prerender: true },
  },

  modules: [
    (_options, nuxt) => {
      nuxt.hooks.hook('vite:extendConfig', (config) => {
        config.plugins = config.plugins || []
        config.plugins.push(vuetify({ autoImport: true }))
      })
    },
  ],

  vite: {
    vue: {
      template: { transformAssetUrls },
    },
  },
})
