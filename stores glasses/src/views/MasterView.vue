<template>
  <div class="master-view animate-fade-in">
    <!-- Executive Summary Banner -->
    <div class="glass-panel master-hero-banner">
      <div class="hero-text">
        <span class="badge badge-info">Combined Enterprise Operations</span>
        <h1 class="master-title">System A + System B Master Executive Suite</h1>
        <p class="master-subtitle">Unified Operations, Revenue Velocity & Cross-Store Logistics</p>
      </div>

      <button class="btn-primary" @click="$emit('open-transfer-modal')">
        <Icon name="arrow-left-right" size="18" />
        <span>Initiate Stock Transfer</span>
      </button>
    </div>

    <!-- Active Section View based on Sidebar Nav selection -->
    <div v-if="activeTab === 'dashboard'" class="master-section animate-fade-in">
      <MetricsOverview />
      <AnalyticsCharts />
    </div>

    <div v-else-if="activeTab === 'inventory'" class="master-section animate-fade-in">
      <InventoryManager 
        @quick-transfer="$emit('open-transfer-modal', $event)" 
        @open-frame-modal="$emit('open-frame-modal')"
      />
    </div>

    <div v-else-if="activeTab === 'orders'" class="master-section animate-fade-in">
      <PrescriptionOrders @open-order-modal="$emit('open-order-modal')" />
    </div>

    <div v-else-if="activeTab === 'transfers'" class="master-section animate-fade-in">
      <div class="transfers-header-banner glass-panel">
        <div>
          <h2>Cross-Store Inventory Logistics</h2>
          <p>Rebalance frame stock between System A (Luxury) & System B (Express)</p>
        </div>
        <button class="btn-primary" @click="$emit('open-transfer-modal', null)">
          <Icon name="arrow-left-right" size="18" />
          <span>Initiate Transfer</span>
        </button>
      </div>
      <InventoryManager 
        @quick-transfer="$emit('open-transfer-modal', $event)" 
        @open-frame-modal="$emit('open-frame-modal')"
      />
    </div>

    <div v-else-if="activeTab === 'configurator'" class="master-section animate-fade-in">
      <FrameConfigurator />
    </div>

    <div v-else-if="activeTab === 'analytics'" class="master-section animate-fade-in">
      <AnalyticsCharts />
    </div>

    <div v-else-if="activeTab === 'users'" class="master-section animate-fade-in">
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
import AdminProfiles from '../components/super_admin/AdminProfiles.vue';

defineEmits(['open-transfer-modal', 'open-order-modal', 'open-frame-modal']);

const { activeStore, activeTab } = useGlassesSystem();

onMounted(() => {
  activeStore.value = 'ALL';
});
</script>

<style scoped>
.master-view {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.master-hero-banner {
  padding: 24px 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  border-left: 6px solid var(--info);
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(13, 19, 33, 0.9) 100%);
}

.hero-text {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.master-title {
  font-size: 1.6rem;
  font-weight: 800;
}

.master-subtitle {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.master-section {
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
  border-left: 4px solid var(--info);
}

@media (max-width: 768px) {
  .master-hero-banner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
