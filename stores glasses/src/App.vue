<template>
  <div class="app-container">
    <!-- Public Website Storefront View (Route: / or /store) -->
    <PublicWebsiteView 
      v-if="isPublicWebsite" 
      @open-order-modal="isOrderModalOpen = true"
      @open-login-modal="openLoginModal('login')"
      @open-signup-modal="openLoginModal('signup')"
    />

    <!-- Admin Portals Management View (Route: /super-admin, /admin, /master) -->
    <template v-else>
      <!-- Top Fixed Header -->
      <HeaderNav 
        @open-order-modal="isOrderModalOpen = true"
        @open-transfer-modal="openTransferModal(null)"
        @open-login-modal="openLoginModal('login')"
        @open-signup-modal="openLoginModal('signup')"
      />

      <!-- App Body Layout (Sidebar + Main Content Area) -->
      <div class="main-layout">
        <!-- Sidebar Navigation -->
        <SidebarNav />

        <!-- Active Content View Area -->
        <main class="content-area">
          <!-- Portal 1: 👑 Super Admin Portal (/super-admin or /systemA) -->
          <SystemAView 
            v-if="isSuperAdmin" 
            @quick-transfer="openTransferModal"
            @open-order-modal="isOrderModalOpen = true"
            @open-frame-modal="isFrameModalOpen = true"
          />

          <!-- Portal 2: 🛡️ Store Admin Portal (/admin or /systemB) -->
          <SystemBView 
            v-else-if="isStoreAdmin" 
            @quick-transfer="openTransferModal"
            @open-order-modal="isOrderModalOpen = true"
            @open-frame-modal="isFrameModalOpen = true"
          />

          <!-- Combined Master Executive View (/master) -->
          <MasterView 
            v-else 
            @open-transfer-modal="openTransferModal(null)"
            @open-order-modal="isOrderModalOpen = true"
            @open-frame-modal="isFrameModalOpen = true"
          />
        </main>
      </div>
    </template>

    <!-- Modals -->
    <LoginModal
      :isOpen="isLoginModalOpen"
      :initialMode="loginModalMode"
      @close="isLoginModalOpen = false"
    />

    <SignUpModal
      :isOpen="isSignUpModalOpen"
      @close="isSignUpModalOpen = false"
      @switch-to-login="() => { isSignUpModalOpen = false; openLoginModal('login'); }"
    />

    <NewOrderModal 
      :isOpen="isOrderModalOpen" 
      @close="isOrderModalOpen = false" 
    />

    <NewFrameModal
      :isOpen="isFrameModalOpen"
      @close="isFrameModalOpen = false"
    />

    <CrossStoreTransferModal 
      :isOpen="isTransferModalOpen" 
      :preselectedFrame="selectedTransferFrame"
      @close="isTransferModalOpen = false" 
    />

    <!-- Toast Notifications Toast Container -->
    <div class="toast-container">
      <div 
        v-for="toast in toasts" 
        :key="toast.id" 
        class="toast-item glass-panel animate-fade-in"
        :class="`toast-${toast.type}`"
      >
        <div class="toast-content">
          <h5 class="toast-title">{{ toast.title }}</h5>
          <p class="toast-msg">{{ toast.message }}</p>
        </div>
        <button class="toast-close" @click="removeToast(toast.id)">
          <Icon name="x" size="14" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useGlassesSystem } from './composables/useGlassesSystem';
import { useRouter } from './router';
import type { FrameItem } from './types/glasses';
import PublicWebsiteView from './views/PublicWebsiteView.vue';
import HeaderNav from './components/common/HeaderNav.vue';
import SidebarNav from './components/common/SidebarNav.vue';
import SystemAView from './views/SystemAView.vue';
import SystemBView from './views/SystemBView.vue';
import MasterView from './views/MasterView.vue';
import NewOrderModal from './components/orders/NewOrderModal.vue';
import NewFrameModal from './components/frames/NewFrameModal.vue';
import LoginModal from './components/auth/LoginModal.vue';
import SignUpModal from './components/auth/SignUpModal.vue';
import CrossStoreTransferModal from './components/stores/CrossStoreTransferModal.vue';
import Icon from './components/common/Icon.vue';

const { toasts, removeToast } = useGlassesSystem();
const { isSuperAdmin, isStoreAdmin, isPublicWebsite } = useRouter();

const isLoginModalOpen = ref(false);
const isSignUpModalOpen = ref(false);
const loginModalMode = ref<'login' | 'signup'>('login');
const isOrderModalOpen = ref(false);
const isFrameModalOpen = ref(false);
const isTransferModalOpen = ref(false);
const selectedTransferFrame = ref<FrameItem | null>(null);

const openLoginModal = (mode: 'login' | 'signup' = 'login') => {
  loginModalMode.value = mode;
  if (mode === 'signup') {
    isSignUpModalOpen.value = true;
    isLoginModalOpen.value = false;
  } else {
    isLoginModalOpen.value = true;
    isSignUpModalOpen.value = false;
  }
};

const openTransferModal = (frame: FrameItem | null) => {
  selectedTransferFrame.value = frame;
  isTransferModalOpen.value = true;
};
</script>

<style>
@import './assets/main.css';

.app-container {
  min-height: 100vh;
  padding: 12px 20px 24px;
  max-width: 1600px;
  margin: 0 auto;
}

.main-layout {
  position: relative;
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.content-area {
  flex: 1;
  min-width: 0;
  margin-left: 280px;
}

.tab-view {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.transfers-header-banner {
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;

  h2 { font-size: 1.25rem; font-weight: 800; }
  p { font-size: 0.8rem; color: var(--text-muted); }
}

.toast-container {
  position: fixed;
  bottom: 24px;
  right: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 200;
  max-width: 360px;
}

.toast-item {
  padding: 12px 16px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  border-left: 4px solid var(--system-a-color);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}

.toast-success { border-left-color: #10b981; }
.toast-warning { border-left-color: #f59e0b; }
.toast-danger { border-left-color: #ef4444; }
.toast-info { border-left-color: #3b82f6; }

.toast-title {
  font-size: 0.85rem;
  font-weight: 700;
}

.toast-msg {
  font-size: 0.78rem;
  color: var(--text-muted);
}

.toast-close {
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 2px;
}

@media (max-width: 1024px) {
  .main-layout {
    flex-direction: column;
  }
  .content-area {
    margin-left: 0;
  }
}

@media (max-width: 640px) {
  .app-container {
    padding: 8px 12px 16px;
  }
  .toast-container {
    left: 12px;
    right: 12px;
    max-width: none;
    bottom: 12px;
  }
  .transfers-header-banner {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
}
</style>
