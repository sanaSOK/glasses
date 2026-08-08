<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="$emit('close')">
    <div class="glass-panel modal-card animate-fade-in">
      <!-- Header -->
      <div class="modal-header">
        <div class="header-title">
          <div class="icon-box">
            <Icon name="plus" size="22" color="#06b6d4" />
          </div>
          <div>
            <h3>Log New Prescription Order</h3>
            <p>Enter patient prescription and frame details</p>
          </div>
        </div>
        <button class="close-btn" @click="$emit('close')">
          <Icon name="x" size="20" />
        </button>
      </div>

      <!-- Form Body -->
      <form @submit.prevent="handleSubmit" class="modal-body">
        <!-- Target System Store Selector -->
        <div class="form-row">
          <div class="form-group flex-1">
            <label class="form-label">Assign to System Store</label>
            <div class="radio-store-group">
              <label class="radio-card" :class="{ active: formStore === 'A' }">
                <input type="radio" v-model="formStore" value="A" hidden />
                <span class="dot dot-a"></span>
                <span>System A (Luxury)</span>
              </label>

              <label class="radio-card" :class="{ active: formStore === 'B' }">
                <input type="radio" v-model="formStore" value="B" hidden />
                <span class="dot dot-b"></span>
                <span>System B (Express)</span>
              </label>
            </div>
          </div>
        </div>

        <!-- Customer & Optometrist Info -->
        <div class="form-row">
          <div class="form-group flex-1">
            <label class="form-label">Customer Name</label>
            <input v-model="customerName" type="text" placeholder="e.g. Clara Oswald" class="form-input" required />
          </div>
          <div class="form-group flex-1">
            <label class="form-label">Customer Phone</label>
            <input v-model="customerPhone" type="text" placeholder="+1 (555) 123-4567" class="form-input" required />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group flex-1">
            <label class="form-label">Optometrist Doctor</label>
            <input v-model="optometristName" type="text" placeholder="Dr. Marcus Vance, OD" class="form-input" required />
          </div>
          <div class="form-group flex-1">
            <label class="form-label">Select Frame Model</label>
            <select v-model="selectedFrameId" class="form-select" required>
              <option value="" disabled>-- Select frame --</option>
              <option v-for="f in storeFrames" :key="f.id" :value="f.id">
                {{ f.name }} (${{ f.price }})
              </option>
            </select>
          </div>
        </div>

        <!-- Prescription Matrix Inputs -->
        <div class="prescription-box">
          <h4 class="box-title">Prescription Measurements Matrix</h4>

          <!-- Right Eye OD -->
          <div class="eye-input-row">
            <span class="eye-badge">Right Eye (OD)</span>
            <div class="inputs-inline">
              <label>SPH <input v-model.number="sphOD" type="number" step="0.25" class="num-input" required /></label>
              <label>CYL <input v-model.number="cylOD" type="number" step="0.25" class="num-input" required /></label>
              <label>AXIS <input v-model.number="axisOD" type="number" min="0" max="180" class="num-input" required /></label>
            </div>
          </div>

          <!-- Left Eye OS -->
          <div class="eye-input-row">
            <span class="eye-badge">Left Eye (OS)</span>
            <div class="inputs-inline">
              <label>SPH <input v-model.number="sphOS" type="number" step="0.25" class="num-input" required /></label>
              <label>CYL <input v-model.number="cylOS" type="number" step="0.25" class="num-input" required /></label>
              <label>AXIS <input v-model.number="axisOS" type="number" min="0" max="180" class="num-input" required /></label>
            </div>
          </div>

          <!-- PD & Add -->
          <div class="eye-input-row">
            <span class="eye-badge">Pupillary Distance</span>
            <div class="inputs-inline">
              <label>PD (mm) <input v-model.number="pd" type="number" min="45" max="80" class="num-input" required /></label>
              <label>ADD (Near) <input v-model.number="addNear" type="number" step="0.25" class="num-input" placeholder="Opt." /></label>
            </div>
          </div>
        </div>

        <!-- Lens Customization -->
        <div class="form-row">
          <div class="form-group flex-1">
            <label class="form-label">Lens Design</label>
            <select v-model="lensType" class="form-select">
              <option value="Single Vision">Single Vision</option>
              <option value="Progressive HD">Progressive HD</option>
              <option value="Bifocal">Bifocal</option>
              <option value="Photochromic Transitions">Photochromic Transitions</option>
              <option value="Blue-Blocker Cyber">Blue-Blocker Cyber</option>
            </select>
          </div>

          <div class="form-group flex-1">
            <label class="form-label">Lens Coating</label>
            <select v-model="coating" class="form-select">
              <option value="Anti-Scratch Standard">Anti-Scratch Standard</option>
              <option value="Diamond AR Coating">Diamond AR Coating</option>
              <option value="Hydrophobic Super Clean">Hydrophobic Super Clean</option>
              <option value="Polarized Sun">Polarized Sun</option>
            </select>
          </div>
        </div>

        <!-- Total Calculated Price Banner -->
        <div class="price-banner">
          <span>Estimated Total Price:</span>
          <span class="calc-price">${{ calculatedPrice }}</span>
        </div>

        <!-- Actions -->
        <div class="modal-footer">
          <button type="button" class="btn-secondary" @click="$emit('close')">Cancel</button>
          <button type="submit" class="btn-primary" :disabled="!selectedFrameId || !customerName">
            <Icon name="check-circle" size="16" />
            <span>Submit Order</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import type { PrescriptionOrder } from '../../types/order';
