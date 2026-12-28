<template lang="pug">
span.dashboard-evolution-badge(:class="`dashboard-evolution-badge--${evolution.tone}`")
  UIcon.dashboard-evolution-badge__icon(
    v-if="evolution.tone !== 'neutral'"
    :name="evolution.isIncrease ? 'i-heroicons-arrow-up-right-20-solid' : 'i-heroicons-arrow-down-right-20-solid'"
  )
  | {{ evolution.label }}
</template>

<script lang="ts" setup>
import type { EvolutionVM } from '@adapters/primary/view-models/dashboard/dashboard-formats/dashboardFormats'

defineProps<{ evolution: EvolutionVM }>()
</script>

<style scoped>
.dashboard-evolution-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
  white-space: nowrap;
}

.dashboard-evolution-badge--positive {
  background: #e6f5ee;
  color: #11694a;
}

.dashboard-evolution-badge--negative {
  background: #fdecec;
  color: #b4232f;
}

.dashboard-evolution-badge--neutral {
  background: #f6edf2;
  color: #6f5a66;
}

.dashboard-evolution-badge__icon {
  width: 12px;
  height: 12px;
}
</style>
