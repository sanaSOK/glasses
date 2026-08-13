<template>
  <div class="transfers-block animate-fade-in">
    <!-- Cross-Store Logistics Header Banner Block -->
    <div class="transfers-header-banner glass-panel">
      <div>
        <h2>{{ storeTitle }} Cross-Store Logistics</h2>
        <p>Transfer optical inventory and prescription stock between System A & System B</p>
      </div>
      <button class="btn-primary" @click="$emit('quick-transfer', null)">
        <Icon name="arrow-left-right" size="18" />
        <span>Initiate Transfer</span>
      </button>
    </div>

    <!-- Interactive Network & Transfer Route Map -->
    <StoreMapComponent />

    <!-- Inventory Transfer List Block -->
    <InventoryManager 
      @quick-transfer="$emit('quick-transfer', $event)" 
      @open-frame-modal="$emit('open-frame-modal')"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import Icon from '../common/Icon.vue';
import InventoryManager from '../frames/InventoryManager.vue';
import StoreMapComponent from './StoreMapComponent.vue';

defineEmits(['quick-transfer', 'open-frame-modal']);

const { activeStore } = useGlassesSystem();

const storeTitle = computed(() => {
  if (activeStore.value === 'A') return 'System A';
  if (activeStore.value === 'B') return 'System B';
  return 'Enterprise';
});
</script>

<style scoped>
.transfers-block {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.transfers-header-banner {
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-left: 4px solid var(--system-a-color);
}
</style>
