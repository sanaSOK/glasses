<template>
  <div class="inventory-container">
    <!-- Filters & Search Toolbar -->
    <div class="glass-panel toolbar-panel">
      <!-- Search Input -->
      <div class="search-box">
        <Icon name="search" size="18" class="search-icon" />
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Search frame name, SKU code, or material..." 
          class="search-input"
        />
      </div>

      <!-- Filter Controls -->
      <div class="filters-group">
        <!-- Store System Filter -->
        <select v-model="selectedStoreFilter" class="filter-select">
          <option value="ALL">All Stores (A + B)</option>
          <option value="A">System A (Luxury)</option>
          <option value="B">System B (Express)</option>
        </select>

        <!-- Material Filter -->
        <select v-model="selectedMaterial" class="filter-select">
          <option value="ALL">All Materials</option>
          <option value="Titanium">Titanium</option>
          <option value="Acetate">Acetate</option>
          <option value="Premium Wood">Wood</option>
          <option value="Alloy">Alloy</option>
          <option value="Flex-Beta">Flex-Beta</option>
        </select>

        <!-- Rim Style Filter -->
        <select v-model="selectedRim" class="filter-select">
          <option value="ALL">All Rim Styles</option>
          <option value="Full Rim">Full Rim</option>
          <option value="Semi-Rimless">Semi-Rimless</option>
          <option value="Rimless">Rimless</option>
          <option value="Bold Square">Bold Square</option>
        </select>

        <!-- View Mode Switcher (Grid vs Table) -->
        <div class="view-toggle">
          <button 
            class="toggle-btn" 
            :class="{ active: viewMode === 'grid' }"
            @click="viewMode = 'grid'"
          >
            Grid
          </button>
          <button 
            class="toggle-btn" 
            :class="{ active: viewMode === 'table' }"
            @click="viewMode = 'table'"
          >
            Table
          </button>
        </div>

        <!-- Add New Frame Item Button -->
        <button class="btn-primary btn-add-frame" @click="$emit('open-frame-modal')">
          <Icon name="plus" size="16" />
          <span>Add New Frame</span>
        </button>
      </div>
    </div>

    <!-- Catalog Grid View -->
    <div v-if="viewMode === 'grid'" class="frames-grid">
      <div 
        v-for="frame in searchedFrames" 
        :key="frame.id"
        class="glass-panel glass-panel-interactive frame-card"
      >
        <!-- Card Top Badges -->
        <div class="card-header-badges">
          <span 
            class="badge" 
            :class="frame.store === 'A' ? 'badge-system-a' : 'badge-system-b'"
          >
            System {{ frame.store }}
          </span>

          <span 
            class="badge" 
            :class="frame.stock <= frame.minStockAlert ? 'badge-danger' : 'badge-success'"
          >
            {{ frame.stock <= frame.minStockAlert ? `Low Stock (${frame.stock})` : `In Stock (${frame.stock})` }}
          </span>
        </div>

        <!-- Frame Image Preview -->
        <div class="frame-image-wrapper">
          <img :src="frame.imageUrl || fallbackFrameImg" :alt="frame.name" class="frame-image" @error="onImageError" />
          <div v-if="frame.smartTechEnabled" class="smart-tech-badge">
            <Icon name="cpu" size="14" color="#8b5cf6" />
            <span>Smart AR</span>
          </div>
        </div>

        <!-- Frame Details -->
        <div class="frame-details">
          <div class="title-row">
            <div>
              <h3 class="frame-title">{{ frame.name }}</h3>
              <span class="frame-sku">{{ frame.code }}</span>
            </div>
            <span class="frame-price">${{ frame.price }}</span>
          </div>

          <!-- Specifications Tags -->
          <div class="specs-row">
            <span class="spec-tag">{{ frame.material }}</span>
            <span class="spec-tag">{{ frame.rim }}</span>
            <span class="spec-tag">{{ frame.weightGrams }}g</span>
          </div>

          <!-- Color Swatches & Sales -->
          <div class="card-bottom">
            <div class="color-swatches">
              <span 
                v-for="(hex, i) in frame.colors" 
                :key="i"
                class="swatch-dot"
                :style="{ backgroundColor: hex }"
              ></span>
            </div>
            <span class="sales-count">{{ frame.salesCount }} sold</span>
          </div>

          <!-- Quick Stock & Transfer Controls -->
          <div class="card-actions">
            <div class="stock-editor">
              <button class="stock-btn" @click="updateFrameStock(frame.id, frame.stock - 1)">-</button>
              <span class="stock-num">{{ frame.stock }}</span>
              <button class="stock-btn" @click="updateFrameStock(frame.id, frame.stock + 1)">+</button>
            </div>

            <button 
              class="btn-secondary btn-sm" 
              @click="$emit('quick-transfer', frame)"
              title="Transfer stock to other store system"
            >
              <Icon name="arrow-left-right" size="14" />
              <span>Transfer</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Catalog Table View -->
    <div v-else class="glass-panel table-panel">
      <table class="frames-table">
        <thead>
          <tr>
            <th>Frame Name & SKU</th>
            <th>Store</th>
            <th>Material</th>
            <th>Style</th>
            <th>Price</th>
            <th>Stock Level</th>
            <th>Sales</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="frame in searchedFrames" :key="frame.id">
            <td>
              <div class="table-frame-cell">
                <img :src="frame.imageUrl" :alt="frame.name" class="table-thumb" />
                <div>
                  <div class="frame-title">{{ frame.name }}</div>
                  <div class="frame-sku">{{ frame.code }}</div>
                </div>
              </div>
            </td>
            <td>
              <span class="badge" :class="frame.store === 'A' ? 'badge-system-a' : 'badge-system-b'">
                System {{ frame.store }}
              </span>
            </td>
            <td>{{ frame.material }}</td>
            <td>{{ frame.style }}</td>
            <td class="font-mono">${{ frame.price }}</td>
            <td>
              <span class="badge" :class="frame.stock <= frame.minStockAlert ? 'badge-danger' : 'badge-success'">
                {{ frame.stock }} units
              </span>
            </td>
            <td class="font-mono">{{ frame.salesCount }}</td>
            <td>
              <button class="btn-secondary btn-sm" @click="$emit('quick-transfer', frame)">
                <Icon name="arrow-left-right" size="14" />
                <span>Transfer</span>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useGlassesSystem } from '../composables/useGlassesSystem';
