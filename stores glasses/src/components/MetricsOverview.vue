<template>
  <div class="metrics-container">
    <!-- Grid of Executive KPI Cards -->
    <div class="kpi-grid">
      <!-- KPI Card 1: Revenue -->
      <div class="glass-panel glass-panel-interactive kpi-card">
        <div class="card-top">
          <div class="icon-box icon-cyan">
            <Icon name="dollar-sign" size="22" color="#06b6d4" />
          </div>
          <span class="trend-badge positive">
            <Icon name="trending-up" size="14" />
            +{{ storeMetrics.revenueTrendPercent }}%
          </span>
        </div>
        <div class="card-main">
          <span class="kpi-label">Gross Revenue</span>
          <h2 class="kpi-value">${{ storeMetrics.totalRevenue.toLocaleString() }}</h2>
        </div>
        <div class="card-footer">
          <span class="footer-meta">System A: <strong>${{ (systemAMetrics.revenue / 1000).toFixed(1) }}k</strong></span>
          <span class="divider">•</span>
          <span class="footer-meta">System B: <strong>${{ (systemBMetrics.revenue / 1000).toFixed(1) }}k</strong></span>
        </div>
      </div>

      <!-- KPI Card 2: Frames Sold & Stock -->
      <div class="glass-panel glass-panel-interactive kpi-card">
        <div class="card-top">
          <div class="icon-box icon-purple">
            <Icon name="glasses" size="22" color="#c084fc" />
          </div>
          <span class="trend-badge positive">
            <Icon name="trending-up" size="14" />
            +{{ storeMetrics.salesTrendPercent }}%
          </span>
        </div>
        <div class="card-main">
          <span class="kpi-label">Frames Sold</span>
          <h2 class="kpi-value">{{ storeMetrics.framesSold }} <span class="unit">units</span></h2>
        </div>
        <div class="card-footer">
          <span class="footer-meta">Avg Frame Price: <strong>${{ storeMetrics.avgOrderValue }}</strong></span>
        </div>
      </div>

      <!-- KPI Card 3: Active Prescription Orders -->
      <div class="glass-panel glass-panel-interactive kpi-card">
        <div class="card-top">
          <div class="icon-box icon-blue">
            <Icon name="eye" size="22" color="#3b82f6" />
          </div>
          <span class="badge badge-info">
            In Pipeline
          </span>
        </div>
        <div class="card-main">
          <span class="kpi-label">Active Orders</span>
          <h2 class="kpi-value">{{ storeMetrics.activeOrders }}</h2>
        </div>
        <div class="card-footer">
          <span class="footer-meta">System A: <strong>{{ systemAMetrics.activeOrders }}</strong> orders</span>
          <span class="divider">•</span>
          <span class="footer-meta">System B: <strong>{{ systemBMetrics.activeOrders }}</strong> orders</span>
        </div>
      </div>

      <!-- KPI Card 4: Low Stock Alert -->
      <div class="glass-panel glass-panel-interactive kpi-card">
        <div class="card-top">
          <div class="icon-box icon-amber">
            <Icon name="alert-triangle" size="22" color="#f59e0b" />
          </div>
          <span class="badge" :class="storeMetrics.lowStockItemsCount > 0 ? 'badge-warning' : 'badge-success'">
            {{ storeMetrics.lowStockItemsCount > 0 ? 'Action Required' : 'Healthy' }}
          </span>
        </div>
        <div class="card-main">
          <span class="kpi-label">Low Stock Alerts</span>
          <h2 class="kpi-value" :class="{ 'text-amber': storeMetrics.lowStockItemsCount > 0 }">
            {{ storeMetrics.lowStockItemsCount }} <span class="unit">frames</span>
          </h2>
        </div>
        <div class="card-footer">
          <span class="footer-meta">Stock Threshold: &le; 6 units</span>
        </div>
      </div>
    </div>

    <!-- Store Summary Panel (Shows ONLY System A on /systemA, ONLY System B on /systemB, or BOTH on Master View) -->
    <div class="store-comparison-row" :class="{ 'single-card-row': activeStore !== 'ALL' }">
      <!-- System A Summary Panel -->
      <div v-if="activeStore === 'A' || activeStore === 'ALL'" class="glass-panel store-summary-card card-a">
        <div class="summary-header">
          <div class="header-title-box">
            <span class="dot dot-a"></span>
            <div>
              <h3>Glasses System A</h3>
              <p>Luxury & Prescription Optics Flagship</p>
            </div>
          </div>
          <span class="badge badge-system-a">Flagship A</span>
        </div>
        <div class="summary-stats">
          <div class="stat-item">
            <span class="stat-name">Active Catalog</span>
            <span class="stat-val">{{ systemAMetrics.framesCount }} Models</span>
          </div>
          <div class="stat-item">
            <span class="stat-name">Total Stock</span>
            <span class="stat-val">{{ systemAMetrics.totalStock }} Units</span>
          </div>
          <div class="stat-item">
            <span class="stat-name">Revenue Share</span>
            <span class="stat-val">58.5%</span>
          </div>
        </div>
      </div>

      <!-- System B Summary Panel -->
      <div v-if="activeStore === 'B' || activeStore === 'ALL'" class="glass-panel store-summary-card card-b">
        <div class="summary-header">
          <div class="header-title-box">
            <span class="dot dot-b"></span>
            <div>
              <h3>Glasses System B</h3>
              <p>OptiCare Express & AR Smart Frames</p>
            </div>
          </div>
          <span class="badge badge-system-b">Express B</span>
        </div>
        <div class="summary-stats">
          <div class="stat-item">
            <span class="stat-name">Active Catalog</span>
            <span class="stat-val">{{ systemBMetrics.framesCount }} Models</span>
          </div>
          <div class="stat-item">
            <span class="stat-name">Total Stock</span>
            <span class="stat-val">{{ systemBMetrics.totalStock }} Units</span>
          </div>
          <div class="stat-item">
            <span class="stat-name">Revenue Share</span>
            <span class="stat-val">41.5%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useGlassesSystem } from '../composables/useGlassesSystem';
