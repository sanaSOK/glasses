<template>
  <Teleport to="body">
    <div v-if="isOpen" class="modal-overlay animate-fade-in" @click.self="$emit('close')">
      <div class="glass-panel modal-card large-modal">
        <form @submit.prevent="handleSubmit" class="modal-card-form">
          <!-- Fixed Sticky Modal Header -->
          <div class="modal-header">
            <div class="header-title">
              <div class="header-icon-box">
                <Icon name="disc" size="24" color="#06b6d4" />
              </div>
              <div>
                <h3>Add New Glasses Lens Item Model</h3>
                <p>Create & register a new optical lens catalog model into Database</p>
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
                <!-- Lens Model Name -->
                <div class="form-group">
                  <label class="form-label required">Lens Model Name</label>
                  <input 
                    type="text" 
                    v-model="form.name" 
                    class="form-input" 
                    placeholder="e.g. Progressive HD Ultra 1.67" 
                    required 
                  />
                </div>

                <!-- Pricing & Stock Quantities -->
                <div class="form-row">
                  <div class="form-group flex-1">
                    <label class="form-label required">Retail Price ($)</label>
                    <input 
                      type="number" 
                      v-model.number="form.price" 
                      class="form-input" 
                      min="1" 
                      placeholder="150" 
                      required 
                    />
                  </div>
                  <div class="form-group flex-1">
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
                  <div class="form-group flex-1">
                    <label class="form-label required">Alert Threshold</label>
                    <input 
                      type="number" 
                      v-model.number="form.minStockAlert" 
                      class="form-input" 
                      min="1" 
                      placeholder="5" 
                      required 
                    />
                  </div>
                </div>

                <!-- Optical Specifications -->
                <div class="form-row">
                  <div class="form-group flex-1">
                    <label class="form-label required">Lens Design Type</label>
                    <select v-model="form.type" class="form-select" required>
                      <option value="Progressive HD">Progressive HD</option>
                      <option value="Single Vision">Single Vision</option>
                      <option value="Photochromic Transitions">Photochromic Transitions</option>
                      <option value="Blue-Blocker Cyber">Blue-Blocker Cyber</option>
                      <option value="Bifocal">Bifocal</option>
                      <option value="Polarized Solar">Polarized Solar</option>
                      <option value="Impact Shield">Impact Shield</option>
                    </select>
                  </div>

                  <div class="form-group flex-1">
                    <label class="form-label required">Refractive Index</label>
                    <select v-model="form.index" class="form-select" required>
                      <option value="1.56">1.56 Standard</option>
                      <option value="1.59">1.59 Polycarbonate</option>
                      <option value="1.60">1.60 Thin</option>
                      <option value="1.67">1.67 Super Thin</option>
                      <option value="1.74">1.74 Ultra Thin</option>
                    </select>
                  </div>
                </div>

                <!-- Coating & Store System -->
                <div class="form-row">
                  <div class="form-group flex-1">
                    <label class="form-label required">Coating Specification</label>
                    <select v-model="form.coating" class="form-select" required>
                      <option value="Diamond AR Coating">Diamond AR Coating</option>
                      <option value="Anti-Reflective Coating">Anti-Reflective Coating</option>
                      <option value="Blue Shield Coating">Blue Shield Coating</option>
                      <option value="Hydrophobic Coating">Hydrophobic Coating</option>
                      <option value="UV400 Mirror Coating">UV400 Mirror Coating</option>
                      <option value="Oleophobic Coating">Oleophobic Coating</option>
                      <option value="Anti-Scratch Coating">Anti-Scratch Coating</option>
                    </select>
                  </div>

                  <div class="form-group flex-1">
                    <label class="form-label required">Target Inventory Store</label>
                    <select v-model="form.store" class="form-select" required>
                      <option value="A">System A (Luxury Flagship)</option>
                      <option value="B">System B (Express Smart)</option>
                    </select>
                  </div>
                </div>

                <!-- Image Upload Photo Section (File Drag & Drop vs Web URL) -->
                <div class="form-group">
                  <div class="upload-mode-header">
                    <label class="form-label">Lens Image Photo</label>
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

                  <!-- File Upload Drag & Drop Zone -->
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
                        <Icon name="check-circle" size="24" color="#10b981" />
                        <span class="file-name">{{ selectedFileName }}</span>
                        <button type="button" class="remove-file-btn" @click.stop="clearSelectedFile">
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>

                  <!-- Web Image URL Input -->
                  <div v-else class="url-input-wrapper">
                    <input 
                      type="url" 
                      v-model="form.imageUrl" 
                      class="form-input" 
                      placeholder="https://images.unsplash.com/photo-lens-sample.jpg" 
                    />
                  </div>
                </div>
              </div>

              <!-- Right Column: Live Optical Lens Preview Card -->
              <div class="form-col preview-col">
                <div class="preview-header">
                  <h4>Live Lens Catalog Preview</h4>
                  <span class="preview-subtitle">Realtime rendered card display</span>
                </div>

                <!-- Preview Card Component -->
                <div class="glass-panel preview-card">
                  <!-- Badges Top Row -->
                  <div class="p-badges">
                    <span class="p-badge" :class="form.store === 'A' ? 'b-a' : 'b-b'">
                      System {{ form.store }}
                    </span>
                    <span class="p-badge b-stock">
                      In Stock ({{ form.stock || 0 }})
                    </span>
                  </div>

                  <!-- Lens Optical Visual Circle / Uploaded Image -->
                  <div class="p-visual-box">
                    <img v-if="form.imageUrl" :src="form.imageUrl" class="preview-lens-img" alt="Lens preview" @error="onImgError" />
                    <div v-else class="p-lens-disc">
                      <Icon name="disc" size="52" color="#38bdf8" />
                      <span class="p-index-tag">Index {{ form.index }}</span>
                    </div>
                    <span v-if="form.imageUrl" class="p-index-tag-overlay">Index {{ form.index }}</span>
                  </div>

                  <!-- Lens Details Footer -->
                  <div class="p-details">
                    <div class="p-title">{{ form.name || 'Untitled Optical Lens' }}</div>
                    <div class="p-meta">
                      <span>Type: {{ form.type }}</span>
                    </div>
                    <div class="p-tags">
                      <span class="p-tag">{{ form.coating }}</span>
                      <span class="p-tag p-price-tag">${{ form.price || 0 }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Fixed Sticky Modal Footer -->
          <div class="modal-footer">
            <button type="button" class="btn-secondary" @click="$emit('close')">Cancel</button>
            <button type="submit" class="btn-primary">
              <Icon name="plus" size="16" />
              <span>Add Lens Item Model</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import type { LensItem } from '../../types/lens';
import Icon from '../common/Icon.vue';

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits(['close']);

const { activeStore, addNewLens } = useGlassesSystem();

const uploadMode = ref<'file' | 'url'>('file');
const fileInputRef = ref<HTMLInputElement | null>(null);
const isDragging = ref(false);
const selectedFileName = ref('');

const form = ref<Omit<LensItem, 'id'>>({
  name: '',
  type: 'Progressive HD',
  index: '1.67',
  store: activeStore.value === 'B' ? 'B' : 'A',
  stock: 25,
  minStockAlert: 5,
  price: 150,
  coating: 'Diamond AR Coating',
  imageUrl: ''
});

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    uploadMode.value = 'file';
    selectedFileName.value = '';
    form.value = {
      name: '',
      type: 'Progressive HD',
      index: '1.67',
      store: activeStore.value === 'B' ? 'B' : 'A',
      stock: 25,
      minStockAlert: 5,
      price: 150,
      coating: 'Diamond AR Coating',
      imageUrl: ''
    };
  }
});

