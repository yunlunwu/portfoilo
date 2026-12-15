<template>
  <v-footer color="transparent" class="cyber-footer pa-6 d-flex flex-column justify-center">
    <div class="footer-line mb-5"></div>
    <div class="text-center text-caption font-mono footer-text">
      <div class="mb-2 d-flex align-center justify-center">
        <span class="status-dot mr-2"></span>
        <span class="status-text">AARON.AI ONLINE · NEURAL LINK STABLE</span>
        <span class="mx-3 divider">//</span>
        <span>
          BUILT WITH
          <v-icon size="x-small" color="#00e5ff" class="mx-1">mdi-vuejs</v-icon>
          &amp;
          <v-icon size="x-small" color="#ff2bd6" class="mx-1">mdi-heart</v-icon>
        </span>
      </div>
      <div class="copyright">
        &copy; {{ new Date().getFullYear() }} AARON WU — ALL RIGHTS RESERVED
      </div>
    </div>
  </v-footer>
</template>

<script>
export default {
  name: 'MyFooter'
}
</script>

<style lang="scss" scoped>
.cyber-footer {
  position: relative;
  z-index: 2;
}

.footer-line {
  width: min(640px, 80%);
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(0, 229, 255, 0.5) 30%,
    rgba(177, 108, 255, 0.5) 70%,
    transparent
  );
}

.footer-text {
  color: #5b6585;
  letter-spacing: 1px;
}

.status-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 8px rgba(52, 211, 153, 0.8);
  animation: status-pulse 2s ease-in-out infinite;
}

@keyframes status-pulse {
  50% { opacity: 0.35; }
}

.status-text {
  color: #34d399;
  font-size: 0.7rem;
}

.divider {
  color: #2a3354;
}

.copyright {
  font-size: 0.7rem;
}
</style>
