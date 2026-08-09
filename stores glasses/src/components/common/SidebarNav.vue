<template>
  <!-- Mobile Backdrop -->
  <div 
    v-if="isMobileSidebarOpen" 
    class="sidebar-backdrop" 
    @click="isMobileSidebarOpen = false"
  ></div>

  <!-- Sidebar Component -->
  <aside 
    class="sidebar-nav glass-panel" 
    :class="{ 'mobile-open': isMobileSidebarOpen }"
  >
    <div class="sidebar-top">
      <div class="sidebar-header-mobile">
        <span>Navigation Menu</span>
        <button class="close-mobile-btn" @click="isMobileSidebarOpen = false">
          <Icon name="x" size="18" />
        </button>
      </div>

      <nav class="nav-menu">
        <button 
          v-for="item in navItems" 
          :key="item.id"
          class="nav-item"
          :class="{ active: activeTab === item.id }"
          @click="selectTab(item.id)"
        >
          <div class="icon-wrapper">
            <Icon :name="item.icon" size="20" />
          </div>
          <span class="nav-title">{{ item.title }}</span>
          
          <!-- Optional Notification Count Badge -->
          <span v-if="item.badge" class="nav-badge" :class="item.badgeClass">
            {{ item.badge }}
          </span>
        </button>
      </nav>
    </div>

    <div class="sidebar-bottom-group">
      <!-- Sign Out Action Box -->
      <div class="sidebar-action-box">
        <button class="btn-signout" @click="logoutUser" title="Sign out of current session">
          <span class="signout-outer-ring">
            <span class="signout-inner-red-circle">
              <Icon name="sign-out" size="15" color="#ffffff" />
            </span>
          </span>
          <span class="signout-text">SIGN OUT</span>
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import Icon from './Icon.vue';

const { activeTab, activeStore, filteredFrames, filteredOrders, isMobileSidebarOpen, logoutUser, userRole } = useGlassesSystem();

const lowStockCount = computed(() => filteredFrames.value.filter(f => f.stock <= f.minStockAlert).length);
const pendingOrdersCount = computed(() => filteredOrders.value.filter(o => o.stage !== 'Delivered' && o.stage !== 'Ready for Pickup').length);

const navItems = computed(() => {
  const items = [
    { id: 'dashboard', title: 'Dashboard Overview', icon: 'layers' },
    { id: 'inventory', title: 'Frame Catalog', icon: 'shopping-bag', badge: lowStockCount.value > 0 ? lowStockCount.value : null, badgeClass: 'badge-danger' },
    { id: 'orders', title: 'Prescription Orders', icon: 'eye', badge: pendingOrdersCount.value > 0 ? pendingOrdersCount.value : null, badgeClass: 'badge-info' },
    { id: 'transfers', title: 'Cross-Store Transfers', icon: 'arrow-left-right' },
    { id: 'configurator', title: 'Frame Configurator', icon: 'sliders' },
    { id: 'analytics', title: 'System Analytics', icon: 'trending-up' }
  ];

  if (userRole.value === 'super-admin') {
    items.push({ id: 'super-profile', title: 'My Profile', icon: 'user' });
    items.push({ id: 'users', title: 'Admin Accounts', icon: 'users' });
    items.push({ id: 'settings', title: 'Super Admin Settings', icon: 'settings' });
  }

  if (userRole.value === 'admin') {
    items.push({ id: 'admin-profile', title: 'My Profile', icon: 'user' });
    items.push({ id: 'admin-settings', title: 'Admin Settings', icon: 'settings' });
  }

  return items;
});

const selectTab = (id: any) => {
  activeTab.value = id;
  isMobileSidebarOpen.value = false;
};


</script>

<style scoped>
.sidebar-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  z-index: 45;
}

.sidebar-nav {
  position: fixed;
  top: 96px;
  width: 260px;
  height: calc(100vh - 120px);
  z-index: 30;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 16px;
  overflow-y: auto;
  transform: none !important;
}

.sidebar-header-mobile {
  display: none;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 12px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
  font-weight: 700;
  font-size: 0.9rem;
}

.close-mobile-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
}

.nav-menu {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--text-muted);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
  width: 100%;
  text-align: left;
  transform: none !important;

  &:hover {
    color: var(--text-main);
    background: rgba(255, 255, 255, 0.04);
    border-color: var(--border-color);
    transform: none !important;
  }

  &.active {
    color: #ffffff;
    background: var(--system-a-gradient);
    box-shadow: 0 4px 14px rgba(6, 182, 212, 0.3);

    .icon-wrapper {
      color: #ffffff;
    }
  }
}

.icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-title {
  flex: 1;
}

.nav-badge {
  padding: 2px 7px;
  border-radius: 99px;
  font-size: 0.7rem;
  font-weight: 700;
  font-family: var(--font-mono);
}

.sidebar-bottom-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 24px;
}

.sidebar-action-box {
  width: 100%;
}

.btn-signout {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 10px 16px;
  border-radius: 99px;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  border: 1px solid #f87171;
  color: #ffffff;
  font-size: 0.88rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(239, 68, 68, 0.4);
  transition: background-color 0.25s ease, box-shadow 0.25s ease;
  transform: none !important;

  &:hover {
    background: linear-gradient(135deg, #f87171, #ef4444);
    box-shadow: 0 6px 20px rgba(239, 68, 68, 0.6);
    transform: none !important;
  }

  &:active {
    transform: none !important;
  }
}

.signout-outer-ring {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #ffffff;
  padding: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
}

.signout-inner-red-circle {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  display: flex;
  align-items: center;
  justify-content: center;
  padding-left: 2px;
}

.signout-text {
  color: #ffffff;
  font-weight: 800;
  font-size: 0.88rem;
  letter-spacing: 0.06em;
}

@media (max-width: 1024px) {
  .sidebar-nav {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    z-index: 50;
    height: 100vh;
    max-height: 100vh;
    border-radius: 0;
    transform: translateX(-100%) !important;
    box-shadow: 4px 0 20px rgba(0, 0, 0, 0.5);
    background: var(--bg-sidebar);

    &.mobile-open {
      transform: translateX(0) !important;
    }
  }

  .sidebar-header-mobile {
    display: flex;
  }
}
</style>
