<template>
  <div class="system-view system-a-page animate-fade-in">


    <!-- Main View Section based on Active Tab -->
    <div v-if="activeTab === 'dashboard'" class="tab-content">
      <MetricsOverview />
      <AnalyticsCharts />
    </div>

    <div v-else-if="activeTab === 'inventory'" class="tab-content">
      <InventoryManager 
        @quick-transfer="$emit('quick-transfer', $event)" 
        @open-frame-modal="$emit('open-frame-modal')"
      />
    </div>

    <div v-else-if="activeTab === 'orders'" class="tab-content">
      <PrescriptionOrders @open-order-modal="$emit('open-order-modal')" />
    </div>

    <div v-else-if="activeTab === 'transfers'" class="tab-content">
      <div class="transfers-header-banner glass-panel">
        <div>
          <h2>System A Cross-Store Logistics</h2>
          <p>Transfer luxury titanium stock between System A & System B</p>
        </div>
        <button class="btn-primary" @click="$emit('quick-transfer', null)">
          <Icon name="arrow-left-right" size="18" />
          <span>Initiate Transfer</span>
        </button>
      </div>
      <InventoryManager 
        @quick-transfer="$emit('quick-transfer', $event)" 
        @open-frame-modal="$emit('open-frame-modal')"
      />
    </div>

    <div v-else-if="activeTab === 'configurator'" class="tab-content">
      <FrameConfigurator />
    </div>

    <div v-else-if="activeTab === 'analytics'" class="tab-content">
      <AnalyticsCharts />
    </div>

    <div v-else-if="activeTab === 'super-profile'" class="tab-content">
      <SuperAdminProfile />
    </div>

    <div v-else-if="activeTab === 'users'" class="tab-content">
      <AdminProfiles />
    </div>

    <div v-else-if="activeTab === 'settings'" class="tab-content">
      <SuperAdminSettings />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useGlassesSystem } from '../composables/useGlassesSystem';
import Icon from '../components/common/Icon.vue';
import MetricsOverview from '../components/common/MetricsOverview.vue';
import AnalyticsCharts from '../components/analytics/AnalyticsCharts.vue';
import InventoryManager from '../components/frames/InventoryManager.vue';
import PrescriptionOrders from '../components/orders/PrescriptionOrders.vue';
import FrameConfigurator from '../components/frames/FrameConfigurator.vue';
import AdminProfiles from '../components/super_admin/AdminProfiles.vue';
import SuperAdminSettings from '../components/super_admin/SuperAdminSettings.vue';
import SuperAdminProfile from '../components/super_admin/SuperAdminProfile.vue';

defineEmits(['quick-transfer', 'open-order-modal', 'open-frame-modal']);

const { systemAMetrics, activeStore, activeTab } = useGlassesSystem();

onMounted(() => {
  activeStore.value = 'A';
});
</script>

<style scoped>
.system-view {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.store-hero-banner {
  padding: 28px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.hero-system-a {
  border-left: 6px solid var(--system-a-color);
  background: linear-gradient(135deg, rgba(6, 182, 212, 0.12) 0%, rgba(13, 19, 33, 0.9) 100%);
}

.hero-main {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.store-badge-large {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 12px;
  border-radius: 99px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.05em;
}

.badge-a {
  background: rgba(6, 182, 212, 0.15);
  color: #06b6d4;
  border: 1px solid rgba(6, 182, 212, 0.3);
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.dot-a { background: #06b6d4; box-shadow: 0 0 8px #06b6d4; }

.store-hero-title {
  font-size: 1.8rem;
  font-weight: 800;
}

.accent-cyan {
  color: var(--system-a-color);
}

.store-hero-subtitle {
  font-size: 0.88rem;
  color: var(--text-muted);
}

.hero-stats-row {
  display: flex;
  gap: 24px;
  background: var(--bg-input);
  padding: 16px 20px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
}

.hero-stat {
  display: flex;
  flex-direction: column;

  .stat-lbl {
    font-size: 0.7rem;
    color: var(--text-dim);
    text-transform: uppercase;
  }
  .stat-num {
    font-size: 1.25rem;
    font-weight: 800;
    font-family: var(--font-mono);
  }
  .color-cyan { color: var(--system-a-color); }
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}

.kpi-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.icon-box {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-cyan { background: rgba(6, 182, 212, 0.12); border: 1px solid rgba(6, 182, 212, 0.25); }
.icon-purple { background: rgba(168, 85, 247, 0.12); border: 1px solid rgba(168, 85, 247, 0.25); }
.icon-blue { background: rgba(59, 130, 246, 0.12); border: 1px solid rgba(59, 130, 246, 0.25); }
.icon-amber { background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.25); }

.trend-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 99px;
  font-size: 0.75rem;
  font-weight: 700;
  font-family: var(--font-mono);
}
.trend-badge.positive { background: rgba(16, 185, 129, 0.15); color: #10b981; }

.kpi-label { font-size: 0.8rem; color: var(--text-muted); font-weight: 600; }
.kpi-value { font-size: 1.75rem; font-weight: 800; font-family: var(--font-heading); color: var(--text-main); }
.unit { font-size: 0.9rem; color: var(--text-dim); }
.card-footer { font-size: 0.75rem; color: var(--text-muted); border-top: 1px solid var(--border-color); padding-top: 10px; }

.transfers-header-banner {
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  border-left: 4px solid var(--system-a-color);
}

@media (max-width: 900px) {
  .store-hero-banner {
    flex-direction: column;
    align-items: stretch;
  }
  .hero-stats-row {
    width: 100%;
    justify-content: space-around;
  }
}
</style>
