<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="$emit('close')">
    <div class="glass-panel modal-card animate-fade-in">
      <!-- Modal Header -->
      <div class="modal-header">
        <div class="header-title">
          <div class="icon-box">
            <Icon name="arrow-left-right" size="22" color="#06b6d4" />
          </div>
          <div>
            <h3>Cross-Store Stock Transfer</h3>
            <p>Move inventory between System A and System B</p>
          </div>
        </div>
        <button class="close-btn" @click="$emit('close')">
          <Icon name="x" size="20" />
        </button>
      </div>

      <!-- Modal Body Form -->
      <form @submit.prevent="handleSubmit" class="modal-body">
        <!-- Transfer Direction Banner -->
        <div class="direction-banner">
          <div class="store-box" :class="fromStore === 'A' ? 'box-a' : 'box-b'">
            <span class="box-label">SOURCE</span>
            <span class="box-name">System {{ fromStore }}</span>
          </div>

          <button type="button" class="swap-btn" @click="swapStores">
            <Icon name="refresh-cw" size="18" />
          </button>

          <div class="store-box" :class="toStore === 'A' ? 'box-a' : 'box-b'">
            <span class="box-label">DESTINATION</span>
            <span class="box-name">System {{ toStore }}</span>
          </div>
        </div>

        <!-- Transfer Category Selection (Frame, Lenses, Glasses) -->
        <div class="form-group">
          <label class="form-label">Transfer Item Option</label>
          <div class="option-tabs">
            <button 
              type="button" 
              class="option-tab-btn" 
              :class="{ active: itemType === 'frame' }"
              @click="itemType = 'frame'"
            >
              <span>Glasses Frame</span>
            </button>
            <button 
              type="button" 
              class="option-tab-btn" 
              :class="{ active: itemType === 'lens' }"
              @click="itemType = 'lens'"
            >
              <span>Glasses Lenses</span>
            </button>
            <button 
              type="button" 
              class="option-tab-btn" 
              :class="{ active: itemType === 'glasses' }"
              @click="itemType = 'glasses'"
            >
              <span>Glasses</span>
            </button>
          </div>
        </div>

        <!-- Formula Banner for Combined Glasses -->
        <div v-if="itemType === 'glasses'" class="formula-banner">
          <Icon name="layers" size="16" color="#38bdf8" />
          <span>Formula: <strong>Glasses Frame</strong> + <strong>Glasses Lenses</strong> = <strong>Glasses</strong></span>
        </div>

        <!-- Frame Selection (Shown for Frame & Glasses) -->
        <div v-if="itemType === 'frame' || itemType === 'glasses'" class="form-group">
          <label class="form-label">Select Glasses Frame</label>
          <select v-model="selectedFrameId" class="form-select" required>
            <option value="" disabled>-- Select frame model --</option>
            <option 
              v-for="frame in sourceFrames" 
              :key="frame.id" 
              :value="frame.id"
            >
              {{ frame.name }} ({{ frame.code }}) — Available: {{ frame.stock }} units
            </option>
          </select>
        </div>

        <!-- Lens Selection (Shown for Lenses & Glasses) -->
        <div v-if="itemType === 'lens' || itemType === 'glasses'" class="form-group">
          <label class="form-label">Select Glasses Lenses</label>
          <select v-model="selectedLensId" class="form-select" required>
            <option value="" disabled>-- Select lens type --</option>
            <option 
              v-for="lens in sourceLenses" 
              :key="lens.id" 
              :value="lens.id"
            >
              {{ lens.name }} (Index {{ lens.index }}) — Available: {{ lens.stock }} units
            </option>
          </select>
        </div>

        <!-- Quantity Input -->
        <div class="form-group">
          <label class="form-label">Transfer Quantity (Units)</label>
          <input 
            v-model.number="quantity" 
            type="number" 
            min="1" 
            :max="maxAvailableStock" 
            class="form-input" 
            required 
          />
          <span v-if="maxAvailableStock > 0" class="input-hint">
            Max transferable from System {{ fromStore }}: {{ maxAvailableStock }} units
          </span>
        </div>

        <!-- Actions -->
        <div class="modal-footer">
          <button type="button" class="btn-secondary" @click="$emit('close')">Cancel</button>
          <button type="submit" class="btn-primary" :disabled="!isFormValid || quantity < 1">
            <Icon name="arrow-left-right" size="16" />
            <span>Confirm Transfer</span>
          </button>
        </div>
      </form>

      <!-- Transfer Log Table -->
      <div class="transfer-history-box">
        <h4 class="history-title">Recent Cross-Store Transfer Log</h4>
        <div class="history-list">
          <div v-for="t in transfers" :key="t.id" class="history-item">
            <div class="history-main">
              <div class="item-title-row">
                <span 
                  class="type-tag"
                  :class="t.itemType === 'glasses' ? 'tag-glasses' : t.itemType === 'lens' ? 'tag-lens' : 'tag-frame'"
                >
                  {{ t.itemType === 'glasses' ? '🕶️ Glasses' : t.itemType === 'lens' ? '🔍 Lenses' : '👓 Frame' }}
                </span>
                <span class="h-frame">{{ t.itemName || t.frameName || 'Glasses Item' }}</span>
              </div>
              <span class="h-direction">
                System {{ t.fromStore }} &rarr; System {{ t.toStore }}
              </span>
            </div>
            <div class="history-meta">
              <span class="h-qty">+{{ t.quantity }} units</span>
              <span class="h-time">{{ t.timestamp }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import type { FrameItem } from '../../types/frame';
import type { TransferItemType } from '../../types/transfer';
import Icon from '../common/Icon.vue';

const props = defineProps<{
  isOpen: boolean;
  preselectedFrame?: FrameItem | null;
}>();

const emit = defineEmits(['close']);

const { frames, lenses, transfers, performStockTransfer } = useGlassesSystem();

const fromStore = ref<'A' | 'B'>('A');
const toStore = ref<'A' | 'B'>('B');
const itemType = ref<TransferItemType>('frame');
const selectedFrameId = ref('');
const selectedLensId = ref('');
const quantity = ref(1);

// Sync preselected frame if passed
watch(() => props.preselectedFrame, (frame) => {
  if (frame) {
    fromStore.value = frame.store;
    toStore.value = frame.store === 'A' ? 'B' : 'A';
    itemType.value = 'frame';
    selectedFrameId.value = frame.id;
  }
}, { immediate: true });

const sourceFrames = computed(() => {
  return frames.value.filter(f => f.store === fromStore.value);
});

const sourceLenses = computed(() => {
  return lenses.value.filter(l => l.store === fromStore.value);
});

const selectedFrame = computed(() => {
  return frames.value.find(f => f.id === selectedFrameId.value);
});

const selectedLens = computed(() => {
  return lenses.value.find(l => l.id === selectedLensId.value);
});

const maxAvailableStock = computed(() => {
  if (itemType.value === 'frame') {
    return selectedFrame.value ? selectedFrame.value.stock : 0;
  } else if (itemType.value === 'lens') {
    return selectedLens.value ? selectedLens.value.stock : 0;
  } else {
    const fStock = selectedFrame.value ? selectedFrame.value.stock : 0;
    const lStock = selectedLens.value ? selectedLens.value.stock : 0;
    return Math.min(fStock, lStock);
  }
});

const isFormValid = computed(() => {
  if (itemType.value === 'frame') {
    return !!selectedFrameId.value;
  } else if (itemType.value === 'lens') {
    return !!selectedLensId.value;
  } else {
    return !!selectedFrameId.value && !!selectedLensId.value;
  }
});

const swapStores = () => {
  const temp = fromStore.value;
  fromStore.value = toStore.value;
  toStore.value = temp;
  selectedFrameId.value = '';
  selectedLensId.value = '';
};

const handleSubmit = () => {
  if (!isFormValid.value || quantity.value < 1) return;
  performStockTransfer(
    itemType.value,
    selectedFrameId.value || null,
    selectedLensId.value || null,
    fromStore.value,
    toStore.value,
    quantity.value
  );
  emit('close');
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 16px;
}

.modal-card {
  width: 100%;
  max-width: 580px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-title {
  display: flex;
  align-items: center;
  gap: 12px;

  h3 { font-size: 1.15rem; font-weight: 700; }
  p { font-size: 0.78rem; color: var(--text-muted); }
}

.icon-box {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: rgba(6, 182, 212, 0.12);
  border: 1px solid rgba(6, 182, 212, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 4px;

  &:hover { color: var(--text-main); }
}

.modal-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.direction-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: var(--bg-input);
  padding: 12px 16px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
}

.store-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  flex: 1;
}

.box-a {
  background: rgba(6, 182, 212, 0.12);
  border: 1px solid rgba(6, 182, 212, 0.3);
  .box-name { color: #06b6d4; }
}

.box-b {
  background: rgba(168, 85, 247, 0.12);
  border: 1px solid rgba(168, 85, 247, 0.3);
  .box-name { color: #c084fc; }
}

.box-label {
  font-size: 0.65rem;
  color: var(--text-dim);
  font-weight: 700;
}

.box-name {
  font-size: 0.95rem;
  font-weight: 800;
}

.swap-btn {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid var(--border-color);
  color: var(--text-main);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: rotate(180deg);
    background: rgba(255, 255, 255, 0.15);
  }
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-muted);
}

.option-tabs {
  display: flex;
  gap: 8px;
}

.option-tab-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 10px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-muted);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: rgba(6, 182, 212, 0.5);
    color: var(--text-main);
  }

  &.active {
    background: rgba(6, 182, 212, 0.15);
    border-color: #06b6d4;
    color: #38bdf8;
    box-shadow: 0 0 12px rgba(6, 182, 212, 0.2);
  }
}

