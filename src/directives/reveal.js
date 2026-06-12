// Scroll-reveal directive — fades elements in as they enter the viewport.
// Usage: v-reveal, v-reveal="{ delay: 120, direction: 'left' }"
// Directions: up (default) | left | right | zoom

const observers = new WeakMap()

export default {
  inserted(el, binding) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const opts = binding.value || {}
    el.classList.add('reveal')
    if (opts.direction) el.classList.add(`reveal--${opts.direction}`)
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
  unbind(el) {
    const io = observers.get(el)
    if (io) {
      io.disconnect()
      observers.delete(el)
    }
  },
}
