<template>
  <v-container fluid class="projects-container py-16">
    <!-- Animated Background -->
    <div class="background-animation">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
      <div class="grid-overlay"></div>
    </div>

    <v-container class="relative">
      <v-row justify="center" class="mb-12">
        <v-col cols="12" class="text-center">
          <h1 class="text-h3 font-weight-bold mb-4 white--text gradient-text">
            My Projects
          </h1>
          <p class="text-h6 grey--text text--lighten-1">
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
            class="project-card glass-card flex-grow-1 d-flex flex-column"
            elevation="0"
          >
            <div class="card-decoration"></div>
            <v-img
              :src="project.image"
              height="200"
              class="white--text align-end project-image"
              gradient="to bottom, rgba(0,0,0,.1), rgba(0,0,0,.8)"
            >
              <v-card-title class="text-h5 font-weight-bold">{{ project.title }}</v-card-title>
            </v-img>

            <v-card-text class="flex-grow-1 pt-4">
              <div class="mb-4">
                <v-chip
                  v-for="tech in project.technologies"
                  :key="tech"
                  x-small
                  color="#64ffda"
                  outlined
                  class="mr-1 mb-1 glass-chip"
                >
                  {{ tech }}
                </v-chip>
              </div>
              <p class="grey--text text--lighten-2 text-body-1 font-weight-light">
                {{ project.description }}
              </p>
            </v-card-text>

            <v-card-actions class="pb-4 px-4">
              <v-btn
                v-if="project.demoLink"
                :href="project.demoLink"
                target="_blank"
                text
                class="action-btn"
              >
                <v-icon left small>mdi-open-in-new</v-icon> Live Demo
              </v-btn>
              <v-spacer></v-spacer>
              <v-btn
                v-if="project.repoLink"
                :href="project.repoLink"
                target="_blank"
                icon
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
          description: "A personal portfolio website built with Vue.js and Vuetify, featuring a modern dark theme, glassmorphism design, and smooth animations.",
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
  background-color: #0a192f;
}

/* Animated Background - Shared */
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

.gradient-text {
  background: linear-gradient(to right, #fff, #94a3b8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.glass-card {
  background: rgba(17, 34, 64, 0.75) !important;
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-10px);
    border-color: rgba(100, 255, 218, 0.3);
    background: rgba(17, 34, 64, 0.9) !important;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
    
    .project-image {
      transform: scale(1.05);
    }
  }
  
  .card-decoration {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(to right, #64ffda, #bd34fe);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover .card-decoration {
    opacity: 1;
  }
}

.project-image {
  transition: transform 0.5s ease;
}

.glass-chip {
  background: rgba(100, 255, 218, 0.1) !important;
  border-color: rgba(100, 255, 218, 0.3) !important;
  color: #64ffda !important;
}

.action-btn {
  color: #64ffda !important;
  text-transform: none;
  letter-spacing: 0.5px;
  
  &:hover {
    background: rgba(100, 255, 218, 0.1);
  }
}

.action-btn-icon {
  color: #a8b2d1 !important;
  
  &:hover {
    color: #64ffda !important;
  }
}
</style>
