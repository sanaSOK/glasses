<template>
  <div class="inventory-container">
    <!-- Filters & Search Toolbar (Consolidated Panel) -->
    <div class="glass-panel toolbar-panel">
      <!-- Search Input -->
      <div class="search-box">
        <Icon name="search" size="18" class="search-icon" />
        <input 
          v-model="searchQuery" 
          type="text" 
          :placeholder="activeCategory === 'frames' ? 'Search frame name, SKU code, or material...' : 'Search lens name, index, or coating...'" 
          class="search-input"
        />
      </div>

      <!-- Category Selector with Down Arrow Dropdown (Kept on Cross-Store Transfers, Removed on Frame Catalog) -->
      <div v-if="activeTab === 'transfers'" class="category-toggle-wrapper">
        <div class="category-toggle">
          <button 
            class="cat-toggle-btn" 
            :class="{ active: activeCategory === 'frames' }"
            @click="activeCategory = 'frames'"
          >
            <span>Glasses Frames</span>
            <span class="cat-pill">{{ filteredFrames.length }}</span>
          </button>

          <button 
            class="cat-toggle-btn" 
            :class="{ active: activeCategory === 'lenses' }"
            @click="activeCategory = 'lenses'"
          >
            <span>Glasses Lenses</span>
            <span class="cat-pill">{{ filteredLenses.length }}</span>
          </button>

          <!-- Dropdown Trigger Button with Down Arrow -->
          <button 
            type="button" 
            class="cat-dropdown-trigger"
            :class="{ active: isCategoryDropdownOpen }"
            @click.stop="isCategoryDropdownOpen = !isCategoryDropdownOpen"
            title="Click down arrow to show all item names"
          >
            <Icon name="chevron-down" size="15" class="chevron-icon" :class="{ rotated: isCategoryDropdownOpen }" />
          </button>
        </div>

        <!-- Glassmorphism Dropdown Menu Showing All Item Names -->
        <div v-if="isCategoryDropdownOpen" class="category-dropdown-menu glass-panel animate-fade-in">
          <div class="menu-header">
            <div class="header-title-box">
              <Icon name="list" size="14" color="#06b6d4" />
              <span>All {{ activeCategory === 'frames' ? 'Glasses Frame' : 'Glasses Lens' }} Names ({{ activeCategory === 'frames' ? filteredFrames.length : filteredLenses.length }})</span>
            </div>
            <button class="clear-filter-btn" v-if="searchQuery" @click="searchQuery = ''">Show All</button>
          </div>

          <div class="menu-items-list custom-scrollbar">
            <template v-if="activeCategory === 'frames'">
              <div 
                v-for="frame in filteredFrames" 
                :key="frame.id" 
                class="menu-item-row"
                :class="{ selected: searchQuery === frame.name }"
                @click="searchQuery = frame.name; isCategoryDropdownOpen = false"
              >
                <div class="item-name-info">
                  <span class="item-name">{{ frame.name }}</span>
                  <span class="item-code">{{ frame.code }} • {{ frame.material }} • {{ frame.style }}</span>
                </div>
                <span class="item-badge" :class="frame.store === 'A' ? 'badge-system-a' : 'badge-system-b'">
                  System {{ frame.store }}
                </span>
              </div>
            </template>

            <template v-else>
              <div 
                v-for="lens in filteredLenses" 
                :key="lens.id" 
                class="menu-item-row"
                :class="{ selected: searchQuery === lens.name }"
                @click="searchQuery = lens.name; isCategoryDropdownOpen = false"
              >
                <div class="item-name-info">
                  <span class="item-name">{{ lens.name }}</span>
                  <span class="item-code">Index {{ lens.index }} • {{ lens.type }} • {{ lens.coating }}</span>
                </div>
                <span class="item-badge" :class="lens.store === 'A' ? 'badge-system-a' : 'badge-system-b'">
                  System {{ lens.store }}
                </span>
              </div>
            </template>
          </div>
        </div>
      </div>

      <!-- Filter Controls -->
      <div class="filters-group">
        <!-- Frame Filters (All Materials & All Rim Styles) - Only shown on Frame Catalog (activeTab === 'inventory') -->
        <template v-if="activeCategory === 'frames' && activeTab === 'inventory'">
          <select v-model="selectedMaterialFilter" class="filter-select">
            <option value="ALL">All Materials</option>
            <option value="Titanium">Titanium</option>
            <option value="Acetate">Acetate</option>
            <option value="Premium Wood">Premium Wood</option>
            <option value="Flex-Beta">Flex-Beta</option>
            <option value="Alloy">Alloy</option>
            <option value="Stainless">Stainless</option>
          </select>

          <select v-model="selectedRimFilter" class="filter-select">
            <option value="ALL">All Rim Styles</option>
            <option value="Rimless">Rimless</option>
            <option value="Full Rim">Full Rim</option>
            <option value="Semi-Rimless">Semi-Rimless</option>
            <option value="Bold Square">Bold Square</option>
          </select>
        </template>

        <!-- Lens Filters (All Lens Types) - Only shown on Lens Catalog (activeTab === 'inventory') -->
        <template v-else-if="activeCategory === 'lenses' && activeTab === 'inventory'">
          <select v-model="selectedLensTypeFilter" class="filter-select">
            <option value="ALL">All Lens Types</option>
            <option value="Progressive HD">Progressive HD</option>
            <option value="Single Vision">Single Vision</option>
            <option value="Photochromic Transitions">Photochromic Transitions</option>
            <option value="Blue-Blocker Cyber">Blue-Blocker Cyber</option>
            <option value="Bifocal">Bifocal</option>
            <option value="Polarized Solar">Polarized Solar</option>
            <option value="Impact Shield">Impact Shield</option>
          </select>
        </template>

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
        <button v-if="activeCategory === 'frames'" type="button" class="btn-primary btn-add-frame" @click="$emit('open-frame-modal')">
          <Icon name="plus" size="16" />
          <span>Add New Frame</span>
        </button>

        <!-- Add New Lens Item Button -->
        <button v-if="activeCategory === 'lenses'" type="button" class="btn-primary btn-add-lens" @click="isLensModalOpen = true">
          <Icon name="plus" size="16" />
          <span>Add New Lens</span>
        </button>
      </div>
    </div>

    <!-- GLASSES FRAMES CATALOG DISPLAY -->
    <template v-if="activeCategory === 'frames'">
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
    </template>

    <!-- GLASSES LENSES CATALOG DISPLAY -->
    <template v-else>
      <!-- Lenses Grid View -->
      <div v-if="viewMode === 'grid'" class="frames-grid">
        <div 
          v-for="lens in searchedLenses" 
          :key="lens.id"
          class="glass-panel glass-panel-interactive frame-card lens-card"
        >
          <!-- Card Top Badges -->
          <div class="card-header-badges">
            <span 
              class="badge" 
              :class="lens.store === 'A' ? 'badge-system-a' : 'badge-system-b'"
            >
              System {{ lens.store }}
            </span>

            <span 
              class="badge" 
              :class="lens.stock <= lens.minStockAlert ? 'badge-danger' : 'badge-success'"
            >
              {{ lens.stock <= lens.minStockAlert ? `Low Stock (${lens.stock})` : `In Stock (${lens.stock})` }}
            </span>
          </div>

          <!-- Lens Visual Box -->
          <div class="lens-visual-wrapper">
            <img v-if="lens.imageUrl" :src="lens.imageUrl" class="lens-image" :alt="lens.name" />
            <div v-else class="lens-glass-circle">
              <Icon name="disc" size="38" color="#38bdf8" />
              <span class="lens-index-tag">Index {{ lens.index }}</span>
            </div>
            <span v-if="lens.imageUrl" class="lens-index-tag-overlay">Index {{ lens.index }}</span>
          </div>

          <!-- Lens Details -->
          <div class="frame-details">
            <div class="title-row">
              <div>
                <h3 class="frame-title">{{ lens.name }}</h3>
                <span class="frame-sku">Ref: {{ lens.id }}</span>
              </div>
              <span class="frame-price">${{ lens.price }}</span>
            </div>

            <!-- Specifications Tags -->
            <div class="specs-row">
              <span class="spec-tag spec-lens-type">{{ lens.type }}</span>
              <span class="spec-tag spec-coating">{{ lens.coating }}</span>
            </div>

            <!-- Quick Stock & Transfer Controls -->
            <div class="card-actions mt-3">
              <div class="stock-editor">
                <button class="stock-btn" @click="updateLensStock(lens.id, lens.stock - 1)">-</button>
                <span class="stock-num">{{ lens.stock }}</span>
                <button class="stock-btn" @click="updateLensStock(lens.id, lens.stock + 1)">+</button>
              </div>

              <button 
                class="btn-secondary btn-sm" 
                @click="$emit('quick-transfer', null)"
                title="Transfer stock to other store system"
              >
                <Icon name="arrow-left-right" size="14" />
                <span>Transfer</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Lenses Table View -->
      <div v-else class="glass-panel table-panel">
        <table class="frames-table">
          <thead>
            <tr>
              <th>Lens Model & Specifications</th>
              <th>Store</th>
              <th>Refractive Index</th>
              <th>Coating</th>
              <th>Price</th>
              <th>Stock Level</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="lens in searchedLenses" :key="lens.id">
              <td>
                <div class="table-frame-cell">
                  <img v-if="lens.imageUrl" :src="lens.imageUrl" :alt="lens.name" class="table-thumb" />
                  <div v-else class="lens-icon-box">
                    <Icon name="disc" size="18" color="#06b6d4" />
                  </div>
                  <div>
                    <div class="frame-title">{{ lens.name }}</div>
                    <div class="frame-sku">Type: {{ lens.type }}</div>
                  </div>
                </div>
              </td>
              <td>
                <span class="badge" :class="lens.store === 'A' ? 'badge-system-a' : 'badge-system-b'">
                  System {{ lens.store }}
                </span>
              </td>
              <td><span class="spec-tag">Index {{ lens.index }}</span></td>
              <td><span class="spec-tag spec-coating">{{ lens.coating }}</span></td>
              <td class="font-mono">${{ lens.price }}</td>
              <td>
                <div class="stock-editor inline-editor">
                  <button class="stock-btn" @click="updateLensStock(lens.id, lens.stock - 1)">-</button>
                  <span class="stock-num">{{ lens.stock }}</span>
                  <button class="stock-btn" @click="updateLensStock(lens.id, lens.stock + 1)">+</button>
                </div>
              </td>
              <td>
                <button class="btn-secondary btn-sm" @click="$emit('quick-transfer', null)">
                  <Icon name="arrow-left-right" size="14" />
                  <span>Transfer</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <!-- New Lens Modal -->
    <NewLensModal 
      :isOpen="isLensModalOpen" 
      @close="isLensModalOpen = false" 
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import type { FrameItem } from '../../types/frame';
import NewLensModal from '../lenses/NewLensModal.vue';
import Icon from '../common/Icon.vue';

