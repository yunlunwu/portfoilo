import Vue from 'vue'
import '@mdi/font/css/materialdesignicons.css'
import Vuetify from 'vuetify/lib/framework'

Vue.use(Vuetify);


export default new Vuetify({
  theme: {
    dark: true,
    themes: {
      dark: {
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
});
