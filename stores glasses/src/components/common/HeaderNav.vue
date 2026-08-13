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

      <!-- Cart Icon Button -->
      <button 
        class="cart-btn" 
        @click="handleCartClick" 
        title="View Cart & Orders"
      >
        <Icon name="shopping-cart" size="20" />
        <span v-if="pendingOrdersCount > 0" class="cart-badge">{{ pendingOrdersCount }}</span>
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
      <div v-if="currentUser" class="profile-badge-wrap">
        <!-- Clickable Badge -->
        <div
          class="user-profile-badge"
          :class="{ 'badge-open': profileOpen }"
          @click="profileOpen = !profileOpen"
          :title="`Signed in as ${currentUser.email}`"
          style="cursor:pointer"
        >
          <img v-if="userPhoto" :src="userPhoto" class="user-avatar-img" alt="Profile" />
          <span v-else class="user-avatar" :class="currentUser.role === 'super-admin' ? 'av-super' : 'av-admin'">
            {{ currentUser.email.charAt(0).toUpperCase() }}
          </span>
          <div class="user-info">
            <span class="user-email">{{ currentUser.email }}</span>
            <span class="user-role-tag">{{ currentUser.role === 'super-admin' ? 'Super Admin' : 'Store Admin' }}</span>
          </div>
          <Icon name="chevron-down" size="14" :style="{ transform: profileOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }" />
        </div>

        <!-- ── Super Admin Profile Card ── -->
        <Teleport to="body">
          <div v-if="profileOpen && currentUser.role === 'super-admin'" class="profile-card-overlay" @click.self="profileOpen = false">
            <div class="profile-card super-profile-card">
              <button class="profile-card-close" @click="profileOpen = false">
                <Icon name="x" size="16" />
              </button>
              <div class="pc-avatar-row">
                <img v-if="superAdminPhoto" :src="superAdminPhoto" class="pc-avatar-img" alt="Profile Photo" />
                <div v-else class="pc-avatar av-super">S</div>
                <div>
                  <span class="pc-role-chip super-chip">👑 Super Admin Executive</span>
                  <h3 class="pc-name">{{ superAdminName }}</h3>
                  <span class="pc-email">superadmin@gmail.com</span>
                </div>
              </div>
              <div class="pc-divider"></div>
              <div class="pc-info-list">
                <div class="pc-info-row">
                  <span class="pc-info-lbl">Assigned Scope</span>
                  <span class="pc-info-val cyan">System A (Luxury Flagship)</span>
                </div>
                <div class="pc-info-row">
                  <span class="pc-info-lbl">Privileges</span>
                  <span class="pc-info-val">Full Global Operations</span>
                </div>
                <div class="pc-info-row">
                  <span class="pc-info-lbl">Status</span>
                  <span class="pc-info-val green"><span class="pc-dot green"></span>Active &amp; Verified</span>
                </div>
              </div>
              <div class="pc-divider"></div>
              <button class="pc-signout-btn" @click="() => { profileOpen = false; logoutUser(); }">
                <Icon name="sign-out" size="16" />
                <span>Sign Out Session</span>
              </button>
            </div>
          </div>
        </Teleport>

        <!-- ── Store Admin Profile Card ── -->
        <Teleport to="body">
          <div v-if="profileOpen && currentUser.role === 'admin'" class="profile-card-overlay" @click.self="profileOpen = false">
            <div class="profile-card admin-profile-card">
              <button class="profile-card-close" @click="profileOpen = false">
                <Icon name="x" size="16" />
              </button>
              <div class="pc-avatar-row">
                <img v-if="storeAdminPhoto" :src="storeAdminPhoto" class="pc-avatar-img" alt="Profile Photo" />
                <div v-else class="pc-avatar av-admin">A</div>
                <div>
                  <span class="pc-role-chip admin-chip">🛡️ Store Admin Manager</span>
                  <h3 class="pc-name">{{ storeAdminName }}</h3>
                  <span class="pc-email">admin@gmail.com</span>
                </div>
              </div>
              <div class="pc-divider"></div>
              <div class="pc-info-list">
                <div class="pc-info-row">
                  <span class="pc-info-lbl">Assigned Store</span>
                  <span class="pc-info-val violet">System B (Express Smart)</span>
                </div>
                <div class="pc-info-row">
                  <span class="pc-info-lbl">Privileges</span>
                  <span class="pc-info-val">Store B Stock &amp; Prescription Orders</span>
                </div>
                <div class="pc-info-row">
                  <span class="pc-info-lbl">Status</span>
                  <span class="pc-info-val green"><span class="pc-dot green"></span>Active &amp; Verified</span>
                </div>
              </div>
              <div class="pc-divider"></div>
              <button class="pc-signout-btn" @click="() => { profileOpen = false; logoutUser(); }">
                <Icon name="sign-out" size="16" />
                <span>Sign Out Session</span>
              </button>
            </div>
          </div>
        </Teleport>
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
import { computed, ref } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import { useRouter } from '../../router';
import Icon from './Icon.vue';

defineEmits(['open-order-modal', 'open-transfer-modal', 'open-login-modal', 'open-signup-modal']);

