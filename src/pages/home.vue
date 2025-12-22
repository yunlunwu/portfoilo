<template>
  <v-container fluid class="pa-0 home-container">
    <!-- Animated Background -->
    <div class="background-animation">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
      <div class="grid-overlay"></div>
    </div>

    <!-- Hero Section -->
    <section class="hero-section d-flex align-center justify-center flex-column relative">
      <v-container>
        <v-row align="center" justify="center">
          <v-col cols="12" md="8" class="text-center">
            <div class="profile-wrapper mb-8">
              <div class="profile-glow"></div>
              <v-avatar size="160" class="profile-avatar elevation-20">
                <img src="/static/img/home/avatar.png?t=20220405" alt="Aaron Wu" />
              </v-avatar>
            </div>

            <h1 class="text-h2 text-md-h1 font-weight-bold mb-4 white--text glitch-text" data-text="Aaron Wu">
              Aaron Wu
            </h1>

            <div class="terminal-window mx-auto mb-8">
              <div class="terminal-header">
                <span class="dot red"></span>
                <span class="dot yellow"></span>
                <span class="dot green"></span>
              </div>
              <div class="terminal-body text-h6 font-weight-light font-mono">
                <span class="prompt">$</span>
                <vue-typer
                  :text="['Senior Frontend Developer', 'UI/UX Enthusiast', 'Vue.js Expert', 'Creative Problem Solver']"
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

            <div class="d-flex justify-center gap-4 mt-8">
              <v-btn
                v-for="icon in icons"
                :key="icon.icon"
                icon
                x-large
                :href="icon.href"
                target="_blank"
                class="social-btn mx-3"
              >
                <v-icon>{{ icon.icon }}</v-icon>
              </v-btn>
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
    <section class="section-container py-16">
      <v-container>
        <v-row justify="center">
          <v-col cols="12" md="10" lg="8">
            <v-card class="glass-card pa-8 pa-md-12" elevation="0">
              <div class="card-decoration"></div>
              <h2 class="section-title text-h3 font-weight-bold mb-8 white--text">
                <span class="highlight">01.</span> About Me
              </h2>
              <p class="text-body-1 text-md-h6 grey--text text--lighten-3 leading-relaxed font-weight-light">
                I'm a passionate <span class="badge-container"><span class="badge-text">Front-End Developer</span></span> specializing in creating 
                digital experiences that live on the web. My interest in web development started back when I decided to try editing custom Tumblr themes — turns out hacking together HTML & CSS is fun!
              </p>
              <p class="text-body-1 text-md-h6 grey--text text--lighten-3 leading-relaxed font-weight-light mt-4">
                Fast-forward to today, I focus on building accessible, inclusive products and digital experiences for a variety of clients.
              </p>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Skills Section -->
    <section class="section-container py-16">
      <v-container>
        <v-row justify="center" class="mb-12">
          <v-col cols="12" class="text-center">
            <h2 class="section-title text-h3 font-weight-bold white--text">
              <span class="highlight">02.</span> Tech Stack
            </h2>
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
                <div class="skill-card text-center pa-6" :style="{'animation-delay': `${index * 100}ms`}">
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

export default {
  name: "Home",
  components: {
    "vue-typer": VueTyper,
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
  background-color: #0a192f;
}

/* Animated Background */
.background-animation {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  overflow: hidden;
  
  .orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.4;
    animation: float 20s infinite ease-in-out;
  }
  
  .orb-1 {
    width: 400px;
    height: 400px;
    background: #64ffda;
    top: -100px;
    left: -100px;
    animation-delay: 0s;
  }
  
  .orb-2 {
    width: 300px;
    height: 300px;
    background: #bd34fe;
    bottom: 10%;
    right: -50px;
    animation-delay: -5s;
  }
  
  .orb-3 {
    width: 200px;
    height: 200px;
    background: #00b4d8;
    top: 40%;
    left: 40%;
    animation-delay: -10s;
  }
  
  .grid-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: 
      linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 50px 50px;
    z-index: 1;
  }
}

