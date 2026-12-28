<template lang="pug">
div(role="status" :aria-label="$t('common.loading')")
  .grid.grid-cols-1.gap-4.mt-6(class="lg:grid-cols-3")
    USkeleton.h-36(v-for="index in KPI_COUNT" :key="index" :ui="{ rounded: 'rounded-2xl' }")
  .grid.grid-cols-1.gap-4.mt-10(class="lg:grid-cols-2")
    USkeleton.h-72(v-for="index in CHART_COUNT" :key="index" :ui="{ rounded: 'rounded-2xl' }")
</template>

<script lang="ts" setup>
const KPI_COUNT = 6
const CHART_COUNT = 4
</script>
