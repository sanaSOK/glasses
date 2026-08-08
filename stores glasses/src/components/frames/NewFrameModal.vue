<template>
  <Teleport to="body">
    <div v-if="isOpen" class="modal-overlay animate-fade-in" @click.self="$emit('close')">
      <div class="glass-panel modal-card large-modal">
        <form @submit.prevent="handleSubmit" class="modal-card-form">
          <!-- Fixed Sticky Modal Header -->
          <div class="modal-header">
            <div class="header-title">
              <div class="header-icon-box">
                <Icon name="glasses" size="24" color="#06b6d4" />
              </div>
              <div>
                <h3>Add New Frame Item Model</h3>
                <p>Create & register a new eyewear catalog model into Database</p>
              </div>
            </div>
            <button type="button" class="close-btn" @click="$emit('close')">
              <Icon name="x" size="20" />
            </button>
          </div>

          <!-- Scrollable Form Body Content -->
          <div class="modal-form-scroll-body">
            <div class="form-columns-layout">
              <!-- Left Column: Primary Specifications -->
              <div class="form-col">
                <!-- Frame Name & SKU Code -->
                <div class="form-row">
                  <div class="form-group flex-2">
                    <label class="form-label required">Frame Model Name</label>
                    <input 
                      type="text" 
                      v-model="form.name" 
                      class="form-input" 
                      placeholder="e.g. Apex Titan Cyber" 
                      required 
                    />
                  </div>
                  <div class="form-group flex-1">
                    <label class="form-label required">SKU Code</label>
                    <input 
                      type="text" 
                      v-model="form.code" 
                      class="form-input" 
                      placeholder="e.g. VC-A950-TIT" 
                      required 
                    />
                  </div>
                </div>

                <!-- Pricing & Financials -->
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label required">Retail Price ($)</label>
                    <input 
                      type="number" 
                      v-model.number="form.price" 
                      class="form-input" 
                      min="1" 
                      placeholder="349" 
                      required 
                    />
                  </div>
                  <div class="form-group">
                    <label class="form-label required">Wholesale Cost ($)</label>
                    <input 
                      type="number" 
                      v-model.number="form.cost" 
                      class="form-input" 
                      min="1" 
                      placeholder="110" 
                      required 
                    />
                  </div>
                  <div class="form-group">
                    <label class="form-label required">Initial Stock</label>
                    <input 
                      type="number" 
                      v-model.number="form.stock" 
                      class="form-input" 
                      min="0" 
                      placeholder="25" 
                      required 
                    />
                  </div>
                </div>

                <!-- Materials & Design Specs -->
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label required">Frame Material</label>
                    <select v-model="form.material" class="form-select" required>
                      <option value="Titanium">Titanium</option>
                      <option value="Acetate">Acetate</option>
                      <option value="Premium Wood">Premium Wood</option>
                      <option value="Flex-Beta">Flex-Beta</option>
                      <option value="Alloy">Alloy</option>
                      <option value="Stainless">Stainless</option>
                    </select>
                  </div>

                  <div class="form-group">
                    <label class="form-label required">Rim Construction</label>
                    <select v-model="form.rim" class="form-select" required>
                      <option value="Rimless">Rimless</option>
                      <option value="Full Rim">Full Rim</option>
                      <option value="Semi-Rimless">Semi-Rimless</option>
                      <option value="Bold Square">Bold Square</option>
                    </select>
                  </div>

                  <div class="form-group">
                    <label class="form-label required">Design Style</label>
                    <select v-model="form.style" class="form-select" required>
                      <option value="Executive Rectangle">Executive Rectangle</option>
                      <option value="Aviator">Aviator</option>
                      <option value="Round Optics">Round Optics</option>
                      <option value="Cat-Eye">Cat-Eye</option>
                      <option value="Wayfarer">Wayfarer</option>
                      <option value="Geometric">Geometric</option>
                    </select>
                  </div>
                </div>

                <!-- Weight & Stock Alert Thresholds -->
                <div class="form-row">
                  <div class="form-group flex-1">
                    <label class="form-label">Frame Weight (grams)</label>
                    <input 
                      type="number" 
                      v-model.number="form.weightGrams" 
                      class="form-input" 
                      min="1" 
                      placeholder="16" 
                    />
                  </div>

                  <div class="form-group flex-1">
                    <label class="form-label">Min Stock Alert Threshold</label>
                    <input 
                      type="number" 
                      v-model.number="form.minStockAlert" 
                      class="form-input" 
                      min="1" 
                      placeholder="6" 
                    />
                  </div>
                </div>
              </div>

              <!-- Right Column: Local Image Upload & Live Preview -->
              <div class="form-col">
                <!-- Frame Photo Source Selector (Upload File vs Web URL) -->
                <div class="form-group">
                  <div class="upload-mode-header">
                    <label class="form-label required">Frame Image</label>
                    <div class="mode-tabs">
                      <button 
                        type="button" 
                        class="mode-btn" 
                        :class="{ active: uploadMode === 'file' }"
                        @click="uploadMode = 'file'"
                      >
                        📁 Upload File
                      </button>
                      <button 
                        type="button" 
                        class="mode-btn" 
                        :class="{ active: uploadMode === 'url' }"
                        @click="uploadMode = 'url'"
                      >
                        🔗 Web URL
                      </button>
                    </div>
                  </div>

                  <!-- Mode 1: Local File Drag & Drop Upload Zone -->
                  <div v-if="uploadMode === 'file'" class="file-upload-wrapper">
                    <input 
                      type="file" 
                      ref="fileInputRef" 
                      accept="image/png, image/jpeg, image/jpg, image/webp" 
                      @change="onFileChange" 
                      hidden 
                    />

                    <div 
                      class="dropzone-box" 
                      :class="{ 'is-dragging': isDragging, 'has-file': selectedFileName }"
                      @click="triggerFileInput"
                      @dragover.prevent="isDragging = true"
                      @dragleave.prevent="isDragging = false"
                      @drop.prevent="onFileDrop"
                    >
                      <div v-if="!selectedFileName" class="dropzone-empty">
                        <div class="upload-icon-circle">
                          <Icon name="plus" size="22" color="#06b6d4" />
                        </div>
                        <span class="drop-title">Click to upload photo or drag & drop</span>
                        <span class="drop-subtitle">PNG, JPG, WEBP formats supported</span>
                      </div>

                      <div v-else class="dropzone-filled">
                        <img :src="form.imageUrl" class="uploaded-thumb" alt="Uploaded Preview" />
                        <div class="file-meta">
                          <span class="file-name">{{ selectedFileName }}</span>
                          <span class="file-size">{{ selectedFileSize }}</span>
                        </div>
                        <button type="button" class="btn-remove-file" @click.stop="clearSelectedFile">
                          <Icon name="x" size="16" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <!-- Mode 2: Web Image URL Input -->
                  <div v-else class="url-input-wrapper">
                    <input 
                      type="url" 
                      v-model="form.imageUrl" 
                      class="form-input" 
                      placeholder="https://images.unsplash.com/..." 
                      required 
                    />
                  </div>
                </div>

                <!-- Frame Features & Smart Tech -->
                <div class="form-group">
                  <label class="form-label">Frame Capabilities</label>
                  <div class="checkbox-group">
                    <label class="check-item">
                      <input type="checkbox" v-model="form.smartTechEnabled" />
                      <span>Smart AR Audio Touch Enabled</span>
                    </label>
                    <label class="check-item">
                      <input type="checkbox" v-model="form.blueLightFilterDefault" />
                      <span>Blue-Light Filter Default</span>
                    </label>
                  </div>
                </div>

                <!-- Live Frame Preview Card -->
                <div class="preview-card-box">
                  <span class="preview-tag">LIVE FRAME PREVIEW</span>
                  <div class="preview-frame-card">
                    <img :src="form.imageUrl || fallbackImg" class="preview-img" alt="Preview" />
                    <div class="preview-details">
                      <div class="p-top">
                        <span class="p-store-badge" :class="form.store === 'A' ? 'b-a' : 'b-b'">
                          System {{ form.store }}
                        </span>
                        <span class="p-price">${{ form.price || 0 }}</span>
                      </div>
                      <h4 class="p-name">{{ form.name || 'New Model Name' }}</h4>
                      <span class="p-code">{{ form.code || 'VC-XXXX' }}</span>
                      <div class="p-tags">
                        <span class="p-tag">{{ form.material }}</span>
                        <span class="p-tag">{{ form.rim }}</span>
                        <span class="p-tag">{{ form.weightGrams }}g</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Fixed Sticky Modal Actions Footer -->
          <div class="modal-footer">
            <button type="button" class="btn-ghost" @click="$emit('close')">Cancel</button>
            <button type="submit" class="btn-primary">
              <Icon name="plus" size="18" />
              <span>Save & Register Frame Model</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import Icon from '../common/Icon.vue';

defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits(['close']);

const { addNewFrame, activeStore, showToast } = useGlassesSystem();

const fallbackImg = 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80';

const uploadMode = ref<'file' | 'url'>('file');
const fileInputRef = ref<HTMLInputElement | null>(null);
const isDragging = ref(false);
const selectedFileName = ref('');
const selectedFileSize = ref('');

const form = reactive({
  name: '',
  code: '',
  store: (activeStore.value === 'B' ? 'B' : 'A') as 'A' | 'B',
  price: 299,
  cost: 90,
  stock: 20,
  minStockAlert: 6,
  material: 'Titanium',
  rim: 'Rimless',
  style: 'Executive Rectangle',
  weightGrams: 16,
  colors: ['#0f172a', '#06b6d4'],
  imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80',
  smartTechEnabled: false,
  blueLightFilterDefault: true
});

const triggerFileInput = () => {
  fileInputRef.value?.click();
};

const processFile = (file: File) => {
  if (!file.type.startsWith('image/')) {
    showToast('Invalid File', 'Please select a valid image file (PNG, JPG, WEBP).', 'warning');
    return;
  }

  selectedFileName.value = file.name;
  selectedFileSize.value = Math.round(file.size / 1024) + ' KB';

  const reader = new FileReader();
  reader.onload = (e) => {
    if (e.target?.result) {
      form.imageUrl = e.target.result as string;
    }
  };
  reader.readAsDataURL(file);
};

const onFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    processFile(target.files[0]);
  }
};

const onFileDrop = (e: DragEvent) => {
  isDragging.value = false;
  if (e.dataTransfer?.files && e.dataTransfer.files[0]) {
    processFile(e.dataTransfer.files[0]);
  }
};

const clearSelectedFile = () => {
  selectedFileName.value = '';
  selectedFileSize.value = '';
  form.imageUrl = fallbackImg;
  if (fileInputRef.value) fileInputRef.value.value = '';
};

const handleSubmit = async () => {
  if (!form.imageUrl) {
    form.imageUrl = fallbackImg;
  }
  await addNewFrame({ ...form });
  emit('close');
  // Reset Form
  form.name = '';
  form.code = '';
  clearSelectedFile();
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(8px);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-card {
  width: 100%;
  max-width: 1180px;
  max-height: 90vh;
  padding: 0;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-glass);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-card-form {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-height: 90vh;
  overflow: hidden;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 36px;
  border-bottom: 1px solid var(--border-color);
  background: rgba(13, 19, 33, 0.95);
  backdrop-filter: blur(12px);
  z-index: 10;
  margin-bottom: 0;
}

.modal-form-scroll-body {
  flex: 1;
  overflow-y: auto;
  padding: 32px 36px;
}

.header-title {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-title h3 {
  font-size: 1.35rem;
  font-weight: 800;
}

.header-title p {
  font-size: 0.88rem;
  color: var(--text-muted);
}

.header-icon-box {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: rgba(6, 182, 212, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
}

.form-columns-layout {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 36px;
}

.form-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row {
  display: flex;
  gap: 16px;
}

.flex-1 { flex: 1; }
.flex-2 { flex: 2; }

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--text-muted);
}

.required::after {
  content: ' *';
  color: var(--danger);
}

.form-input, .form-select {
  padding: 12px 16px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
  background: var(--bg-input);
  color: var(--text-main);
  font-size: 0.92rem;
}

.store-radio-group {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.radio-card {
  padding: 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
  background: var(--bg-input);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.2s ease;

  &.active {
    border-color: var(--system-a-color);
    background: rgba(6, 182, 212, 0.1);
  }
}

.r-title {
  display: block;
  font-size: 0.82rem;
  font-weight: 700;
}

.r-desc {
  font-size: 0.7rem;
  color: var(--text-dim);
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.dot-a { background: var(--system-a-color); box-shadow: 0 0 8px var(--system-a-color); }
.dot-b { background: var(--system-b-color); box-shadow: 0 0 8px var(--system-b-color); }

.upload-mode-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.mode-tabs {
  display: flex;
  gap: 4px;
  background: var(--bg-input);
  padding: 3px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
}

.mode-btn {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 8px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;

  &.active {
    background: var(--system-a-color);
    color: #fff;
  }
}

.dropzone-box {
  border: 2px dashed var(--border-highlight);
  border-radius: var(--radius-md);
  background: var(--bg-input);
  padding: 16px;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover, &.is-dragging {
    border-color: var(--system-a-color);
    background: rgba(6, 182, 212, 0.08);
  }
}

.dropzone-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;
}

.upload-icon-circle {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(6, 182, 212, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
}

.drop-title {
  font-size: 0.8rem;
  font-weight: 700;
}

.drop-subtitle {
  font-size: 0.68rem;
  color: var(--text-dim);
}

.dropzone-filled {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
}

.uploaded-thumb {
  width: 50px;
  height: 45px;
  object-fit: cover;
  border-radius: 6px;
}

.file-meta {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.file-name {
  font-size: 0.8rem;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 200px;
}

.file-size {
  font-size: 0.7rem;
  color: var(--text-dim);
}

.btn-remove-file {
  background: rgba(239, 68, 68, 0.15);
  color: #ef4444;
  border: none;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: rgba(239, 68, 68, 0.3);
  }
}

.checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: var(--bg-input);
  padding: 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
}

.check-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  cursor: pointer;
}

.preview-card-box {
  background: var(--bg-input);
  padding: 16px;
  border-radius: var(--radius-md);
  border: 1px dashed var(--border-highlight);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.preview-tag {
  font-size: 0.68rem;
  font-weight: 800;
  color: var(--text-dim);
  letter-spacing: 0.05em;
}

.preview-frame-card {
  display: flex;
  gap: 14px;
  align-items: center;
}

.preview-img {
  width: 90px;
  height: 70px;
  object-fit: cover;
  border-radius: 8px;
}

.preview-details {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.p-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.p-store-badge {
  font-size: 0.68rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
}
.b-a { background: rgba(6, 182, 212, 0.2); color: #06b6d4; }
.b-b { background: rgba(168, 85, 247, 0.2); color: #c084fc; }

.p-price {
  font-size: 0.95rem;
  font-weight: 800;
  color: var(--system-a-color);
}

.p-name {
  font-size: 0.9rem;
  font-weight: 800;
}

.p-code {
  font-size: 0.72rem;
  color: var(--text-dim);
  font-family: var(--font-mono);
}

.p-tags {
  display: flex;
  gap: 6px;
  margin-top: 4px;
}

.p-tag {
  font-size: 0.68rem;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-muted);
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 14px;
  padding: 20px 36px;
  border-top: 1px solid var(--border-color);
  background: rgba(13, 19, 33, 0.95);
  backdrop-filter: blur(12px);
  z-index: 10;
  margin-top: 0;
}

.close-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
}

@media (max-width: 768px) {
  .form-columns-layout {
    grid-template-columns: 1fr;
  }
}
</style>
