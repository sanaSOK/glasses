<template>
  <div class="as-wrap animate-fade-in">

    <!-- Page Header -->
    <div class="as-page-header glass-panel">
      <div class="as-header-left">
        <div class="as-header-icon">
          <Icon name="settings" size="26" color="#c084fc" />
        </div>
        <div class="as-header-text">
          <h2>Store Admin Settings</h2>
          <p>System B Branch Preferences · Notifications · Display Options</p>
        </div>
      </div>
      <div class="as-header-actions">
        <button class="as-btn-ghost" @click="resetDefaults">
          <Icon name="refresh-cw" size="16" />
          <span>Reset Defaults</span>
        </button>
        <button class="as-btn-primary" @click="saveSettings">
          <Icon name="check-circle" size="16" />
          <span>Save Changes</span>
        </button>
      </div>
    </div>

    <!-- Tabs -->
    <div class="as-tabs glass-panel">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        class="as-tab-btn"
        :class="{ active: activeTab === tab.id }"
        @click="activeTab = tab.id"
      >
        <Icon :name="tab.icon" size="16" />
        <span>{{ tab.label }}</span>
      </button>
    </div>

    <!-- Tab: Store Preferences -->
    <div v-show="activeTab === 'store'" class="as-section-grid">

      <div class="glass-panel as-card">
        <div class="as-card-header">
          <div class="as-card-icon violet">
            <Icon name="map-pin" size="18" color="#c084fc" />
          </div>
          <div>
            <h3>Branch Display Settings</h3>
            <p>How System B is labelled and shown in your portal</p>
          </div>
        </div>
        <div class="as-card-body">
          <div class="as-field">
            <label>Branch Display Name</label>
            <input v-model="settings.branchName" type="text" class="as-input" />
          </div>
          <div class="as-field">
            <label>Branch Contact Email</label>
            <input v-model="settings.branchEmail" type="email" class="as-input" />
          </div>
          <div class="as-field-row">
            <div class="as-field">
              <label>Currency Symbol</label>
              <input v-model="settings.currency" type="text" class="as-input" maxlength="4" />
            </div>
            <div class="as-field">
              <label>Low Stock Alert ≤ (units)</label>
              <input v-model.number="settings.lowStockThreshold" type="number" class="as-input" min="1" />
            </div>
          </div>
          <div class="as-info-strip violet">
            <Icon name="map-pin" size="14" color="#c084fc" />
            <span>These settings apply to System B (Express Smart) branch only.</span>
          </div>
        </div>
      </div>

      <div class="glass-panel as-card">
        <div class="as-card-header">
          <div class="as-card-icon cyan">
            <Icon name="layers" size="18" color="#06b6d4" />
          </div>
          <div>
            <h3>Catalog & Order Defaults</h3>
            <p>Default views and filters for your daily operations</p>
          </div>
        </div>
        <div class="as-card-body">
          <div class="as-field">
            <label>Default Catalog View</label>
            <select v-model="settings.defaultCatalogView" class="as-input">
              <option value="grid">Grid View</option>
              <option value="list">List View</option>
            </select>
          </div>
          <div class="as-field">
            <label>Default Order Sort</label>
            <select v-model="settings.defaultOrderSort" class="as-input">
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="stage">By Stage</option>
            </select>
          </div>
          <div class="as-toggle-list">
            <div class="as-toggle-item">
              <div class="as-toggle-info">
                <span class="as-toggle-title">Auto-refresh Inventory on Login</span>
                <span class="as-toggle-desc">Sync live stock counts from database on portal load</span>
              </div>
              <label class="as-switch">
                <input type="checkbox" v-model="settings.autoRefreshOnLogin" />
                <span class="as-slider"></span>
              </label>
            </div>
            <div class="as-toggle-item">
              <div class="as-toggle-info">
                <span class="as-toggle-title">Show Low-Stock Warning Banner</span>
                <span class="as-toggle-desc">Display an alert banner when stock falls below threshold</span>
              </div>
              <label class="as-switch">
                <input type="checkbox" v-model="settings.showLowStockBanner" />
                <span class="as-slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Tab: Notifications -->
    <div v-show="activeTab === 'notifications'" class="as-section-grid">

      <div class="glass-panel as-card">
        <div class="as-card-header">
          <div class="as-card-icon violet">
            <Icon name="bell" size="18" color="#c084fc" />
          </div>
          <div>
            <h3>In-App Notifications</h3>
            <p>Control when and how you receive alerts inside the portal</p>
          </div>
        </div>
        <div class="as-card-body">
          <div class="as-toggle-list">
            <div class="as-toggle-item">
              <div class="as-toggle-info">
                <span class="as-toggle-title">New Prescription Orders</span>
                <span class="as-toggle-desc">Alert when a new order is created in System B</span>
              </div>
              <label class="as-switch">
                <input type="checkbox" v-model="settings.notifyNewOrders" />
                <span class="as-slider"></span>
              </label>
            </div>
            <div class="as-toggle-item">
              <div class="as-toggle-info">
                <span class="as-toggle-title">Incoming Stock Transfers</span>
                <span class="as-toggle-desc">Alert when Super Admin approves a transfer to System B</span>
              </div>
              <label class="as-switch">
                <input type="checkbox" v-model="settings.notifyTransfers" />
                <span class="as-slider"></span>
              </label>
            </div>
            <div class="as-toggle-item">
              <div class="as-toggle-info">
                <span class="as-toggle-title">Low Stock Critical Alerts</span>
                <span class="as-toggle-desc">Priority notification when any frame drops below threshold</span>
              </div>
              <label class="as-switch">
                <input type="checkbox" v-model="settings.notifyLowStock" />
                <span class="as-slider"></span>
              </label>
            </div>
            <div class="as-toggle-item">
              <div class="as-toggle-info">
                <span class="as-toggle-title">Order Status Updates</span>
                <span class="as-toggle-desc">Notify when order stage changes (e.g. Ready for Pickup)</span>
              </div>
              <label class="as-switch">
                <input type="checkbox" v-model="settings.notifyOrderStatus" />
                <span class="as-slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Toast -->
    <transition name="as-toast-fade">
      <div v-if="toastVisible" class="as-inline-toast glass-panel">
        <Icon name="check-circle" size="18" color="#c084fc" />
        <span>Settings saved successfully.</span>
      </div>
    </transition>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import Icon from '../common/Icon.vue';

