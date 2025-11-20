<template>
  <div class="header-wrapper">
    <v-app-bar
      color="rgba(15, 23, 42, 0.7)"
      height="80"
      fixed
      flat
      class="glassmorphism"
    >
      <v-container class="py-0 fill-height">
        <v-row align="center" justify="space-between">
          <!-- Logo -->
          <v-col cols="auto">
            <a href="/" class="text-decoration-none d-flex align-center">
              <span class="text-h5 font-weight-bold white--text">Aaron</span>
              <span class="text-h5 font-weight-bold primary--text">Wu</span>
            </a>
          </v-col>

          <!-- Desktop Navigation -->
          <v-col class="hidden-sm-and-down text-right">
            <v-btn text to="/" class="nav-btn mx-1" active-class="primary--text">Home</v-btn>
            <v-btn text to="/projects" class="nav-btn mx-1" active-class="primary--text">Projects</v-btn>
            <v-btn text to="/resume" class="nav-btn mx-1" active-class="primary--text">Resume</v-btn>
            <v-btn text to="/contact" class="nav-btn mx-1" active-class="primary--text">Contact</v-btn>
          </v-col>

          <!-- Mobile Menu Icon -->
          <v-col class="hidden-md-and-up text-right" cols="auto">
            <v-app-bar-nav-icon @click="drawer = true" color="white"></v-app-bar-nav-icon>
          </v-col>
        </v-row>
      </v-container>
    </v-app-bar>

    <!-- Mobile Navigation Drawer -->
    <v-navigation-drawer
      v-model="drawer"
      app
      temporary
      right
      color="#1E293B"
      dark
    >
      <v-list nav class="pt-4">
        <v-list-item class="mb-4">
          <v-spacer></v-spacer>
          <v-btn icon @click="drawer = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-list-item>

        <v-list-item to="/" active-class="primary--text">
          <v-list-item-icon>
            <v-icon>mdi-home</v-icon>
          </v-list-item-icon>
          <v-list-item-title class="text-subtitle-1 font-weight-medium">Home</v-list-item-title>
        </v-list-item>

        <v-list-item to="/projects" active-class="primary--text">
          <v-list-item-icon>
            <v-icon>mdi-folder-multiple-image</v-icon>
          </v-list-item-icon>
          <v-list-item-title class="text-subtitle-1 font-weight-medium">Projects</v-list-item-title>
        </v-list-item>

        <v-list-item to="/resume" active-class="primary--text">
          <v-list-item-icon>
            <v-icon>mdi-file-document</v-icon>
          </v-list-item-icon>
          <v-list-item-title class="text-subtitle-1 font-weight-medium">Resume</v-list-item-title>
        </v-list-item>

        <v-list-item to="/contact" active-class="primary--text">
          <v-list-item-icon>
            <v-icon>mdi-email</v-icon>
          </v-list-item-icon>
          <v-list-item-title class="text-subtitle-1 font-weight-medium">Contact</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
  </div>
</template>

<script>
export default {
  data() {
    return {
      drawer: false,
    };
  },
};
</script>

<style lang="scss" scoped>
.glassmorphism {
  background: rgba(10, 25, 47, 0.85) !important;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(100, 255, 218, 0.1) !important;
  transition: all 0.3s ease;
}

.nav-btn {
  text-transform: none;
  font-weight: 500;
  font-size: 0.9rem;
  letter-spacing: 0.5px;
  color: #ccd6f6 !important;
  font-family: 'Fira Code', monospace;

  &:hover {
    color: #64ffda !important;
    background: rgba(100, 255, 218, 0.1);
  }
}

.v-btn--active {
  color: #64ffda !important;
  background: transparent !important;
  
  &::before {
    opacity: 0 !important;
  }
}
</style>

