<template>
  <div class="configurator-container glass-panel">
    <!-- Left Panel: Interactive Visual Canvas Previewer -->
    <div class="preview-stage">
      <div class="stage-header">
        <div class="badge" :class="selectedFrame.store === 'A' ? 'badge-system-a' : 'badge-system-b'">
          System {{ selectedFrame.store }} • {{ selectedFrame.name }}
        </div>
        <div class="view-angle-toggle">
          <button 
            class="angle-btn" 
            :class="{ active: viewAngle === 'front' }"
            @click="viewAngle = 'front'"
          >
            Front Angle
          </button>
          <button 
            class="angle-btn" 
            :class="{ active: viewAngle === 'side' }"
            @click="viewAngle = 'side'"
          >
            3/4 Perspective
          </button>
        </div>
      </div>

      <!-- Vector Face & Frame Overlay Stage -->
      <div class="canvas-wrapper">
        <!-- SVG Face Silhouette -->
        <svg viewBox="0 0 400 320" class="face-svg">
          <!-- Face Outline -->
          <path d="M 140 60 C 140 20, 260 20, 260 60 C 270 120, 265 200, 200 280 C 135 200, 130 120, 140 60 Z" 
            fill="rgba(255, 255, 255, 0.04)" 
            stroke="rgba(255, 255, 255, 0.15)" 
            stroke-width="2" 
          />
          <!-- Eyes -->
          <ellipse cx="170" cy="130" rx="14" ry="7" fill="none" stroke="rgba(255, 255, 255, 0.3)" stroke-width="1.5" />
          <ellipse cx="230" cy="130" rx="14" ry="7" fill="none" stroke="rgba(255, 255, 255, 0.3)" stroke-width="1.5" />
          <circle cx="170" cy="130" r="4" fill="#38bdf8" />
          <circle cx="230" cy="130" r="4" fill="#38bdf8" />

          <!-- Eyebrows & Nose -->
          <path d="M 152 114 Q 170 110 188 114" fill="none" stroke="rgba(255, 255, 255, 0.2)" stroke-width="2" />
          <path d="M 212 114 Q 230 110 248 114" fill="none" stroke="rgba(255, 255, 255, 0.2)" stroke-width="2" />
          <path d="M 200 130 L 196 175 L 204 177" fill="none" stroke="rgba(255, 255, 255, 0.2)" stroke-width="1.5" />

          <!-- Dynamic Rendered Glasses Frames -->
          <!-- Left Lens Fill (Coating effect) -->
          <rect 
            x="142" y="112" width="56" height="38" rx="8" 
            :fill="activeCoatingColor" 
            :fill-opacity="coatingOpacity"
            stroke-width="0"
          />
          <!-- Right Lens Fill -->
          <rect 
            x="202" y="112" width="56" height="38" rx="8" 
            :fill="activeCoatingColor" 
            :fill-opacity="coatingOpacity"
            stroke-width="0"
          />

          <!-- Frame Rim Stroke -->
          <rect 
            x="140" y="110" width="60" height="42" rx="10" 
            fill="none" 
            :stroke="activeFrameColor" 
            stroke-width="4" 
          />
          <rect 
            x="200" y="110" width="60" height="42" rx="10" 
            fill="none" 
            :stroke="activeFrameColor" 
            stroke-width="4" 
          />

          <!-- Bridge -->
          <path d="M 200 122 Q 200 118 200 122" fill="none" :stroke="activeFrameColor" stroke-width="4" />
          <line x1="200" y1="122" x2="200" y2="122" :stroke="activeFrameColor" stroke-width="4" />
          <path d="M 200 120 L 200 120" stroke="none" />
          <line x1="200" y1="120" x2="200" y2="120" />
          <path d="M 198 120 H 202" :stroke="activeFrameColor" stroke-width="4" stroke-linecap="round" />

          <!-- Temples (Sides) -->
          <path 
            :d="viewAngle === 'front' ? 'M 140 120 H 122 M 260 120 H 278' : 'M 140 120 H 115 L 90 140 M 260 120 H 290'" 
            fill="none" 
            :stroke="activeFrameColor" 
            stroke-width="3.5" 
          />

          <!-- Blue-Light Anti Reflective Glare Reflection Graphic -->
          <path d="M 150 116 L 165 146" stroke="rgba(255, 255, 255, 0.4)" stroke-width="2" stroke-linecap="round" />
          <path d="M 210 116 L 225 146" stroke="rgba(255, 255, 255, 0.4)" stroke-width="2" stroke-linecap="round" />
        </svg>
      </div>

      <!-- Live Specification Highlights -->
      <div class="spec-banner">
        <div class="spec-col">
          <span class="lbl">Lens Width</span>
          <span class="val">52 mm</span>
        </div>
        <div class="spec-col">
          <span class="lbl">Bridge Distance</span>
          <span class="val">18 mm</span>
        </div>
        <div class="spec-col">
          <span class="lbl">Temple Arm</span>
          <span class="val">145 mm</span>
        </div>
        <div class="spec-col">
          <span class="lbl">Weight</span>
          <span class="val">{{ selectedFrame.weightGrams }} grams</span>
        </div>
      </div>
    </div>

    <!-- Right Control Panel: Customizer Options -->
    <div class="controls-stage">
      <div class="stage-title-box">
        <h3>Customizer Engine</h3>
        <p>Tweak colors, frame materials, and optical coatings</p>
      </div>

      <!-- Select Frame Model -->
      <div class="opt-group">
        <label class="opt-label">Frame Model</label>
        <select v-model="selectedFrameId" class="form-select">
          <option v-for="f in filteredFrames" :key="f.id" :value="f.id">
            [System {{ f.store }}] {{ f.name }} (${{ f.price }})
          </option>
        </select>
      </div>

      <!-- Frame Color Palette -->
      <div class="opt-group">
        <label class="opt-label">Frame Color Finish</label>
        <div class="palette-grid">
          <button 
            v-for="color in colorPalette" 
            :key="color.hex"
            class="color-chip"
            :class="{ active: activeFrameColor === color.hex }"
            @click="activeFrameColor = color.hex"
          >
            <span class="color-preview" :style="{ backgroundColor: color.hex }"></span>
            <span class="color-name">{{ color.name }}</span>
          </button>
        </div>
      </div>

      <!-- Lens Coating & Tint Effect -->
      <div class="opt-group">
        <label class="opt-label">Lens Coating & Tint Effect</label>
        <div class="coating-grid">
          <button 
            v-for="c in coatingOptions" 
            :key="c.id"
            class="coating-card"
            :class="{ active: activeCoatingId === c.id }"
            @click="activeCoatingId = c.id"
          >
            <Icon :name="c.icon" size="18" :color="c.color" />
            <div class="c-info">
              <span class="c-title">{{ c.name }}</span>
              <span class="c-desc">{{ c.desc }}</span>
            </div>
          </button>
        </div>
      </div>

      <!-- Configurator Summary Banner -->
      <div class="config-summary-card">
        <div class="summary-top">
          <span class="sum-name">{{ selectedFrame.name }}</span>
          <span class="sum-price">${{ selectedFrame.price }}</span>
        </div>
        <p class="sum-meta">
          System {{ selectedFrame.store }} • {{ selectedFrame.material }} • {{ selectedFrame.rim }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useGlassesSystem } from '../composables/useGlassesSystem';