defineEmits<{
  (e: 'quick-transfer', frame: FrameItem | null): void;
  (e: 'open-frame-modal'): void;
}>();

const { activeTab, filteredFrames, filteredLenses, updateFrameStock, updateLensStock } = useGlassesSystem();

const activeCategory = ref<'frames' | 'lenses'>('frames');
const isLensModalOpen = ref(false);
const isCategoryDropdownOpen = ref(false);

watch(activeTab, (newTab) => {
  if (newTab === 'inventory') {
    activeCategory.value = 'frames';
  }
}, { immediate: true });

const closeDropdownOnOutsideClick = (e: MouseEvent) => {
  const target = e.target as HTMLElement;
  if (!target.closest('.category-toggle-wrapper')) {
    isCategoryDropdownOpen.value = false;
  }
};

onMounted(() => {
  window.addEventListener('click', closeDropdownOnOutsideClick);
});

onUnmounted(() => {
  window.removeEventListener('click', closeDropdownOnOutsideClick);
});

const fallbackFrameImg = 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80';

const onImageError = (e: Event) => {
  const target = e.target as HTMLImageElement;
  target.src = fallbackFrameImg;
};

const searchQuery = ref('');
const selectedStoreFilter = ref<'ALL' | 'A' | 'B'>('ALL');
const selectedMaterialFilter = ref('ALL');
const selectedRimFilter = ref('ALL');
const selectedLensTypeFilter = ref('ALL');
const viewMode = ref<'grid' | 'table'>('grid');