import type { FrameItem } from '../types/glasses';
import Icon from './Icon.vue';

defineEmits<{
  (e: 'quick-transfer', frame: FrameItem): void;
  (e: 'open-frame-modal'): void;
}>();

const { filteredFrames, updateFrameStock } = useGlassesSystem();

const fallbackFrameImg = 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80';

const onImageError = (e: Event) => {
  const target = e.target as HTMLImageElement;
  target.src = fallbackFrameImg;
};

const searchQuery = ref('');
const selectedStoreFilter = ref<'ALL' | 'A' | 'B'>('ALL');
const selectedMaterial = ref('ALL');
const selectedRim = ref('ALL');
const viewMode = ref<'grid' | 'table'>('grid');

const searchedFrames = computed(() => {
  return filteredFrames.value.filter(frame => {
    // Store Filter
    if (selectedStoreFilter.value !== 'ALL' && frame.store !== selectedStoreFilter.value) {
      return false;
    }
    // Material Filter
    if (selectedMaterial.value !== 'ALL' && frame.material !== selectedMaterial.value) {
      return false;
    }
    // Rim Filter
    if (selectedRim.value !== 'ALL' && frame.rim !== selectedRim.value) {
      return false;
    }
    // Search Query
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase();
      return (
        frame.name.toLowerCase().includes(q) ||
        frame.code.toLowerCase().includes(q) ||
        frame.material.toLowerCase().includes(q) ||
        frame.style.toLowerCase().includes(q)
      );
    }
    return true;
  });
});
</script>

<style scoped>
.inventory-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.toolbar-panel {
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 8px 14px;
  min-width: 300px;
  flex: 1;
}

.search-icon {
  color: var(--text-dim);
}

.search-input {
  background: transparent;
  border: none;
  color: var(--text-main);
  outline: none;
  width: 100%;
  font-size: 0.88rem;
}

.filters-group {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.filter-select {
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  color: var(--text-main);
  padding: 8px 12px;
  border-radius: var(--radius-md);
  font-size: 0.85rem;
  outline: none;
  cursor: pointer;

  option {
    background: #0d1321;
    color: #fff;
  }
}

.view-toggle {
  display: flex;
  background: var(--bg-input);
  padding: 3px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
}

.toggle-btn {
  padding: 5px 12px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;

  &.active {
    background: var(--bg-card);
    color: var(--text-main);
  }
}

.frames-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 20px;
}

.frame-card {
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card-header-badges {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.frame-image-wrapper {
  position: relative;
  width: 100%;
  height: 160px;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: rgba(0, 0, 0, 0.2);
  margin-bottom: 14px;
}

.frame-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;

  .frame-card:hover & {
    transform: scale(1.05);
  }
}

.smart-tech-badge {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background: rgba(13, 19, 33, 0.85);
  backdrop-filter: blur(8px);
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid rgba(168, 85, 247, 0.4);
  font-size: 0.7rem;
  color: #c084fc;
  display: flex;
  align-items: center;
  gap: 4px;
  font-weight: 700;
}

.frame-details {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.title-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.frame-title {
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.2;
}

.frame-sku {
  font-size: 0.72rem;
  color: var(--text-dim);
  font-family: var(--font-mono);
}

.frame-price {
  font-size: 1.15rem;
  font-weight: 800;
  font-family: var(--font-mono);
  color: var(--system-a-color);
}

.specs-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.spec-tag {
  font-size: 0.7rem;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  padding: 2px 8px;
  border-radius: 4px;
  color: var(--text-muted);
}

.card-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.color-swatches {
  display: flex;
  align-items: center;
  gap: 6px;
}

.swatch-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.sales-count {
  font-size: 0.72rem;
  color: var(--text-dim);
}

.card-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--border-color);
}

.stock-editor {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg-input);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-color);
}

.stock-btn {
  background: transparent;
  border: none;
  color: var(--text-main);
  font-weight: 700;
  cursor: pointer;
  width: 20px;
  height: 20px;
}

.stock-num {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.85rem;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 0.78rem;
}

.table-panel {
  padding: 0;
  overflow-x: auto;
}

.frames-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 0.88rem;

  th, td {
    padding: 14px 20px;
    border-bottom: 1px solid var(--border-color);
  }

  th {
    background: var(--bg-input);
    color: var(--text-muted);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
}

.table-frame-cell {
  display: flex;
  align-items: center;
  gap: 12px;
}

.table-thumb {
  width: 44px;
  height: 36px;
  object-fit: cover;
  border-radius: 6px;
}

.font-mono {
  font-family: var(--font-mono);
}

@media (max-width: 768px) {
  .toolbar-panel {
    flex-direction: column;
    align-items: stretch;
  }
  .search-box {
    min-width: 100%;
  }
  .filters-group {
    width: 100%;
    justify-content: space-between;
  }
  .filter-select {
    flex: 1;
  }
}

@media (max-width: 540px) {
  .frames-grid {
    grid-template-columns: 1fr;
  }
}
</style>
