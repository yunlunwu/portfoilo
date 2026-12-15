<template>
  <div class="cyber-bg" aria-hidden="true">
    <div ref="parallax" class="parallax-layer">
      <div class="aurora aurora-1"></div>
      <div class="aurora aurora-2"></div>
      <div class="aurora aurora-3"></div>
    </div>
    <canvas ref="net" class="neural-net"></canvas>
    <div class="grid-overlay"></div>
    <div class="grid-floor"></div>
    <div class="scanlines"></div>
  </div>
</template>

<script>
export default {
  name: 'CyberBackground',
  data() {
    return {
      raf: null,
      nodes: [],
      mouse: { x: -9999, y: -9999 },
      w: 0,
      h: 0,
      reduced: false,
    }
  },
  mounted() {
    this.reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    this.ctx = this.$refs.net.getContext('2d')
    this.resize()
    window.addEventListener('resize', this.resize)
    window.addEventListener('mousemove', this.onMouse)
    window.addEventListener('scroll', this.onScroll, { passive: true })
    this.onScroll()
    if (this.reduced) {
      this.draw()
    } else {
      this.loop()
    }
  },
  beforeUnmount() {
    cancelAnimationFrame(this.raf)
    window.removeEventListener('resize', this.resize)
    window.removeEventListener('mousemove', this.onMouse)
    window.removeEventListener('scroll', this.onScroll)
  },
  methods: {
    resize() {
      const canvas = this.$refs.net
      if (!canvas) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      this.w = window.innerWidth
      this.h = window.innerHeight
      canvas.width = this.w * dpr
      canvas.height = this.h * dpr
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      this.spawnNodes()
      this.draw()
    },
    spawnNodes() {
      const count = Math.min(90, Math.floor((this.w * this.h) / 22000))
      const palette = ['0, 229, 255', '177, 108, 255', '255, 43, 214']
      this.nodes = Array.from({ length: count }, () => ({
        x: Math.random() * this.w,
        y: Math.random() * this.h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1 + Math.random() * 1.6,
        c: palette[Math.floor(Math.random() * palette.length)],
      }))
    },
    onMouse(e) {
      this.mouse.x = e.clientX
      this.mouse.y = e.clientY
    },
    onScroll() {
      if (this.reduced || !this.$refs.parallax) return
      this.$refs.parallax.style.transform = `translate3d(0, ${window.scrollY * 0.12}px, 0)`
    },
    loop() {
      this.raf = requestAnimationFrame(this.loop)
      if (document.hidden) return
      for (const n of this.nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > this.w) n.vx *= -1
        if (n.y < 0 || n.y > this.h) n.vy *= -1
      }
      this.draw()
    },
    draw() {
      const ctx = this.ctx
      const LINK = 130
      const MOUSE_LINK = 180
      ctx.clearRect(0, 0, this.w, this.h)
      for (let i = 0; i < this.nodes.length; i++) {
        const a = this.nodes[i]
        for (let j = i + 1; j < this.nodes.length; j++) {
          const b = this.nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < LINK * LINK) {
            const alpha = (1 - Math.sqrt(d2) / LINK) * 0.28
            ctx.strokeStyle = `rgba(${a.c}, ${alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
        const dxm = a.x - this.mouse.x
        const dym = a.y - this.mouse.y
        const dm2 = dxm * dxm + dym * dym
        if (dm2 < MOUSE_LINK * MOUSE_LINK) {
          const alpha = (1 - Math.sqrt(dm2) / MOUSE_LINK) * 0.5
          ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(this.mouse.x, this.mouse.y)
          ctx.stroke()
        }
        ctx.fillStyle = `rgba(${a.c}, 0.8)`
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fill()
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.cyber-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  overflow: hidden;
  background:
    radial-gradient(ellipse 80% 50% at 50% -20%, rgba(177, 108, 255, 0.12), transparent),
    #050510;
}

/* Neural network particle canvas */
.neural-net {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.65;
  mask-image: linear-gradient(to bottom, black 60%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, black 60%, transparent 100%);
}

/* Parallax wrapper for the auroras */
.parallax-layer {
  position: absolute;
  inset: 0;
  will-change: transform;
}

/* Aurora blobs with slow iridescent hue drift */
.aurora {
  position: absolute;
  border-radius: 50%;
  filter: blur(110px);
  opacity: 0.35;
  animation: aurora-drift 26s infinite ease-in-out, aurora-hue 30s infinite linear;
  will-change: transform, filter;
}

.aurora-1 {
  width: 520px;
  height: 520px;
  background: radial-gradient(circle, rgba(0, 229, 255, 0.7), transparent 65%);
  top: -160px;
  left: -120px;
}

.aurora-2 {
  width: 460px;
  height: 460px;
  background: radial-gradient(circle, rgba(177, 108, 255, 0.65), transparent 65%);
  bottom: 0;
  right: -120px;
  animation-delay: -9s, -12s;
}

.aurora-3 {
  width: 340px;
  height: 340px;
  background: radial-gradient(circle, rgba(255, 43, 214, 0.4), transparent 65%);
  top: 45%;
  left: 38%;
  animation-delay: -17s, -20s;
}

@keyframes aurora-drift {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(60px, 40px) scale(1.08); }
  50% { transform: translate(-10px, 90px) scale(0.96); }
  75% { transform: translate(-60px, 40px) scale(1.05); }
}

@keyframes aurora-hue {
  0%, 100% { filter: blur(110px) hue-rotate(0deg); }
  50% { filter: blur(110px) hue-rotate(45deg); }
}

/* Static fine grid */
.grid-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(120, 160, 255, 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(120, 160, 255, 0.045) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse 90% 80% at 50% 40%, black 30%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 90% 80% at 50% 40%, black 30%, transparent 100%);
}

/* Perspective floor — synthwave horizon */
.grid-floor {
  position: absolute;
  left: -25%;
  right: -25%;
  bottom: -45%;
  height: 70%;
  background-image:
    linear-gradient(rgba(0, 229, 255, 0.18) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 229, 255, 0.18) 1px, transparent 1px);
  background-size: 64px 64px;
  transform: perspective(450px) rotateX(64deg);
  transform-origin: center top;
  animation: floor-scroll 3.2s linear infinite;
  mask-image: linear-gradient(to bottom, transparent, black 25%, black 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 25%, black 70%, transparent);
  opacity: 0.5;
}

@keyframes floor-scroll {
  from { background-position: 0 0; }
  to { background-position: 0 64px; }
}

/* Subtle CRT scanlines */
.scanlines {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    transparent 0px,
    transparent 3px,
    rgba(8, 12, 26, 0.25) 4px
  );
  opacity: 0.35;
  pointer-events: none;
}
</style>
