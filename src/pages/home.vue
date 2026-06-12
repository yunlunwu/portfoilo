<template>
  <v-container fluid class="pa-0 home-container">
    <!-- Animated Background -->
    <cyber-background />

    <!-- Hero Section -->
    <section class="hero-section d-flex align-center justify-center flex-column relative">
      <v-container ref="heroContent" class="hero-content">
        <v-row align="center" justify="space-between">
          <!-- Left: intro -->
          <v-col cols="12" md="7" class="text-center text-md-left order-2 order-md-1">
            <div class="status-chip font-mono mb-6">
              <span class="status-dot"></span>
              MODEL ONLINE · OPEN TO WORK
            </div>

            <h1 class="text-h2 text-md-h1 font-weight-bold mb-6 holo-text glitch-text" data-text="Aaron Wu">
              Aaron Wu
            </h1>

            <div class="terminal-window hud-corners mx-auto mx-md-0 mb-8">
              <div class="terminal-header">
                <span class="dot red"></span>
                <span class="dot yellow"></span>
                <span class="dot green"></span>
                <span class="terminal-title font-mono">AARON.AI :: NEURAL INTERFACE v2.0</span>
              </div>
              <div class="terminal-body font-mono">
                <div class="chat-line user-line">
                  <span class="prompt-user">user ❯</span> who is aaron?
                </div>
                <div class="chat-line ai-line text-h6 font-weight-light">
                  <span class="ai-tag">✦ aaron.ai</span>
                  <vue-typer
                    :text="['Senior Frontend Developer', 'AI-Powered Web Experiences', 'Vue.js & React Expert', 'Creative Problem Solver']"
                    :repeat="Infinity"
                    :shuffle="false"
                    initial-action="typing"
                    :pre-type-delay="70"
                    :type-delay="70"
                    :pre-erase-delay="2000"
                    :erase-delay="50"
                    erase-style="backspace"
                    :erase-on-complete="false"
                    caret-animation="blink"
                  ></vue-typer>
                </div>
              </div>
            </div>

            <!-- Model card stats -->
            <div class="stat-row mb-10">
              <div class="stat">
                <div class="stat-value holo-text">6+</div>
                <div class="stat-label font-mono">YRS EXPERIENCE</div>
              </div>
              <div class="stat-divider"></div>
              <div class="stat">
                <div class="stat-value holo-text">Vue·React</div>
                <div class="stat-label font-mono">CORE STACK</div>
              </div>
              <div class="stat-divider"></div>
              <div class="stat">
                <div class="stat-value holo-text">∞</div>
                <div class="stat-label font-mono">CURIOSITY</div>
              </div>
            </div>

            <!-- CTA buttons -->
            <div class="d-flex justify-center justify-md-start flex-wrap mb-4 cta-row">
              <router-link to="/projects" class="cyber-btn cyber-btn--solid mb-3">
                VIEW PROJECTS
                <v-icon small color="#050510" class="ml-2">mdi-arrow-right</v-icon>
              </router-link>
              <router-link to="/contact" class="cyber-btn cyber-btn--ghost mb-3">
                CONTACT ME
              </router-link>
            </div>

            <div class="d-flex justify-center justify-md-start mt-4 social-row">
              <v-btn
                v-for="icon in icons"
                :key="icon.icon"
                icon
                x-large
                :href="icon.href"
                target="_blank"
                class="social-btn"
              >
                <v-icon>{{ icon.icon }}</v-icon>
              </v-btn>
            </div>
          </v-col>

          <!-- Right: avatar core -->
          <v-col cols="12" md="5" class="text-center order-1 order-md-2 mb-8 mb-md-0">
            <div class="profile-wrapper">
              <div class="profile-core"></div>
              <div class="profile-ring"></div>
              <div class="profile-orbit"></div>
              <v-avatar :size="avatarSize" class="profile-avatar">
                <img src="/static/img/home/avatar.png?t=20220405" alt="Aaron Wu" />
              </v-avatar>
            </div>
          </v-col>
        </v-row>
      </v-container>

      <div class="scroll-indicator">
        <div class="mouse">
          <div class="wheel"></div>
        </div>
        <div class="arrow"></div>
      </div>
    </section>

    <!-- About Section -->
    <section class="section-container py-16 relative">
      <v-container>
        <v-row justify="center">
          <v-col cols="12" md="10" lg="8">
            <v-card v-reveal class="glass-card hud-corners pa-8 pa-md-12" elevation="0">
              <div class="card-decoration"></div>
              <h2 class="section-title text-h3 font-weight-bold mb-2 white--text">
                <span class="highlight font-mono">[01]</span> About Me
              </h2>
              <div class="section-subline font-mono mb-8">// system_prompt.md</div>
              <p class="text-body-1 text-md-h6 body-text leading-relaxed font-weight-light">
                I'm a passionate <span class="badge-container"><span class="badge-text">Front-End Developer</span></span> specializing in creating
                digital experiences that live on the web. My interest in web development started back when I decided to try editing custom Tumblr themes — turns out hacking together HTML &amp; CSS is fun!
              </p>
              <p class="text-body-1 text-md-h6 body-text leading-relaxed font-weight-light mt-4">
                Fast-forward to today, I focus on building accessible, inclusive products and digital experiences for a variety of clients.
              </p>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Skills Section -->
    <section class="section-container py-16 relative">
      <v-container>
        <v-row justify="center" class="mb-12">
          <v-col cols="12" class="text-center" v-reveal>
            <h2 class="section-title text-h3 font-weight-bold white--text">
              <span class="highlight font-mono">[02]</span> Tech Stack
            </h2>
            <div class="section-subline font-mono mt-3">// capabilities.matrix</div>
          </v-col>
        </v-row>

        <v-row justify="center">
          <v-col cols="12" md="10">
            <v-row>
              <v-col
                v-for="(skill, index) in skills"
                :key="index"
                cols="6"
                sm="4"
                md="3"
              >
                <div class="skill-card text-center pa-6" v-reveal="{ delay: (index % 4) * 90, direction: 'zoom' }">
                  <span class="skill-index font-mono">0{{ index }}</span>
                  <v-icon size="48" :color="skill.color" class="mb-4 skill-icon">{{ skill.icon }}</v-icon>
                  <div class="white--text font-weight-medium">{{ skill.name }}</div>
                </div>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-container>
    </section>
  </v-container>
