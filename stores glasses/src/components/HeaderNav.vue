<template>
  <header class="header-nav glass-panel" :class="navThemeClass">
    <!-- Brand Title -->
    <div class="brand-container">
      <!-- Mobile Menu Button -->
      <button class="mobile-menu-btn" @click="toggleMobileSidebar" title="Toggle Navigation Menu">
        <Icon name="layers" size="20" />
      </button>

      <div class="logo-badge" :class="badgeThemeClass">
        <Icon name="glasses" size="24" :color="headerIconColor" />
      </div>
      <div class="brand-text">
        <h1 class="brand-title">
          {{ dynamicTitlePrefix }} <span class="accent-text">{{ dynamicTitleAccent }}</span>
        </h1>
        <p class="brand-subtitle">{{ dynamicSubtitle }}</p>
      </div>
    </div>

    <!-- Central Role Portal Switcher -->
    <div class="system-switcher-container">
      <div class="switcher-bar">
        <!-- Portal 1: Super Admin Portal (System A) -->
        <button 
          v-if="userRole === 'super-admin'"
          class="switch-btn btn-a" 
          :class="{ active: isSuperAdmin || activeStore === 'A' }"
          @click="selectSystem('A', '/super-admin')"
        >
          <span class="indicator-dot dot-a"></span>
          <div class="btn-content">
            <span class="store-name">👑 Super Admin</span>
            <span class="store-type">/super-admin</span>
          </div>
          <span class="store-badge badge-a">${{ (systemAMetrics.revenue / 1000).toFixed(1) }}k</span>
        </button>

        <!-- Portal 2: Store Admin Portal (System B) -->
        <button 
          v-if="userRole === 'admin'"
          class="switch-btn btn-b" 
          :class="{ active: isStoreAdmin || activeStore === 'B' }"
          @click="selectSystem('B', '/admin')"
        >
          <span class="indicator-dot dot-b"></span>
          <div class="btn-content">
            <span class="store-name">🛡️ Store Admin</span>
            <span class="store-type">/admin</span>
          </div>
          <span class="store-badge badge-b">${{ (systemBMetrics.revenue / 1000).toFixed(1) }}k</span>
        </button>

        <!-- Portal 3: Combined Master Overview (Super Admin) -->
        <button 
          v-if="userRole === 'super-admin'"
          class="switch-btn btn-master" 
          :class="{ active: isMaster && activeStore === 'ALL' }"
          @click="selectSystem('ALL', '/')"
        >
          <Icon name="layers" size="16" />
          <div class="btn-content">
            <span class="store-name">📊 Master View</span>
            <span class="store-type">Combined</span>
          </div>
        </button>
      </div>
    </div>

    <!-- Right Header Controls -->
    <div class="controls-container">
      <!-- Sync DB & NestJS API Status Badge -->
      <button 
        class="api-status-badge" 
        @click="handleSyncDatabase" 
        title="Click to sync live data from MySQL/PostgreSQL Database"
      >
        <span class="pulse-green"></span>
        <span class="badge-text">Sync DB</span>
      </button>

      <!-- Quick Action Buttons -->
      <button 
        v-if="userRole === 'super-admin'"
        class="btn-secondary" 
        @click="$emit('open-transfer-modal')" 
        title="Transfer stock between System A & B"
      >
        <Icon name="arrow-left-right" size="16" color="#06b6d4" />
        <span class="btn-label">Stock Transfer</span>
      </button>

      <button class="btn-primary" @click="$emit('open-order-modal')">
        <Icon name="plus" size="18" />
        <span class="btn-label">New Order</span>
      </button>

      <!-- User Profile & Auth Badge -->
      <div v-if="currentUser" class="user-profile-badge" :title="`Signed in as ${currentUser.email}`">
        <span class="user-avatar">{{ currentUser.email.charAt(0).toUpperCase() }}</span>
        <div class="user-info">
          <span class="user-email">{{ currentUser.email }}</span>
          <span class="user-role-tag">{{ currentUser.role === 'super-admin' ? 'Super Admin' : 'Store Admin' }}</span>
        </div>
        <button class="btn-logout-icon" @click="logoutUser" title="Sign out">
          <Icon name="x" size="14" />
        </button>
      </div>

      <button v-else class="btn-secondary" @click="$emit('open-login-modal')">
        <Icon name="user" size="16" />
        <span>Sign In</span>
      </button>

      <!-- Theme Switcher -->
      <button class="theme-toggle-btn" @click="toggleTheme" :title="`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`">
        <Icon :name="theme === 'dark' ? 'sun' : 'moon'" size="20" />
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useGlassesSystem } from '../composables/useGlassesSystem';
import { useRouter } from '../router';
import Icon from './Icon.vue';

defineEmits(['open-order-modal', 'open-transfer-modal', 'open-login-modal']);

const { 
  activeStore, 
  systemAMetrics, 
  systemBMetrics, 
  userRole, 
  currentUser,
  logoutUser,
  theme, 
  toggleTheme, 
  toggleMobileSidebar,
  fetchBackendData,
  showToast 
} = useGlassesSystem();
const { navigateTo, isSuperAdmin, isStoreAdmin, isMaster } = useRouter();

const handleSyncDatabase = async () => {
  await fetchBackendData();
  showToast('Database Synced', 'Successfully refreshed live records from MySQL/PostgreSQL database.', 'info');
};

const selectSystem = (store: 'A' | 'B' | 'ALL', path: string) => {
  activeStore.value = store;
  navigateTo(path);
};

const dynamicTitlePrefix = computed(() => {
  if (isSuperAdmin.value || activeStore.value === 'A') return 'System A';
  if (isStoreAdmin.value || activeStore.value === 'B') return 'System B';
  return 'Enterprise';
});

