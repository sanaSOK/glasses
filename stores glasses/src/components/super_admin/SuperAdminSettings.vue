<template>
  <div class="sas-wrap animate-fade-in">

    <!-- ─── Page Header ─── -->
    <div class="sas-page-header glass-panel">
      <div class="sas-header-left">
        <div class="sas-header-icon">
          <Icon name="settings" size="26" color="#06b6d4" />
        </div>
        <div class="sas-header-text">
          <h2>Super Admin Settings</h2>
          <p>Global Enterprise Control Center · Security · Database · Logistics</p>
        </div>
      </div>
      <div class="sas-header-actions">
        <button class="sas-btn-ghost" @click="resetDefaults">
          <Icon name="refresh-cw" size="16" />
          <span>Reset Defaults</span>
        </button>
        <button class="sas-btn-primary" @click="saveSettings">
          <Icon name="check-circle" size="16" />
          <span>Save Changes</span>
        </button>
      </div>
    </div>

    <!-- ─── Tabs Navigation ─── -->
    <div class="sas-tabs glass-panel">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        class="sas-tab-btn"
        :class="{ active: activeSettingsTab === tab.id }"
        @click="activeSettingsTab = tab.id"
      >
        <Icon :name="tab.icon" size="16" />
        <span>{{ tab.label }}</span>
      </button>
    </div>

    <!-- ─── Tab: System ─── -->
    <div v-show="activeSettingsTab === 'system'" class="sas-section-grid">

      <!-- Store Identity -->
      <div class="sas-card glass-panel">
        <div class="sas-card-header">
          <div class="sas-card-icon cyan">
            <Icon name="layers" size="18" color="#06b6d4" />
          </div>
          <div>
            <h3>Store Identity</h3>
            <p>Display names and identifiers for each store system</p>
          </div>
        </div>
        <div class="sas-card-body">
          <div class="sas-field-row">
            <div class="sas-field">
              <label>System A — Flagship Store Name</label>
              <div class="sas-input-wrapper">
                <span class="sas-input-prefix sas-prefix-a">A</span>
                <input v-model="settings.systemAName" type="text" class="sas-input has-prefix" />
              </div>
            </div>
            <div class="sas-field">
              <label>System B — Express Store Name</label>
              <div class="sas-input-wrapper">
                <span class="sas-input-prefix sas-prefix-b">B</span>
                <input v-model="settings.systemBName" type="text" class="sas-input has-prefix" />
              </div>
            </div>
          </div>
          <div class="sas-field-row">
            <div class="sas-field">
              <label>Business Legal Name</label>
              <input v-model="settings.businessName" type="text" class="sas-input" placeholder="VisionCraft Enterprise Pte Ltd" />
            </div>
            <div class="sas-field">
              <label>Administrator Contact Email</label>
              <input v-model="settings.adminContact" type="email" class="sas-input" />
            </div>
          </div>
        </div>
      </div>

      <!-- Financials -->
      <div class="sas-card glass-panel">
        <div class="sas-card-header">
          <div class="sas-card-icon amber">
            <Icon name="sliders" size="18" color="#f59e0b" />
          </div>
          <div>
            <h3>Financial Configuration</h3>
            <p>Currency, taxation, and pricing thresholds</p>
          </div>
        </div>
        <div class="sas-card-body">
          <div class="sas-field-row">
            <div class="sas-field">
              <label>Currency Symbol</label>
              <input v-model="settings.currency" type="text" class="sas-input" maxlength="4" />
            </div>
            <div class="sas-field">
              <label>Tax / VAT Rate (%)</label>
              <input v-model.number="settings.taxRate" type="number" class="sas-input" step="0.1" min="0" max="100" />
            </div>
            <div class="sas-field">
              <label>Low Stock Alert ≤ (units)</label>
              <input v-model.number="settings.defaultMinStock" type="number" class="sas-input" min="1" />
            </div>
          </div>
          <div class="sas-info-strip amber">
            <Icon name="sliders" size="14" color="#f59e0b" />
            <span>Financial changes will apply globally to both System A and System B pricing displays.</span>
          </div>
        </div>
      </div>

    </div>

    <!-- ─── Tab: Database ─── -->
    <div v-show="activeSettingsTab === 'database'" class="sas-section-grid">

      <!-- Live Status -->
      <div class="sas-card glass-panel">
        <div class="sas-card-header">
          <div class="sas-card-icon green">
            <Icon name="refresh-cw" size="18" color="#10b981" />
          </div>
          <div>
            <h3>Database Status & Connection</h3>
            <p>Real-time monitoring of MySQL server, TypeORM, and API endpoints</p>
          </div>
        </div>
        <div class="sas-card-body">
          <div class="sas-status-grid">
            <div class="sas-status-item">
              <div class="sas-status-left">
                <span class="sas-dot green-dot"></span>
                <div>
                  <span class="sas-status-title">MySQL Database</span>
                  <span class="sas-status-sub">Port 3306 · localhost</span>
                </div>
              </div>
              <span class="sas-badge sas-badge-green">ONLINE</span>
            </div>

            <div class="sas-status-item">
              <div class="sas-status-left">
                <span class="sas-dot green-dot"></span>
                <div>
                  <span class="sas-status-title">NestJS API Server</span>
                  <span class="sas-status-sub">http://localhost:3000/api</span>
                </div>
              </div>
              <span class="sas-badge sas-badge-green">RUNNING</span>
            </div>

            <div class="sas-status-item">
              <div class="sas-status-left">
                <span class="sas-dot cyan-dot"></span>
                <div>
                  <span class="sas-status-title">TypeORM Sync</span>
                  <span class="sas-status-sub">Auto-synchronize active</span>
                </div>
              </div>
              <span class="sas-badge sas-badge-cyan">AUTO</span>
            </div>

            <div class="sas-status-item">
              <div class="sas-status-left">
                <span class="sas-dot purple-dot"></span>
                <div>
                  <span class="sas-status-title">Image Storage</span>
                  <span class="sas-status-sub">longtext column · up to 4GB</span>
                </div>
              </div>
              <span class="sas-badge sas-badge-purple">LONGTEXT</span>
            </div>
          </div>

          <div class="sas-action-row">
            <button class="sas-btn-action green" @click="handleSyncDB">
              <Icon name="refresh-cw" size="16" />
              <span>Sync Live Database</span>
            </button>
            <button class="sas-btn-action cyan" @click="handleExportBackup">
              <Icon name="package" size="16" />
              <span>Export JSON Backup</span>
            </button>
          </div>
        </div>
      </div>

      <!-- DB Toggles -->
      <div class="sas-card glass-panel">
        <div class="sas-card-header">
          <div class="sas-card-icon purple">
            <Icon name="package" size="18" color="#c084fc" />
          </div>
          <div>
            <h3>Storage & Performance</h3>
            <p>Image optimizer and media storage engine</p>
          </div>
        </div>
        <div class="sas-card-body">
          <div class="sas-toggle-list">
            <div class="sas-toggle-item">
              <div class="sas-toggle-info">
                <span class="sas-toggle-title">Base64 Image Optimizer</span>
                <span class="sas-toggle-desc">Compress & optimize uploaded lens/frame images before MySQL insert</span>
              </div>
              <label class="sas-switch">
                <input type="checkbox" v-model="settings.imageOptimization" />
                <span class="sas-slider"></span>
              </label>
            </div>
            <div class="sas-toggle-item">
              <div class="sas-toggle-info">
                <span class="sas-toggle-title">Auto Database Backup</span>
                <span class="sas-toggle-desc">Auto-export database backup snapshot daily at midnight</span>
              </div>
              <label class="sas-switch">
                <input type="checkbox" v-model="settings.autoBackup" />
                <span class="sas-slider"></span>
              </label>
            </div>
            <div class="sas-toggle-item">
              <div class="sas-toggle-info">
                <span class="sas-toggle-title">Debug Logging</span>
                <span class="sas-toggle-desc">Enable verbose NestJS console logs for SQL queries and API requests</span>
              </div>
              <label class="sas-switch">
                <input type="checkbox" v-model="settings.debugLogging" />
                <span class="sas-slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- ─── Tab: Security & Transfers ─── -->
    <div v-show="activeSettingsTab === 'security'" class="sas-section-grid">

      <!-- Transfer Policies -->
      <div class="sas-card glass-panel">
        <div class="sas-card-header">
          <div class="sas-card-icon purple">
            <Icon name="arrow-left-right" size="18" color="#c084fc" />
          </div>
          <div>
            <h3>Cross-Store Transfer Policies</h3>
            <p>Define limits, verification gates, and access control for stock movement</p>
          </div>
        </div>
        <div class="sas-card-body">
          <div class="sas-field-row">
            <div class="sas-field">
              <label>Auto-Approve Limit (units)</label>
              <input v-model.number="settings.autoApproveTransferLimit" type="number" class="sas-input" min="0" placeholder="50" />
            </div>
            <div class="sas-field">
              <label>Max Transfer Limit (units)</label>
              <input v-model.number="settings.maxTransferPerRequest" type="number" class="sas-input" min="1" placeholder="200" />
            </div>
          </div>
          <div class="sas-info-strip purple">
            <Icon name="arrow-left-right" size="14" color="#c084fc" />
            <span>Transfers exceeding auto-approve limit require Super Admin verification confirmation.</span>
          </div>
          <div class="sas-toggle-list">
            <div class="sas-toggle-item">
              <div class="sas-toggle-info">
                <span class="sas-toggle-title">Dual Verification Required</span>
                <span class="sas-toggle-desc">Request a second Super Admin sign-off before any transfer is processed</span>
              </div>
              <label class="sas-switch">
                <input type="checkbox" v-model="settings.requireTransferVerification" />
                <span class="sas-slider"></span>
              </label>
            </div>
            <div class="sas-toggle-item">
              <div class="sas-toggle-info">
                <span class="sas-toggle-title">Notify Store Admin on Transfer</span>
                <span class="sas-toggle-desc">Send in-app notification to destination store admin upon approval</span>
              </div>
              <label class="sas-switch">
                <input type="checkbox" v-model="settings.notifyAdminOnTransfer" />
                <span class="sas-slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <!-- Session & Auth -->
      <div class="sas-card glass-panel">
        <div class="sas-card-header">
          <div class="sas-card-icon red">
            <Icon name="eye" size="18" color="#ef4444" />
          </div>
          <div>
            <h3>Session & Authentication</h3>
            <p>Password policy and session management for admin accounts</p>
          </div>
        </div>
        <div class="sas-card-body">
          <div class="sas-field-row">
            <div class="sas-field">
              <label>Session Timeout (minutes)</label>
              <input v-model.number="settings.sessionTimeout" type="number" class="sas-input" min="5" placeholder="60" />
            </div>
            <div class="sas-field">
              <label>Max Failed Login Attempts</label>
              <input v-model.number="settings.maxLoginAttempts" type="number" class="sas-input" min="1" placeholder="5" />
            </div>
          </div>
          <div class="sas-toggle-list">
            <div class="sas-toggle-item">
              <div class="sas-toggle-info">
                <span class="sas-toggle-title">2-Factor Authentication</span>
                <span class="sas-toggle-desc">Require OTP for all Super Admin logins</span>
              </div>
              <label class="sas-switch">
                <input type="checkbox" v-model="settings.twoFactorAuth" />
                <span class="sas-slider"></span>
              </label>
            </div>
          </div>
          <div class="sas-info-strip red">
            <Icon name="eye" size="14" color="#ef4444" />
            <span>Auth changes apply on next login session. Current session will not be interrupted.</span>
          </div>
        </div>
      </div>

    </div>

    <!-- ─── Save Confirmation Toast (inline) ─── -->
    <transition name="sas-toast-fade">
      <div v-if="toastVisible" class="sas-inline-toast glass-panel">
        <Icon name="check-circle" size="18" color="#10b981" />
        <span>Settings saved to local system successfully.</span>
      </div>
    </transition>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import Icon from '../common/Icon.vue';

