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

      <!-- Quick Action Buttons (Store Admin only) -->
      <button 
        v-if="userRole === 'admin'"
        class="btn-primary" 
        @click="$emit('open-order-modal')"
      >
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
      </div>

      <button v-else class="btn-secondary" @click="$emit('open-login-modal')">
        <Icon name="user" size="16" />
        <span>Sign In</span>
      </button>

      <!-- Single Active Flag Toggle Button (Clicking toggles language and switches active flag) -->
      <button 
        class="single-flag-btn" 
        @click="currentLang = currentLang === 'km' ? 'en' : 'km'"
        :title="currentLang === 'km' ? 'ភាសាខ្មែរ (ចុចដើម្បីប្តូរទៅ English)' : 'English (Click to switch to ភាសាខ្មែរ)'"
      >
        <img 
          v-if="currentLang === 'km'" 
          src="https://upload.wikimedia.org/wikipedia/commons/8/83/Flag_of_Cambodia.svg" 
          alt="Khmer Flag" 
          class="flag-single-img" 
        />
        <img 
          v-else 
          src="https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg" 
          alt="English Flag" 
          class="flag-single-img" 
        />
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
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import { useRouter } from '../../router';
import Icon from './Icon.vue';

defineEmits(['open-order-modal', 'open-transfer-modal', 'open-login-modal']);

const { 
  activeStore, 
  userRole, 
  currentUser,
  theme, 
  toggleTheme, 
  currentLang,
  t,
  toggleMobileSidebar,
  fetchBackendData,
  showToast 
} = useGlassesSystem();
const { isSuperAdmin, isStoreAdmin } = useRouter();

const handleSyncDatabase = async () => {
  await fetchBackendData();
  showToast('Database Synced', 'Successfully refreshed live records from MySQL/PostgreSQL database.', 'info');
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

.single-flag-btn {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background: var(--bg-input);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: var(--border-highlight);
    transform: translateY(-1px);
  }
}

.flag-single-img {
  width: 24px;
  height: 16px;
  object-fit: cover;
  border-radius: 3px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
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
</style>
