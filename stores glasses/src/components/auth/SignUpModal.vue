<template>
  <Teleport to="body">
    <div v-if="isOpen" class="ref-modal-overlay animate-fade-in" @click.self="$emit('close')">
      <!-- Outer Card Container with Blue Backdrop & Decorative Shapes -->
      <div class="ref-modal-wrapper">
        <!-- Floating Decorative 3D Shapes -->
        <svg class="bg-shape shape-ribbon1" viewBox="0 0 200 200" fill="none">
          <path d="M20,100 C40,40 100,40 120,100 C140,160 180,140 190,120" stroke="rgba(255,255,255,0.22)" stroke-width="28" stroke-linecap="round"/>
        </svg>
        <svg class="bg-shape shape-ribbon2" viewBox="0 0 200 200" fill="none">
          <path d="M10,60 C60,10 140,90 180,140" stroke="rgba(255,255,255,0.18)" stroke-width="24" stroke-linecap="round"/>
        </svg>
        <div class="bg-blur-circle circle1"></div>
        <div class="bg-blur-circle circle2"></div>

        <!-- Glassmorphism Center Card -->
        <div class="ref-glass-card">
          <!-- Close Button -->
          <button type="button" class="ref-close-btn" @click="$emit('close')">
            <Icon name="x" size="20" color="#ffffff" />
          </button>

          <!-- Top Brand Header -->
          <div class="ref-card-header">
            <span class="ref-brand-tag">Optics System</span>
            <h2 class="ref-card-title">Sign up</h2>
          </div>

          <!-- Sign Up Form -->
          <form @submit.prevent="handleSignUp" class="ref-form">
            <!-- Field 1: Username or Phone -->
            <div class="ref-field-group">
              <label class="ref-label">Username or Phone</label>
              <input 
                type="text" 
                v-model="usernameOrPhone" 
                class="ref-input" 
                placeholder="storeowner or 012345678" 
                required 
              />
            </div>

            <!-- Field 2: Password -->
            <div class="ref-field-group">
              <label class="ref-label">Password</label>
              <div class="ref-input-wrap">
                <input 
                  :type="showPassword ? 'text' : 'password'" 
                  v-model="password" 
                  class="ref-input" 
                  placeholder="Password" 
                  required 
                />
                <button type="button" class="ref-pwd-eye" @click="showPassword = !showPassword">
                  <Icon :name="showPassword ? 'eye-off' : 'eye'" size="16" color="#64748b" />
                </button>
              </div>
            </div>

            <!-- Field 3: Store Name -->
            <div class="ref-field-group">
              <label class="ref-label">Store Name</label>
              <input 
                type="text" 
                v-model="storeName" 
                class="ref-input" 
                placeholder="Vision Care Optics & Eyewear" 
                required 
              />
            </div>

            <!-- Field 4: Address -->
            <div class="ref-field-group">
              <label class="ref-label">Address</label>
              <input 
                type="text" 
                v-model="address" 
                class="ref-input" 
                placeholder="St 271, Phnom Penh, Cambodia" 
                required 
              />
            </div>

            <div v-if="errorMessage" class="ref-error-banner animate-fade-in">
              <Icon name="alert-triangle" size="16" color="#ef4444" />
              <span>{{ errorMessage }}</span>
            </div>

            <button type="submit" class="ref-submit-btn" :disabled="isLoading">
              <span>{{ isLoading ? 'Creating Account...' : 'Sign up for free' }}</span>
            </button>

            <!-- Footer Switch Link -->
            <div class="ref-bottom-row">
              <span class="ref-bottom-text">Already have an account?</span>
              <button type="button" class="ref-register-link" @click="$emit('switch-to-login')">Sign in</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import Icon from '../common/Icon.vue';

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits(['close', 'switch-to-login']);

const { registerUser } = useGlassesSystem();

const usernameOrPhone = ref('');
const password = ref('');
const storeName = ref('');
const address = ref('');
const showPassword = ref(false);
const isLoading = ref(false);
const errorMessage = ref('');

