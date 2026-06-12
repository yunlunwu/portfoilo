<template>
  <v-container fluid class="resume-container py-16">
    <!-- Animated Background -->
    <cyber-background />

    <v-container class="relative">
      <v-row justify="center" class="mb-12">
        <v-col cols="12" class="text-center" v-reveal>
          <div class="section-tag font-mono mb-3">// TRAINING LOG · CAREER DATA</div>
          <h1 class="text-h3 font-weight-bold mb-6 holo-text">
            Resume
          </h1>
          <div class="d-flex justify-center">
            <a
              href="/static/img/resume/AaronWu_Resume.PDF"
              download="aaronwu_resume"
              target="_blank"
              class="cyber-btn"
            >
              DOWNLOAD PDF
              <v-icon small color="#00e5ff" class="ml-2">mdi-download</v-icon>
            </a>
          </div>
        </v-col>
      </v-row>

      <v-row>
        <!-- Education Column -->
        <v-col cols="12" md="6" class="mb-8 mb-md-0">
          <v-card v-reveal="{ direction: 'left' }" class="glass-card hud-corners pa-6 h-100" elevation="0">
            <h2 class="text-h4 font-weight-bold mb-8 white--text d-flex align-center">
              <v-icon color="#00e5ff" class="mr-4 glow-cyan" size="36">mdi-school</v-icon>
              Education
            </h2>

            <div class="timeline-wrapper">
              <div
                v-for="(edu, i) in educations"
                :key="i"
                class="timeline-item mb-8"
              >
                <div class="timeline-dot"></div>
                <div class="timeline-content pl-8">
                  <div class="year-badge font-mono mb-2">{{ edu.year }}</div>
                  <h3 class="text-h6 font-weight-bold white--text mb-1">{{ edu.title }}</h3>
                  <div class="body-text" v-html="edu.description"></div>
                </div>
              </div>
            </div>
          </v-card>
        </v-col>

        <!-- Experience Column -->
        <v-col cols="12" md="6">
          <v-card v-reveal="{ direction: 'right', delay: 120 }" class="glass-card hud-corners pa-6 h-100" elevation="0">
            <h2 class="text-h4 font-weight-bold mb-8 white--text d-flex align-center">
              <v-icon color="#b16cff" class="mr-4 glow-violet" size="36">mdi-briefcase</v-icon>
              Experience
            </h2>

            <div class="timeline-wrapper">
              <div
                v-for="(exp, i) in experience"
                :key="i"
                class="timeline-item mb-8"
              >
                <div class="timeline-dot secondary"></div>
                <div class="timeline-content pl-8">
                  <div class="year-badge secondary font-mono mb-2">{{ exp.year }}</div>
                  <h3 class="text-h6 font-weight-bold white--text mb-1">{{ exp.title }}</h3>
                  <div class="body-text">{{ exp.description }}</div>
                </div>
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <!-- Skills Section -->
      <v-row class="mt-12">
        <v-col cols="12">
          <v-card v-reveal class="glass-card hud-corners pa-8" elevation="0">
            <h2 class="text-h4 font-weight-bold mb-8 white--text text-center">Technical Skills</h2>

            <v-row>
              <v-col cols="12" md="6">
                <h3 class="text-h6 font-weight-bold mb-6 white--text d-flex align-center">
                  <v-icon color="#00e5ff" class="mr-2">mdi-code-tags</v-icon>
                  Front-end
                </h3>
                <div class="skills-grid">
                  <div v-for="(skill, i) in frontendSkills" :key="i" class="skill-item">
                    <div class="skill-name">{{ skill }}</div>
                    <div class="skill-bar">
                      <div class="skill-progress" style="width: 90%"></div>
                    </div>
                  </div>
                </div>
              </v-col>

              <v-col cols="12" md="6">
                <h3 class="text-h6 font-weight-bold mb-6 white--text d-flex align-center">
                  <v-icon color="#b16cff" class="mr-2">mdi-server</v-icon>
                  Back-end &amp; Others
                </h3>
                <div class="skills-grid">
                  <div v-for="(skill, i) in backendSkills" :key="i" class="skill-item">
                    <div class="skill-name">{{ skill }}</div>
                    <div class="skill-bar">
                      <div class="skill-progress secondary" style="width: 85%"></div>
                    </div>
                  </div>
                </div>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-container>
</template>

<script>
import CyberBackground from "@/components/cyberBackground.vue";

