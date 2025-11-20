<template>
  <v-container fluid class="resume-container py-16">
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
            Resume
          </h1>
          <div class="d-flex justify-center">
            <v-btn
              href="/static/img/resume/AaronWu_Resume.PDF"
              download="aaronwu_resume"
              target="_blank"
              class="download-btn"
              x-large
            >
              <span class="mr-2">Download PDF</span>
              <v-icon small>mdi-download</v-icon>
            </v-btn>
          </div>
        </v-col>
      </v-row>

      <v-row>
        <!-- Education Column -->
        <v-col cols="12" md="6" class="mb-8 mb-md-0">
          <v-card class="glass-card pa-6 h-100" elevation="0">
            <h2 class="text-h4 font-weight-bold mb-8 white--text d-flex align-center">
              <v-icon color="#64ffda" class="mr-4" size="36">mdi-school</v-icon>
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
                  <div class="year-badge mb-2">{{ edu.year }}</div>
                  <h3 class="text-h6 font-weight-bold white--text mb-1">{{ edu.title }}</h3>
                  <div class="grey--text text--lighten-2" v-html="edu.description"></div>
                </div>
              </div>
            </div>
          </v-card>
        </v-col>

        <!-- Experience Column -->
        <v-col cols="12" md="6">
          <v-card class="glass-card pa-6 h-100" elevation="0">
            <h2 class="text-h4 font-weight-bold mb-8 white--text d-flex align-center">
              <v-icon color="#bd34fe" class="mr-4" size="36">mdi-briefcase</v-icon>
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
                  <div class="year-badge secondary mb-2">{{ exp.year }}</div>
                  <h3 class="text-h6 font-weight-bold white--text mb-1">{{ exp.title }}</h3>
                  <div class="grey--text text--lighten-2">{{ exp.description }}</div>
                </div>
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <!-- Skills Section -->
      <v-row class="mt-12">
        <v-col cols="12">
          <v-card class="glass-card pa-8" elevation="0">
            <h2 class="text-h4 font-weight-bold mb-8 white--text text-center">Technical Skills</h2>
            
            <v-row>
              <v-col cols="12" md="6">
                <h3 class="text-h6 font-weight-bold mb-6 white--text d-flex align-center">
                  <v-icon color="#64ffda" class="mr-2">mdi-code-tags</v-icon>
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
                  <v-icon color="#bd34fe" class="mr-2">mdi-server</v-icon>
                  Back-end & Others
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
export default {
  name: "Resume",
  data() {
    return {
      educations: [
        {
          year: '2015',
          title: 'IES Foundation (Brisbane, AU)',
          description: 'Laid the information technology foundation before entering University.'
        },
        {
          year: '2020',
          title: 'The University of Queensland',
          description: 'Bachelor of Software Engineering (Honours)<br>• Member of student council<br>• Member of UQ TASIA team<br>• Member of BSA (Brisbane student association)<br>• Engineering Undergraduate society (EUS) member' 
        }
      ],
      experience: [
        {
          year: '2016',
          title: 'Australia Post',
          description: 'Counter staff - Customer service and logistics management.'
        },
        {
          year: '2019',
          title: 'Front-end Developer',
          description: 'SPACE Platform company, AU - Collaborated with stakeholders during development processes to confirm creative proposals and design best practices.'
        },
        {
          year: '2020',
          title: 'Web Developer',
          description: 'Rainbow tech company, Taiwan - Undertake company website development and maintenance.'
        }
      ],
      frontendSkills: [
        "JavaScript (ES6+)", "HTML5 & CSS3", "Vue.js / Nuxt.js", "Vuetify / Tailwind", "React", "PWA"
      ],
      backendSkills: [
        "Python", "Java", "PHP", "C Language", "Linux / Docker / Nginx", "Matlab / Machine Learning"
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
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.glass-card {
  background: rgba(17, 34, 64, 0.75) !important;
  backdrop-filter: blur(16px);
  border: 1px solid rgba(100, 255, 218, 0.1);
  border-radius: 16px;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: rgba(100, 255, 218, 0.3);
    background: rgba(17, 34, 64, 0.9) !important;
  }
}

/* Timeline Styles */
.timeline-wrapper {
  position: relative;
  border-left: 2px solid rgba(255, 255, 255, 0.1);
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
    background: #64ffda;
    box-shadow: 0 0 10px rgba(100, 255, 218, 0.5);
    
    &.secondary {
      background: #bd34fe;
      box-shadow: 0 0 10px rgba(189, 52, 254, 0.5);
    }
  }
}

.year-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  background: rgba(100, 255, 218, 0.1);
  color: #64ffda;
  font-size: 0.85rem;
  font-weight: 600;
  border: 1px solid rgba(100, 255, 218, 0.3);
  
  &.secondary {
    background-color: transparent !important;
    color: #bd34fe;
    border-color: rgba(189, 52, 254, 0.3);
  }
}

/* Skills Styles */
.skills-grid {
  display: grid;
  gap: 20px;
}

.skill-item {
  .skill-name {
    color: #fff;
    margin-bottom: 8px;
    font-size: 0.95rem;
  }
  
  .skill-bar {
    height: 6px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 3px;
    overflow: hidden;
    
    .skill-progress {
      height: 100%;
      background: #64ffda;
      border-radius: 3px;
      box-shadow: 0 0 10px rgba(100, 255, 218, 0.3);
      
      &.secondary {
        background: #bd34fe;
        box-shadow: 0 0 10px rgba(189, 52, 254, 0.3);
      }
    }
  }
}

/* Download Button */
.download-btn {
  background: transparent !important;
  border: 1px solid #64ffda;
  color: #64ffda !important;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(100, 255, 218, 0.1) !important;
    box-shadow: 0 0 20px rgba(100, 255, 218, 0.2);
    transform: translateY(-2px);
  }
}
</style>