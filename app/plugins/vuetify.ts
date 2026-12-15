import { createVuetify } from 'vuetify'

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    ssr: true,
    theme: {
      defaultTheme: 'dark',
      themes: {
        dark: {
          dark: true,
          colors: {
            primary: '#00E5FF', // Electric Cyan
            secondary: '#B16CFF', // Electric Violet
            accent: '#FF2BD6', // Neon Magenta
            error: '#FF4D6D',
            info: '#38BDF8',
            success: '#34D399',
            warning: '#FBBF24',
            background: '#050510', // Void Black
            surface: '#0B0F1F', // Deep Space
          },
        },
      },
    },
  })

  nuxtApp.vueApp.use(vuetify)
})