const { fetchBackendData, showToast } = useGlassesSystem();

const activeSettingsTab = ref('system');
const toastVisible = ref(false);

const tabs = [
  { id: 'system',   label: 'System & Store', icon: 'layers'           },
  { id: 'database', label: 'Database',        icon: 'refresh-cw'       },
  { id: 'security', label: 'Security',        icon: 'arrow-left-right' },
];

const settings = ref({
  // System & Store
  systemAName: 'System A (Luxury Flagship Store)',
  systemBName: 'System B (Express Smart Optics)',
  businessName: 'VisionCraft Enterprise Pte Ltd',
  adminContact: 'superadmin@gmail.com',
  // Financials
  currency: '$',
  taxRate: 10.0,
  defaultMinStock: 5,
  // Database
  imageOptimization: true,
  autoBackup: false,
  debugLogging: false,
  // Security
  autoApproveTransferLimit: 50,
  maxTransferPerRequest: 200,
  requireTransferVerification: true,
  notifyAdminOnTransfer: true,
  sessionTimeout: 60,
  maxLoginAttempts: 5,
  twoFactorAuth: false,
});

const saveSettings = () => {
  localStorage.setItem('glasses_super_settings', JSON.stringify(settings.value));
  toastVisible.value = true;
  setTimeout(() => (toastVisible.value = false), 3000);
};