const searchedFrames = computed(() => {
  return filteredFrames.value.filter(frame => {
    if (selectedStoreFilter.value !== 'ALL' && frame.store !== selectedStoreFilter.value) {
      return false;
    }
    if (selectedMaterialFilter.value !== 'ALL' && frame.material !== selectedMaterialFilter.value) {
      return false;
    }
    if (selectedRimFilter.value !== 'ALL' && frame.rim !== selectedRimFilter.value) {
      return false;
    }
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

const searchedLenses = computed(() => {
  return filteredLenses.value.filter(lens => {
    if (selectedStoreFilter.value !== 'ALL' && lens.store !== selectedStoreFilter.value) {
      return false;
    }
    if (selectedLensTypeFilter.value !== 'ALL' && lens.type !== selectedLensTypeFilter.value) {
      return false;
    }
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase();
      return (
        lens.name.toLowerCase().includes(q) ||
        lens.type.toLowerCase().includes(q) ||
        lens.coating.toLowerCase().includes(q) ||
        lens.index.toLowerCase().includes(q)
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

.category-banner {
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.category-tabs {
  display: flex;
  gap: 12px;
  flex: 1;
}

.cat-tab-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-muted);
  cursor: pointer;
  transition: all 0.25s ease;

  &:hover {
    border-color: rgba(6, 182, 212, 0.5);
    background: rgba(6, 182, 212, 0.05);
  }

  &.active {
    background: rgba(6, 182, 212, 0.15);
    border-color: #06b6d4;
    box-shadow: 0 0 16px rgba(6, 182, 212, 0.2);

    .cat-title { color: #38bdf8; }
    .cat-count { color: rgba(255, 255, 255, 0.8); }
  }
}

.cat-icon {
  font-size: 1.4rem;
}

.cat-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.cat-title {
  font-size: 0.95rem;
  font-weight: 700;
}

.cat-count {
  font-size: 0.72rem;
  color: var(--text-dim);
}

.inventory-summary-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background: rgba(6, 182, 212, 0.08);
  border: 1px solid rgba(6, 182, 212, 0.25);
  border-radius: 20px;
  font-size: 0.8rem;
  color: var(--text-main);
}

.toolbar-panel {
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  position: relative;
  z-index: 100;
}

.category-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 4px;
}

.cat-toggle-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  color: var(--text-muted);
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: var(--text-main);
    background: rgba(255, 255, 255, 0.05);
  }

  &.active {
    background: rgba(6, 182, 212, 0.15);
    border-color: #06b6d4;
    color: #38bdf8;
    box-shadow: 0 0 12px rgba(6, 182, 212, 0.25);
  }
}

.category-toggle-wrapper {
  position: relative;
  z-index: 150;
}

.cat-dropdown-trigger {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 12px;
  background: transparent;
  border: none;
  border-left: 1px solid var(--border-color);
  color: var(--text-muted);
  cursor: pointer;
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
  transition: all 0.2s ease;

  &:hover, &.active {
    color: #38bdf8;
    background: rgba(6, 182, 212, 0.15);
  }
}

.chevron-icon {
  transition: transform 0.25s ease;
  &.rotated {
    transform: rotate(180deg);
  }
}

.category-dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  width: 380px;
  max-height: 360px;
  background: rgba(13, 19, 33, 0.98);
  border: 1px solid rgba(6, 182, 212, 0.4);
  border-radius: var(--radius-lg);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.9), 0 0 24px rgba(6, 182, 212, 0.3);
  backdrop-filter: blur(20px);
  z-index: 99999;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.menu-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border-color);
  background: rgba(255, 255, 255, 0.03);
}

.header-title-box {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-main);
}

.clear-filter-btn {
  font-size: 0.72rem;
  color: #38bdf8;
  background: transparent;
  border: none;
  cursor: pointer;
  font-weight: 600;

  &:hover { text-decoration: underline; }
}

.menu-items-list {
  padding: 8px;
  overflow-y: auto;
  max-height: 300px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.menu-item-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s ease;
  background: transparent;

  &:hover {
    background: rgba(6, 182, 212, 0.12);
  }

  &.selected {
    background: rgba(6, 182, 212, 0.2);
    border: 1px solid rgba(6, 182, 212, 0.4);
  }
}

.item-name-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.item-name {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--text-main);
}