@keyframes float {
  0%, 100% { transform: translate(0, 0); }
  25% { transform: translate(50px, 50px); }
  50% { transform: translate(0, 100px); }
  75% { transform: translate(-50px, 50px); }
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

.profile-wrapper {
  position: relative;
  display: inline-block;
  
  .profile-avatar {
    border: 4px solid rgba(100, 255, 218, 0.5);
    position: relative;
    z-index: 2;
  }
  
  .profile-glow {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 180px;
    height: 180px;
    background: rgba(100, 255, 218, 0.2);
    border-radius: 50%;
    filter: blur(20px);
    animation: pulse 3s infinite;
  }
}

@keyframes pulse {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
  50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.2; }
  100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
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
  }
  
  &::before {
    left: 2px;
    text-shadow: -1px 0 #ff00c1;
    clip: rect(44px, 450px, 56px, 0);
    animation: glitch-anim 5s infinite linear alternate-reverse;
  }
  
  &::after {
    left: -2px;
    text-shadow: -1px 0 #00fff9;
    clip: rect(44px, 450px, 56px, 0);
    animation: glitch-anim2 5s infinite linear alternate-reverse;
  }
}

@keyframes glitch-anim {
  0% { clip: rect(30px, 9999px, 10px, 0); }
  5% { clip: rect(80px, 9999px, 90px, 0); }
  // ... simplified for brevity
  100% { clip: rect(10px, 9999px, 60px, 0); }
}

/* Terminal Window */
.terminal-window {
  background: rgba(10, 25, 47, 0.9);
  border: 1px solid rgba(100, 255, 218, 0.3);
  border-radius: 8px;
  padding: 0;
  max-width: 600px;
  box-shadow: 0 10px 30px -10px rgba(2, 12, 27, 0.7);
  backdrop-filter: blur(10px);
  
  .terminal-header {
    background: rgba(255, 255, 255, 0.05);
    padding: 8px 16px;
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
    display: flex;
    gap: 8px;
    
    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      
      &.red { background: #ff5f56; }
      &.yellow { background: #ffbd2e; }
      &.green { background: #27c93f; }
    }
  }
  
  .terminal-body {
    padding: 20px;
    color: #64ffda;
    text-align: left;
    min-height: 80px;
    
    .prompt {
      color: #bd34fe;
      margin-right: 10px;
    }
  }
}

.font-mono {
  font-family: 'Fira Code', 'Courier New', monospace !important;
}

.social-btn {
  color: #8892b0 !important;
  transition: all 0.3s ease;
  
  &:hover {
    color: #64ffda !important;
    transform: translateY(-5px);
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
  opacity: 0.7;
  
  .mouse {
    width: 30px;
    height: 50px;
    border: 2px solid #fff;
    border-radius: 15px;
    position: relative;
    margin-bottom: 10px;
    
    .wheel {
      width: 4px;
      height: 8px;
      background: #fff;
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
    border-right: 2px solid #fff;
    border-bottom: 2px solid #fff;
    transform: rotate(45deg);
    animation: arrow 1.5s infinite;
  }
}

@keyframes scroll {
  0% { opacity: 1; top: 10px; }
  100% { opacity: 0; top: 30px; }
}

/* Glass Card */
.glass-card {
  background: rgba(17, 34, 64, 0.75) !important;
  backdrop-filter: blur(16px);
  border: 1px solid rgba(100, 255, 218, 0.1);
  border-radius: 16px;
  position: relative;
  overflow: hidden;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    border-color: rgba(100, 255, 218, 0.3);
  }
  
  .card-decoration {
    position: absolute;
    top: 0;
    left: 0;
    width: 4px;
    height: 100%;
    background: linear-gradient(to bottom, #64ffda, #bd34fe);
  }
}

.highlight {
  color: #64ffda;
  font-family: 'Fira Code', monospace;
  margin-right: 10px;
}

.highlight-text {
  color: #64ffda;
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: rgba(100, 255, 218, 0.5);
  }
}

.badge-container {
  background-color: rgba(255, 255, 255, 0.1);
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
      rgba(255, 110, 201, 0.3) 20%,
      #ff6ec9 50%,
      rgba(255, 110, 201, 0.3) 80%,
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
}+

.leading-relaxed {
  line-height: 1.8;
}

/* Skill Cards */
.skill-card {
  background: rgba(17, 34, 64, 0.6);
  border-radius: 8px;
  height: 100%;
  transition: all 0.3s ease;
  cursor: default;
  border: 1px solid transparent;
  
  &:hover {
    background: rgba(17, 34, 64, 0.9);
    transform: translateY(-10px);
    border-color: #64ffda;
    box-shadow: 0 10px 30px -15px rgba(2, 12, 27, 0.7);
    
    .skill-icon {
      transform: scale(1.1);
    }
  }
  
  .skill-icon {
    transition: transform 0.3s ease;
  }
}
</style>

<style>
/* Global overrides for this page */
.vue-typer .custom.char.typed {
  color: #64ffda;
}
.vue-typer .custom.caret {
  background-color: #64ffda;
  width: 10px;
  height: 20px;
  vertical-align: middle;
}
</style>