export default {
  name: "Resume",
  components: {
    CyberBackground,
  },
  data() {
    return {
      educations: [
        {
          year: '2020',
          title: 'The University of Queensland',
          description: 'Bachelor of Software Engineering (Honours)<br>• Member of student council<br>• Member of UQ TASIA team<br>• Member of BSA (Brisbane student association)<br>• Engineering Undergraduate society (EUS) member'
        },
        {
          year: '2015',
          title: 'IES Foundation (Brisbane, AU)',
          description: 'Laid the information technology foundation before entering University.'
        }
      ],
      experience: [
        {
          year: '2024',
          title: 'Senior Frontend Developer — Gamania Digital Entertainment',
          description: 'Built a design system (design tokens, shared component library, Storybook) that product teams build on, and shipped a public TypeScript SDK with TS-Doc — stable API contracts and a clean public surface for third-party integrators. Owned the hidol.com frontend end-to-end with Vue 3, TypeScript, and Nuxt 3, managing build tooling and CI/CD. Led technical decisions on architecture, reusability, and best practices. Improved Core Web Vitals (LCP, CLS, INP) and sustained 400-600 weekly active users.'
        },
        {
          year: '2020',
          title: 'Frontend Web Developer — Rainbow tech company, Taiwan',
          description: 'Built design systems with shared React/Vue components and Storybook across multiple product surfaces, reducing repeated engineering effort. Designed and built 3-5 Golang microservices on Docker + Kubernetes — owning service boundaries and API contracts. Built data dashboards and back-office systems with Vue 2/3 and Nuxt.js, conducted code reviews, and increased debugging efficiency by 100% with Vue-Jest test automation.'
        },
        {
          year: '2019',
          title: 'Frontend Developer (Internship) — SPACE Platform, Brisbane, AU',
          description: 'Built PWA web apps with high performance and offline capabilities, delivering features for both mobile and desktop with HTML, CSS, and JavaScript. Supported app functionality and infrastructure using Fingerprint, AWS, and Linux.'
        }
      ],
      frontendSkills: [
        "React", "TypeScript / JavaScript", "Vue 2/3 / Nuxt.js", "Storybook / Design Systems", "Tailwind / Vuetify", "PWA"
      ],
      backendSkills: [
        "Node.js / NestJS", "RESTful APIs", "Golang Microservices", "PostgreSQL / MySQL", "AWS / Docker / Kubernetes", "GitLab CI/CD"
      ]
    };
  }
};
</script>

<style lang="scss" scoped>
.resume-container {
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
  background-color: #050510;
}

.relative {
  position: relative;
  z-index: 2;
}

.section-tag {
  color: #5b6585;
  font-size: 0.8rem;
  letter-spacing: 3px;
}

.body-text {
  color: #9aa6c8;
}

.glow-cyan {
  filter: drop-shadow(0 0 10px rgba(0, 229, 255, 0.6));
}

.glow-violet {
  filter: drop-shadow(0 0 10px rgba(177, 108, 255, 0.6));
}

.glass-card {
  background: rgba(13, 18, 38, 0.6) !important;
  backdrop-filter: blur(18px);
  border: 1px solid rgba(140, 160, 220, 0.14);
  border-radius: 4px;
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(0, 229, 255, 0.35);
    background: rgba(13, 18, 38, 0.85) !important;
    box-shadow: 0 0 40px -20px rgba(0, 229, 255, 0.35);
  }
}

/* Timeline Styles */
.timeline-wrapper {
  position: relative;
  border-left: 1.5px solid rgba(140, 160, 220, 0.18);
  margin-left: 10px;
  padding-top: 10px;
}

.timeline-item {
  position: relative;

  .timeline-dot {
    position: absolute;
    left: -7px;
    top: 0;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #00e5ff;
    box-shadow: 0 0 12px rgba(0, 229, 255, 0.8);
    animation: dot-pulse 2.5s ease-in-out infinite;

    &.secondary {
      background: #b16cff;
      box-shadow: 0 0 12px rgba(177, 108, 255, 0.8);
    }
  }
}

@keyframes dot-pulse {
  50% { box-shadow: 0 0 4px rgba(0, 229, 255, 0.4); }
}

.year-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 2px;
  background: rgba(0, 229, 255, 0.08);
  color: #00e5ff;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  border: 1px solid rgba(0, 229, 255, 0.35);

  &.secondary {
    background: rgba(177, 108, 255, 0.08) !important;
    color: #b16cff;
    border-color: rgba(177, 108, 255, 0.35);
  }
}

/* Skills Styles */
.skills-grid {
  display: grid;
  gap: 20px;
}

.skill-item {
  .skill-name {
    color: #eaf2ff;
    margin-bottom: 8px;
    font-size: 0.95rem;
  }

  .skill-bar {
    height: 5px;
    background: rgba(140, 160, 220, 0.12);
    border-radius: 3px;
    overflow: hidden;

    .skill-progress {
      height: 100%;
      background: linear-gradient(90deg, #00e5ff, #4dd8ff);
      border-radius: 3px;
      box-shadow: 0 0 12px rgba(0, 229, 255, 0.5);
      position: relative;
      overflow: hidden;

      /* shimmer sweep */
      &::after {
        content: '';
        position: absolute;
        top: 0;
        left: -40%;
        width: 40%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6), transparent);
        animation: bar-shimmer 2.4s ease-in-out infinite;
      }

      &.secondary {
        background: linear-gradient(90deg, #b16cff, #ff2bd6);
        box-shadow: 0 0 12px rgba(177, 108, 255, 0.5);
      }
    }
  }
}

@keyframes bar-shimmer {
  0% { left: -40%; }
  60%, 100% { left: 110%; }
}

/* Download Button — cyber clipped */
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
