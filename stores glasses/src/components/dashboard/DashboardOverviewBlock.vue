<template>
  <div class="dashboard-overview-block animate-fade-in">
    <!-- Top System Metrics KPI Cards Block -->
    <MetricsOverview />

    <!-- Revenue & Sales Analytics Charts Block -->
    <AnalyticsCharts />
  </div>
</template>

<script setup lang="ts">
import MetricsOverview from '../common/MetricsOverview.vue';
import AnalyticsCharts from '../analytics/AnalyticsCharts.vue';
</script>

<style scoped>
.dashboard-overview-block {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>