const { showToast } = useGlassesSystem();

const activeTab = ref('store');
const toastVisible = ref(false);

const tabs = [
  { id: 'store',         label: 'Store Preferences', icon: 'map-pin' },
  { id: 'notifications', label: 'Notifications',     icon: 'bell'    },
];

const settings = ref({
  branchName: 'System B — Express Smart Optics',
  branchEmail: 'admin@gmail.com',
  currency: '$',
  lowStockThreshold: 10,
  defaultCatalogView: 'grid',
  defaultOrderSort: 'date-desc',
  autoRefreshOnLogin: true,
  showLowStockBanner: true,
  notifyNewOrders: true,
  notifyTransfers: true,
  notifyLowStock: true,
  notifyOrderStatus: true,
});

const saveSettings = () => {
  localStorage.setItem('glasses_admin_settings', JSON.stringify(settings.value));
  toastVisible.value = true;
  setTimeout(() => (toastVisible.value = false), 3000);
};

const resetDefaults = () => {
  settings.value.lowStockThreshold = 10;
  settings.value.autoRefreshOnLogin = true;
  settings.value.showLowStockBanner = true;
  showToast('Defaults Restored', 'Settings reset to system defaults.', 'info');
};
</script>

<style scoped>
.as-wrap {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.as-page-header {
  padding: 22px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-left: 4px solid #c084fc;
  background: linear-gradient(135deg, rgba(192, 132, 252, 0.07) 0%, rgba(13, 19, 33, 0.9) 100%);
}

.as-header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.as-header-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: rgba(192, 132, 252, 0.12);
  border: 1px solid rgba(192, 132, 252, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 20px rgba(192, 132, 252, 0.15);
  flex-shrink: 0;
}

.as-header-text h2 { font-size: 1.4rem; font-weight: 800; margin-bottom: 4px; }
.as-header-text p  { font-size: 0.8rem; color: var(--text-muted); }

.as-header-actions {
  display: flex;
  gap: 10px;
  flex-shrink: 0;
}

/* Tabs */
.as-tabs {
  display: flex;
  gap: 4px;
  padding: 6px;
}

.as-tab-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover { background: rgba(255,255,255,0.06); color: var(--text-main); }
  &.active {
    background: rgba(192, 132, 252, 0.15);
    border-color: rgba(192, 132, 252, 0.4);
    color: #c084fc;
    font-weight: 700;
  }
}

/* Section Grid */
.as-section-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 20px;
}

/* Card */
.as-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.as-card-header {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.02);

  h3 { font-size: 1rem; font-weight: 700; margin-bottom: 3px; }
  p  { font-size: 0.76rem; color: var(--text-muted); }
}

