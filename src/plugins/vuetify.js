import Vue from 'vue'
import '@mdi/font/css/materialdesignicons.css'
import Vuetify from 'vuetify/lib/framework'

Vue.use(Vuetify);


export default new Vuetify({
  theme: {
    dark: true,
    themes: {
      dark: {
        primary: '#64ffda', // Neon Teal
        secondary: '#bd34fe', // Neon Purple
        accent: '#F472B6', // Pink 400
        error: '#EF4444',
        info: '#2196F3',
        success: '#4CAF50',
        warning: '#FB8C00',
        background: '#0a192f', // Dark Navy
        surface: '#112240', // Light Navy
      },
    },
  },
});
