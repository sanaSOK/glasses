<template>
  <div class="analytics-container">
    <!-- Chart 1: Revenue Velocity Comparison (System A vs System B) -->
    <div class="glass-panel chart-card full-width">
      <div class="chart-header">
        <div>
          <h3 class="chart-title">Revenue & Sales Velocity Comparison</h3>
          <p class="chart-subtitle">Monthly Performance (System A Flagship vs System B Express)</p>
        </div>
        <div class="chart-legend">
          <div class="legend-item">
            <span class="legend-color color-a"></span>
            <span>System A (Luxury)</span>
          </div>
          <div class="legend-item">
            <span class="legend-color color-b"></span>
            <span>System B (Express & AR)</span>
          </div>
        </div>
      </div>

      <!-- Interactive SVG Chart Bar Visualizer -->
      <div class="chart-body">
        <div class="svg-bar-chart">
          <div 
            v-for="(data, index) in monthlyData" 
            :key="index"
            class="bar-group"
          >
            <!-- Store A Bar -->
            <div v-if="activeStore === 'A' || activeStore === 'ALL'" class="bar-column-wrapper">
              <span class="bar-tooltip">${{ data.revenueA }}k</span>
              <div 
                class="bar bar-a" 
                :style="{ height: (data.revenueA / 60) * 100 + '%' }"
              ></div>
            </div>
            
            <!-- Store B Bar -->
            <div v-if="activeStore === 'B' || activeStore === 'ALL'" class="bar-column-wrapper">
              <span class="bar-tooltip">${{ data.revenueB }}k</span>
              <div 
                class="bar bar-b" 
                :style="{ height: (data.revenueB / 60) * 100 + '%' }"
              ></div>
            </div>

            <span class="month-label">{{ data.month }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Chart 2 & 3 Side-by-Side Breakdown -->
    <div class="chart-grid-two">
      <!-- Frame Style Popularity -->
      <div class="glass-panel chart-card">
        <div class="chart-header">
          <div>
            <h3 class="chart-title">Popular Frame Shapes</h3>
            <p class="chart-subtitle">Sales share across System A & B</p>
          </div>
        </div>
        <div class="progress-list">
          <div v-for="shape in frameShapes" :key="shape.name" class="progress-item">
            <div class="progress-info">
              <span class="shape-name">{{ shape.name }}</span>
              <span class="shape-percent">{{ shape.percentage }}% ({{ shape.sales }} sold)</span>
            </div>
            <div class="progress-bar-track">
              <div 
                class="progress-bar-fill" 
                :style="{ width: shape.percentage + '%', background: shape.gradient }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Prescription Lens Types -->
      <div class="glass-panel chart-card">
        <div class="chart-header">
          <div>
            <h3 class="chart-title">Prescription Lens Types</h3>
            <p class="chart-subtitle">Demand distribution by coating & design</p>
          </div>
        </div>
        <div class="lens-grid">
          <div v-for="lens in lensTypes" :key="lens.name" class="lens-card">
            <div class="lens-top">
              <Icon :name="lens.icon" size="20" :color="lens.color" />
              <span class="lens-badge">{{ lens.tag }}</span>
            </div>
            <h4 class="lens-title">{{ lens.name }}</h4>
            <div class="lens-stats">
              <span class="lens-share">{{ lens.share }}%</span>
              <span class="lens-count">{{ lens.count }} orders</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useGlassesSystem } from '../composables/useGlassesSystem';
import Icon from './Icon.vue';

const { activeStore } = useGlassesSystem();

const monthlyData = [
  { month: 'Mar', revenueA: 32, revenueB: 22 },
  { month: 'Apr', revenueA: 38, revenueB: 25 },
  { month: 'May', revenueA: 41, revenueB: 29 },
  { month: 'Jun', revenueA: 44, revenueB: 31 },
  { month: 'Jul', revenueA: 42, revenueB: 35 },
  { month: 'Aug', revenueA: 48, revenueB: 38 }
];