const resetDefaults = () => {
  settings.value.taxRate = 10.0;
  settings.value.defaultMinStock = 5;
  settings.value.autoApproveTransferLimit = 50;
  settings.value.sessionTimeout = 60;
  showToast('Defaults Restored', 'Threshold values reset to system defaults.', 'info');
};

const handleSyncDB = async () => {
  await fetchBackendData();
  showToast('Database Synced', 'Live records refreshed from MySQL/PostgreSQL.', 'info');
};

const handleExportBackup = () => {
  const data = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(settings.value, null, 2));
  const a = document.createElement('a');
  a.setAttribute('href', data);
  a.setAttribute('download', `glasses_backup_${Date.now()}.json`);
  document.body.appendChild(a);
  a.click();
  a.remove();
  showToast('Backup Exported', 'System backup JSON file downloaded.', 'success');
};
</script>

<style scoped>
/* ─── Layout ─── */
.sas-wrap {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* ─── Page Header ─── */
.sas-page-header {
  padding: 22px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-left: 4px solid #06b6d4;
  background: linear-gradient(135deg, rgba(6, 182, 212, 0.07) 0%, rgba(13, 19, 33, 0.9) 100%);
}

.sas-header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.sas-header-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: rgba(6, 182, 212, 0.12);
  border: 1px solid rgba(6, 182, 212, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 20px rgba(6, 182, 212, 0.15);
  flex-shrink: 0;
}

.sas-header-text h2 {
  font-size: 1.4rem;
  font-weight: 800;
  margin-bottom: 4px;
}

.sas-header-text p {
  font-size: 0.8rem;
  color: var(--text-muted);
  letter-spacing: 0.01em;
}

.sas-header-actions {
  display: flex;
  gap: 10px;
  flex-shrink: 0;
}

/* ─── Tabs ─── */
.sas-tabs {
  display: flex;
  gap: 4px;
  padding: 6px;
  background: rgba(255,255,255,0.03);
}

.sas-tab-btn {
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
  white-space: nowrap;

  &:hover {
    background: rgba(255,255,255,0.06);
    color: var(--text-main);
  }

  &.active {
    background: rgba(6, 182, 212, 0.15);
    border-color: rgba(6, 182, 212, 0.4);
    color: #06b6d4;
    font-weight: 700;
  }
}

/* ─── Section Grid ─── */
.sas-section-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
  gap: 20px;
}

