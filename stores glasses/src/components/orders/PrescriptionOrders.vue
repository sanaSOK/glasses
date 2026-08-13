<template>
  <div class="orders-container">
    <!-- Header Summary Grid (3 Separate Glass Box Cards) -->
    <div class="summary-cards-grid">
      <div class="glass-panel summary-card">
        <div class="summary-icon-box cyan">
          <Icon name="eye" size="22" color="#06b6d4" />
        </div>
        <div>
          <span class="label">Total Orders</span>
          <h4 class="val">{{ filteredOrders.length }} Active</h4>
        </div>
      </div>

      <div class="glass-panel summary-card">
        <div class="summary-icon-box amber">
          <Icon name="clock" size="22" color="#f59e0b" />
        </div>
        <div>
          <span class="label">In Lens Edging & Coating</span>
          <h4 class="val">{{ inProductionCount }} Orders</h4>
        </div>
      </div>

      <div class="glass-panel summary-card">
        <div class="summary-icon-box green">
          <Icon name="check-circle" size="22" color="#10b981" />
        </div>
        <div>
          <span class="label">Ready for Pickup</span>
          <h4 class="val">{{ readyForPickupCount }} Orders</h4>
        </div>
      </div>
    </div>

    <!-- Orders Pipeline List -->
    <div class="orders-list">
      <div 
        v-for="order in filteredOrders" 
        :key="order.id"
        class="glass-panel order-card"
      >
        <!-- Top Row: Customer & Order Meta -->
        <div class="order-top">
          <div class="customer-info">
            <div class="customer-avatar">
              {{ order.customerName.charAt(0) }}
            </div>
            <div>
              <div class="customer-name-row">
                <h3 class="customer-name">{{ order.customerName }}</h3>
                <span class="badge" :class="order.store === 'A' ? 'badge-system-a' : 'badge-system-b'">
                  System {{ order.store }}
                </span>
              </div>
              <p class="customer-meta">
                {{ order.orderNumber }} • {{ order.customerPhone }} • Optometrist: {{ order.optometristName }}
              </p>
            </div>
          </div>

          <div class="order-price-box">
            <span class="price">${{ order.totalPrice }}</span>
            <span class="est-date">Est. Ready: {{ order.estimatedDelivery }}</span>
          </div>
        </div>

        <!-- Prescription Values Matrix Box -->
        <div class="prescription-matrix-box">
          <div class="matrix-header">
            <span class="matrix-title">Optical Prescription Matrix</span>
            <span class="frame-tag">Frame: {{ order.frameName }}</span>
          </div>

          <div class="matrix-grid">
            <div class="eye-col">
              <span class="eye-label">Right Eye (OD)</span>
              <div class="val-group">
                <span>SPH: <strong>{{ order.prescription.sphOD > 0 ? '+' : '' }}{{ order.prescription.sphOD.toFixed(2) }}</strong></span>
                <span>CYL: <strong>{{ order.prescription.cylOD.toFixed(2) }}</strong></span>
                <span>AXIS: <strong>{{ order.prescription.axisOD }}°</strong></span>
              </div>
            </div>

            <div class="eye-col">
              <span class="eye-label">Left Eye (OS)</span>
              <div class="val-group">
                <span>SPH: <strong>{{ order.prescription.sphOS > 0 ? '+' : '' }}{{ order.prescription.sphOS.toFixed(2) }}</strong></span>
                <span>CYL: <strong>{{ order.prescription.cylOS.toFixed(2) }}</strong></span>
                <span>AXIS: <strong>{{ order.prescription.axisOS }}°</strong></span>
              </div>
            </div>

            <div class="pd-col">
              <span class="eye-label">Pupillary Distance</span>
              <div class="val-group">
                <span>PD: <strong>{{ order.prescription.pd }} mm</strong></span>
                <span v-if="order.prescription.addNear">ADD: <strong>+{{ order.prescription.addNear.toFixed(2) }}</strong></span>
              </div>
            </div>
          </div>
        </div>

        <!-- Lens Specifications -->
        <div class="lens-spec-row">
          <span class="spec-pill">Lens Design: <strong>{{ order.lensType }}</strong></span>
          <span class="spec-pill">Coating: <strong>{{ order.coating }}</strong></span>
          <span v-if="order.notes" class="notes-pill">Note: {{ order.notes }}</span>
        </div>

        <!-- Order Workflow Stage Stepper -->
        <div class="stage-workflow">
          <div class="stepper-track">
            <div 
              v-for="(stageItem, idx) in stages" 
              :key="stageItem"
              class="step-item"
              :class="{ 
                active: isStageActive(order.stage, stageItem),
                current: order.stage === stageItem 
              }"
            >
              <div class="step-dot">
                <Icon v-if="isStageActive(order.stage, stageItem)" name="check-circle" size="12" />
                <span v-else>{{ idx + 1 }}</span>
              </div>
              <span class="step-label">{{ stageItem }}</span>
            </div>
          </div>

          <!-- Quick Action to Advance Stage -->
          <div class="workflow-actions">
            <button 
              v-if="getNextStage(order.stage)"
              class="btn-secondary btn-sm"
              @click="updateOrderStage(order.id, getNextStage(order.stage)!)"
            >
              <span>Advance Stage to "{{ getNextStage(order.stage) }}"</span>
              <Icon name="chevron-down" size="14" style="transform: rotate(-90deg);" />
            </button>

            <span v-else class="completed-badge">
              <Icon name="check-circle" size="16" color="#10b981" />
              <span>Order Completed</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import type { OrderStage } from '../../types/order';
