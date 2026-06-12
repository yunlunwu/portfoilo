<template>
  <v-container fluid class="contact-container py-16">
    <!-- Animated Background -->
    <cyber-background />

    <v-container class="relative">
      <v-row justify="center" class="mb-12">
        <v-col cols="12" class="text-center" v-reveal>
          <div class="section-tag font-mono mb-3">// NEW SESSION · ESTABLISH CONNECTION</div>
          <h1 class="text-h3 font-weight-bold mb-4 holo-text">
            Get In Touch
          </h1>
          <p class="text-h6 subtitle-text font-weight-light">
            Have a question or want to work together?
          </p>
        </v-col>
      </v-row>

      <v-row justify="center">
        <!-- Contact Info -->
        <v-col cols="12" md="5" lg="4" class="mb-8 mb-md-0">
          <div class="d-flex flex-column">
            <v-card v-reveal="{ direction: 'left' }" class="glass-card hud-corners pa-6 mb-4" elevation="0" href="mailto:davidwu92802@gmail.com">
              <div class="d-flex align-center">
                <div class="icon-box mr-4">
                  <v-icon color="#00e5ff" size="28">mdi-email</v-icon>
                </div>
                <div>
                  <div class="text-subtitle-2 label-text font-mono">EMAIL</div>
                  <div class="text-body-1 white--text font-weight-medium">davidwu92802@gmail.com</div>
                </div>
              </div>
            </v-card>

            <v-card v-reveal="{ direction: 'left', delay: 120 }" class="glass-card hud-corners pa-6 mb-4" elevation="0" href="https://www.linkedin.com/in/aaron-w-05582415a" target="_blank">
              <div class="d-flex align-center">
                <div class="icon-box mr-4">
                  <v-icon color="#b16cff" size="28">mdi-linkedin</v-icon>
                </div>
                <div>
                  <div class="text-subtitle-2 label-text font-mono">LINKEDIN</div>
                  <div class="text-body-1 white--text font-weight-medium">Aaron Wu</div>
                </div>
              </div>
            </v-card>

          </div>
        </v-col>

        <!-- Contact Form -->
        <v-col cols="12" md="7" lg="6">
          <v-card v-reveal="{ direction: 'right', delay: 100 }" class="glass-card hud-corners pa-8" elevation="0">
            <h2 class="text-h5 font-weight-bold mb-6 white--text">
              <span class="prompt-mark font-mono">❯</span> Send a Message
            </h2>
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
                  <button type="submit" class="submit-btn font-mono">
                    TRANSMIT MESSAGE
                    <v-icon right small color="#050510">mdi-send</v-icon>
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
import CyberBackground from "@/components/cyberBackground.vue";

export default {
  name: 'Contact',
  components: {
    CyberBackground,
  },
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

.label-text {
  color: #5b6585 !important;
  font-size: 0.7rem !important;
  letter-spacing: 2px;
}

.prompt-mark {
  color: #ff2bd6;
  margin-right: 8px;
}

.glass-card {
  background: rgba(13, 18, 38, 0.6) !important;
  backdrop-filter: blur(18px);
  border: 1px solid rgba(140, 160, 220, 0.14);
  border-radius: 4px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: rgba(0, 229, 255, 0.4);
    background: rgba(13, 18, 38, 0.85) !important;
    box-shadow: 0 0 40px -18px rgba(0, 229, 255, 0.4);
  }
}

.icon-box {
  width: 50px;
  height: 50px;
  border-radius: 4px;
  background: rgba(0, 229, 255, 0.06);
  border: 1px solid rgba(0, 229, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Form Styles */
.glass-input {
  width: 100%;
  background: rgba(5, 5, 16, 0.55);
  border: 1px solid rgba(140, 160, 220, 0.18);
  border-radius: 4px;
  padding: 16px;
  color: #eaf2ff;
  font-size: 1rem;
  transition: all 0.3s ease;
  outline: none;

  &:focus {
    border-color: #00e5ff;
    background: rgba(0, 229, 255, 0.04);
    box-shadow: 0 0 0 2px rgba(0, 229, 255, 0.12), 0 0 20px -6px rgba(0, 229, 255, 0.4);
  }

  &::placeholder {
    color: #5b6585;
  }

  &.textarea {
    resize: vertical;
    min-height: 120px;
  }
}

.submit-btn {
  width: 100%;
  background: linear-gradient(100deg, #00e5ff, #4dd8ff);
  color: #050510;
  border: none;
  padding: 16px;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 2.5px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 30px rgba(0, 229, 255, 0.5);
  }

  &:active {
    transform: translateY(0);
  }
}
</style>
