<template>
  <div class="admin-profiles-container animate-fade-in">
    <!-- Header Banner -->
    <div class="glass-panel profiles-banner">
      <div class="banner-title-box">
        <div class="icon-circle">
          <Icon name="user" size="24" color="#06b6d4" />
        </div>
        <div>
          <h2>System Admin Profiles & Accounts</h2>
          <p>Super Admin Overview of all registered Store Admin accounts across System A & System B</p>
        </div>
      </div>
      <button class="btn-primary" @click="isRegisterModalOpen = true">
        <Icon name="plus" size="18" />
        <span>Register New Admin</span>
      </button>
    </div>

    <!-- Admin Users Grid -->
    <div class="users-grid">
      <div 
        v-for="user in adminUsers" 
        :key="user.id" 
        class="glass-panel user-card"
        :class="user.role === 'super-admin' ? 'card-super' : 'card-admin'"
      >
        <div class="user-card-header">
          <div class="avatar-circle" :class="user.role === 'super-admin' ? 'av-super' : 'av-admin'">
            {{ user.email.charAt(0).toUpperCase() }}
          </div>
          <div class="role-badge" :class="user.role === 'super-admin' ? 'r-super' : 'r-admin'">
            <span>{{ user.role === 'super-admin' ? '👑 Super Admin' : '🛡️ Store Admin' }}</span>
          </div>
        </div>

        <div class="user-card-body">
          <h3 class="user-name">{{ user.name }}</h3>
          <span class="user-email-text">{{ user.email }}</span>

          <div class="user-meta-details">
            <div class="meta-row">
              <span class="meta-label">Assigned Store:</span>
              <span class="meta-val store-tag" :class="getStoreTagClass(user.store)">
                {{ getStoreLabel(user.store) }}
              </span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Status:</span>
              <span class="meta-val status-active">
                <span class="pulse-green"></span> Active & Verified
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Register New Admin Modal -->
    <Teleport to="body">
      <div v-if="isRegisterModalOpen" class="modal-overlay animate-fade-in" @click.self="isRegisterModalOpen = false">
        <div class="glass-panel modal-card auth-modal">
          <div class="modal-header">
            <div class="header-title">
              <Icon name="user" size="22" color="#06b6d4" />
              <h3>Register New Admin Account</h3>
            </div>
            <button class="close-btn" @click="isRegisterModalOpen = false">
              <Icon name="x" size="20" />
            </button>
          </div>

          <form @submit.prevent="handleRegister" class="auth-form">
            <div class="form-group">
              <label class="form-label required">Gmail Address</label>
              <input 
                type="email" 
                v-model="regForm.email" 
                class="form-input" 
                placeholder="e.g. optometrist@gmail.com" 
                required 
              />
            </div>

            <div class="form-group">
              <label class="form-label required">Full Name</label>
              <input 
                type="text" 
                v-model="regForm.name" 
                class="form-input" 
                placeholder="e.g. Dr. Sarah Lin" 
                required 
              />
            </div>

            <div class="form-group">
              <label class="form-label required">Password</label>
              <div class="password-input-wrapper">
                <input 
                  :type="showPassword ? 'text' : 'password'" 
                  v-model="regForm.password" 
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

            <!-- Custom Manual Text Input for Assigned Store Scope -->
            <div class="form-group">
              <label class="form-label required">Assigned Store Scope</label>
              <input 
                type="text" 
                v-model="regForm.store" 
                class="form-input" 
                placeholder="e.g. System B (Express Store)" 
                required 
              />
            </div>

            <div v-if="regError" class="error-msg">
              <Icon name="alert-triangle" size="16" />
              <span>{{ regError }}</span>
            </div>

            <div class="modal-footer">
              <button type="button" class="btn-ghost" @click="isRegisterModalOpen = false">Cancel</button>
              <button type="submit" class="btn-primary" :disabled="isSubmitting">
                <span>Create Admin Profile</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import Icon from '../common/Icon.vue';

const { adminUsers, fetchAdminUsers, registerNewAdminUser } = useGlassesSystem();