</template>

<script>
import { VueTyper } from "vue-typer";
import CyberBackground from "@/components/cyberBackground.vue";

export default {
  name: "Home",
  components: {
    "vue-typer": VueTyper,
    CyberBackground,
  },
  mounted() {
    this.reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.addEventListener('scroll', this.onHeroScroll, { passive: true });
  },
  activated() {
    window.addEventListener('scroll', this.onHeroScroll, { passive: true });
  },
  deactivated() {
    window.removeEventListener('scroll', this.onHeroScroll);
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.onHeroScroll);
  },
  methods: {
    // Hero recedes and fades as you scroll past it
    onHeroScroll() {
      if (this.reduced) return;
      const el = this.$refs.heroContent && (this.$refs.heroContent.$el || this.$refs.heroContent);
      if (!el) return;
      const y = window.scrollY;
      el.style.transform = `translateY(${y * 0.28}px)`;
      el.style.opacity = Math.max(0, 1 - y / 650);
    },
  },
  computed: {
    avatarSize() {
      return this.$vuetify.breakpoint.mdAndUp ? 220 : 160;
    },
  },
  data() {
    return {
      icons: [
        { href: "https://github.com/yunlunwu", icon: "mdi-github" },
        { href: "https://www.linkedin.com/in/aaron-wu-05582415a/", icon: "mdi-linkedin" },
        { href: "https://pda.104.com.tw/profile/preview?vno=75s4hecjp", icon: "mdi-briefcase" },
        { href: "https://facebook.com/wuyunlun", icon: "mdi-facebook" },
      ],
      skills: [
        { name: "Vue.js", icon: "mdi-vuejs", color: "#4FC08D" },
        { name: "JavaScript", icon: "mdi-language-javascript", color: "#F7DF1E" },
        { name: "HTML5", icon: "mdi-language-html5", color: "#E34F26" },
        { name: "CSS3", icon: "mdi-language-css3", color: "#1572B6" },
        { name: "Sass/SCSS", icon: "mdi-sass", color: "#CC6699" },
        { name: "Vuetify", icon: "mdi-vuetify", color: "#1867C0" },
        { name: "Webpack", icon: "mdi-webpack", color: "#8DD6F9" },
        { name: "Git", icon: "mdi-git", color: "#F05032" },
        { name: "Responsive", icon: "mdi-cellphone-link", color: "#FFFFFF" },
        { name: "REST APIs", icon: "mdi-api", color: "#00C7B7" },
      ],
    };
  },
};
</script>

<style lang="scss" scoped>
.home-container {
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
  background-color: #050510;
}

.relative {
  position: relative;
  z-index: 2;
}