import Icon from '../common/Icon.vue';

defineEmits(['open-order-modal']);

const { filteredOrders, updateOrderStage, userRole } = useGlassesSystem();

const stages: OrderStage[] = [
  'Order Received',
  'Prescription Verified',
  'Lens Edging',
  'Anti-Reflective Coating',
  'Quality Assurance',
  'Ready for Pickup',
  'Delivered'
];

const inProductionCount = computed(() => {
  return filteredOrders.value.filter(o => ['Lens Edging', 'Anti-Reflective Coating', 'Quality Assurance'].includes(o.stage)).length;
});

const readyForPickupCount = computed(() => {
  return filteredOrders.value.filter(o => o.stage === 'Ready for Pickup').length;
});

const isStageActive = (currentStage: OrderStage, stageToCheck: OrderStage) => {
  const currentIdx = stages.indexOf(currentStage);
  const targetIdx = stages.indexOf(stageToCheck);
  return targetIdx <= currentIdx;
};

const getNextStage = (currentStage: OrderStage): OrderStage | null => {
  const currentIdx = stages.indexOf(currentStage);
  if (currentIdx >= 0 && currentIdx < stages.length - 1) {
    return stages[currentIdx + 1];
  }
  return null;
};
</script>

<style scoped>
.orders-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.summary-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.summary-card {
  padding: 18px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  border-radius: var(--radius-lg);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  }

  .label {
    font-size: 0.75rem;
    color: var(--text-muted);
    font-weight: 600;
  }
  .val {
    font-size: 1.1rem;
    font-weight: 800;
    margin-top: 2px;
  }
}

.summary-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &.cyan  { background: rgba(6, 182, 212, 0.12); border: 1px solid rgba(6, 182, 212, 0.3); }
  &.amber { background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.3); }
  &.green { background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.3); }
}

@media (max-width: 900px) {
  .summary-cards-grid {
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.order-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.order-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.customer-info {
  display: flex;
  align-items: center;
  gap: 14px;
}

.customer-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--system-a-gradient);
  color: #fff;
  font-weight: 800;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 12px rgba(6, 182, 212, 0.3);
}

.customer-name-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.customer-name {
  font-size: 1.1rem;
  font-weight: 700;
}

.customer-meta {
  font-size: 0.78rem;
  color: var(--text-muted);
}

.order-price-box {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.price {
  font-size: 1.3rem;
  font-weight: 800;
  font-family: var(--font-mono);
  color: var(--system-a-color);
}

.est-date {
  font-size: 0.75rem;
  color: var(--text-dim);
}

.prescription-matrix-box {
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 14px 18px;
}

.matrix-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 8px;
}

.matrix-title {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
}

.frame-tag {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--system-a-color);
}

.matrix-grid {
  display: grid;
  grid-template-columns: 2fr 2fr 1fr;
  gap: 16px;
}

.eye-col, .pd-col {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.eye-label {
  font-size: 0.72rem;
  color: var(--text-dim);
}

.val-group {
  display: flex;
  gap: 12px;
  font-size: 0.85rem;
  font-family: var(--font-mono);
}

.lens-spec-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.spec-pill {
  font-size: 0.78rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  padding: 4px 10px;
  border-radius: 6px;
}

.notes-pill {
  font-size: 0.78rem;
  color: var(--warning);
  background: rgba(245, 158, 11, 0.1);
  padding: 4px 10px;
  border-radius: 6px;
}

.stage-workflow {
  display: flex;
  flex-direction: column;
  gap: 12px;
  border-top: 1px solid var(--border-color);
  padding-top: 14px;
}

.stepper-track {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  position: relative;
  overflow-x: auto;
  padding-bottom: 6px;
}

.step-item {
  display: flex;
  align-items: center;
  gap: 6px;
  opacity: 0.4;
  transition: all 0.25s ease;

  &.active {
    opacity: 1;

    .step-dot {
      background: var(--system-a-color);
      color: #fff;
    }
  }

  &.current {
    .step-label {
      font-weight: 700;
      color: var(--system-a-color);
    }
    .step-dot {
      box-shadow: 0 0 10px var(--system-a-color);
    }
  }
}

.step-dot {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-family: var(--font-mono);
}

.step-label {
  font-size: 0.75rem;
  white-space: nowrap;
}

.workflow-actions {
  display: flex;
  justify-content: flex-end;
}

.completed-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 700;
  color: #10b981;
}

@media (max-width: 768px) {
  .order-top {
    flex-direction: column;
    gap: 12px;
  }
  .order-price-box {
    align-items: flex-start;
  }
  .matrix-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .summary-bar {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