import Icon from '../common/Icon.vue';

const emit = defineEmits(['close']);
defineProps<{ isOpen: boolean }>();

const { frames, addNewOrder } = useGlassesSystem();

const formStore = ref<'A' | 'B'>('A');
const customerName = ref('');
const customerPhone = ref('');
const customerEmail = ref('customer@example.com');
const optometristName = ref('Dr. Marcus Vance, OD');
const selectedFrameId = ref('');

// Prescription Defaults
const sphOD = ref(-2.00);
const cylOD = ref(-0.50);
const axisOD = ref(90);
const sphOS = ref(-2.25);
const cylOS = ref(-0.50);
const axisOS = ref(100);
const pd = ref(63);
const addNear = ref<number | undefined>(undefined);

const lensType = ref<PrescriptionOrder['lensType']>('Progressive HD');
const coating = ref<PrescriptionOrder['coating']>('Diamond AR Coating');

const storeFrames = computed(() => {
  return frames.value.filter(f => f.store === formStore.value);
});

const selectedFrame = computed(() => {
  return frames.value.find(f => f.id === selectedFrameId.value);
});

const calculatedPrice = computed(() => {
  let base = selectedFrame.value ? selectedFrame.value.price : 200;
  if (lensType.value === 'Progressive HD') base += 180;
  if (lensType.value === 'Photochromic Transitions') base += 140;
  if (lensType.value === 'Blue-Blocker Cyber') base += 90;
  if (coating.value === 'Diamond AR Coating') base += 60;
  return base;
});

const handleSubmit = () => {
  if (!selectedFrame.value || !customerName.value) return;

  addNewOrder({
    customerName: customerName.value,
    customerPhone: customerPhone.value,
    customerEmail: customerEmail.value,
    store: formStore.value,
    frameId: selectedFrame.value.id,
    frameName: selectedFrame.value.name,
    prescription: {
      sphOD: sphOD.value,
      cylOD: cylOD.value,
      axisOD: axisOD.value,
      sphOS: sphOS.value,
      cylOS: cylOS.value,
      axisOS: axisOS.value,
      pd: pd.value,
      addNear: addNear.value
    },
    lensType: lensType.value,
    coating: coating.value,
    stage: 'Order Received',
    totalPrice: calculatedPrice.value,
    estimatedDelivery: new Date(Date.now() + 3 * 86400000).toISOString().substring(0, 10),
    optometristName: optometristName.value
  });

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
  max-width: 620px;
  max-height: 90vh;
  overflow-y: auto;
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
}

.modal-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-row {
  display: flex;
  gap: 14px;
}

.flex-1 {
  flex: 1;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-muted);
}

.radio-store-group {
  display: flex;
  gap: 10px;
}

.radio-card {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;

  &.active {
    border-color: var(--system-a-color);
    background: rgba(6, 182, 212, 0.1);
  }
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.dot-a { background: #06b6d4; }
.dot-b { background: #c084fc; }

.form-select, .form-input {
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  color: var(--text-main);
  padding: 10px 12px;
  border-radius: var(--radius-md);
  font-size: 0.85rem;
  outline: none;

  option { background: #0d1321; color: #fff; }
}

.prescription-box {
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.box-title {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--text-muted);
}

.eye-input-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.eye-badge {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--system-a-color);
  min-width: 120px;
}

.inputs-inline {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.78rem;

  label {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-muted);
  }
}

.num-input {
  width: 60px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid var(--border-color);
  color: var(--text-main);
  padding: 4px 6px;
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  text-align: center;
}

.price-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(6, 182, 212, 0.1);
  border: 1px solid rgba(6, 182, 212, 0.3);
  padding: 12px 16px;
  border-radius: var(--radius-md);
  font-size: 0.9rem;
  font-weight: 600;
}

.calc-price {
  font-size: 1.3rem;
  font-weight: 800;
  font-family: var(--font-mono);
  color: var(--system-a-color);
}

.modal-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
}

@media (max-width: 600px) {
  .form-row {
    flex-direction: column;
    gap: 10px;
  }
  .eye-input-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }
  .inputs-inline {
    width: 100%;
    justify-content: space-between;
  }
}
</style>
