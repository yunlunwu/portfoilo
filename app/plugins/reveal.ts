// Scroll-reveal directive — fades elements in as they enter the viewport.
// Usage: v-reveal, v-reveal="{ delay: 120, direction: 'left' }"
// Directions: up (default) | left | right | zoom
import type { Directive, DirectiveBinding } from 'vue'

interface RevealOptions {
  delay?: number
  direction?: 'up' | 'left' | 'right' | 'zoom'
}

const observers = new WeakMap<HTMLElement, IntersectionObserver>()

function classesFor(opts: RevealOptions) {
  return ['reveal', opts.direction ? `reveal--${opts.direction}` : ''].filter(Boolean)
}

const reveal: Directive<HTMLElement, RevealOptions | undefined> = {
  // Server render starts the element hidden, like the old SPA did on first paint
  getSSRProps(binding: DirectiveBinding<RevealOptions | undefined>) {
    const opts = binding.value || {}
    return {
      class: classesFor(opts).join(' '),
      style: opts.delay ? { transitionDelay: `${opts.delay}ms` } : undefined,
    }
  },
  mounted(el, binding) {
    const opts = binding.value || {}
    const cls = classesFor(opts)

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.remove(...cls)
      return
    }

    el.classList.add(...cls)
    if (opts.delay) el.style.transitionDelay = `${opts.delay}ms`

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('reveal--visible')
            io.unobserve(el)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    io.observe(el)
    observers.set(el, io)
  },
  unmounted(el) {
    const io = observers.get(el)
    if (io) {
      io.disconnect()
      observers.delete(el)
    }
  },
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', reveal)
})