/* ─── Card ─── */
.sas-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.sas-card-header {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.02);

  h3 {
    font-size: 1rem;
    font-weight: 700;
    margin-bottom: 3px;
  }

  p {
    font-size: 0.76rem;
    color: var(--text-muted);
  }
}

.sas-card-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &.cyan   { background: rgba(6, 182, 212, 0.12); border: 1px solid rgba(6, 182, 212, 0.25); }
  &.green  { background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.25); }
  &.amber  { background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.25); }
  &.purple { background: rgba(192, 132, 252, 0.12); border: 1px solid rgba(192, 132, 252, 0.25); }
  &.red    { background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.25); }
}

.sas-card-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* ─── Form Fields ─── */
.sas-field-row {
  display: flex;
  gap: 14px;
}

.sas-field {
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex: 1;

  label {
    font-size: 0.76rem;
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

.sas-field-sm {
  flex: 0 0 calc(33% - 10px);
  min-width: 100px;
}

.sas-field-hint {
  font-size: 0.69rem;
  color: var(--text-muted);
  opacity: 0.7;
  line-height: 1.4;
}

.sas-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.sas-input-prefix {
  position: absolute;
  left: 12px;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  font-size: 0.73rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  z-index: 1;

  &.sas-prefix-a { background: rgba(6, 182, 212, 0.2); color: #06b6d4; }
  &.sas-prefix-b { background: rgba(192, 132, 252, 0.2); color: #c084fc; }
}

.sas-input {
  width: 100%;
  height: 42px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background: var(--bg-input);
  color: var(--text-main);
  font-size: 0.875rem;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  font-family: inherit;
  box-sizing: border-box;

  &.has-prefix { padding-left: 44px; }

  &:focus {
    border-color: #06b6d4;
    box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.12);
  }

  option {
    background: #0d1321;
    color: #fff;
  }
}

/* ─── Info Strip ─── */
.sas-info-strip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 0.75rem;
  line-height: 1.4;

  &.cyan   { background: rgba(6, 182, 212, 0.08); border: 1px solid rgba(6, 182, 212, 0.15); color: rgba(6, 182, 212, 0.9); }
  &.amber  { background: rgba(245, 158, 11, 0.08); border: 1px solid rgba(245, 158, 11, 0.15); color: rgba(245, 158, 11, 0.9); }
  &.red    { background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(239, 68, 68, 0.15); color: rgba(239, 68, 68, 0.9); }
}

/* ─── Status Grid ─── */
.sas-status-grid {
  display: flex;
  flex-direction: column;
  gap: 1px;
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 12px;
  overflow: hidden;
}

.sas-status-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: rgba(255,255,255,0.02);
  transition: background 0.2s;

  &:hover { background: rgba(255,255,255,0.04); }
}

.sas-status-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sas-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;

  &.green-dot  { background: #10b981; box-shadow: 0 0 8px #10b981; }
  &.cyan-dot   { background: #06b6d4; box-shadow: 0 0 8px #06b6d4; }
  &.purple-dot { background: #c084fc; box-shadow: 0 0 8px #c084fc; }
}

.sas-status-title {
  font-size: 0.84rem;
  font-weight: 700;
  display: block;
}

.sas-status-sub {
  font-size: 0.72rem;
  color: var(--text-muted);
  display: block;
}

.sas-badge {
  font-size: 0.66rem;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: 99px;
  letter-spacing: 0.06em;

  &.sas-badge-green  { background: rgba(16, 185, 129, 0.15); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.3); }
  &.sas-badge-cyan   { background: rgba(6, 182, 212, 0.15);  color: #06b6d4; border: 1px solid rgba(6, 182, 212, 0.3); }
  &.sas-badge-purple { background: rgba(192, 132, 252, 0.15); color: #c084fc; border: 1px solid rgba(192, 132, 252, 0.3); }
}

/* ─── Action Row ─── */
.sas-action-row {
  display: flex;
  gap: 10px;
}

/* ─── Toggle Switch ─── */
.sas-toggle-list {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.sas-toggle-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid rgba(255,255,255,0.04);

  &:last-child { border-bottom: none; }
}

.sas-toggle-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sas-toggle-title {
  font-size: 0.84rem;
  font-weight: 700;
}

.sas-toggle-desc {
  font-size: 0.72rem;
  color: var(--text-muted);
  line-height: 1.4;
}

/* Pill toggle switch */
.sas-switch {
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

    &:checked + .sas-slider { background: linear-gradient(90deg, #06b6d4, #10b981); }
    &:checked + .sas-slider::before { transform: translateX(20px); }
  }
}

.sas-slider {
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

/* ─── Theme Switcher ─── */
.sas-theme-switcher {
  display: flex;
  gap: 10px;
}

.sas-theme-option {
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

  &:hover { border-color: rgba(6, 182, 212, 0.3); }
  &.active { border-color: #06b6d4; background: rgba(6, 182, 212, 0.12); color: #06b6d4; }
}

.theme-preview {
  width: 100%;
  height: 28px;
  border-radius: 8px;

  &.dark-preview  { background: linear-gradient(135deg, #0d1321 0%, #1e293b 100%); border: 1px solid rgba(255,255,255,0.15); }
  &.light-preview { background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%); border: 1px solid rgba(0,0,0,0.15); }
}

/* ─── Identity Preview ─── */
.sas-identity-preview {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  border-radius: 14px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
}

.sas-identity-avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: linear-gradient(135deg, #06b6d4, #10b981);
  font-size: 1.3rem;
  font-weight: 800;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 0 20px rgba(6, 182, 212, 0.35);
}

.sas-identity-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sas-identity-name {
  font-size: 0.92rem;
  font-weight: 800;
}

.sas-identity-email {
  font-size: 0.77rem;
  color: var(--text-muted);
}

.sas-identity-tags {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}

.sas-tag-a {
  font-size: 0.68rem;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 99px;
  background: rgba(6, 182, 212, 0.15);
  border: 1px solid rgba(6, 182, 212, 0.3);
  color: #06b6d4;
}

.sas-tag-scope {
  font-size: 0.68rem;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 99px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.12);
  color: var(--text-muted);
}

/* ─── Buttons ─── */
.sas-btn-primary {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 20px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #06b6d4, #10b981);
  color: white;
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(6, 182, 212, 0.4);
  }
}

.sas-btn-ghost {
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

  &:hover {
    background: rgba(255,255,255,0.06);
    color: var(--text-main);
    border-color: var(--border-highlight);
  }
}

.sas-btn-action {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 16px;
  border-radius: 9px;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  flex: 1;
  justify-content: center;

  &.green {
    background: rgba(16, 185, 129, 0.12);
    border: 1px solid rgba(16, 185, 129, 0.3);
    color: #10b981;

    &:hover { background: rgba(16, 185, 129, 0.22); transform: translateY(-1px); }
  }

  &.cyan {
    background: rgba(6, 182, 212, 0.12);
    border: 1px solid rgba(6, 182, 212, 0.3);
    color: #06b6d4;

    &:hover { background: rgba(6, 182, 212, 0.22); transform: translateY(-1px); }
  }
}

/* ─── Toast ─── */
.sas-inline-toast {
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
  color: #10b981;
  border: 1px solid rgba(16, 185, 129, 0.3);
  background: rgba(16, 185, 129, 0.1);
  backdrop-filter: blur(20px);
  z-index: 9999;
  box-shadow: 0 8px 32px rgba(0,0,0,0.4);
}

.sas-toast-fade-enter-active,
.sas-toast-fade-leave-active { transition: all 0.35s ease; }
.sas-toast-fade-enter-from,
.sas-toast-fade-leave-to { opacity: 0; transform: translateX(-50%) translateY(16px); }

/* ─── Responsive ─── */
@media (max-width: 900px) {
  .sas-section-grid { grid-template-columns: 1fr; }
  .sas-field-row    { flex-direction: column; }
  .sas-page-header  { flex-direction: column; align-items: flex-start; }
  .sas-tabs         { flex-wrap: wrap; }
  .sas-tab-btn span { display: none; }
}
</style>
