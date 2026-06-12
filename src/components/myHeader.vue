<template>
  <div class="header-wrapper">
    <v-app-bar
      color="transparent"
      height="80"
      fixed
      flat
      class="cyber-appbar"
      :class="{ 'cyber-appbar--scrolled': scrolled }"
    >
      <v-container class="py-0 fill-height">
        <v-row align="center" justify="space-between">
          <!-- Logo -->
          <v-col cols="auto">
            <a href="/" class="text-decoration-none logo d-flex align-center font-mono">
              <span class="logo-spark">✦</span>
              <span class="logo-name">aaron</span>
              <span class="logo-accent">.ai</span>
              <span class="logo-caret"></span>
            </a>
          </v-col>

          <!-- Desktop Navigation -->
          <v-col class="hidden-sm-and-down text-right">
            <v-btn
              v-for="(item, i) in navItems"
              :key="item.to"
              text
              :to="item.to"
              exact
              class="nav-btn mx-1"
              active-class="nav-btn--active"
            >
              <span class="nav-num">0{{ i + 1 }}.</span>{{ item.label }}
            </v-btn>
          </v-col>

          <!-- Mobile Menu Icon -->
          <v-col class="hidden-md-and-up text-right" cols="auto">
            <v-app-bar-nav-icon @click="drawer = true" color="#00e5ff"></v-app-bar-nav-icon>
          </v-col>
        </v-row>
      </v-container>
      <div class="appbar-line"></div>
      <div class="scroll-progress" :style="{ width: progress + '%' }"></div>
    </v-app-bar>

    <!-- Mobile Navigation Drawer -->
    <v-navigation-drawer
      v-model="drawer"
      app
      temporary
      right
      color="#0b0f1f"
      dark
      class="cyber-drawer"
    >
      <v-list nav class="pt-4">
        <v-list-item class="mb-4">
          <span class="font-mono drawer-label">// NAVIGATION</span>
          <v-spacer></v-spacer>
          <v-btn icon @click="drawer = false">
            <v-icon color="#00e5ff">mdi-close</v-icon>
          </v-btn>
        </v-list-item>

        <v-list-item
          v-for="(item, i) in navItems"
          :key="item.to"
          :to="item.to"
          exact
          active-class="drawer-item--active"
          class="drawer-item"
        >
          <v-list-item-icon>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-icon>
          <v-list-item-title class="text-subtitle-1 font-weight-medium">
            <span class="nav-num font-mono">0{{ i + 1 }}.</span>{{ item.label }}
          </v-list-item-title>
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
      progress: 0,
      scrolled: false,
      navItems: [
        { to: '/', label: 'Home', icon: 'mdi-home' },
        { to: '/projects', label: 'Projects', icon: 'mdi-folder-multiple-image' },
        { to: '/resume', label: 'Resume', icon: 'mdi-file-document' },
        { to: '/contact', label: 'Contact', icon: 'mdi-email' },
      ],
    };
  },
  mounted() {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.onScroll);
  },
  methods: {
    onScroll() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      this.progress = max > 0 ? (window.scrollY / max) * 100 : 0;
      this.scrolled = window.scrollY > 40;
    },
  },
};
</script>

<style lang="scss" scoped>
.cyber-appbar {
  background: rgba(5, 5, 16, 0.65) !important;
  backdrop-filter: blur(16px) saturate(1.4);
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  transition: all 0.3s ease;

  &--scrolled {
    background: rgba(5, 5, 16, 0.92) !important;
    box-shadow: 0 8px 30px -12px rgba(0, 0, 0, 0.8), 0 1px 20px -8px rgba(0, 229, 255, 0.15) !important;
  }
}

/* Scroll progress indicator */
.scroll-progress {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 2px;
  width: 0;
  background: linear-gradient(90deg, #00e5ff, #b16cff, #ff2bd6);
  box-shadow: 0 0 12px rgba(0, 229, 255, 0.7);
  transition: width 0.1s linear;
  z-index: 2;
}

/* Gradient hairline under the bar */
.appbar-line {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(0, 229, 255, 0.6) 25%,
    rgba(177, 108, 255, 0.6) 75%,
    transparent
  );
}

/* Logo */
.logo {
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: 0;

  .logo-spark {
    background: linear-gradient(120deg, #00e5ff, #b16cff, #ff2bd6);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-right: 8px;
    animation: spark-twinkle 2.4s ease-in-out infinite;
  }
  .logo-name {
    color: #eaf2ff;
  }
  .logo-accent {
    background: linear-gradient(100deg, #00e5ff, #b16cff);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .logo-caret {
    display: inline-block;
    width: 9px;
    height: 1.1em;
    margin-left: 6px;
    background: #00e5ff;
    animation: caret-blink 1.1s steps(1) infinite;
  }

  &:hover .logo-spark {
    transform: rotate(90deg);
  }
}

@keyframes spark-twinkle {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
}

@keyframes caret-blink {
  50% { opacity: 0; }
}

/* Nav buttons */
.nav-btn {
  text-transform: none;
  font-weight: 500;
  font-size: 0.85rem;
  letter-spacing: 0.5px;
  color: #9aa6c8 !important;
  font-family: 'Fira Code', monospace;
  position: relative;
  overflow: visible;

  .nav-num {
    color: #00e5ff;
    margin-right: 6px;
    font-size: 0.75rem;
    opacity: 0.9;
  }

  /* sweep underline */
  &::after {
    content: '';
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 4px;
    height: 1.5px;
    background: linear-gradient(90deg, #00e5ff, #b16cff);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
  }

  &:hover {
    color: #eaf2ff !important;
    background: rgba(0, 229, 255, 0.06);

    &::after {
      transform: scaleX(1);
    }
  }
}

.nav-btn--active {
  color: #eaf2ff !important;
  background: transparent !important;

  &::before {
    opacity: 0 !important;
  }
  &::after {
    transform: scaleX(1);
  }
}

/* Drawer */
.cyber-drawer {
  border-left: 1px solid rgba(0, 229, 255, 0.2);
}

.drawer-label {
  color: #5b6585;
  font-size: 0.75rem;
  letter-spacing: 1px;
}

.drawer-item {
  .nav-num {
    color: #00e5ff;
    margin-right: 8px;
    font-size: 0.8rem;
  }
}

.drawer-item--active {
  color: #00e5ff !important;
  background: rgba(0, 229, 255, 0.07);
  border-right: 2px solid #00e5ff;
}
</style>
