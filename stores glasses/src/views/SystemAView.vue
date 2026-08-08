<template>
  <div class="system-view system-a-page animate-fade-in">
    <!-- Dedicated System A Hero Banner -->
    <div class="glass-panel store-hero-banner hero-system-a">
      <div class="hero-main">
        <div class="store-badge-large badge-a">
          <span class="pulse-dot dot-a"></span>
          <span>👑 SUPER ADMIN ENTERPRISE PORTAL • SYSTEM A</span>
        </div>
        <h1 class="store-hero-title">
          VisionCraft <span class="accent-cyan">Super Admin Suite</span>
        </h1>
        <p class="store-hero-subtitle">
          Full Enterprise Optics Control, Flagship Luxury Catalog, Cross-Store Transfers & Financial Analytics
        </p>
      </div>

      <div class="hero-stats-row">
        <div class="hero-stat">
          <span class="stat-lbl">System A Gross Revenue</span>
          <h3 class="stat-num color-cyan">${{ systemAMetrics.revenue.toLocaleString() }}</h3>
        </div>
        <div class="hero-stat">
          <span class="stat-lbl">Active Models</span>
          <h3 class="stat-num">{{ systemAMetrics.framesCount }} Frames</h3>
        </div>
        <div class="hero-stat">
          <span class="stat-lbl">Total Stock</span>
          <h3 class="stat-num">{{ systemAMetrics.totalStock }} Units</h3>
        </div>
      </div>
    </div>

    <!-- System A Executive KPI Grid -->
    <div class="kpi-grid">
      <div class="glass-panel glass-panel-interactive kpi-card">
        <div class="card-top">
          <div class="icon-box icon-cyan">
            <Icon name="dollar-sign" size="22" color="#06b6d4" />
          </div>
          <span class="trend-badge positive">+18.4%</span>
        </div>
        <div class="card-main">
          <span class="kpi-label">System A Revenue</span>
          <h2 class="kpi-value">${{ systemAMetrics.revenue.toLocaleString() }}</h2>
        </div>
        <div class="card-footer">
          <span class="footer-meta">58.7% Share of Enterprise Revenue</span>
        </div>
      </div>

      <div class="glass-panel glass-panel-interactive kpi-card">
        <div class="card-top">
          <div class="icon-box icon-purple">
            <Icon name="glasses" size="22" color="#c084fc" />
          </div>
          <span class="trend-badge positive">+12.5%</span>
        </div>
        <div class="card-main">
          <span class="kpi-label">System A Frames Sold</span>
          <h2 class="kpi-value">514 <span class="unit">units</span></h2>
        </div>
        <div class="card-footer">
          <span class="footer-meta">Avg Frame Price: <strong>$410</strong></span>
        </div>
      </div>

      <div class="glass-panel glass-panel-interactive kpi-card">
        <div class="card-top">
          <div class="icon-box icon-blue">
            <Icon name="eye" size="22" color="#3b82f6" />
          </div>
          <span class="badge badge-info">In Pipeline</span>
        </div>
        <div class="card-main">
          <span class="kpi-label">Active Orders</span>
          <h2 class="kpi-value">{{ systemAMetrics.activeOrders }}</h2>
        </div>
        <div class="card-footer">
          <span class="footer-meta">Prescription Lens Edging</span>
        </div>
      </div>

      <div class="glass-panel glass-panel-interactive kpi-card">
        <div class="card-top">
          <div class="icon-box icon-amber">
            <Icon name="alert-triangle" size="22" color="#f59e0b" />
          </div>
          <span class="badge" :class="systemAMetrics.lowStock > 0 ? 'badge-warning' : 'badge-success'">
            {{ systemAMetrics.lowStock > 0 ? 'Action Required' : 'Healthy' }}
          </span>
        </div>
        <div class="card-main">
          <span class="kpi-label">Low Stock Alerts</span>
          <h2 class="kpi-value" :class="{ 'text-amber': systemAMetrics.lowStock > 0 }">
            {{ systemAMetrics.lowStock }} <span class="unit">models</span>
          </h2>
        </div>
        <div class="card-footer">
          <span class="footer-meta">Stock Threshold: &le; 8 units</span>
        </div>
      </div>
    </div>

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

    <div v-else-if="activeTab === 'users'" class="tab-content">
      <AdminProfiles />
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
import AdminProfiles from '../components/stores/AdminProfiles.vue';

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