const frameShapes = [
  { name: 'Executive Rectangle', percentage: 32, sales: 240, gradient: 'linear-gradient(90deg, #06b6d4, #3b82f6)' },
  { name: 'Round Optics', percentage: 26, sales: 195, gradient: 'linear-gradient(90deg, #8b5cf6, #ec4899)' },
  { name: 'Wayfarer Smart', percentage: 22, sales: 165, gradient: 'linear-gradient(90deg, #10b981, #06b6d4)' },
  { name: 'Aviator Vintage', percentage: 12, sales: 90, gradient: 'linear-gradient(90deg, #f59e0b, #ef4444)' },
  { name: 'Cat-Eye Crystal', percentage: 8, sales: 60, gradient: 'linear-gradient(90deg, #ec4899, #8b5cf6)' }
];

const lensTypes = [
  { name: 'Progressive HD', share: 38, count: 184, tag: 'System A Top', icon: 'eye', color: '#06b6d4' },
  { name: 'Blue-Blocker Cyber', share: 30, count: 145, tag: 'System B Top', icon: 'cpu', color: '#8b5cf6' },
  { name: 'Single Vision Ultra', share: 20, count: 96, tag: 'Standard', icon: 'sparkles', color: '#10b981' },
  { name: 'Photochromic Transitions', share: 12, shareCount: 58, tag: 'Adaptive', icon: 'sun', color: '#f59e0b' }
];
</script>

<style scoped>
.analytics-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.chart-card {
  padding: 24px;
}

.full-width {
  width: 100%;
}

.chart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.chart-title {
  font-size: 1.1rem;
  font-weight: 700;
}

.chart-subtitle {
  font-size: 0.78rem;
  color: var(--text-muted);
}

.chart-legend {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 3px;
}

.color-a {
  background: var(--system-a-color);
}

.color-b {
  background: var(--system-b-color);
}

.chart-body {
  height: 240px;
  display: flex;
  align-items: flex-end;
  padding-top: 20px;
}

.svg-bar-chart {
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
  width: 100%;
  height: 100%;
  border-bottom: 1px solid var(--border-color);
}

.bar-group {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  position: relative;
  height: 100%;

  &:hover .bar-tooltip {
    opacity: 1;
    transform: translateY(-4px);
  }
}

.bar-column-wrapper {
  position: relative;
  height: 100%;
  display: flex;
  align-items: flex-end;
}

.bar {
  width: 22px;
  border-radius: 6px 6px 0 0;
  transition: all 0.3s ease;
}

.bar-a {
  background: var(--system-a-gradient);
  box-shadow: 0 0 10px rgba(6, 182, 212, 0.3);
}

.bar-b {
  background: var(--system-b-gradient);
  box-shadow: 0 0 10px rgba(168, 85, 247, 0.3);
}

.bar-tooltip {
  position: absolute;
  top: -28px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.8);
  color: #fff;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  padding: 2px 6px;
  border-radius: 4px;
  opacity: 0;
  pointer-events: none;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.month-label {
  position: absolute;
  bottom: -24px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.75rem;
  color: var(--text-dim);
  font-family: var(--font-mono);
}

.chart-grid-two {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.progress-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.progress-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  font-size: 0.82rem;
}

.shape-name {
  font-weight: 600;
}

.shape-percent {
  color: var(--text-muted);
  font-family: var(--font-mono);
}

.progress-bar-track {
  height: 8px;
  background: var(--bg-input);
  border-radius: 99px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  border-radius: 99px;
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.lens-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.lens-card {
  padding: 14px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.lens-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.lens-badge {
  font-size: 0.65rem;
  padding: 2px 6px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 4px;
  color: var(--text-dim);
}

.lens-title {
  font-size: 0.85rem;
  font-weight: 700;
}

.lens-stats {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.lens-share {
  font-size: 1.2rem;
  font-weight: 800;
  font-family: var(--font-mono);
}

.lens-count {
  font-size: 0.72rem;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .chart-grid-two {
    grid-template-columns: 1fr;
  }
  .chart-card {
    padding: 16px;
  }
}

@media (max-width: 600px) {
  .chart-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  .lens-grid {
    grid-template-columns: 1fr;
  }
  .bar {
    width: 14px;
  }
}
</style>
