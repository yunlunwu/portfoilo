<template>
<div>
  <div class="fixed">
    <my-header></my-header>
  </div>
  <div class="main">
    <transition name="fade-transform" mode="out-in">
      <keep-alive>
        <router-view v-if="$route.meta.keepAlive">
        </router-view>
      </keep-alive>
    </transition>

    <transition name="fade-transform" mode="out-in">
      <router-view v-if="!$route.meta.keepAlive">
      </router-view>
    </transition>
  </div>
  <my-footer></my-footer>
</div>
</template>

<script>
import myHeader from '@/components/myHeader.vue'
import myFooter from '@/components/myFooter.vue'

export default {
  data () {
    return {
    }
  },
  components: {
    myHeader,
    myFooter
  }
}
</script>

<style lang="scss">
.center-aligned {
  text-align: center;
}
.center-margin {
  margin: 0 auto;
}
.inline-block {
  display: inline-block;
}
</style>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
.fixed {
  // position: fixed;
  width: 100%;
  height: 70px;
  top: 0px;
  left: 0px;
  z-index: 1900;
  padding: 0;
}
.main {
  position: relative;
  overflow: hidden;
}

/* Page Transitions */
.fade-transform-enter-active,
.fade-transform-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease, filter 0.35s ease;
}

.fade-transform-enter {
  opacity: 0;
  transform: translateY(16px) scale(0.99);
  filter: blur(6px);
}

.fade-transform-leave-to {
  opacity: 0;
  transform: translateY(-16px) scale(0.99);
  filter: blur(6px);
}
</style>