import Icon from './Icon.vue';

const { filteredFrames } = useGlassesSystem();

const selectedFrameId = ref(filteredFrames.value[0]?.id || 'frame-a1');
const viewAngle = ref<'front' | 'side'>('front');

const selectedFrame = computed(() => {
  return filteredFrames.value.find(f => f.id === selectedFrameId.value) || filteredFrames.value[0] || {
    name: 'Standard Frame',
    store: 'A',
    price: 299,
    weightGrams: 16,
    material: 'Titanium',
    rim: 'Rimless'
  };
});

const colorPalette = [
  { name: 'Obsidian Black', hex: '#0f172a' },
  { name: 'Cyan Crystal', hex: '#06b6d4' },
  { name: 'Velvet Rose', hex: '#ec4899' },
  { name: 'Royal Amber', hex: '#d97706' },
  { name: 'Cyber Indigo', hex: '#8b5cf6' },
  { name: 'Sterling Silver', hex: '#e2e8f0' }
];

const activeFrameColor = ref(colorPalette[0].hex);

const coatingOptions = [
  { id: 'clear', name: 'Diamond AR Clear', desc: '99.8% Anti-reflective clarity', icon: 'sparkles', color: '#06b6d4', hex: '#38bdf8', opacity: 0.15 },
  { id: 'blue', name: 'Cyber Blue-Filter', desc: 'Blocks 450nm digital glare', icon: 'cpu', color: '#8b5cf6', hex: '#8b5cf6', opacity: 0.25 },
  { id: 'amber', name: 'Transitions Amber', desc: 'Photosensitive UV tinting', icon: 'sun', color: '#f59e0b', hex: '#d97706', opacity: 0.45 },
  { id: 'mirror', name: 'Gold Polarized Mirror', desc: '100% UV400 Sun Protection', icon: 'eye', color: '#10b981', hex: '#10b981', opacity: 0.55 }
];

