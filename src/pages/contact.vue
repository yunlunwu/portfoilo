<template>
  <v-container fluid class="contact-container py-16">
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
            Get In Touch
          </h1>
          <p class="text-h6 grey--text text--lighten-1">
            Have a question or want to work together?
          </p>
        </v-col>
      </v-row>

      <v-row justify="center">
        <!-- Contact Info -->
        <v-col cols="12" md="5" lg="4" class="mb-8 mb-md-0">
          <div class="d-flex flex-column gap-4">
            <v-card class="glass-card pa-6 mb-4" elevation="0" href="mailto:davidwu92802@gmail.com">
              <div class="d-flex align-center">
                <div class="icon-box mr-4">
                  <v-icon color="#64ffda" size="28">mdi-email</v-icon>
                </div>
                <div>
                  <div class="text-subtitle-2 grey--text">Email</div>
                  <div class="text-body-1 white--text font-weight-medium">davidwu92802@gmail.com</div>
                </div>
              </div>
            </v-card>

            <v-card class="glass-card pa-6 mb-4" elevation="0" href="https://www.linkedin.com/in/aaron-w-05582415a" target="_blank">
              <div class="d-flex align-center">
                <div class="icon-box mr-4">
                  <v-icon color="#0077b5" size="28">mdi-linkedin</v-icon>
                </div>
                <div>
                  <div class="text-subtitle-2 grey--text">LinkedIn</div>
                  <div class="text-body-1 white--text font-weight-medium">Aaron Wu</div>
                </div>
              </div>
            </v-card>

            <v-card class="glass-card pa-6" elevation="0" href="https://facebook.com/wuyunlun" target="_blank">
              <div class="d-flex align-center">
                <div class="icon-box mr-4">
                  <v-icon color="#1877f2" size="28">mdi-facebook</v-icon>
                </div>
                <div>
                  <div class="text-subtitle-2 grey--text">Facebook</div>
                  <div class="text-body-1 white--text font-weight-medium">Aaron Wu</div>
                </div>
              </div>
            </v-card>
          </div>
        </v-col>

        <!-- Contact Form -->
        <v-col cols="12" md="7" lg="6">
          <v-card class="glass-card pa-8" elevation="0">
            <h2 class="text-h5 font-weight-bold mb-6 white--text">Send a Message</h2>
            <form ref="form" @submit.prevent="sendEmail">
              <v-row>
                <v-col cols="12">
                  <div class="input-group">
                    <input 
                      type="text" 
                      v-model="user_name" 
                      name="user_name" 
                      placeholder="Your Name"
                      required
                      class="glass-input"
                    >
                  </div>
                </v-col>
                <v-col cols="12">
                  <div class="input-group">
                    <input 
                      type="email" 
                      v-model="user_email" 
                      name="user_email" 
                      placeholder="Your Email"
                      required
                      class="glass-input"
                    >
                  </div>
                </v-col>
                <v-col cols="12">
                  <div class="input-group">
                    <textarea 
                      v-model="message" 
                      name="message" 
                      placeholder="Your Message"
                      required
                      class="glass-input textarea"
                      rows="5"
                    ></textarea>
                  </div>
                </v-col>
                <v-col cols="12">
                  <button type="submit" class="submit-btn">
                    Send Message
                    <v-icon right small color="black">mdi-send</v-icon>
                  </button>
                </v-col>
              </v-row>
            </form>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-container>
</template>

<script>
import emailjs from '@emailjs/browser';

export default {
  name: 'Contact',
  data() {
    return {
      user_name: '',
      user_email: '',
      message: '',
    }
  },
  methods: {
    sendEmail() {
      // Basic validation
      if (!this.user_name || !this.user_email || !this.message) return;

      emailjs.sendForm('service_33hsze8', 'template_1nv0nva', this.$refs.form, 'user_XxFSwk0iQhZYqps7CzOxA')
        .then((result) => {
            console.log('SUCCESS!', result.text);
            this.reset();
            alert('Message sent successfully!');
        }, (error) => {
            console.log('FAILED...', error.text);
            alert('Failed to send message. Please try again.');
        });
    },
    reset () {
      this.user_name = '';
      this.user_email = '';
      this.message = '';
    },
  }
}
</script>

<style lang="scss" scoped>
.contact-container {
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
  background-color: #0a192f;
}

/* Animated Background - Shared with Home */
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
    transform: translateY(-5px);
    border-color: rgba(100, 255, 218, 0.3);
    background: rgba(17, 34, 64, 0.9) !important;
  }
}

.icon-box {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Form Styles */
.glass-input {
  width: 100%;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 16px;
  color: #fff;
  font-size: 1rem;
  transition: all 0.3s ease;
  outline: none;
  
  &:focus {
    border-color: #64ffda;
    background: rgba(255, 255, 255, 0.1);
    box-shadow: 0 0 0 2px rgba(100, 255, 218, 0.1);
  }
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }
  
  &.textarea {
    resize: vertical;
    min-height: 120px;
  }
}

.submit-btn {
  width: 100%;
  background: #64ffda;
  color: #0a192f;
  border: none;
  border-radius: 8px;
  padding: 16px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  
  &:hover {
    background: #4cdbb9;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(100, 255, 218, 0.3);
  }
  
  &:active {
    transform: translateY(0);
  }
}
</style>