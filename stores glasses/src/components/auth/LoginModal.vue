<template>
  <Teleport to="body">
    <div v-if="isOpen" class="modal-overlay animate-fade-in" @click.self="$emit('close')">
      <div class="glass-panel modal-card auth-modal">
        <!-- Header -->
        <div class="auth-header">
          <div class="auth-icon-badge">
            <Icon name="glasses" size="28" color="#06b6d4" />
          </div>
          <h3>System Security Login</h3>
          <p>Sign in with your Gmail credentials to manage Store Systems</p>
        </div>

        <!-- Login Form -->
        <form @submit.prevent="handleLogin" class="auth-form">
          <div class="form-group">
            <label class="form-label required">Gmail Address</label>
            <input 
              type="email" 
              v-model="email" 
              class="form-input" 
              placeholder="e.g. superadmin@gmail.com" 
              required 
            />
          </div>

          <div class="form-group">
            <label class="form-label required">Password</label>
            <div class="password-input-wrapper">
              <input 
                :type="showPassword ? 'text' : 'password'" 
                v-model="password" 
                class="form-input password-input" 
                placeholder="••••••••" 
                required 
              />
              <button 
                type="button" 
                class="toggle-pwd-btn" 
                @click="showPassword = !showPassword" 
                :title="showPassword ? 'Hide password' : 'Show password'"
              >
                <Icon :name="showPassword ? 'eye-off' : 'eye'" size="18" color="#94a3b8" />
              </button>
            </div>
          </div>

          <div v-if="errorMessage" class="error-msg animate-fade-in">
            <Icon name="alert-triangle" size="16" />
            <span>{{ errorMessage }}</span>
          </div>

          <div class="auth-footer">
            <button type="button" class="btn-ghost" @click="$emit('close')">Cancel</button>
            <button type="submit" class="btn-primary" :disabled="isLoading">
              <span v-if="!isLoading">Sign In to Dashboard</span>
              <span v-else>Authenticating...</span>
            </button>
          </div>
        </form>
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

const emit = defineEmits(['close']);

const { loginWithGmail } = useGlassesSystem();

const email = ref('superadmin@gmail.com');
const password = ref('password123');
const showPassword = ref(false);
const isLoading = ref(false);
const errorMessage = ref('');

const handleLogin = async () => {
  isLoading.value = true;
  errorMessage.value = '';

  const result = await loginWithGmail(email.value, password.value);
  isLoading.value = false;

  if (result.success) {
    emit('close');
  } else {
    errorMessage.value = result.message || 'Login failed. Check email & password.';
  }
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  z-index: 120;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.auth-modal {
  width: 100%;
  max-width: 480px;
  padding: 32px;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-glass);
}

.auth-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
  margin-bottom: 24px;
}

.auth-icon-badge {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: rgba(6, 182, 212, 0.15);
  border: 1px solid rgba(6, 182, 212, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 6px;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text-muted);
}

.required::after {
  content: ' *';
  color: var(--danger);
}

.form-input {
  padding: 12px 14px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
  background: var(--bg-input);
  color: var(--text-main);
  font-size: 0.9rem;
}

.error-msg {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  border-radius: 8px;
  background: rgba(239, 68, 68, 0.15);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: #ef4444;
  font-size: 0.8rem;
}

.auth-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 12px;
}

.password-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.password-input {
  width: 100%;
  padding-right: 42px !important;
}

.toggle-pwd-btn {
  position: absolute;
  right: 12px;
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  transition: color 0.2s ease;

  &:hover {
    color: var(--text-main);
  }
}
</style>
