<template>
  <div class="system-view system-b-page animate-fade-in">
    <!-- Block 1: Dashboard Overview -->
    <DashboardOverviewBlock v-if="activeTab === 'dashboard'" />

    <!-- Block 2: Frame Catalog -->
    <InventoryManager 
      v-else-if="activeTab === 'inventory'"
      @quick-transfer="$emit('quick-transfer', $event)" 
      @open-frame-modal="$emit('open-frame-modal')"
    />

    <!-- Block 3: Prescription Orders -->
    <PrescriptionOrders 
      v-else-if="activeTab === 'orders'" 
      @open-order-modal="$emit('open-order-modal')" 
    />

    <!-- Block 4: Cross-Store Transfers -->
    <CrossStoreTransfersBlock 
      v-else-if="activeTab === 'transfers'"
      @quick-transfer="$emit('quick-transfer', $event)"
      @open-frame-modal="$emit('open-frame-modal')"
    />

    <!-- Block 5: Frame Configurator -->
    <FrameConfigurator v-else-if="activeTab === 'configurator'" />

    <!-- Block 6: System Analytics -->
    <AnalyticsCharts v-else-if="activeTab === 'analytics'" />

    <!-- Block 7: My Profile -->
    <AdminProfile v-else-if="activeTab === 'admin-profile'" />

    <!-- Block 8: Admin Settings -->
    <AdminSettings v-else-if="activeTab === 'admin-settings'" />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useGlassesSystem } from '../composables/useGlassesSystem';
import DashboardOverviewBlock from '../components/dashboard/DashboardOverviewBlock.vue';
import InventoryManager from '../components/frames/InventoryManager.vue';
import PrescriptionOrders from '../components/orders/PrescriptionOrders.vue';
import CrossStoreTransfersBlock from '../components/stores/CrossStoreTransfersBlock.vue';
import FrameConfigurator from '../components/frames/FrameConfigurator.vue';
import AnalyticsCharts from '../components/analytics/AnalyticsCharts.vue';
import AdminProfile from '../components/admin/AdminProfile.vue';
import AdminSettings from '../components/admin/AdminSettings.vue';

defineEmits(['quick-transfer', 'open-order-modal', 'open-frame-modal']);

const { activeStore, activeTab } = useGlassesSystem();

onMounted(() => {
  activeStore.value = 'B';
});
</script>

<style scoped>
.system-view {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>
