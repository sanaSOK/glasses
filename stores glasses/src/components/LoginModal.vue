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

        <!-- Quick Demo One-Click Sign In -->
        <div class="quick-login-box">
          <span class="quick-label">QUICK DEMO ACCESSIBLE ACCOUNTS</span>
          <div class="quick-buttons-row">
            <button type="button" class="btn-quick quick-super" @click="fillQuickAccount('superadmin')">
              <span class="q-badge">👑 Super Admin</span>
              <span class="q-email">superadmin@gmail.com</span>
            </button>
            <button type="button" class="btn-quick quick-admin" @click="fillQuickAccount('admin')">
              <span class="q-badge">🛡️ Store Admin</span>
              <span class="q-email">admin@gmail.com</span>
            </button>
          </div>
        </div>

        <div class="divider">
          <span>OR SIGN IN WITH GMAIL</span>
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
            <input 
              type="password" 
              v-model="password" 
              class="form-input" 
              placeholder="••••••••" 
              required 
            />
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
import { useGlassesSystem } from '../composables/useGlassesSystem';
import Icon from './Icon.vue';

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits(['close']);

const { loginWithGmail } = useGlassesSystem();

const email = ref('superadmin@gmail.com');
const password = ref('password123');
const isLoading = ref(false);
const errorMessage = ref('');

const fillQuickAccount = (accountType: 'superadmin' | 'admin') => {
  if (accountType === 'superadmin') {
    email.value = 'superadmin@gmail.com';
    password.value = 'password123';
  } else {
    email.value = 'admin@gmail.com';
    password.value = 'password123';
  }
};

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

.quick-login-box {
  background: var(--bg-input);
  padding: 16px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.quick-label {
  font-size: 0.68rem;
  font-weight: 800;
  color: var(--text-dim);
  letter-spacing: 0.05em;
  text-align: center;
}

.quick-buttons-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.btn-quick {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  background: rgba(255, 255, 255, 0.03);
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--system-a-color);
    background: rgba(6, 182, 212, 0.12);
  }
}

.q-badge {
  font-size: 0.76rem;
  font-weight: 800;
  color: var(--text-main);
}

.q-email {
  font-size: 0.68rem;
  color: var(--text-dim);
}

.divider {
  display: flex;
  align-items: center;
  text-align: center;
  color: var(--text-dim);
  font-size: 0.68rem;
  font-weight: 700;
  margin-bottom: 20px;

  &::before, &::after {
    content: '';
    flex: 1;
    border-bottom: 1px solid var(--border-color);
  }

  span {
    padding: 0 10px;
  }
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
</style>
