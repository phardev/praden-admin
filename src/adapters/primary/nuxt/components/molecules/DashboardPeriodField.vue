<template lang="pug">
div
  template(v-if="inline")
    button.dashboard-period(
      type="button"
      :aria-expanded="areCalendarsShown"
      @click="areCalendarsShown = !areCalendarsShown"
    )
      UIcon.dashboard-period__icon(name="i-heroicons-calendar-days")
      span.dashboard-period__dates
        | {{ period.start ?? $t('dashboard.filters.startDate') }}
        span(aria-hidden="true") →
        | {{ period.end ?? $t('dashboard.filters.endDate') }}
    DashboardPeriodCalendars.mt-2(
      v-if="areCalendarsShown"
      v-model:start="start"
      v-model:end="end"
    )
  UPopover(v-else :popper="{ placement: 'bottom-start' }" :ui="{ trigger: 'flex w-full' }")
    button.dashboard-period(type="button")
      UIcon.dashboard-period__icon(name="i-heroicons-calendar-days")
      span.dashboard-period__dates
        | {{ period.start ?? $t('dashboard.filters.startDate') }}
        span(aria-hidden="true") →
        | {{ period.end ?? $t('dashboard.filters.endDate') }}
    template(#panel)
      DashboardPeriodCalendars.p-3(v-model:start="start" v-model:end="end")
</template>

<script lang="ts" setup>
import { periodVMOf } from '@adapters/primary/view-models/dashboard/dashboard-filters/dashboardFilters'

withDefaults(defineProps<{ inline?: boolean }>(), { inline: false })

const start = defineModel<number | null>('start', { required: true })
const end = defineModel<number | null>('end', { required: true })

const areCalendarsShown = ref(false)
const period = computed(() =>
  periodVMOf({ startDate: start.value, endDate: end.value })
)
</script>

<style scoped>
.dashboard-period {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 40px;
  padding: 0 12px;
  border: 1px solid rgb(214 64 159 / 18%);
  border-radius: 9px;
  background: #fcf3fa;
  color: #a01d6c;
  font-size: 14px;
  text-align: left;
}

.dashboard-period:focus-visible {
  outline: 2px solid #e450b5;
  outline-offset: 1px;
}

.dashboard-period__icon {
  flex: none;
  width: 16px;
  height: 16px;
}

.dashboard-period__dates {
  display: flex;
  gap: 6px;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
}
</style>