/* Hero Section */
.hero-section {
  min-height: 100vh;
  padding-top: 60px;
}

.hero-content {
  will-change: transform, opacity;
}

/* Profile avatar with rotating neon ring */
.profile-wrapper {
  position: relative;
  display: inline-block;
  width: 184px;
  height: 184px;

  @media (min-width: 960px) {
    width: 252px;
    height: 252px;
    animation: hero-float 6s ease-in-out infinite;
  }

  .profile-avatar {
    position: absolute;
    top: 12px;
    left: 12px;
    z-index: 2;
    border: 2px solid rgba(5, 5, 16, 0.9);
    box-shadow: 0 0 40px rgba(0, 229, 255, 0.25);

    @media (min-width: 960px) {
      top: 16px;
      left: 16px;
    }
  }

  /* AI core energy glow */
  .profile-core {
    position: absolute;
    inset: -20px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0, 229, 255, 0.35), rgba(177, 108, 255, 0.18) 50%, transparent 70%);
    filter: blur(18px);
    animation: core-pulse 4s ease-in-out infinite;
  }

  /* conic gradient ring */
  .profile-ring {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: conic-gradient(
      from 0deg,
      #00e5ff,
      #b16cff 30%,
      transparent 45%,
      transparent 55%,
      #ff2bd6 70%,
      #00e5ff 100%
    );
    -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 2.5px));
    mask: radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 2.5px));
    animation: ring-spin 6s linear infinite;
  }

  /* dashed orbit */
  .profile-orbit {
    position: absolute;
    inset: -12px;
    border-radius: 50%;
    border: 1px dashed rgba(0, 229, 255, 0.35);
    animation: ring-spin 24s linear infinite reverse;
  }
}

@keyframes ring-spin {
  to { transform: rotate(360deg); }
}

@keyframes core-pulse {
  0%, 100% { opacity: 0.7; transform: scale(1); filter: blur(18px) hue-rotate(0deg); }
  50% { opacity: 1; transform: scale(1.12); filter: blur(22px) hue-rotate(40deg); }
}

@keyframes hero-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-14px); }
}

/* Status chip */
.status-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  font-size: 0.72rem;
  letter-spacing: 2.5px;
  color: #34d399;
  border: 1px solid rgba(52, 211, 153, 0.35);
  border-radius: 999px;
  background: rgba(52, 211, 153, 0.06);
  backdrop-filter: blur(8px);

  .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #34d399;
    box-shadow: 0 0 10px rgba(52, 211, 153, 0.9);
    animation: status-pulse 2s ease-in-out infinite;
  }
}

@keyframes status-pulse {
  50% { opacity: 0.35; }
}

/* Glitch layered on holographic text */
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
    left: 2px;
    text-shadow: -2px 0 #ff2bd6;
    clip: rect(44px, 450px, 56px, 0);
    animation: glitch-anim 5s infinite linear alternate-reverse;
  }

  &::after {
    left: -2px;
    text-shadow: 2px 0 #00e5ff;
    clip: rect(44px, 450px, 56px, 0);
    animation: glitch-anim2 5s infinite linear alternate-reverse;
  }
}

@keyframes glitch-anim {
  0% { clip: rect(30px, 9999px, 10px, 0); }
  5% { clip: rect(80px, 9999px, 90px, 0); }
  10% { clip: rect(10px, 9999px, 40px, 0); }
  40% { clip: rect(60px, 9999px, 75px, 0); }
  70% { clip: rect(20px, 9999px, 30px, 0); }
  100% { clip: rect(10px, 9999px, 60px, 0); }
}

@keyframes glitch-anim2 {
  0% { clip: rect(65px, 9999px, 100px, 0); }
  15% { clip: rect(25px, 9999px, 35px, 0); }
  45% { clip: rect(50px, 9999px, 70px, 0); }
  75% { clip: rect(85px, 9999px, 95px, 0); }
  100% { clip: rect(40px, 9999px, 55px, 0); }
}

