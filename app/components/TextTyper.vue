<template>
  <!-- Drop-in replacement for vue-typer (Vue 2 only): same markup and class names,
       so the existing .vue-typer styles in home.vue keep working. -->
  <span class="vue-typer">
    <span class="left"><span
      v-for="(ch, i) in typedChars"
      :key="i"
      class="custom char typed"
    >{{ ch }}</span></span><span
      class="custom caret"
      :class="[state, { [`vue-typer-caret-${caretAnimation}`]: state === 'idle' }]"
    ></span>
  </span>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  text: string[]
  repeat?: number
  preTypeDelay?: number
  typeDelay?: number
  preEraseDelay?: number
  eraseDelay?: number
  caretAnimation?: 'blink' | 'solid'
}>(), {
  repeat: Infinity,
  preTypeDelay: 70,
  typeDelay: 70,
  preEraseDelay: 2000,
  eraseDelay: 50,
  caretAnimation: 'blink',
})

const typed = ref('')
const state = ref<'idle' | 'typing' | 'erasing' | 'complete'>('idle')
const typedChars = computed(() => typed.value.split(''))

let timer: ReturnType<typeof setTimeout> | null = null
let stopped = false

const wait = (ms: number) => new Promise<void>((resolve) => {
  timer = setTimeout(resolve, ms)
})

async function run() {
  let rounds = 0
  while (!stopped) {
    for (let w = 0; w < props.text.length && !stopped; w++) {
      const word = props.text[w] ?? ''
      const isLast = w === props.text.length - 1 && rounds >= props.repeat
      state.value = 'idle'
      await wait(props.preTypeDelay)
      state.value = 'typing'
      for (let i = 1; i <= word.length && !stopped; i++) {
        typed.value = word.slice(0, i)
        await wait(props.typeDelay)
      }
      if (isLast) {
        state.value = 'complete'
        return
      }
      state.value = 'idle'
      await wait(props.preEraseDelay)
      state.value = 'erasing'
      while (typed.value.length && !stopped) {
        typed.value = typed.value.slice(0, -1)
        await wait(props.eraseDelay)
      }
    }
    rounds++
  }
}

onMounted(() => {
  stopped = false
  run()
})

onBeforeUnmount(() => {
  stopped = true
  if (timer) clearTimeout(timer)
})
</script>

<style>
span.vue-typer {
  cursor: default;
  user-select: none;
}
span.vue-typer span.left {
  display: inline;
}
.vue-typer .char {
  display: inline-block;
  white-space: pre-wrap;
}
.vue-typer .caret {
  display: inline-block;
}
.vue-typer .caret:empty::before {
  content: '\200B';
}
.vue-typer .caret.complete {
  display: none;
}
.vue-typer-caret-blink {
  animation: vue-typer-caret-blink 1s step-start 0s infinite;
}
@keyframes vue-typer-caret-blink {
  50% { opacity: 0; }
  100% { opacity: 1; }
}
</style>