.tab-icon {
  font-size: 1rem;
}

.formula-banner {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: rgba(56, 189, 248, 0.08);
  border: 1px dashed rgba(56, 189, 248, 0.4);
  border-radius: var(--radius-md);
  font-size: 0.78rem;
  color: var(--text-main);
}

.form-select, .form-input {
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  color: var(--text-main);
  padding: 10px 14px;
  border-radius: var(--radius-md);
  font-size: 0.88rem;
  outline: none;

  &:focus {
    border-color: var(--system-a-color);
  }

  option {
    background: #0d1321;
    color: #fff;
  }
}

.input-hint {
  font-size: 0.72rem;
  color: var(--text-dim);
}

.modal-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 4px;
}

.transfer-history-box {
  border-top: 1px solid var(--border-color);
  padding-top: 14px;
}

.history-title {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-muted);
  margin-bottom: 10px;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 130px;
  overflow-y: auto;
}

.history-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: var(--bg-input);
  border-radius: 6px;
  font-size: 0.78rem;
}

.history-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.item-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.type-tag {
  font-size: 0.65rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
  line-height: 1;
}

.tag-frame {
  background: rgba(6, 182, 212, 0.15);
  color: #06b6d4;
  border: 1px solid rgba(6, 182, 212, 0.3);
}

.tag-lens {
  background: rgba(168, 85, 247, 0.15);
  color: #c084fc;
  border: 1px solid rgba(168, 85, 247, 0.3);
}

.tag-glasses {
  background: rgba(16, 185, 129, 0.15);
  color: #34d399;
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.h-frame {
  font-weight: 600;
}

.h-direction {
  font-size: 0.7rem;
  color: var(--text-dim);
}

.history-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.h-qty {
  font-weight: 700;
  color: var(--system-a-color);
  font-family: var(--font-mono);
}

.h-time {
  font-size: 0.68rem;
  color: var(--text-dim);
}
</style>
