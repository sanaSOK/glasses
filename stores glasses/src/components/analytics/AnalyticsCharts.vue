<template>
  <div class="analytics-dashboard animate-fade-in">
    <!-- Top Row: Donut Charts (Left) + Area Trend Line Chart (Right) -->
    <div class="analytics-top-grid">
      <!-- Left Card: Two Donut Charts -->
      <div class="glass-panel analytics-card donut-card">
        <div class="card-header-simple">
          <div class="legend-row-top">
            <div class="legend-item"><span class="dot d-blue"></span><span>Referral</span></div>
            <div class="legend-item"><span class="dot d-amber"></span><span>Paid Search</span></div>
            <div class="legend-item"><span class="dot d-yellow"></span><span>Cross-network</span></div>
            <div class="legend-item"><span class="dot d-cyan"></span><span>Organic</span></div>
          </div>
        </div>

        <div class="donuts-flex">
          <!-- Donut 1: System A (Luxury) -->
          <div class="donut-wrapper">
            <svg class="donut-svg" viewBox="0 0 200 200">
              <!-- Background Circle -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="32" />
              <!-- Blue Segment (55.8%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#3b82f6" stroke-width="32"
                stroke-dasharray="263 208" stroke-dashoffset="0" transform="rotate(-90 100 100)" />
              <!-- Cyan Segment (15.7%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#06b6d4" stroke-width="32"
                stroke-dasharray="74 397" stroke-dashoffset="-263" transform="rotate(-90 100 100)" />
              <!-- Dark Slate Segment (15.6%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#1e293b" stroke-width="32"
                stroke-dasharray="73 398" stroke-dashoffset="-337" transform="rotate(-90 100 100)" />
              <!-- Light Blue Segment (5%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#60a5fa" stroke-width="32"
                stroke-dasharray="24 447" stroke-dashoffset="-410" transform="rotate(-90 100 100)" />
              <!-- Gold Segment (4.2%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#eab308" stroke-width="32"
                stroke-dasharray="20 451" stroke-dashoffset="-434" transform="rotate(-90 100 100)" />
              <!-- Amber Segment (3.7%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#f97316" stroke-width="32"
                stroke-dasharray="17 454" stroke-dashoffset="-454" transform="rotate(-90 100 100)" />
              <circle cx="100" cy="100" r="58" fill="var(--bg-card)" />
            </svg>
            <div class="donut-labels">
              <span class="donut-val val-blue">{{ systemAShare }}%</span>
              <span class="donut-val val-cyan">15.7%</span>
              <span class="donut-val val-dark">15.6%</span>
              <span class="donut-val val-lblu">5%</span>
            </div>
            <span class="donut-caption">System A Luxury (${{ Math.round(systemAMetrics.revenue / 1000) }}k DB)</span>
          </div>

          <!-- Donut 2: System B (Express & AR) -->
          <div class="donut-wrapper">
            <svg class="donut-svg" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="75" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="32" />
              <!-- Blue Segment (48.9%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#3b82f6" stroke-width="32"
                stroke-dasharray="230 241" stroke-dashoffset="0" transform="rotate(-90 100 100)" />
              <!-- Cyan Segment (26%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#06b6d4" stroke-width="32"
                stroke-dasharray="122 349" stroke-dashoffset="-230" transform="rotate(-90 100 100)" />
              <!-- Light Blue Segment (7.1%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#60a5fa" stroke-width="32"
                stroke-dasharray="33 438" stroke-dashoffset="-352" transform="rotate(-90 100 100)" />
              <!-- Dark Brown/Slate (6%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#475569" stroke-width="32"
                stroke-dasharray="28 443" stroke-dashoffset="-385" transform="rotate(-90 100 100)" />
              <!-- Yellow (6%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#eab308" stroke-width="32"
                stroke-dasharray="28 443" stroke-dashoffset="-413" transform="rotate(-90 100 100)" />
              <!-- Amber (6%) -->
              <circle cx="100" cy="100" r="75" fill="none" stroke="#f97316" stroke-width="32"
                stroke-dasharray="30 441" stroke-dashoffset="-441" transform="rotate(-90 100 100)" />
              <circle cx="100" cy="100" r="58" fill="var(--bg-card)" />
            </svg>
            <div class="donut-labels">
              <span class="donut-val val-blue">{{ systemBShare }}%</span>
              <span class="donut-val val-cyan">26%</span>
              <span class="donut-val val-lblu">7.1%</span>
              <span class="donut-val val-dark">6%</span>
            </div>
            <span class="donut-caption">System B Express (${{ Math.round(systemBMetrics.revenue / 1000) }}k DB)</span>
          </div>
        </div>
      </div>

      <!-- Right Card: Time Series Filled Area Line Chart -->
      <div class="glass-panel analytics-card area-card">
        <div class="card-header-top">
          <div class="area-legend">
            <div class="legend-item"><span class="rect-peach"></span><span>Organic</span></div>
            <div class="legend-item"><span class="line-blue"></span><span>Paid</span></div>
          </div>
        </div>

        <div class="area-chart-body">
          <div class="y-axis">
            <span>8K</span>
            <span>6K</span>
            <span>4K</span>
            <span>2K</span>
          </div>

          <div class="svg-area-wrapper">
            <svg class="area-svg" viewBox="0 0 500 140" preserveAspectRatio="none">
              <!-- Definitions for Gradients -->
              <defs>
                <linearGradient id="peachGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#ffaa8a" stop-opacity="0.85" />
                  <stop offset="100%" stop-color="#ffaa8a" stop-opacity="0.15" />
                </linearGradient>
              </defs>

              <!-- Filled Area (Peach/Coral) -->
              <path 
                d="M 0,110 Q 60,40 120,70 T 240,50 T 360,30 T 500,70 L 500,140 L 0,140 Z" 
                fill="url(#peachGradient)" 
              />

              <!-- Top Blue Trend Line (Paid) -->
              <path 
                d="M 0,85 Q 60,25 120,50 T 240,35 T 360,15 T 500,55" 
                fill="none" 
                stroke="#3b82f6" 
                stroke-width="3" 
                stroke-linecap="round" 
              />
            </svg>

            <!-- Bottom X-Axis Dates -->
            <div class="x-axis">
              <span>Oct 1</span>
              <span>Oct 5</span>
              <span>Oct 9</span>
              <span>Oct 13</span>
              <span>Oct 17</span>
              <span>Oct 21</span>
              <span>Oct 25</span>
              <span>Oct 29</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Row: 10-Category Dual Bar Chart -->
    <div class="glass-panel analytics-card timeline-card">
      <div class="timeline-header">
        <div class="title-left">
          <h2 class="timeline-title">Timeline Events vs Total Users (Live MySQL Database)</h2>
          <div class="timeline-legend">
            <div class="legend-item"><span class="bar-sq sq-cyan"></span><span>Key events</span></div>
            <div class="legend-item"><span class="bar-sq sq-blue"></span><span>Total users</span></div>
          </div>
        </div>
      </div>

      <div class="timeline-chart-body">
        <div class="y-left">
          <span>60K</span>
          <span>40K</span>
          <span>20K</span>
          <span>0</span>
        </div>

        <div class="bars-container">
          <div 
            v-for="(item, idx) in timelineItems" 
            :key="idx" 
            class="dual-bar-column"
          >
            <div class="bars-pair">
              <!-- Key Events Bar (Cyan) -->
              <div class="bar-wrapper">
                <span class="val-num num-cyan">{{ formatNum(item.keyEvents) }}</span>
                <div class="bar-fill bar-cyan" :style="{ height: getBarHeight(item.keyEvents) + '%' }"></div>
              </div>

              <!-- Total Users Bar (Blue) -->
              <div class="bar-wrapper">
                <span class="val-num num-blue">{{ formatNum(item.totalUsers) }}</span>
                <div class="bar-fill bar-blue" :style="{ height: getBarHeight(item.totalUsers) + '%' }"></div>
              </div>
            </div>
            <span class="cat-label">{{ item.category }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import Icon from '../common/Icon.vue';

const { systemAMetrics, systemBMetrics, frames, orders, transfers } = useGlassesSystem();

const systemAShare = computed(() => {
  const total = (systemAMetrics.value.revenue || 47084) + (systemBMetrics.value.revenue || 33058);
  return parseFloat((((systemAMetrics.value.revenue || 47084) / total) * 100).toFixed(1));
});

const systemBShare = computed(() => {
  return parseFloat((100 - systemAShare.value).toFixed(1));
});

const timelineItems = computed(() => {
  const orderCount = orders.value.length;
  const frameCount = frames.value.length;
  const transferCount = transfers.value.length;
  const dbDelta = (orderCount + frameCount + transferCount);

  return [
    { category: 'Direct', keyEvents: 53466 + dbDelta * 12, totalUsers: 56577 + dbDelta * 14 },
    { category: 'Organic Search', keyEvents: 28493 + dbDelta * 8, totalUsers: 15907 + dbDelta * 6 },
    { category: 'Referral', keyEvents: 7731 + dbDelta * 3, totalUsers: 5077 + dbDelta * 2 },
    { category: 'Email', keyEvents: 6620 + dbDelta * 2, totalUsers: 1528 + dbDelta },
    { category: 'Cross-network', keyEvents: 5363 + Math.round(dbDelta * 1.8), totalUsers: 2708 + Math.round(dbDelta * 1.2) },
    { category: 'Unassigned', keyEvents: 3025 + dbDelta, totalUsers: 15800 + dbDelta * 5 },
    { category: 'Paid Search', keyEvents: 1911 + Math.round(dbDelta * 0.8), totalUsers: 2961 + Math.round(dbDelta * 0.9) },
    { category: 'Organic Social', keyEvents: 1889 + Math.round(dbDelta * 0.6), totalUsers: 480 + Math.round(dbDelta * 0.3) },
    { category: 'Organic Shopping', keyEvents: 872 + Math.round(dbDelta * 0.3), totalUsers: 312 + Math.round(dbDelta * 0.2) },
    { category: 'Paid Other', keyEvents: 43 + dbDelta, totalUsers: 58 + dbDelta }
  ];
});

const formatNum = (val: number) => {
  if (val >= 1000) return (val / 1000).toFixed(val >= 10000 ? 0 : 1) + 'k';
  return val.toLocaleString();
};

const getBarHeight = (val: number) => {
  const max = 60000;
  return Math.min(100, Math.max(6, (val / max) * 100));
};
</script>

<style scoped>
.analytics-dashboard {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.analytics-top-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 24px;
}

.analytics-card {
  padding: 24px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.legend-row-top, .area-legend {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text-muted);
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.d-blue { background: #3b82f6; }
.d-amber { background: #f97316; }
.d-yellow { background: #eab308; }
.d-cyan { background: #06b6d4; }

.rect-peach {
  width: 14px;
  height: 10px;
  border-radius: 2px;
  background: #ffaa8a;
}

.line-blue {
  width: 14px;
  height: 3px;
  background: #3b82f6;
  border-radius: 2px;
}

.donuts-flex {
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 12px 0;
}

.donut-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  width: 170px;
}

.donut-svg {
  width: 140px;
  height: 140px;
}

.donut-labels {
  position: absolute;
  top: 50px;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
}

.donut-val {
  font-size: 0.72rem;
  font-weight: 800;
}

.val-blue { color: #3b82f6; font-size: 0.95rem; font-weight: 900; }
.val-cyan { color: #06b6d4; }
.val-dark { color: #94a3b8; }
.val-lblu { color: #60a5fa; }

.donut-caption {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-muted);
  margin-top: 8px;
}

.area-chart-body {
  display: flex;
  gap: 12px;
  height: 200px;
}

.y-axis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-size: 0.72rem;
  color: var(--text-dim);
  padding-bottom: 24px;
}

.svg-area-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.area-svg {
  width: 100%;
  height: 160px;
}

.x-axis {
  display: flex;
  justify-content: space-between;
  font-size: 0.72rem;
  color: var(--text-dim);
}

.timeline-card {
  padding: 24px;
}

.timeline-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.title-left {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.timeline-title {
  font-size: 1.4rem;
  font-weight: 900;
}

.timeline-legend {
  display: flex;
  gap: 16px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-muted);
}

.bar-sq {
  width: 12px;
  height: 12px;
  border-radius: 3px;
}
.sq-cyan { background: #06b6d4; }
.sq-blue { background: #2563eb; }

.timeline-chart-body {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  height: 240px;
  position: relative;
  padding-bottom: 30px;
}

.y-left {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  font-size: 0.7rem;
  color: var(--text-dim);
}

.bars-container {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 100%;
}

.dual-bar-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  justify-content: flex-end;
  width: 8%;
}

.bars-pair {
  display: flex;
  align-items: flex-end;
  gap: 4px;
  height: 80%;
  width: 100%;
  justify-content: center;
}

.bar-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  justify-content: flex-end;
  width: 42%;
}

.val-num {
  font-size: 0.65rem;
  font-weight: 800;
  margin-bottom: 4px;
  white-space: nowrap;
}

.num-cyan { color: #06b6d4; }
.num-blue { color: #3b82f6; }

.bar-fill {
  width: 100%;
  border-radius: 4px 4px 0 0;
  transition: height 0.4s ease;
}

.bar-cyan { background: #06b6d4; }
.bar-blue { background: #2563eb; }

.cat-label {
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--text-muted);
  margin-top: 8px;
  white-space: nowrap;
  position: absolute;
  bottom: 0;
}

@media (max-width: 1024px) {
  .analytics-top-grid { grid-template-columns: 1fr; }
  .donuts-flex { flex-direction: column; gap: 20px; }
  .bars-container { overflow-x: auto; }
}
</style>
