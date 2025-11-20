<template>
  <v-app id="app">
    <router-view></router-view>
  </v-app>
</template>

<script>

export default {
  name: 'App',
  data() {
    return {
      show: false
    }
  },
  mounted () {
    window.addEventListener('scroll', () => {
      let scrollt = document.documentElement.scrollTop + document.body.scrollTop
      if (scrollt > 200) {
        this.show = true
      }
      if (scrollt === 0) {
        this.show = false
      }
    })
  },
  metaInfo: {
    title: "Home",
    titleTemplate: "AaronWu space",
    meta: [
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "description", content: "Aaronwu's Portfolio" },
      { charset: "utf-8" },
      { property: "og:title", content: "AaronWu space" },
      { property: "og:site_name", content: "AaronWu space" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://yunlunwu.portfolio" },
      {
        property: "og:image",
        content: ""
      },
      { property: "og:description", content: "yunlunwu's portfolio" }
    ]
  },
}
</script>
<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;500;600&family=Inter:wght@300;400;500;600;700&display=swap');

html,
body {
  padding: 0;
  margin: 0;
  width: 100%;
  height: 100%;
  position: relative;
  background-color: #0F172A; /* Slate 900 */
  color: #F8FAFC; /* Slate 50 */
  font-family: 'Inter', sans-serif;
}

#app {
  background-color: #0F172A;
  font-family: 'Inter', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Global scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #0F172A;
}
::-webkit-scrollbar-thumb {
  background: #334155;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #475569;
}
</style>