.item-code {
  font-size: 0.72rem;
  color: var(--text-dim);
}

.item-badge {
  font-size: 0.68rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 12px;
  white-space: nowrap;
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

  &:focus {
    border-color: var(--system-a-color);
  }

  option {
    background: #0d1321;
    color: #fff;
  }
}

.filter-select {
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  color: var(--text-main);
  padding: 8px 12px;
  border-radius: var(--radius-md);
  font-size: 0.82rem;
  font-weight: 600;
  outline: none;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover, &:focus {
    border-color: #06b6d4;
    box-shadow: 0 0 10px rgba(6, 182, 212, 0.2);
  }

  option {
    background: #0d1321;
    color: #fff;
  }
}

.view-toggle {
  display: flex;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 3px;
}

.toggle-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  padding: 5px 12px;
  font-size: 0.8rem;
  border-radius: 4px;
  cursor: pointer;

  &.active {
    background: rgba(255, 255, 255, 0.12);
    color: var(--text-main);
    font-weight: 600;
  }
}

.btn-add-lens, .btn-add-frame {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  min-width: 160px;
  padding: 0 18px;
  background: linear-gradient(135deg, #10b981 0%, #06b6d4 100%);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.875rem;
  border-radius: var(--radius-md);
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(6, 182, 212, 0.35);
  transition: all 0.2s ease;
  white-space: nowrap;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(6, 182, 212, 0.5);
    filter: brightness(1.08);
  }
}

