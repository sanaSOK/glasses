<template>
  <Teleport to="body">
    <div v-if="isOpen" class="modal-overlay animate-fade-in" @click.self="$emit('close')">
      <div class="glass-panel modal-card auth-super-card">
        <!-- Header -->
        <div class="auth-header">
          <button type="button" class="btn-close" @click="$emit('close')">
            <Icon name="x" size="20" />
          </button>
          
          <div class="badge-icon-cyan">
            <Icon name="shield" size="26" color="#06b6d4" />
          </div>
          <h2 class="auth-title">Super Admin Security Gateway</h2>
          <p class="auth-subtitle">Full Enterprise Operations, Global Analytics & System Management</p>
        </div>

        <!-- Scope Banner -->
        <div class="super-scope-banner">
          <span class="badge-tag">👑 UNRESTRICTED SYSTEM ACCESS</span>
          <span class="scope-text">Access System A Luxury, System B Express, Financial Analytics & User Profiles</span>
        </div>

        <!-- Quick Demo Chip -->
        <div class="demo-chip-bar">
          <span class="chip-title">Quick Demo Login:</span>
          <button type="button" class="btn-chip chip-super" @click="useDemoSuperAdmin">
            <Icon name="key" size="14" color="#06b6d4" />
            <span>Use Super Admin Demo Credentials</span>
          </button>
        </div>

        <!-- Form Body -->
        <form @submit.prevent="handleLogin" class="auth-form">
          <div class="form-group">
            <label class="form-label required">Username or Phone:</label>
            <div class="input-icon-group">
              <Icon name="user" size="18" color="#64748b" class="icon-left" />
              <input 
                type="text" 
                v-model="usernameOrPhone" 
                class="form-input with-left-icon" 
                placeholder="superadmin or 012345678" 
                required 
              />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label required">Password :</label>
            <div class="input-icon-group">
              <Icon name="lock" size="18" color="#64748b" class="icon-left" />
              <input 
                :type="showPassword ? 'text' : 'password'" 
                v-model="password" 
                class="form-input with-left-icon with-right-icon" 
                placeholder="••••••••" 
                required 
              />
              <button type="button" class="btn-toggle-eye" @click="showPassword = !showPassword">
                <Icon :name="showPassword ? 'eye-off' : 'eye'" size="18" color="#94a3b8" />
              </button>
            </div>
          </div>

          <div v-if="error" class="error-banner animate-fade-in">
            <Icon name="alert-triangle" size="16" />
            <span>{{ error }}</span>
          </div>

          <div class="auth-footer">
            <button type="button" class="btn-ghost" @click="$emit('close')">Cancel</button>
            <button type="submit" class="btn-super-submit" :disabled="isLoading">
              <Icon v-if="!isLoading" name="shield" size="18" />
              <span>{{ isLoading ? 'Signing In...' : 'Sign In as Super Admin' }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useGlassesSystem } from '../../../composables/useGlassesSystem';
import Icon from '../../common/Icon.vue';

defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits(['close', 'success']);

const { loginWithGmail } = useGlassesSystem();

const usernameOrPhone = ref('superadmin');
const password = ref('password123');
const showPassword = ref(false);
const isLoading = ref(false);
const error = ref('');

const useDemoSuperAdmin = () => {
  usernameOrPhone.value = 'superadmin';
  password.value = 'password123';
};

const handleLogin = async () => {
  isLoading.value = true;
  error.value = '';

  const result = await loginWithGmail(usernameOrPhone.value, password.value);
  isLoading.value = false;

  if (result.success) {
    emit('success');
    emit('close');
  } else {
    error.value = result.message || 'Super Admin login failed. Check username/phone & password.';
  }
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.82);
  backdrop-filter: blur(12px);
  z-index: 120;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.auth-super-card {
  position: relative;
  width: 100%;
  max-width: 480px;
  padding: 32px;
  border-radius: var(--radius-lg);
  border: 1px solid rgba(6, 182, 212, 0.35);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
}

.btn-close {
  position: absolute;
  top: 18px;
  right: 18px;
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 4px;
}

.auth-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
  margin-bottom: 16px;
}

.badge-icon-cyan {
  width: 58px;
  height: 58px;
  border-radius: 18px;
  background: rgba(6, 182, 212, 0.15);
  border: 1px solid rgba(6, 182, 212, 0.4);
  box-shadow: 0 0 20px rgba(6, 182, 212, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}

.auth-title {
  font-size: 1.5rem;
  font-weight: 900;
}

.auth-subtitle {
  font-size: 0.82rem;
  color: var(--text-muted);
}

.super-scope-banner {
  background: rgba(6, 182, 212, 0.1);
  border: 1px solid rgba(6, 182, 212, 0.3);
  padding: 12px 16px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 14px;
}

.badge-tag {
  font-size: 0.7rem;
  font-weight: 800;
  color: #06b6d4;
  letter-spacing: 0.05em;
}

.scope-text {
  font-size: 0.78rem;
  color: var(--text-muted);
}

.demo-chip-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  background: var(--bg-input);
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  margin-bottom: 16px;
}

.chip-title {
  font-size: 0.72rem;
  color: var(--text-dim);
  font-weight: 700;
}

.btn-chip {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 800;
  cursor: pointer;
  background: rgba(6, 182, 212, 0.15);
  border: 1px solid rgba(6, 182, 212, 0.3);
  color: #06b6d4;

  &:hover {
    background: rgba(6, 182, 212, 0.25);
  }
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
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

.input-icon-group {
  position: relative;
  display: flex;
  align-items: center;
}

.icon-left {
  position: absolute;
  left: 14px;
  pointer-events: none;
}

.form-input {
  width: 100%;
  padding: 12px 14px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
  background: var(--bg-input);
  color: var(--text-main);
  font-size: 0.9rem;
  outline: none;

  &:focus {
    border-color: #06b6d4;
  }
}

.with-left-icon {
  padding-left: 42px !important;
}

.with-right-icon {
  padding-right: 42px !important;
}

.btn-toggle-eye {
  position: absolute;
  right: 12px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px;
}

.error-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 8px;
  background: rgba(239, 68, 68, 0.15);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: #ef4444;
  font-size: 0.8rem;
}

.auth-footer {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
}

.btn-super-submit {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border-radius: var(--radius-md);
  background: var(--system-a-gradient);
  border: none;
  color: #fff;
  font-size: 0.9rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(6, 182, 212, 0.4);
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(6, 182, 212, 0.6);
  }
}
</style>
