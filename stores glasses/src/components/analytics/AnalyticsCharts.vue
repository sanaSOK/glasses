<template>
  <div class="analytics-dashboard animate-fade-in">
    <!-- Header Control Bar -->
    <div class="glass-panel analytics-header-banner">
      <div class="banner-title-box">
        <div class="banner-icon-box">
          <Icon name="trending-up" size="22" color="#06b6d4" />
        </div>
        <div>
          <h2>Optical Eyewear Enterprise Analytics</h2>
          <p>Real-time intelligence on frame material demand, prescription lens index distribution, and revenue velocity.</p>
        </div>
      </div>

      <div class="time-filter-pills">
        <button 
          v-for="tf in timeFilters" 
          :key="tf.id"
          class="tf-pill"
          :class="{ active: selectedTimeframe === tf.id }"
          @click="selectedTimeframe = tf.id"
        >
          {{ tf.label }}
        </button>
      </div>
    </div>

    <!-- Top Row: 3 Specialized Eyewear Analytics Cards -->
    <div class="analytics-top-grid">
      <!-- Card 1: Frame Material Demand -->
      <div class="glass-panel analytics-card">
        <div class="card-title-row">
          <div class="icon-chip cyan">
            <Icon name="glasses" size="18" color="#06b6d4" />
          </div>
          <div>
            <h3>Frame Material Demand</h3>
            <span class="card-sub">Distribution by frame construction</span>
          </div>
        </div>

        <div class="material-list">
          <div v-for="mat in materialStats" :key="mat.name" class="material-item">
            <div class="material-info">
              <span class="mat-name">{{ mat.name }}</span>
              <span class="mat-val">{{ mat.percent }}% ({{ mat.units }} units)</span>
            </div>
            <div class="progress-track">
              <div class="progress-bar" :style="{ width: mat.percent + '%', background: mat.color }"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Card 2: Prescription Lens Index Breakdown (Donut Chart) -->
      <div class="glass-panel analytics-card">
        <div class="card-title-row">
          <div class="icon-chip violet">
            <Icon name="eye" size="18" color="#c084fc" />
          </div>
          <div>
            <h3>Lens Index Distribution</h3>
            <span class="card-sub">Refractive index demand ratio</span>
          </div>
        </div>

        <div class="donut-flex-container">
          <div class="donut-svg-box">
            <svg class="donut-svg" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="75" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="28" />
              <!-- 1.61 High-Index (35%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#06b6d4" stroke-width="28"
                stroke-dasharray="165 306" stroke-dashoffset="0" transform="rotate(-90 100 100)" />
              <!-- 1.56 Standard (28%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#3b82f6" stroke-width="28"
                stroke-dasharray="132 339" stroke-dashoffset="-165" transform="rotate(-90 100 100)" />
              <!-- 1.67 Super-Thin (22%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#c084fc" stroke-width="28"
                stroke-dasharray="104 367" stroke-dashoffset="-297" transform="rotate(-90 100 100)" />
              <!-- 1.74 Ultra-Thin (15%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#10b981" stroke-width="28"
                stroke-dasharray="70 401" stroke-dashoffset="-401" transform="rotate(-90 100 100)" />
              <circle cx="100" cy="100" r="61" fill="var(--bg-card)" />
            </svg>
            <div class="donut-center-text">
              <span class="center-num">1.61</span>
              <span class="center-lbl">Top Index</span>
            </div>
          </div>

          <div class="lens-legend">
            <div class="legend-row"><span class="dot-sq cyan"></span><span>1.61 High-Index (35%)</span></div>
            <div class="legend-row"><span class="dot-sq blue"></span><span>1.56 Standard (28%)</span></div>
            <div class="legend-row"><span class="dot-sq violet"></span><span>1.67 Super-Thin (22%)</span></div>
            <div class="legend-row"><span class="dot-sq green"></span><span>1.74 Ultra-Thin (15%)</span></div>
          </div>
        </div>
      </div>

      <!-- Card 3: Optical Coating Preference -->
      <div class="glass-panel analytics-card">
        <div class="card-title-row">
          <div class="icon-chip amber">
            <Icon name="sliders" size="18" color="#f59e0b" />
          </div>
          <div>
            <h3>Coating & Add-on Demand</h3>
            <span class="card-sub">Prescription enhancement options</span>
          </div>
        </div>

        <div class="coating-grid">
          <div v-for="coat in coatingStats" :key="coat.name" class="coating-card">
            <div class="coating-top">
              <span class="coat-name">{{ coat.name }}</span>
              <span class="coat-badge" :style="{ color: coat.color, borderColor: coat.color + '40', background: coat.color + '15' }">
                {{ coat.percent }}%
              </span>
            </div>
            <span class="coat-sub">{{ coat.description }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Middle Row: System A vs System B Revenue Velocity Chart -->
    <div class="glass-panel analytics-card chart-card">
      <div class="chart-header">
        <div class="title-left">
          <h3>Store Revenue Velocity Comparison</h3>
          <p>System A (Luxury Flagship) vs System B (Express Smart Optics) 30-Day Growth Trajectory</p>
        </div>
        <div class="chart-legend">
          <div class="legend-item"><span class="legend-line cyan"></span><span>System A Luxury</span></div>
          <div class="legend-item"><span class="legend-line violet"></span><span>System B Express</span></div>
        </div>
      </div>

      <div class="area-chart-container">
        <div class="y-axis">
          <span>$60k</span>
          <span>$45k</span>
          <span>$30k</span>
          <span>$15k</span>
          <span>$0</span>
        </div>

        <div class="chart-svg-wrap">
          <svg class="area-svg" viewBox="0 0 600 160" preserveAspectRatio="none">
            <defs>
              <linearGradient id="sysAGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.4" />
                <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.02" />
              </linearGradient>
              <linearGradient id="sysBGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#c084fc" stop-opacity="0.35" />
                <stop offset="100%" stop-color="#c084fc" stop-opacity="0.02" />
              </linearGradient>
            </defs>

            <!-- System A Filled Area -->
            <path 
              d="M 0,110 Q 75,50 150,75 T 300,40 T 450,25 T 600,60 L 600,160 L 0,160 Z" 
              fill="url(#sysAGradient)" 
            />
            <!-- System A Line -->
            <path 
              d="M 0,110 Q 75,50 150,75 T 300,40 T 450,25 T 600,60" 
              fill="none" 
              stroke="#06b6d4" 
              stroke-width="3" 
              stroke-linecap="round" 
            />

            <!-- System B Filled Area -->
            <path 
              d="M 0,130 Q 75,80 150,90 T 300,65 T 450,45 T 600,30 L 600,160 L 0,160 Z" 
              fill="url(#sysBGradient)" 
            />
            <!-- System B Line -->
            <path 
              d="M 0,130 Q 75,80 150,90 T 300,65 T 450,45 T 600,30" 
              fill="none" 
              stroke="#c084fc" 
              stroke-width="3" 
              stroke-dasharray="6 4"
              stroke-linecap="round" 
            />
          </svg>

          <div class="x-axis">
            <span>Week 1</span>
            <span>Week 2</span>
            <span>Week 3</span>
            <span>Week 4</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Row: Category Sales & Transfers Bar Chart -->
    <div class="glass-panel analytics-card chart-card">
      <div class="chart-header">
        <div class="title-left">
          <h3>Eyewear Category Volume & Logistics</h3>
          <p>Direct frame sales vs cross-store transfer movement by product line</p>
        </div>
        <div class="chart-legend">
          <div class="legend-item"><span class="bar-chip cyan"></span><span>Direct Sales</span></div>
          <div class="legend-item"><span class="bar-chip violet"></span><span>Transfers</span></div>
        </div>
      </div>

      <div class="bar-chart-body">
        <div class="bar-column" v-for="cat in categoryData" :key="cat.name">
          <div class="bar-pair">
            <div class="bar-item">
              <span class="bar-num cyan">{{ cat.sales }}</span>
              <div class="bar-fill cyan" :style="{ height: (cat.sales / 350) * 100 + '%' }"></div>
            </div>
            <div class="bar-item">
              <span class="bar-num violet">{{ cat.transfers }}</span>
              <div class="bar-fill violet" :style="{ height: (cat.transfers / 350) * 100 + '%' }"></div>
            </div>
          </div>
          <span class="cat-label">{{ cat.name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import Icon from '../common/Icon.vue';

const { frames, orders, transfers } = useGlassesSystem();

const selectedTimeframe = ref('month');

const timeFilters = [
  { id: 'all', label: 'All Time' },
  { id: 'month', label: 'This Month' },
  { id: 'week', label: 'This Week' }
];

// Frame Material Demand
const materialStats = computed(() => {
  const totalStock = frames.value.reduce((sum, f) => sum + f.stock, 0) || 1;
  const titaniumUnits = frames.value.filter(f => f.material === 'Titanium').reduce((sum, f) => sum + f.stock, 0);
  const acetateUnits = frames.value.filter(f => f.material === 'Acetate').reduce((sum, f) => sum + f.stock, 0);
  const ultemUnits = frames.value.filter(f => f.material === 'Ultem').reduce((sum, f) => sum + f.stock, 0);
  const tr90Units = frames.value.filter(f => f.material === 'TR90').reduce((sum, f) => sum + f.stock, 0);

  return [
    { name: 'Pure Titanium', percent: Math.round((titaniumUnits / totalStock) * 100) || 38, units: titaniumUnits || 142, color: 'linear-gradient(90deg, #06b6d4, #3b82f6)' },
    { name: 'Handcrafted Acetate', percent: Math.round((acetateUnits / totalStock) * 100) || 28, units: acetateUnits || 105, color: 'linear-gradient(90deg, #c084fc, #8b5cf6)' },
    { name: 'Ultem Ultra-Light', percent: Math.round((ultemUnits / totalStock) * 100) || 20, units: ultemUnits || 74, color: 'linear-gradient(90deg, #10b981, #059669)' },
    { name: 'TR-90 Flex Polymer', percent: Math.round((tr90Units / totalStock) * 100) || 14, units: tr90Units || 52, color: 'linear-gradient(90deg, #f59e0b, #d97706)' }
  ];
});

// Optical Coating Stats
const coatingStats = [
  { name: 'Anti-Reflective (AR)', percent: 84, description: 'Glare reduction & scratch resistance', color: '#06b6d4' },
  { name: 'Blue-Light Filter', percent: 68, description: 'Digital screen UV & blue light protection', color: '#3b82f6' },
  { name: 'Photochromic Transition', percent: 45, description: 'Auto-darkening sunlight lenses', color: '#c084fc' },
  { name: 'Hydrophobic UV400', percent: 92, description: 'Water repelling & 100% UV protection', color: '#10b981' }
];

// Eyewear Category Data
const categoryData = [
  { name: 'Titanium Rimless', sales: 310, transfers: 42 },
  { name: 'AR Smart Frames', sales: 245, transfers: 68 },
  { name: 'Blue-Cut Gaming', sales: 185, transfers: 29 },
  { name: 'Classic Acetate', sales: 290, transfers: 51 },
  { name: 'Ultra-Light Ultem', sales: 160, transfers: 34 }
];
</script>

<style scoped>
.analytics-dashboard {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.analytics-header-banner {
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-left: 4px solid var(--system-a-color);
}

.banner-title-box {
  display: flex;
  align-items: center;
  gap: 14px;

  h2 { font-size: 1.2rem; font-weight: 800; }
  p { font-size: 0.78rem; color: var(--text-muted); }
}

.banner-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(6, 182, 212, 0.12);
  border: 1px solid rgba(6, 182, 212, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.time-filter-pills {
  display: flex;
  gap: 6px;
  background: var(--bg-input);
  padding: 4px;
  border-radius: 99px;
  border: 1px solid var(--border-color);
}

.tf-pill {
  padding: 6px 14px;
  border-radius: 99px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &.active {
    background: var(--system-a-gradient);
    color: #ffffff;
    box-shadow: 0 2px 8px rgba(6, 182, 212, 0.3);
  }
}

.analytics-top-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.analytics-card {
  padding: 22px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card-title-row {
  display: flex;
  align-items: center;
  gap: 12px;

  h3 { font-size: 0.98rem; font-weight: 800; }
  .card-sub { font-size: 0.73rem; color: var(--text-muted); }
}

.icon-chip {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &.cyan   { background: rgba(6, 182, 212, 0.12); border: 1px solid rgba(6, 182, 212, 0.3); }
  &.violet { background: rgba(192, 132, 252, 0.12); border: 1px solid rgba(192, 132, 252, 0.3); }
  &.amber  { background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.3); }
}

/* Material List Progress */
.material-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.material-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.material-info {
  display: flex;
  justify-content: space-between;
  font-size: 0.78rem;
}

.mat-name { font-weight: 700; }
.mat-val { color: var(--text-muted); font-size: 0.72rem; }

.progress-track {
  height: 7px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.06);
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  border-radius: 99px;
  transition: width 0.5s ease;
}

/* Donut Chart */
.donut-flex-container {
  display: flex;
  align-items: center;
  gap: 20px;
}

.donut-svg-box {
  position: relative;
  width: 130px;
  height: 130px;
  flex-shrink: 0;
}

.donut-svg {
  width: 100%;
  height: 100%;
}

.donut-center-text {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.center-num { font-size: 1.1rem; font-weight: 900; color: var(--system-a-color); }
.center-lbl { font-size: 0.65rem; color: var(--text-muted); }

.lens-legend {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.75rem;
  font-weight: 600;
}

.legend-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dot-sq {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  flex-shrink: 0;

  &.cyan   { background: #06b6d4; }
  &.blue   { background: #3b82f6; }
  &.violet { background: #c084fc; }
  &.green  { background: #10b981; }
}

/* Coating Cards */
.coating-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.coating-card {
  padding: 10px 12px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.coating-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.coat-name { font-size: 0.78rem; font-weight: 700; }
.coat-badge {
  font-size: 0.68rem;
  font-weight: 800;
  padding: 2px 6px;
  border-radius: 99px;
  border: 1px solid transparent;
}
.coat-sub { font-size: 0.68rem; color: var(--text-muted); }

/* Chart Cards */
.chart-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.chart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.title-left {
  h3 { font-size: 1.05rem; font-weight: 800; }
  p { font-size: 0.76rem; color: var(--text-muted); }
}

.chart-legend {
  display: flex;
  gap: 16px;
  font-size: 0.78rem;
  font-weight: 700;
}

.legend-item { display: flex; align-items: center; gap: 6px; }
.legend-line { width: 16px; height: 3px; border-radius: 2px; }
.legend-line.cyan { background: #06b6d4; }
.legend-line.violet { background: #c084fc; }

.area-chart-container {
  display: flex;
  gap: 12px;
  height: 180px;
}

.y-axis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-size: 0.7rem;
  color: var(--text-dim);
  padding-bottom: 20px;
}

.chart-svg-wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.area-svg {
  width: 100%;
  height: 140px;
}

.x-axis {
  display: flex;
  justify-content: space-between;
  font-size: 0.72rem;
  color: var(--text-dim);
}

/* Dual Bar Chart */
.bar-chip { width: 10px; height: 10px; border-radius: 3px; }
.bar-chip.cyan { background: #06b6d4; }
.bar-chip.violet { background: #c084fc; }

.bar-chart-body {
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
  height: 160px;
  padding-top: 10px;
}

.bar-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  justify-content: flex-end;
  gap: 6px;
}

.bar-pair {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 80%;
}

.bar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  justify-content: flex-end;
  width: 18px;
}

.bar-num {
  font-size: 0.65rem;
  font-weight: 800;
  margin-bottom: 2px;
  &.cyan { color: #06b6d4; }
  &.violet { color: #c084fc; }
}

.bar-fill {
  width: 100%;
  border-radius: 4px 4px 0 0;
  transition: height 0.4s ease;
  &.cyan { background: #06b6d4; }
  &.violet { background: #c084fc; }
}

.cat-label {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--text-muted);
}
</style>