.as-card-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &.violet { background: rgba(192, 132, 252, 0.12); border: 1px solid rgba(192, 132, 252, 0.25); }
  &.cyan   { background: rgba(6, 182, 212, 0.12);   border: 1px solid rgba(6, 182, 212, 0.25);   }
}

.as-card-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Fields */
.as-field-row {
  display: flex;
  gap: 14px;
}

.as-field {
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex: 1;

  label {
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.04em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-height: 18px;
    display: flex;
    align-items: center;
  }
}

.as-input {
  width: 100%;
  padding: 11px 14px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background: var(--bg-input);
  color: var(--text-main);
  font-size: 0.875rem;
  outline: none;
  font-family: inherit;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    border-color: #c084fc;
    box-shadow: 0 0 0 3px rgba(192, 132, 252, 0.12);
  }

  option { background: #0d1321; color: #fff; }
}

/* Info strip */
.as-info-strip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 0.75rem;
  line-height: 1.4;

  &.violet { background: rgba(192, 132, 252, 0.08); border: 1px solid rgba(192, 132, 252, 0.15); color: rgba(192, 132, 252, 0.9); }
}

/* Toggles */
.as-toggle-list {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.as-toggle-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid rgba(255,255,255,0.04);

  &:last-child { border-bottom: none; }
}

.as-toggle-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.as-toggle-title { font-size: 0.84rem; font-weight: 700; }
.as-toggle-desc  { font-size: 0.72rem; color: var(--text-muted); line-height: 1.4; }

.as-switch {
  position: relative;
  display: inline-block;
  width: 44px;
  height: 24px;
  flex-shrink: 0;

  input {
    opacity: 0;
    width: 0;
    height: 0;
    position: absolute;

    &:checked + .as-slider { background: linear-gradient(90deg, #c084fc, #8b5cf6); }
    &:checked + .as-slider::before { transform: translateX(20px); }
  }
}

.as-slider {
  position: absolute;
  inset: 0;
  background: rgba(255,255,255,0.12);
  border-radius: 99px;
  cursor: pointer;
  transition: background 0.25s ease;

  &::before {
    content: '';
    position: absolute;
    width: 18px;
    height: 18px;
    left: 3px;
    top: 3px;
    background: white;
    border-radius: 50%;
    transition: transform 0.25s ease;
    box-shadow: 0 1px 4px rgba(0,0,0,0.35);
  }
}

/* Theme switcher */
.as-theme-switcher {
  display: flex;
  gap: 10px;
}

.as-theme-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(255,255,255,0.03);
  color: var(--text-muted);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  flex: 1;
  transition: all 0.2s ease;

  &:hover { border-color: rgba(192, 132, 252, 0.3); }
  &.active { border-color: #c084fc; background: rgba(192, 132, 252, 0.12); color: #c084fc; }
}

.theme-preview {
  width: 100%;
  height: 28px;
  border-radius: 8px;

  &.dark-preview  { background: linear-gradient(135deg, #0d1321 0%, #1e293b 100%); border: 1px solid rgba(255,255,255,0.15); }
  &.light-preview { background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%); border: 1px solid rgba(0,0,0,0.15); }
}

/* Buttons */
.as-btn-primary {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 20px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #c084fc, #8b5cf6);
  color: white;
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(192, 132, 252, 0.4); }
}

.as-btn-ghost {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 18px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background: transparent;
  color: var(--text-muted);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover { background: rgba(255,255,255,0.06); color: var(--text-main); }
}

/* Toast */
.as-inline-toast {
  position: fixed;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 24px;
  border-radius: 14px;
  font-size: 0.84rem;
  font-weight: 700;
  color: #c084fc;
  border: 1px solid rgba(192, 132, 252, 0.3);
  background: rgba(192, 132, 252, 0.1);
  backdrop-filter: blur(20px);
  z-index: 9999;
  box-shadow: 0 8px 32px rgba(0,0,0,0.4);
}

.as-toast-fade-enter-active, .as-toast-fade-leave-active { transition: all 0.35s ease; }
.as-toast-fade-enter-from, .as-toast-fade-leave-to { opacity: 0; transform: translateX(-50%) translateY(16px); }

@media (max-width: 900px) {
  .as-section-grid { grid-template-columns: 1fr; }
  .as-field-row    { flex-direction: column; }
  .as-page-header  { flex-direction: column; align-items: flex-start; }
  .as-tabs         { flex-wrap: wrap; }
}
</style>