const triggerFileInput = () => {
  fileInputRef.value?.click();
};

const handleFile = (file: File) => {
  if (!file.type.startsWith('image/')) return;
  selectedFileName.value = file.name;
  const reader = new FileReader();
  reader.onload = (e) => {
    form.value.imageUrl = e.target?.result as string;
  };
  reader.readAsDataURL(file);
};

const onFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    handleFile(target.files[0]);
  }
};

const onFileDrop = (e: DragEvent) => {
  isDragging.value = false;
  if (e.dataTransfer?.files && e.dataTransfer.files[0]) {
    handleFile(e.dataTransfer.files[0]);
  }
};

const clearSelectedFile = () => {
  selectedFileName.value = '';
  form.value.imageUrl = '';
  if (fileInputRef.value) fileInputRef.value.value = '';
};

const onImgError = () => {
  form.value.imageUrl = '';
};

const handleSubmit = async () => {
  if (!form.value.name.trim()) return;
  await addNewLens({ ...form.value });
  emit('close');
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(8px);
  z-index: 1000;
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

  &:hover { color: var(--text-main); }
}

.modal-form-scroll-body {
  flex: 1;
  overflow-y: auto;
  padding: 32px 36px;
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

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--text-muted);

  &.required::after {
    content: ' *';
    color: #ef4444;
  }
}