const { 
  activeTab,
  activeStore, 
  userRole, 
  currentUser,
  filteredOrders,
  userPhoto,
  superAdminPhoto,
  storeAdminPhoto,
  superAdminProfile,
  storeAdminProfile,
  logoutUser,
  theme, 
  toggleTheme, 
  currentLang,
  t,
  toggleMobileSidebar,
  fetchBackendData,
  showToast 
} = useGlassesSystem();
const { isSuperAdmin, isStoreAdmin } = useRouter();

const profileOpen = ref(false);

const pendingOrdersCount = computed(() => filteredOrders.value.filter(o => o.stage !== 'Delivered').length);

const handleCartClick = () => {
  activeTab.value = 'orders';
  showToast('Cart & Orders', `Opened active orders list (${pendingOrdersCount.value} pending)`, 'info');
};

const superAdminName = computed(() => superAdminProfile.value?.name || 'Super Admin Executive');
const storeAdminName = computed(() => storeAdminProfile.value?.name || 'System B Store Admin');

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

.cart-btn {
  position: relative;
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
    background: rgba(6, 182, 212, 0.15);
    border-color: #06b6d4;
    color: #06b6d4;
    transform: translateY(-1px);
  }
}

.cart-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: 99px;
  background: linear-gradient(135deg, #06b6d4, #3b82f6);
  color: #ffffff;
  font-size: 0.65rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 8px rgba(6, 182, 212, 0.6);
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

/* ─── Profile Avatar & Dropdown Styles ─── */
.user-avatar-img {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
  border: 1.5px solid var(--system-b-color, #c084fc);
  flex-shrink: 0;
}

.profile-badge-wrap {
  position: relative;
}

.badge-open {
  border-color: rgba(6, 182, 212, 0.5) !important;
  background: rgba(255, 255, 255, 0.1) !important;
}

.av-super {
  background: linear-gradient(135deg, #06b6d4, #10b981) !important;
}

.av-admin {
  background: linear-gradient(135deg, #c084fc, #8b5cf6) !important;
}

/* ─── Floating Profile Card Overlay ─── */
.profile-card-overlay {
  position: fixed;
  inset: 0;
  z-index: 9998;
}

.profile-card {
  position: fixed;
  top: 74px;
  right: 24px;
  width: 310px;
  border-radius: 18px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 0;
  z-index: 9999;
  backdrop-filter: blur(24px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  animation: pc-drop 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes pc-drop {
  from { opacity: 0; transform: translateY(-10px) scale(0.96); }
  to   { opacity: 1; transform: translateY(0)     scale(1);    }
}

.super-profile-card {
  background: linear-gradient(160deg, rgba(6, 182, 212, 0.12) 0%, rgba(13, 19, 33, 0.96) 100%);
  border: 1px solid rgba(6, 182, 212, 0.3);
}

.admin-profile-card {
  background: linear-gradient(160deg, rgba(192, 132, 252, 0.12) 0%, rgba(13, 19, 33, 0.96) 100%);
  border: 1px solid rgba(192, 132, 252, 0.3);
}

.profile-card-close {
  position: absolute;
  top: 14px;
  right: 14px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--text-muted);
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;

  &:hover { background: rgba(255, 255, 255, 0.14); color: var(--text-main); }
}

.pc-avatar-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-bottom: 16px;
}

.pc-avatar-img {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(192, 132, 252, 0.5);
  box-shadow: 0 0 16px rgba(192, 132, 252, 0.4);
  flex-shrink: 0;
}

.pc-avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  font-size: 1.4rem;
  font-weight: 800;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pc-role-chip {
  display: inline-block;
  font-size: 0.68rem;
  font-weight: 700;
  padding: 2px 9px;
  border-radius: 99px;
  margin-bottom: 5px;
}

.super-chip {
  background: rgba(6, 182, 212, 0.15);
  color: #06b6d4;
  border: 1px solid rgba(6, 182, 212, 0.3);
}

.admin-chip {
  background: rgba(192, 132, 252, 0.15);
  color: #c084fc;
  border: 1px solid rgba(192, 132, 252, 0.3);
}

.pc-name {
  font-size: 0.95rem;
  font-weight: 800;
  margin-bottom: 2px;
}

.pc-email {
  font-size: 0.73rem;
  color: var(--text-muted);
}

.pc-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.07);
  margin: 12px 0;
}

.pc-info-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pc-info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.78rem;
}

.pc-info-lbl {
  color: var(--text-muted);
  font-weight: 600;
}

.pc-info-val {
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 6px;

  &.cyan   { color: #06b6d4; }
  &.violet { color: #c084fc; }
  &.green  { color: #10b981; }
}

.pc-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;

  &.green { background: #10b981; box-shadow: 0 0 6px #10b981; }
}

.pc-signout-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  height: 38px;
  border-radius: 10px;
  border: 1px solid rgba(239, 68, 68, 0.3);
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(239, 68, 68, 0.2);
    transform: translateY(-1px);
  }
}

.auth-btn-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-signup-nav {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: var(--radius-md);
  background: rgba(16, 185, 129, 0.15);
  border: 1px solid rgba(16, 185, 129, 0.35);
  color: #10b981;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(16, 185, 129, 0.25);
    border-color: rgba(16, 185, 129, 0.5);
    transform: translateY(-1px);
  }
}
</style>
