<template>
  <v-app id="app">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </v-app>
</template>

<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;500;600&family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

/* ============================================
   Design Tokens — Cyber HUD theme
   ============================================ */
:root {
  --void: #050510;
  --deep-space: #0b0f1f;
  --panel: rgba(13, 18, 38, 0.6);
  --panel-strong: rgba(13, 18, 38, 0.85);

  --neon-cyan: #00e5ff;
  --neon-violet: #b16cff;
  --neon-magenta: #ff2bd6;

  --text-hi: #eaf2ff;
  --text-mid: #9aa6c8;
  --text-low: #5b6585;

  --line: rgba(140, 160, 220, 0.14);
  --line-neon: rgba(0, 229, 255, 0.35);

  --font-display: 'Space Grotesk', 'Inter', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'Fira Code', 'Courier New', monospace;
}

html,
body {
  padding: 0;
  margin: 0;
  width: 100%;
  height: 100%;
  position: relative;
  background-color: var(--void);
  color: var(--text-hi);
  font-family: var(--font-body);
}

#app {
  background-color: var(--void);
  font-family: var(--font-body);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

h1, h2, h3, h4,
.text-h1, .text-h2, .text-h3, .text-h4, .text-h5 {
  font-family: var(--font-display) !important;
  letter-spacing: -0.02em !important;
}

/* Vuetify 2 set Roboto and its own letter-spacing on its typography classes
   through `.v-application .text-*` rules, which outranked the rule above.
   Vuetify 3 no longer does, so these lines keep the site looking exactly as it
   did before the upgrade. Delete this block to let the display/body fonts above
   apply to those classes too. */
.v-application {
  .text-h1, .text-h2, .text-h3, .text-h4, .text-h5, .text-h6,
  .text-subtitle-1, .text-subtitle-2, .text-body-1, .text-body-2,
  .text-caption, .text-overline,
  .text-md-h1, .text-md-h6 {
    font-family: 'Roboto', sans-serif !important;
  }
  .text-h1 { letter-spacing: -0.015625em !important; }
  .text-h2 { letter-spacing: -0.0083333333em !important; }
  .text-h3 { letter-spacing: normal !important; }
  .text-h4 { letter-spacing: 0.0073529412em !important; }
  .text-h5 { letter-spacing: normal !important; }
  .text-h6 { letter-spacing: 0.0125em !important; }
  @media (min-width: 960px) {
    .text-md-h1 { letter-spacing: -0.015625em !important; }
    .text-md-h6 { letter-spacing: 0.0125em !important; }
  }
}

/* Neon text selection */
::selection {
  background: rgba(0, 229, 255, 0.25);
  color: #ffffff;
}

/* Global scrollbar styling */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: var(--void);
}
::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, var(--neon-cyan), var(--neon-violet));
  border-radius: 3px;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--neon-cyan);
}

/* ============================================
   Shared utility classes (used across pages)
   ============================================ */
.font-mono {
  font-family: var(--font-mono) !important;
}

/* Holographic gradient text */
.holo-text {
  background: linear-gradient(100deg, #ffffff 0%, var(--neon-cyan) 30%, var(--neon-violet) 55%, var(--neon-magenta) 75%, #ffffff 100%);
  background-size: 250% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: holo-shift 7s linear infinite;
}

@keyframes holo-shift {
  to { background-position: 250% center; }
}

/* Scroll reveal — driven by the v-reveal directive */
.reveal {
  opacity: 0;
  transform: translateY(36px);
  filter: blur(10px);
  transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.7s cubic-bezier(0.22, 1, 0.36, 1),
              filter 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: opacity, transform, filter;
}
.reveal--left {
  transform: translateX(-48px);
}
.reveal--right {
  transform: translateX(48px);
}
.reveal--zoom {
  transform: scale(0.9);
}
.reveal--visible {
  opacity: 1;
  transform: none;
  filter: none;
}

/* HUD corner brackets — apply to any positioned card */
.hud-corners {
  position: relative;
}
.hud-corners::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 3;
  background-image:
    linear-gradient(var(--neon-cyan), var(--neon-cyan)),
    linear-gradient(var(--neon-cyan), var(--neon-cyan)),
    linear-gradient(var(--neon-violet), var(--neon-violet)),
    linear-gradient(var(--neon-violet), var(--neon-violet)),
    linear-gradient(var(--neon-violet), var(--neon-violet)),
    linear-gradient(var(--neon-violet), var(--neon-violet)),
    linear-gradient(var(--neon-cyan), var(--neon-cyan)),
    linear-gradient(var(--neon-cyan), var(--neon-cyan));
  background-repeat: no-repeat;
  background-size: 18px 1.5px, 1.5px 18px, 18px 1.5px, 1.5px 18px, 18px 1.5px, 1.5px 18px, 18px 1.5px, 1.5px 18px;
  background-position:
    top left, top left,
    top right, top right,
    bottom left, bottom left,
    bottom right, bottom right;
  opacity: 0.55;
  transition: opacity 0.3s ease;
}
.hud-corners:hover::after {
  opacity: 1;
}
</style>