const isRegisterModalOpen = ref(false);
const isSubmitting = ref(false);
const showPassword = ref(false);
const regError = ref('');

const regForm = reactive({
  email: '',
  name: '',
  password: 'password123',
  role: 'admin' as 'super-admin' | 'admin',
  store: 'System B (Express Store)'
});

const getStoreLabel = (store: string) => {
  if (store === 'A') return 'System A (Luxury)';
  if (store === 'B') return 'System B (Express)';
  if (store === 'ALL') return 'All Systems (Global)';
  return store || 'System Store';
};

const getStoreTagClass = (store: string) => {
  if (store === 'A') return 't-a';
  if (store === 'B') return 't-b';
  return 't-all';
};

const handleRegister = async () => {
  isSubmitting.value = true;
  regError.value = '';

  const res = await registerNewAdminUser({ 
    email: regForm.email,
    name: regForm.name,
    password: regForm.password,
    role: 'admin',
    store: regForm.store as any
  });
  isSubmitting.value = false;

  if (res.success) {
    isRegisterModalOpen.value = false;
    regForm.email = '';
    regForm.name = '';
    regForm.store = 'System B (Express Store)';
  } else {
    regError.value = res.message || 'Failed to register admin profile';
  }
};

onMounted(() => {
  fetchAdminUsers();
});
</script>

<style scoped>
.admin-profiles-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.profiles-banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-radius: var(--radius-lg);
}

.banner-title-box {
  display: flex;
  align-items: center;
  gap: 16px;
}

.icon-circle {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: rgba(6, 182, 212, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
}

.users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
}

.user-card {
  padding: 24px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 18px;
  position: relative;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
  }
}

.card-super {
  border-color: rgba(6, 182, 212, 0.3);
}

.card-admin {
  border-color: rgba(168, 85, 247, 0.3);
}

.user-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.avatar-circle {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  font-size: 1.2rem;
  font-weight: 800;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.av-super {
  background: linear-gradient(135deg, #06b6d4, #10b981);
  box-shadow: 0 0 12px rgba(6, 182, 212, 0.4);
}

.av-admin {
  background: linear-gradient(135deg, #a855f7, #ec4899);
  box-shadow: 0 0 12px rgba(168, 85, 247, 0.4);
}

.role-badge {
  font-size: 0.76rem;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 99px;
}

.r-super {
  background: rgba(6, 182, 212, 0.15);
  color: #06b6d4;
  border: 1px solid rgba(6, 182, 212, 0.3);
}

.r-admin {
  background: rgba(168, 85, 247, 0.15);
  color: #c084fc;
  border: 1px solid rgba(168, 85, 247, 0.3);
}

.user-card-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.user-name {
  font-size: 1.1rem;
  font-weight: 800;
}

.user-email-text {
  font-size: 0.85rem;
  color: var(--text-dim);
  font-family: var(--font-mono);
  margin-bottom: 12px;
}

.user-meta-details {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid var(--border-color);
}

.meta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
}

.meta-label {
  color: var(--text-muted);
}

.store-tag {
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 0.75rem;
}

.t-a { background: rgba(6, 182, 212, 0.15); color: #06b6d4; }
.t-b { background: rgba(168, 85, 247, 0.15); color: #c084fc; }
.t-all { background: rgba(16, 185, 129, 0.15); color: #10b981; }

.status-active {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #10b981;
  font-weight: 700;
  font-size: 0.78rem;
}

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

.modal-card {
  width: 100%;
  max-width: 480px;
  padding: 28px;
  border-radius: var(--radius-lg);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
}

.header-title {
  display: flex;
  align-items: center;
  gap: 10px;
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

.form-input, .form-select {
  padding: 10px 14px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
  background: var(--bg-input);
  color: var(--text-main);
  font-size: 0.88rem;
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

.error-msg {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  border-radius: 8px;
  background: rgba(239, 68, 68, 0.15);
  color: #ef4444;
  font-size: 0.8rem;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 16px;
}

.close-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
}
</style>