const dynamicTitleAccent = computed(() => {
  if (isSuperAdmin.value || activeStore.value === 'A') return 'Super Admin';
  if (isStoreAdmin.value || activeStore.value === 'B') return 'Store Admin';
  return 'Master Suite';
});

const dynamicSubtitle = computed(() => {
  if (isSuperAdmin.value || activeStore.value === 'A') return '👑 Super Admin Portal • Global Operations & Flagship Luxury';
  if (isStoreAdmin.value || activeStore.value === 'B') return '🛡️ Store Admin Portal • Direct Express & Smart AR Eyewear';
  return 'Dual System Management & Prescription Engine';
});

const headerIconColor = computed(() => {
  if (isSuperAdmin.value || activeStore.value === 'A') return '#06b6d4';
  if (isStoreAdmin.value || activeStore.value === 'B') return '#c084fc';
  return '#06b6d4';
});

const badgeThemeClass = computed(() => {
  if (isSuperAdmin.value || activeStore.value === 'A') return 'badge-a-theme';
  if (isStoreAdmin.value || activeStore.value === 'B') return 'badge-b-theme';
  return 'badge-master-theme';
});

const navThemeClass = computed(() => {
  if (isSuperAdmin.value || activeStore.value === 'A') return 'nav-a';
  if (isStoreAdmin.value || activeStore.value === 'B') return 'nav-b';
  return 'nav-master';
});
</script>

<style scoped>
.header-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 24px;
  margin-bottom: 24px;
  border-radius: var(--radius-lg);
  position: sticky;
  top: 12px;
  z-index: 40;
  transition: all 0.3s ease;
}

.nav-a { border-bottom: 2px solid rgba(6, 182, 212, 0.5); }
.nav-b { border-bottom: 2px solid rgba(168, 85, 247, 0.5); }

.brand-container {
  display: flex;
  align-items: center;
  gap: 12px;
}

.mobile-menu-btn {
  display: none;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background: var(--bg-input);
  color: var(--text-main);
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.logo-badge {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(6, 182, 212, 0.12);
  border: 1px solid rgba(6, 182, 212, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 15px rgba(6, 182, 212, 0.2);
  flex-shrink: 0;
}

.badge-a-theme { background: rgba(6, 182, 212, 0.12); border-color: rgba(6, 182, 212, 0.3); }
.badge-b-theme { background: rgba(168, 85, 247, 0.12); border-color: rgba(168, 85, 247, 0.3); }

.brand-title {
  font-size: 1.25rem;
  font-weight: 800;
  line-height: 1.2;

  .accent-text {
    background: var(--system-a-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

.brand-subtitle {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.system-switcher-container {
  flex: 1;
  display: flex;
  justify-content: center;
  max-width: 640px;
  overflow-x: auto;

  &::-webkit-scrollbar {
    display: none;
  }
}

.switcher-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: 14px;
}

.switch-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.25s ease;
  white-space: nowrap;

  &:hover {
    color: var(--text-main);
    background: rgba(255, 255, 255, 0.05);
  }

  &.active {
    background: var(--bg-card);
    color: var(--text-main);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    border: 1px solid var(--border-highlight);
  }
}

.btn-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.store-name {
  font-size: 0.85rem;
  font-weight: 700;
  line-height: 1.1;
}

.store-type {
  font-size: 0.68rem;
  color: var(--text-dim);
}

.indicator-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.dot-a {
  background: var(--system-a-color);
  box-shadow: 0 0 8px var(--system-a-color);
}

.dot-b {
  background: var(--system-b-color);
  box-shadow: 0 0 8px var(--system-b-color);
}

.store-badge {
  font-size: 0.7rem;
  font-family: var(--font-mono);
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 6px;
}

.badge-a {
  background: rgba(6, 182, 212, 0.15);
  color: #06b6d4;
}

.badge-b {
  background: rgba(168, 85, 247, 0.15);
  color: #c084fc;
}

.controls-container {
  display: flex;
  align-items: center;
  gap: 10px;
}

.api-status-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 99px;
  font-size: 0.72rem;
  font-weight: 700;
  color: #10b981;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(16, 185, 129, 0.25);
    transform: translateY(-1px);
  }
}

.pulse-green {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 8px #10b981;
}

.theme-toggle-btn {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background: var(--bg-input);
  color: var(--text-main);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: var(--border-highlight);
  }
}

@media (max-width: 1024px) {
  .mobile-menu-btn {
    display: flex;
  }
  .brand-subtitle {
    display: none;
  }
}

@media (max-width: 900px) {
  .header-nav {
    flex-direction: column;
    align-items: stretch;
    gap: 14px;
    padding: 14px;
  }

  .brand-container {
    justify-content: space-between;
    width: 100%;
  }

  .controls-container {
    align-self: flex-end;
  }

  .system-switcher-container {
    max-width: 100%;
    width: 100%;
  }

  .switcher-bar {
    width: 100%;
    justify-content: space-between;
  }

  .switch-btn {
    flex: 1;
    justify-content: center;
    padding: 6px 10px;
  }

  .store-type {
    display: none;
  }

  .btn-label {
    display: none;
  }
}

.user-profile-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 10px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  border-radius: 99px;
}

.user-avatar {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--system-a-color);
  color: #fff;
  font-size: 0.76rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-info {
  display: flex;
  flex-direction: column;
}

.user-email {
  font-size: 0.75rem;
  font-weight: 700;
  max-width: 140px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-role-tag {
  font-size: 0.65rem;
  color: var(--text-dim);
}

.btn-logout-icon {
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 2px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: var(--danger);
  }
}
</style>