import Icon from './Icon.vue';

const { storeMetrics, systemAMetrics, systemBMetrics, activeStore } = useGlassesSystem();
</script>

<style scoped>
.metrics-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 24px;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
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

.icon-cyan {
  background: rgba(6, 182, 212, 0.12);
  border: 1px solid rgba(6, 182, 212, 0.25);
}

.icon-purple {
  background: rgba(168, 85, 247, 0.12);
  border: 1px solid rgba(168, 85, 247, 0.25);
}

.icon-blue {
  background: rgba(59, 130, 246, 0.12);
  border: 1px solid rgba(59, 130, 246, 0.25);
}

.icon-amber {
  background: rgba(245, 158, 11, 0.12);
  border: 1px solid rgba(245, 158, 11, 0.25);
}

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

.trend-badge.positive {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

.card-main {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.kpi-label {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 600;
}

.kpi-value {
  font-size: 1.75rem;
  font-weight: 800;
  font-family: var(--font-heading);
  letter-spacing: -0.03em;
  color: var(--text-main);
}

.unit {
  font-size: 0.9rem;
  color: var(--text-dim);
  font-weight: 500;
}

.text-amber {
  color: #f59e0b;
}

.card-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.75rem;
  color: var(--text-muted);
  border-top: 1px solid var(--border-color);
  padding-top: 10px;
}

.divider {
  color: var(--text-dim);
}

.store-comparison-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  &.single-card-row {
    grid-template-columns: 1fr;
  }
}

.store-summary-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}

.card-a {
  border-left: 4px solid var(--system-a-color);
}

.card-b {
  border-left: 4px solid var(--system-b-color);
}

.summary-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.header-title-box {
  display: flex;
  align-items: center;
  gap: 10px;

  h3 {
    font-size: 1rem;
    font-weight: 700;
  }
  p {
    font-size: 0.75rem;
    color: var(--text-muted);
  }
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.dot-a {
  background: var(--system-a-color);
  box-shadow: 0 0 10px var(--system-a-color);
}

.dot-b {
  background: var(--system-b-color);
  box-shadow: 0 0 10px var(--system-b-color);
}

.summary-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  background: var(--bg-input);
  padding: 14px 16px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
}

.stat-item {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.stat-name {
  font-size: 0.68rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.stat-val {
  font-size: 0.9rem;
  font-weight: 700;
  font-family: var(--font-mono);
  color: var(--text-main);
  white-space: nowrap;
}

@media (max-width: 900px) {
  .store-comparison-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .kpi-grid {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .kpi-card {
    padding: 14px;
  }
  .kpi-value {
    font-size: 1.35rem;
  }
  .summary-stats {
    grid-template-columns: repeat(3, 1fr);
    padding: 10px;
    gap: 6px;
  }
  .stat-val {
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .kpi-grid {
    grid-template-columns: 1fr;
  }
  .summary-stats {
    grid-template-columns: 1fr;
    gap: 8px;
  }
}
</style>