/* Terminal Window */
.terminal-window {
  background: rgba(8, 11, 24, 0.85);
  border: 1px solid rgba(0, 229, 255, 0.25);
  border-radius: 10px;
  padding: 0;
  max-width: 600px;
  box-shadow:
    0 10px 40px -10px rgba(0, 0, 0, 0.8),
    0 0 30px -10px rgba(0, 229, 255, 0.3);
  backdrop-filter: blur(12px);

  .terminal-header {
    background: rgba(255, 255, 255, 0.04);
    padding: 8px 16px;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
    display: flex;
    align-items: center;
    gap: 8px;

    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;

      &.red { background: #ff5f56; }
      &.yellow { background: #ffbd2e; }
      &.green { background: #27c93f; }
    }

    .terminal-title {
      margin-left: auto;
      margin-right: auto;
      font-size: 0.7rem;
      color: #5b6585;
      letter-spacing: 1px;
    }
  }

  .terminal-body {
    padding: 20px;
    text-align: left;
    min-height: 110px;

    .chat-line {
      margin-bottom: 10px;

      &:last-child {
        margin-bottom: 0;
      }
    }

    .user-line {
      color: #9aa6c8;
      font-size: 0.85rem;

      .prompt-user {
        color: #5b6585;
        margin-right: 8px;
      }
    }

    .ai-line {
      color: #00e5ff;
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 10px;

      .ai-tag {
        font-size: 0.8rem;
        color: #b16cff;
        text-shadow: 0 0 12px rgba(177, 108, 255, 0.7);
        white-space: nowrap;
        animation: spark-twinkle 2.4s ease-in-out infinite;
      }
    }
  }
}

@keyframes spark-twinkle {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.55; }
}

/* CTA + social spacing */
.cta-row {
  gap: 20px;
}

.social-row {
  gap: 12px;

  @media (min-width: 960px) {
    margin-left: -8px;
  }
}

/* Model card stats */
.stat-row {
  display: inline-flex;
  align-items: center;
  gap: 28px;
  padding: 16px 36px;

  @media (max-width: 600px) {
    gap: 16px;
    padding: 12px 20px;
  }
  border: 1px solid rgba(140, 160, 220, 0.14);
  border-radius: 4px;
  background: rgba(13, 18, 38, 0.45);
  backdrop-filter: blur(12px);

  .stat {
    text-align: center;

    .stat-value {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 1.45rem;
      font-weight: 700;
      line-height: 1.2;
    }

    .stat-label {
      font-size: 0.6rem;
      letter-spacing: 2px;
      color: #5b6585;
      margin-top: 2px;
    }
  }

  .stat-divider {
    width: 1px;
    height: 34px;
    background: linear-gradient(180deg, transparent, rgba(0, 229, 255, 0.45), transparent);
  }
}

.font-mono {
  font-family: 'Fira Code', 'Courier New', monospace !important;
}

/* Cyber CTA buttons — clipped corners */
.cyber-btn {
  display: inline-flex;
  align-items: center;
  padding: 14px 32px;
  font-family: 'Fira Code', monospace;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 2px;
  text-decoration: none;
  clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
  transition: all 0.3s ease;

  &--solid {
    background: linear-gradient(100deg, #00e5ff, #4dd8ff);
    color: #050510 !important;

    &:hover {
      box-shadow: 0 0 30px rgba(0, 229, 255, 0.5);
      transform: translateY(-3px);
    }
  }

  &--ghost {
    background: rgba(0, 229, 255, 0.04);
    color: #00e5ff !important;
    box-shadow: inset 0 0 0 1px rgba(0, 229, 255, 0.5);

    &:hover {
      background: rgba(0, 229, 255, 0.12);
      box-shadow: inset 0 0 0 1px #00e5ff, 0 0 25px rgba(0, 229, 255, 0.25);
      transform: translateY(-3px);
    }
  }
}

.social-btn {
  color: #5b6585 !important;
  transition: all 0.3s ease;

  &:hover {
    color: #00e5ff !important;
    transform: translateY(-5px);
    filter: drop-shadow(0 0 8px rgba(0, 229, 255, 0.7));
  }
}

/* Scroll Indicator */
.scroll-indicator {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  opacity: 0.6;

  .mouse {
    width: 28px;
    height: 46px;
    border: 1.5px solid rgba(0, 229, 255, 0.7);
    border-radius: 15px;
    position: relative;
    margin-bottom: 10px;
    box-shadow: 0 0 12px rgba(0, 229, 255, 0.2), inset 0 0 12px rgba(0, 229, 255, 0.1);

    .wheel {
      width: 4px;
      height: 8px;
      background: #00e5ff;
      position: absolute;
      top: 10px;
      left: 50%;
      transform: translateX(-50%);
      border-radius: 2px;
      animation: scroll 1.5s infinite;
    }
  }

  .arrow {
    width: 10px;
    height: 10px;
    border-right: 1.5px solid rgba(0, 229, 255, 0.7);
    border-bottom: 1.5px solid rgba(0, 229, 255, 0.7);
    transform: rotate(45deg);
    animation: arrow 1.5s infinite;
  }
}

@keyframes scroll {
  0% { opacity: 1; top: 10px; }
  100% { opacity: 0; top: 30px; }
}

@keyframes arrow {
  0%, 100% { opacity: 0.4; transform: rotate(45deg) translate(0, 0); }
  50% { opacity: 1; transform: rotate(45deg) translate(3px, 3px); }
}

/* Glass Card */
.glass-card {
  background: rgba(13, 18, 38, 0.6) !important;
  backdrop-filter: blur(18px);
  border: 1px solid rgba(140, 160, 220, 0.14);
  border-radius: 4px;
  position: relative;
  overflow: hidden;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: rgba(0, 229, 255, 0.35);
    box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.7), 0 0 40px -20px rgba(0, 229, 255, 0.4);
  }

  .card-decoration {
    position: absolute;
    top: 0;
    left: 0;
    width: 3px;
    height: 100%;
    background: linear-gradient(to bottom, #00e5ff, #b16cff, #ff2bd6);
  }
}

.body-text {
  color: #9aa6c8 !important;
}

.highlight {
  color: #00e5ff;
  margin-right: 10px;
  text-shadow: 0 0 14px rgba(0, 229, 255, 0.5);
}

.section-subline {
  color: #5b6585;
  font-size: 0.8rem;
  letter-spacing: 2px;
}

.badge-container {
  background-color: rgba(255, 255, 255, 0.06);
  display: inline-flex;
  padding: 4px 8px;
  justify-content: center;
  align-items: center;
  gap: 4px;
  border-radius: 8px;
  overflow: visible;
  position: relative;
  border: 1px solid transparent;
  clip-path: inset(0 0 0 0 round 8px);
  white-space: nowrap;

  &::before {
    content: '';
    width: 70px;
    height: 4px;
    aspect-ratio: 50 / 1;
    position: absolute;
    background: linear-gradient(
      to right,
      transparent 0%,
      rgba(0, 229, 255, 0.3) 20%,
      #00e5ff 50%,
      rgba(0, 229, 255, 0.3) 80%,
      transparent 100%
    );
    offset-path: border-box;
    offset-anchor: 60% 60%;
    animation: trailJourney 2s infinite linear;
    will-change: offset-distance;
    z-index: 1;
    pointer-events: none;
  }

  .badge-text {
    font-size: 11px;
    font-weight: 400;
    line-height: 16px;
    color: #fff;
    position: relative;
    z-index: 2;
  }
}

@keyframes trailJourney {
  0% {
    offset-distance: 0%;
  }
  100% {
    offset-distance: 100%;
  }
}

.leading-relaxed {
  line-height: 1.8;
}

/* Skill Cards */
.skill-card {
  background: rgba(13, 18, 38, 0.55);
  border-radius: 4px;
  height: 100%;
  transition: all 0.3s ease;
  cursor: default;
  border: 1px solid rgba(140, 160, 220, 0.1);
  position: relative;
  overflow: hidden;

  .skill-index {
    position: absolute;
    top: 8px;
    right: 10px;
    font-size: 0.65rem;
    color: #2a3354;
    letter-spacing: 1px;
    transition: color 0.3s ease;
  }

  /* sweep shine */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -80%;
    width: 50%;
    height: 100%;
    background: linear-gradient(100deg, transparent, rgba(0, 229, 255, 0.08), transparent);
    transform: skewX(-20deg);
    transition: left 0.6s ease;
  }

  &:hover {
    background: rgba(13, 18, 38, 0.9);
    transform: translateY(-10px);
    border-color: rgba(0, 229, 255, 0.6);
    box-shadow: 0 12px 35px -15px rgba(0, 0, 0, 0.8), 0 0 25px -8px rgba(0, 229, 255, 0.35);

    &::before {
      left: 130%;
    }

    .skill-icon {
      transform: scale(1.12);
      filter: drop-shadow(0 0 10px currentColor);
    }

    .skill-index {
      color: #00e5ff;
    }
  }

  .skill-icon {
    transition: transform 0.3s ease, filter 0.3s ease;
  }
}
</style>

<style>
/* Global overrides for this page */
.vue-typer .custom.char.typed {
  color: #00e5ff;
  text-shadow: 0 0 12px rgba(0, 229, 255, 0.45);
}
.vue-typer .custom.caret {
  background-color: #00e5ff;
  box-shadow: 0 0 10px rgba(0, 229, 255, 0.8);
  width: 10px;
  height: 20px;
  vertical-align: middle;
}
</style>