const handleSignUp = async () => {
  if (!usernameOrPhone.value || !password.value || !storeName.value || !address.value) {
    errorMessage.value = 'Please fill out all required fields.';
    return;
  }

  isLoading.value = true;
  errorMessage.value = '';

  const result = await registerUser({
    usernameOrPhone: usernameOrPhone.value,
    password: password.value,
    storeName: storeName.value,
    address: address.value,
  });

  isLoading.value = false;

  if (result.success) {
    emit('close');
  } else {
    errorMessage.value = result.message || 'Registration failed. Please try again.';
  }
};
</script>

<style scoped>
.ref-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(10, 25, 47, 0.85);
  backdrop-filter: blur(12px);
  z-index: 120;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

/* Outer Card Container matching Reference Image */
.ref-modal-wrapper {
  position: relative;
  width: 100%;
  max-width: 780px;
  min-height: 520px;
  border-radius: 28px;
  background: linear-gradient(135deg, #1d6adb 0%, #0d4ba6 45%, #052456 100%);
  box-shadow: 0 25px 60px rgba(0, 20, 60, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.15);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

/* Floating Decorative 3D Shapes */
.bg-shape {
  position: absolute;
  pointer-events: none;
  z-index: 1;
}

.shape-ribbon1 {
  width: 320px;
  height: 320px;
  top: -40px;
  left: -40px;
  opacity: 0.6;
  filter: drop-shadow(0 15px 30px rgba(0, 0, 0, 0.3));
}

.shape-ribbon2 {
  width: 360px;
  height: 360px;
  bottom: -60px;
  right: -50px;
  opacity: 0.5;
  filter: drop-shadow(0 15px 30px rgba(0, 0, 0, 0.3));
}

.bg-blur-circle {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}

.circle1 {
  width: 240px;
  height: 240px;
  top: 10%;
  right: 5%;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.3) 0%, transparent 70%);
  filter: blur(40px);
}

.circle2 {
  width: 280px;
  height: 280px;
  bottom: 5%;
  left: 10%;
  background: radial-gradient(circle, rgba(2, 132, 199, 0.4) 0%, transparent 70%);
  filter: blur(50px);
}

/* Glassmorphism Inner Card */
.ref-glass-card {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 420px;
  padding: 34px 32px 30px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.28);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.35);
}

/* Close Button */
.ref-close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
}

/* Header Text */
.ref-card-header {
  margin-bottom: 16px;
}

.ref-brand-tag {
  display: block;
  font-size: 0.95rem;
  font-weight: 700;
  color: #ffffff;
  opacity: 0.95;
  letter-spacing: 0.2px;
}

.ref-card-title {
  font-size: 2.2rem;
  font-weight: 800;
  color: #ffffff;
  margin-top: 2px;
  line-height: 1.1;
  letter-spacing: -0.5px;
}

/* Form Fields */
.ref-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ref-field-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ref-label {
  font-size: 0.84rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.95);
}

.ref-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.ref-input {
  width: 100%;
  height: 40px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: #ffffff;
  color: #0f172a;
  font-size: 0.88rem;
  font-weight: 500;
  outline: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;

  &::placeholder {
    color: #94a3b8;
  }

  &:focus {
    border-color: #38bdf8;
    box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.3);
  }
}

.ref-pwd-eye {
  position: absolute;
  right: 12px;
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 4px;
}

/* Error Banner */
.ref-error-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 8px;
  background: rgba(239, 68, 68, 0.2);
  border: 1px solid rgba(239, 68, 68, 0.4);
  color: #ffffff;
  font-size: 0.78rem;
}

/* Submit Button */
.ref-submit-btn {
  width: 100%;
  height: 44px;
  border-radius: 10px;
  background: #061a3a;
  color: #ffffff;
  font-size: 0.92rem;
  font-weight: 700;
  border: none;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(3, 21, 50, 0.5);
  margin-top: 6px;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: #031128;
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(3, 21, 50, 0.7);
  }
}

/* Bottom Row Link */
.ref-bottom-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 10px;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.85);
}

.ref-bottom-text {
  color: rgba(255, 255, 255, 0.85);
}

.ref-register-link {
  background: transparent;
  border: none;
  color: #ffffff;
  font-weight: 800;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover {
    opacity: 0.9;
  }
}

@media (max-width: 640px) {
  .ref-modal-wrapper {
    padding: 20px 12px;
    border-radius: 20px;
  }
  .ref-glass-card {
    padding: 24px 20px 20px;
  }
  .ref-card-title {
    font-size: 1.8rem;
  }
}
</style>
