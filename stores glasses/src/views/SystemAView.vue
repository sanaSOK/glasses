<template>
  <div class="system-view system-a-page animate-fade-in">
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
    <SuperAdminProfile v-else-if="activeTab === 'super-profile'" />

    <!-- Block 8: Admin Accounts -->
    <AdminProfiles v-else-if="activeTab === 'users'" />

    <!-- Block 9: Super Admin Settings -->
    <SuperAdminSettings v-else-if="activeTab === 'settings'" />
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
import SuperAdminProfile from '../components/super_admin/SuperAdminProfile.vue';
import AdminProfiles from '../components/super_admin/AdminProfiles.vue';
import SuperAdminSettings from '../components/super_admin/SuperAdminSettings.vue';

defineEmits(['quick-transfer', 'open-order-modal', 'open-frame-modal']);

const { activeStore, activeTab } = useGlassesSystem();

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
</style>