.form-input, .form-select {
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  color: var(--text-main);
  padding: 12px 16px;
  border-radius: var(--radius-md);
  font-size: 0.9rem;
  outline: none;
  transition: all 0.2s ease;

  &:focus {
    border-color: var(--system-a-color);
    box-shadow: 0 0 12px rgba(6, 182, 212, 0.2);
  }

  option {
    background: #0d1321;
    color: #fff;
  }
}

/* Upload Mode Switcher & Dropzone Styles */
.upload-mode-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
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
  font-size: 0.75rem;
  font-weight: 700;
  padding: 4px 10px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;

  &.active {
    background: rgba(6, 182, 212, 0.2);
    color: #38bdf8;
    border: 1px solid rgba(6, 182, 212, 0.4);
  }
}

.dropzone-box {
  border: 2px dashed rgba(6, 182, 212, 0.35);
  border-radius: var(--radius-md);
  padding: 20px;
  background: rgba(6, 182, 212, 0.03);
  text-align: center;
  cursor: pointer;
  transition: all 0.25s ease;

  &:hover, &.is-dragging {
    border-color: #06b6d4;
    background: rgba(6, 182, 212, 0.08);
  }

  &.has-file {
    border-style: solid;
    border-color: rgba(16, 185, 129, 0.4);
    background: rgba(16, 185, 129, 0.06);
  }
}

.dropzone-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.upload-icon-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(6, 182, 212, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
}

.drop-title {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--text-main);
}

.drop-subtitle {
  font-size: 0.72rem;
  color: var(--text-dim);
}

.dropzone-filled {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.file-name {
  font-size: 0.85rem;
  font-weight: 700;
  color: #10b981;
}

.remove-file-btn {
  font-size: 0.72rem;
  color: #ef4444;
  background: rgba(239, 68, 68, 0.15);
  border: 1px solid rgba(239, 68, 68, 0.3);
  padding: 3px 8px;
  border-radius: 4px;
  cursor: pointer;
}

/* Right Column Preview Sizing & Card */
.preview-col {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 24px;
}

.preview-header {
  margin-bottom: 16px;

  h4 {
    font-size: 1.05rem;
    font-weight: 800;
    color: var(--text-main);
  }

  .preview-subtitle {
    font-size: 0.76rem;
    color: var(--text-dim);
  }
}

.preview-card {
  background: rgba(13, 19, 33, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-lg);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.p-badges {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.p-badge {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 20px;
}

.b-a { background: rgba(6, 182, 212, 0.2); color: #06b6d4; }
.b-b { background: rgba(168, 85, 247, 0.2); color: #c084fc; }
.b-stock { background: rgba(16, 185, 129, 0.2); color: #10b981; }

.p-visual-box {
  position: relative;
  width: 100%;
  height: 160px;
  background: radial-gradient(circle at center, rgba(6, 182, 212, 0.15) 0%, transparent 70%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.preview-lens-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.p-lens-disc {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.p-index-tag {
  font-size: 0.75rem;
  font-weight: 700;
  background: rgba(6, 182, 212, 0.2);
  color: #38bdf8;
  padding: 2px 10px;
  border-radius: 12px;
  border: 1px solid rgba(6, 182, 212, 0.4);
}

.p-index-tag-overlay {
  position: absolute;
  bottom: 8px;
  right: 8px;
  font-size: 0.7rem;
  font-weight: 700;
  background: rgba(13, 19, 33, 0.85);
  color: #38bdf8;
  padding: 2px 8px;
  border-radius: 10px;
  border: 1px solid rgba(6, 182, 212, 0.4);
}

.p-details {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.p-title {
  font-size: 1rem;
  font-weight: 800;
  color: var(--text-main);
}

.p-meta {
  font-size: 0.78rem;
  color: var(--text-dim);
}

.p-tags {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 6px;
}

.p-tag {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-muted);
}

.p-price-tag {
  font-size: 1.05rem;
  font-weight: 800;
  color: #38bdf8;
  background: transparent;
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
}

@media (max-width: 768px) {
  .form-columns-layout {
    grid-template-columns: 1fr;
  }
}
</style>
