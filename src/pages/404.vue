<template>
  <v-container fluid class="notfound-container d-flex align-center justify-center">
    <cyber-background />
    <div class="relative text-center">
      <div class="error-code holo-text glitch-text font-weight-bold" data-text="404">404</div>
      <div class="error-msg font-mono mb-2">// ERR_PAGE_NOT_FOUND</div>
      <p class="error-sub mb-10">The signal was lost in the void. This route does not exist.</p>
      <router-link to="/" class="cyber-btn">
        <v-icon small color="#00e5ff" class="mr-2">mdi-arrow-left</v-icon>
        RETURN HOME
      </router-link>
    </div>
  </v-container>
</template>

<script>
import CyberBackground from "@/components/cyberBackground.vue";

export default {
  components: {
    CyberBackground,
  },
}
</script>

<style lang="scss" scoped>
.notfound-container {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background-color: #050510;
}

.relative {
  position: relative;
  z-index: 2;
}

.error-code {
  font-size: clamp(120px, 24vw, 220px);
  line-height: 1;
  font-family: 'Space Grotesk', sans-serif;
}

.glitch-text {
  position: relative;

  &::before, &::after {
    content: attr(data-text);
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: none;
    -webkit-text-fill-color: transparent;
    opacity: 0.8;
  }

  &::before {
    left: 3px;
    text-shadow: -3px 0 #ff2bd6;
    clip: rect(44px, 9999px, 90px, 0);
    animation: glitch-anim 4s infinite linear alternate-reverse;
  }

  &::after {
    left: -3px;
    text-shadow: 3px 0 #00e5ff;
    clip: rect(80px, 9999px, 140px, 0);
    animation: glitch-anim 3s infinite linear alternate;
  }
}

@keyframes glitch-anim {
  0% { clip: rect(30px, 9999px, 60px, 0); }
  25% { clip: rect(120px, 9999px, 180px, 0); }
  50% { clip: rect(60px, 9999px, 100px, 0); }
  75% { clip: rect(160px, 9999px, 200px, 0); }
  100% { clip: rect(20px, 9999px, 50px, 0); }
}

.error-msg {
  color: #ff2bd6;
  letter-spacing: 3px;
  font-size: 0.9rem;
}

.error-sub {
  color: #9aa6c8;
}

.cyber-btn {
  display: inline-flex;
  align-items: center;
  padding: 14px 32px;
  font-family: 'Fira Code', monospace;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 2px;
  text-decoration: none;
  color: #00e5ff !important;
  background: rgba(0, 229, 255, 0.04);
  box-shadow: inset 0 0 0 1px rgba(0, 229, 255, 0.5);
  clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 229, 255, 0.12);
    box-shadow: inset 0 0 0 1px #00e5ff, 0 0 25px rgba(0, 229, 255, 0.25);
    transform: translateY(-3px);
  }
}
</style>
