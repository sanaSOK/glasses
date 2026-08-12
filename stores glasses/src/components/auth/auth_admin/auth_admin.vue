<template>
  <Teleport to="body">
    <div v-if="isOpen" class="modal-overlay animate-fade-in" @click.self="$emit('close')">
      <div class="glass-panel modal-card auth-admin-card">
        <!-- Header -->
        <div class="auth-header">
          <button type="button" class="btn-close" @click="$emit('close')">
            <Icon name="x" size="20" />
          </button>
          
          <div class="badge-icon-purple">
            <Icon name="shield" size="26" color="#c084fc" />
          </div>
          <h2 class="auth-title">Store Admin Login</h2>
          <p class="auth-subtitle">Sign in to manage Branch Inventory, Orders & AR Fitting</p>
        </div>

        <!-- Store Scope Radio Selector -->
        <div class="form-group">
          <label class="form-label">Target Store Branch Scope</label>
          <div class="store-radio-grid">
            <label class="radio-card" :class="{ active: selectedStore === 'A' }">
              <input type="radio" v-model="selectedStore" value="A" hidden />
              <span class="dot dot-a"></span>
              <div>
                <span class="r-title">System A (Luxury)</span>
                <span class="r-sub">Titanium & Optics</span>
              </div>
            </label>

            <label class="radio-card" :class="{ active: selectedStore === 'B' }">
              <input type="radio" v-model="selectedStore" value="B" hidden />
              <span class="dot dot-b"></span>
              <div>
                <span class="r-title">System B (Express)</span>
                <span class="r-sub">Flex-Beta & Smart AR</span>
              </div>
            </label>
          </div>
        </div>

        <!-- Quick Demo Chip -->
        <div class="demo-chip-bar">
          <span class="chip-title">Quick Demo Login:</span>
          <div class="chip-buttons">
            <button type="button" class="btn-chip chip-cyan" @click="useDemoAdmin('A')">Store A Admin</button>
            <button type="button" class="btn-chip chip-purple" @click="useDemoAdmin('B')">Store B Admin</button>
          </div>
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
                placeholder="optometrist or 098765432" 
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
            <button type="submit" class="btn-admin-submit" :disabled="isLoading">
              <Icon v-if="!isLoading" name="shield" size="18" />
              <span>{{ isLoading ? 'Signing In...' : 'Sign In as Store Admin' }}</span>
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

const { loginWithGmail, activeStore } = useGlassesSystem();

const selectedStore = ref<'A' | 'B'>('B');
const usernameOrPhone = ref('optometrist');
const password = ref('password123');
const showPassword = ref(false);
const isLoading = ref(false);
const error = ref('');

const useDemoAdmin = (store: 'A' | 'B') => {
  selectedStore.value = store;
  usernameOrPhone.value = store === 'A' ? 'luxuryadmin' : 'optometrist';
  password.value = 'password123';
};

const handleLogin = async () => {
  isLoading.value = true;
  error.value = '';

  const result = await loginWithGmail(usernameOrPhone.value, password.value);
  isLoading.value = false;

  if (result.success) {
    activeStore.value = selectedStore.value;
    emit('success');
    emit('close');
  } else {
    error.value = result.message || 'Store Admin login failed. Please check your credentials.';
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

.auth-admin-card {
  position: relative;
  width: 100%;
  max-width: 480px;
  padding: 32px;
  border-radius: var(--radius-lg);
  border: 1px solid rgba(168, 85, 247, 0.35);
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
  margin-bottom: 20px;
}

.badge-icon-purple {
  width: 58px;
  height: 58px;
  border-radius: 18px;
  background: rgba(168, 85, 247, 0.15);
  border: 1px solid rgba(168, 85, 247, 0.4);
  box-shadow: 0 0 20px rgba(168, 85, 247, 0.35);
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

.store-radio-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.radio-card {
  padding: 10px 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
  background: var(--bg-input);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;

  &.active {
    border-color: #c084fc;
    background: rgba(168, 85, 247, 0.12);
  }
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.dot-a { background: #06b6d4; }
.dot-b { background: #c084fc; }

.r-title {
  display: block;
  font-size: 0.8rem;
  font-weight: 800;
}

.r-sub {
  font-size: 0.68rem;
  color: var(--text-dim);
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
  margin: 14px 0;
}

.chip-title {
  font-size: 0.72rem;
  color: var(--text-dim);
  font-weight: 700;
}

.chip-buttons {
  display: flex;
  gap: 6px;
}

.btn-chip {
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 0.72rem;
  font-weight: 800;
  cursor: pointer;
  border: 1px solid transparent;
}

.chip-cyan {
  background: rgba(6, 182, 212, 0.15);
  border-color: rgba(6, 182, 212, 0.3);
  color: #06b6d4;
}

.chip-purple {
  background: rgba(168, 85, 247, 0.15);
  border-color: rgba(168, 85, 247, 0.3);
  color: #c084fc;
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
    border-color: #c084fc;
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

.btn-admin-submit {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border-radius: var(--radius-md);
  background: var(--system-b-gradient);
  border: none;
  color: #fff;
  font-size: 0.9rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(168, 85, 247, 0.4);
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(168, 85, 247, 0.6);
  }
}
</style>
