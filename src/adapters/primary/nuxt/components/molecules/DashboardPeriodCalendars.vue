<template lang="pug">
div
  .flex.flex-col.gap-4(class="sm:flex-row")
    div
      .flex.items-center.justify-between.px-2
        span.text-sm.font-medium {{ $t('dashboard.filters.startDate') }}
        UButton(
          v-if="start"
          color="gray"
          variant="ghost"
          size="xs"
          icon="i-heroicons-x-mark-20-solid"
          :aria-label="$t('dashboard.filters.clearStartDate')"
          @click="start = null"
        )
      ft-date-picker(v-model="start")
    div
      .flex.items-center.justify-between.px-2
        span.text-sm.font-medium {{ $t('dashboard.filters.endDate') }}
        UButton(
          v-if="end"
          color="gray"
          variant="ghost"
          size="xs"
          icon="i-heroicons-x-mark-20-solid"
          :aria-label="$t('dashboard.filters.clearEndDate')"
          @click="end = null"
        )
      ft-date-picker(v-model="end" :is-end-date="true")
  p.mt-2.px-2.text-sm.text-red-600(v-if="isInverted" role="alert") {{ $t('dashboard.filters.invertedPeriod') }}
</template>

<script lang="ts" setup>
import { isPeriodInverted } from '@adapters/primary/view-models/dashboard/dashboard-filters/dashboardFilters'

const start = defineModel<number | null>('start', { required: true })
const end = defineModel<number | null>('end', { required: true })

const isInverted = computed(() =>
  isPeriodInverted({ startDate: start.value, endDate: end.value })
)
</script>