.frames-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.frame-card {
  display: flex;
  flex-direction: column;
  padding: 16px;
  border-radius: var(--radius-lg);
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
}

.frame-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.frame-card:hover .frame-image {
  transform: scale(1.05);
}

.lens-visual-wrapper {
  position: relative;
  width: 100%;
  height: 140px;
  border-radius: var(--radius-md);
  background: radial-gradient(circle at center, rgba(6, 182, 212, 0.15) 0%, rgba(13, 19, 33, 0.8) 100%);
  border: 1px solid rgba(6, 182, 212, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
}

.lens-glass-circle {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.lens-index-tag {
  font-size: 0.72rem;
  font-weight: 700;
  color: #38bdf8;
  background: rgba(6, 182, 212, 0.2);
  padding: 3px 8px;
  border-radius: 12px;
  border: 1px solid rgba(6, 182, 212, 0.4);
}

.lens-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--radius-md);
}

.lens-index-tag-overlay {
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

.smart-tech-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(13, 19, 33, 0.85);
  backdrop-filter: blur(4px);
  border: 1px solid rgba(139, 92, 246, 0.4);
  color: #c084fc;
  font-size: 0.68rem;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.frame-details {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 14px;
}

.title-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.frame-title {
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.2;
}

.frame-sku {
  font-size: 0.72rem;
  color: var(--text-dim);
}

.frame-price {
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--system-a-color);
  font-family: var(--font-mono);
}

.specs-row {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.spec-tag {
  font-size: 0.7rem;
  padding: 3px 8px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  color: var(--text-muted);
}

.spec-lens-type {
  background: rgba(168, 85, 247, 0.12);
  border-color: rgba(168, 85, 247, 0.3);
  color: #c084fc;
}

.spec-coating {
  background: rgba(6, 182, 212, 0.12);
  border-color: rgba(6, 182, 212, 0.3);
  color: #38bdf8;
}

.card-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4px;
}

.color-swatches {
  display: flex;
  gap: 6px;
}

.swatch-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.sales-count {
  font-size: 0.72rem;
  color: var(--text-dim);
}

.card-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 4px;
}

.stock-editor {
  display: flex;
  align-items: center;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
}

.stock-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  width: 28px;
  height: 28px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;

  &:hover { color: var(--text-main); }
}

.stock-num {
  font-size: 0.82rem;
  font-weight: 700;
  padding: 0 6px;
  min-width: 24px;
  text-align: center;
  font-family: var(--font-mono);
}

.table-panel {
  overflow-x: auto;
  padding: 0;
}

.frames-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;

  th, td {
    padding: 14px 18px;
    text-align: left;
    border-bottom: 1px solid var(--border-color);
  }

  th {
    background: rgba(0, 0, 0, 0.2);
    color: var(--text-muted);
    font-weight: 600;
    font-size: 0.78rem;
    text-transform: uppercase;
  }
}

.table-frame-cell {
  display: flex;
  align-items: center;
  gap: 12px;
}

.table-thumb {
  width: 44px;
  height: 44px;
  border-radius: 6px;
  object-fit: cover;
}

.lens-icon-box {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: rgba(6, 182, 212, 0.1);
  border: 1px solid rgba(6, 182, 212, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
}

.inline-editor {
  display: inline-flex;
}
</style>
