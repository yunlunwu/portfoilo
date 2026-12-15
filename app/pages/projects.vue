<template>
  <v-container fluid class="projects-container py-16">
    <!-- Animated Background -->
    <cyber-background />

    <v-container class="relative">
      <v-row justify="center" class="mb-12">
        <v-col cols="12" class="text-center" v-reveal>
          <div class="section-tag font-mono mb-3">// DEPLOYMENTS · SELECTED WORK</div>
          <h1 class="text-h3 font-weight-bold mb-4 holo-text">
            My Projects
          </h1>
          <p class="text-h6 subtitle-text font-weight-light">
            Here are some of the projects I've worked on.
          </p>
        </v-col>
      </v-row>

      <v-row>
        <v-col
          v-for="(project, index) in projects"
          :key="index"
          cols="12"
          md="6"
          lg="4"
          class="d-flex"
        >
          <v-card
            v-reveal="{ delay: (index % 3) * 120 }"
            class="project-card glass-card hud-corners flex-grow-1 d-flex flex-column"
            elevation="0"
          >
            <div class="card-decoration"></div>
            <v-img
              :src="project.image"
              height="200"
              cover
              class="text-white align-end project-image"
              gradient="to bottom, rgba(5,5,16,.15), rgba(5,5,16,.9)"
            >
              <v-card-title class="text-h5 font-weight-bold project-title">
                <span class="font-mono project-index mr-2">0{{ index + 1 }}</span>
                {{ project.title }}
              </v-card-title>
            </v-img>

            <v-card-text class="flex-grow-1 pt-4">
              <div class="mb-4">
                <v-chip
                  v-for="tech in project.technologies"
                  :key="tech"
                  size="x-small"
                  variant="outlined"
                  class="mr-1 mb-1 tech-chip font-mono"
                >
                  {{ tech }}
                </v-chip>
              </div>
              <p class="body-text text-body-1 font-weight-light">
                {{ project.description }}
              </p>
            </v-card-text>

            <v-card-actions class="pb-4 px-4">
              <v-btn
                v-if="project.demoLink"
                :href="project.demoLink"
                target="_blank"
                variant="text"
                class="action-btn font-mono"
              >
                <v-icon start size="small">mdi-open-in-new</v-icon> LIVE DEMO
              </v-btn>
              <v-spacer></v-spacer>
              <v-btn
                v-if="project.repoLink"
                :href="project.repoLink"
                target="_blank"
                icon
                variant="text"
                class="action-btn-icon"
              >
                <v-icon>mdi-github</v-icon>
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-container>
</template>

<script>

export default {
  name: "Projects",
  data() {
    return {
      projects: [
        {
          title: "TW-rubbish-truck-map",
          description: "Fed up with how hard it was to time the garbage truck in Taiwan, I built a map to track the trucks near my home. Dual-city (Taipei/New Taipei), merging real-time GPS data with schedule data to show nearby trucks and arrival times. Separate desktop and mobile layouts.",
          image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
          technologies: ["React", "Vite", "Leaflet", "Real-time GPS"],
          demoLink: "https://tw-truck-map.vercel.app/"
        },
        {
          title: "Notebook-APP",
          description: "Full-stack note-taking app built with React, TypeScript, and Vite. Demonstrates component-driven architecture, custom hooks, and end-to-end ownership across UI, REST API, and database design.",
          image: "https://images.unsplash.com/photo-1517842645767-c639042777db?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
          technologies: ["React", "TypeScript", "Vite", "REST API"],
          demoLink: "https://notebook-app-aawu.vercel.app/"
        },
        {
          title: "Weather-APP",
          description: "A modern, responsive application built with React, TypeScript, and Vite, providing real-time weather updates and a 14-day forecast for cities worldwide. It features a clean, dynamic UI with day/night modes, location search, and is powered by the Open-Meteo API.",
          image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
          technologies: ["React", "TypeScript", "Vite", "Open-Meteo API"],
          demoLink: "https://weather-app-aawu.vercel.app/"
        },
        {
          title: "Portfolio Website",
          description: "A personal portfolio website built with Vue.js and Vuetify, featuring a futuristic cyber-HUD dark theme, holographic gradients, and smooth animations.",
          image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
          technologies: ["Vue.js", "Vuetify", "SCSS", "Responsive Design"],
          demoLink: "https://aaronwu-portfolio.vercel.app/",
        },
      ]
    };
  }
};
</script>

<style lang="scss" scoped>
.projects-container {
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

.subtitle-text {
  color: #9aa6c8;
}

.body-text {
  color: #9aa6c8 !important;
}

.glass-card {
  background: rgba(13, 18, 38, 0.6) !important;
  backdrop-filter: blur(18px);
  border: 1px solid rgba(140, 160, 220, 0.14);
  border-radius: 4px;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    border-color: rgba(0, 229, 255, 0.4);
    background: rgba(13, 18, 38, 0.9) !important;
    box-shadow: 0 25px 50px -15px rgba(0, 0, 0, 0.6), 0 0 40px -15px rgba(0, 229, 255, 0.35);

    .project-image {
      transform: scale(1.05);
      filter: saturate(1.3) hue-rotate(-8deg);
    }

    .project-index {
      color: #00e5ff;
      text-shadow: 0 0 10px rgba(0, 229, 255, 0.7);
    }
  }

  .card-decoration {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(to right, #00e5ff, #b16cff, #ff2bd6);
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 4;
  }

  &:hover .card-decoration {
    opacity: 1;
  }
}

.project-image {
  transition: transform 0.5s ease, filter 0.5s ease;
}

.project-title {
  font-family: 'Space Grotesk', sans-serif;
  white-space: normal; /* Vuetify 3 card titles default to one line with ellipsis */
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.8);
}

.project-index {
  font-size: 0.85rem;
  color: rgba(0, 229, 255, 0.6);
  transition: all 0.3s ease;
}

.tech-chip {
  background: rgba(0, 229, 255, 0.07) !important;
  border-color: rgba(0, 229, 255, 0.35) !important;
  color: #00e5ff !important;
  letter-spacing: 0.5px;
}

.action-btn {
  color: #00e5ff !important;
  text-transform: none;
  letter-spacing: 1.5px;
  font-size: 0.75rem !important;

  &:hover {
    background: rgba(0, 229, 255, 0.1);
    box-shadow: 0 0 18px -5px rgba(0, 229, 255, 0.4);
  }
}

.action-btn-icon {
  color: #9aa6c8 !important;

  &:hover {
    color: #00e5ff !important;
    filter: drop-shadow(0 0 8px rgba(0, 229, 255, 0.7));
  }
}
</style>