const activeCoatingId = ref('blue');

const activeCoatingColor = computed(() => {
  const item = coatingOptions.find(c => c.id === activeCoatingId.value);
  return item ? item.hex : '#38bdf8';
});

const coatingOpacity = computed(() => {
  const item = coatingOptions.find(c => c.id === activeCoatingId.value);
  return item ? item.opacity : 0.15;
});
</script>

<style scoped>
.configurator-container {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 24px;
  padding: 24px;
}

.preview-stage {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
}

.stage-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.view-angle-toggle {
  display: flex;
  background: var(--bg-input);
  padding: 3px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
}

.angle-btn {
  padding: 4px 12px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.78rem;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;

  &.active {
    background: var(--bg-card);
    color: var(--text-main);
  }
}

.canvas-wrapper {
  background: radial-gradient(circle at center, rgba(6, 182, 212, 0.08) 0%, rgba(13, 19, 33, 0.8) 100%);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.face-svg {
  width: 100%;
  height: 100%;
}

.spec-banner {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  background: var(--bg-input);
  padding: 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
}

.spec-col {
  display: flex;
  flex-direction: column;
  align-items: center;

  .lbl {
    font-size: 0.68rem;
    color: var(--text-dim);
    text-transform: uppercase;
  }
  .val {
    font-size: 0.88rem;
    font-weight: 700;
    font-family: var(--font-mono);
  }
}

.controls-stage {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.stage-title-box {
  h3 { font-size: 1.1rem; font-weight: 700; }
  p { font-size: 0.78rem; color: var(--text-muted); }
}

.opt-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.opt-label {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-muted);
}

.form-select {
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  color: var(--text-main);
  padding: 10px 12px;
  border-radius: var(--radius-md);
  font-size: 0.88rem;
  outline: none;

  option { background: #0d1321; color: #fff; }
}

.palette-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.color-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  cursor: pointer;
  color: var(--text-muted);
  font-size: 0.78rem;

  &.active {
    border-color: var(--system-a-color);
    background: rgba(6, 182, 212, 0.1);
    color: var(--text-main);
    font-weight: 700;
  }
}

.color-preview {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.coating-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.coating-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  cursor: pointer;
  text-align: left;

  &.active {
    border-color: var(--system-a-color);
    background: rgba(6, 182, 212, 0.1);
  }
}

.c-info {
  display: flex;
  flex-direction: column;
}

.c-title {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text-main);
}

.c-desc {
  font-size: 0.68rem;
  color: var(--text-dim);
}

.config-summary-card {
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  padding: 14px;
  border-radius: var(--radius-md);
  margin-top: auto;
}

.summary-top {
  display: flex;
  justify-content: space-between;
  font-weight: 800;
  font-size: 1rem;
}

.sum-price {
  color: var(--system-a-color);
  font-family: var(--font-mono);
}

.sum-meta {
  font-size: 0.75rem;
  color: var(--text-muted);
}

@media (max-width: 900px) {
  .configurator-container {
    grid-template-columns: 1fr;
    padding: 16px;
  }
}

@media (max-width: 600px) {
  .palette-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .coating-grid {
    grid-template-columns: 1fr;
  }
  .spec-banner {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }
  .canvas-wrapper {
    height: 240px;
  }
}
</style>
