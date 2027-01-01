<template lang="pug">
.dashboard-evolution(
  role="region"
  tabindex="0"
  :aria-label="$t('dashboard.evolution.title')"
  :style="{ '--column-count': evolutions.length }"
)
  .dashboard-evolution__names(aria-hidden="true")
    span.dashboard-evolution__month &nbsp;
    span.dashboard-evolution__name {{ $t('dashboard.evolution.turnoverLabel') }}
    span.dashboard-evolution__name {{ $t('dashboard.evolution.ordersLabel') }}
  .dashboard-evolution__column(
    v-for="column in evolutions"
    :key="column.month ?? 'total'"
    :class="{ 'dashboard-evolution__column--total': column.month === null }"
  )
    span.dashboard-evolution__month {{ column.month ?? $t('dashboard.evolution.total') }}
    p.dashboard-evolution__value(:class="toneClassOf(column.turnover)")
      span.dashboard-evolution__metric {{ $t('dashboard.evolution.turnoverLabel') }}
      | {{ column.turnover?.label ?? $t('dashboard.evolution.notAvailable') }}
    p.dashboard-evolution__value(:class="toneClassOf(column.orders)")
      span.dashboard-evolution__metric {{ $t('dashboard.evolution.ordersShortLabel') }}
      | {{ column.orders?.label ?? $t('dashboard.evolution.notAvailable') }}
</template>

<script lang="ts" setup>
import type { EvolutionVM } from '@adapters/primary/view-models/dashboard/dashboard-formats/dashboardFormats'
import type { Month } from '@adapters/primary/view-models/dashboard/dashboard-period/dashboardMonths'
import { getEvolutionVM } from '@adapters/primary/view-models/dashboard/evolution/getEvolutionVM'
import type { MonthlySalesVM } from '@adapters/primary/view-models/dashboard/get-dashboard/getDashboardVM'

const props = defineProps<{
  sales: MonthlySalesVM[]
  comparedSales: MonthlySalesVM[]
  months: Month[]
}>()

const evolutions = computed(() =>
  getEvolutionVM(props.sales, props.comparedSales, props.months)
)

const toneClassOf = (evolution: EvolutionVM | null): string =>
  `dashboard-evolution__value--${evolution?.tone ?? 'neutral'}`
</script>

<style scoped>
.dashboard-evolution {
  position: relative;
  display: grid;
  grid-template-columns: 88px repeat(var(--column-count), minmax(66px, 1fr));
  gap: 6px;
  overflow-x: auto;
}

.dashboard-evolution__names,
.dashboard-evolution__column {
  display: flex;
  flex-direction: column;
  padding: 10px 6px;
}

.dashboard-evolution__column {
  border-radius: 10px;
  background: #fcf8fa;
  text-align: center;
  transition: background 0.2s;
}

.dashboard-evolution__column:hover {
  background: #f9eef4;
}

.dashboard-evolution__column--total,
.dashboard-evolution__column--total:hover {
  position: sticky;
  z-index: 1;
  right: 0;
  background: #fcf3fa;
  box-shadow: -6px 0 0 white;
}

.dashboard-evolution__month {
  color: #7a6470;
  font-size: 11px;
  line-height: 14px;
}

.dashboard-evolution__name,
.dashboard-evolution__value {
  margin-top: 8px;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  line-height: 18px;
  white-space: nowrap;
}

.dashboard-evolution__name {
  color: #6f5a66;
}

.dashboard-evolution__name + .dashboard-evolution__name,
.dashboard-evolution__value + .dashboard-evolution__value {
  padding-top: 8px;
  border-top: 1px solid rgb(59 10 42 / 6%);
}

.dashboard-evolution__name + .dashboard-evolution__name {
  border-color: transparent;
}

.dashboard-evolution__value--positive {
  color: #11694a;
}

.dashboard-evolution__value--negative {
  color: #b4232f;
}

.dashboard-evolution__value--neutral {
  color: #7a6470;
}

.dashboard-evolution__metric {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

@media (max-width: 639px) {
  .dashboard-evolution {
    display: flex;
    gap: 8px;
    scroll-snap-type: x proximity;
    scrollbar-width: none;
  }

  .dashboard-evolution__names {
    display: none;
  }

  .dashboard-evolution__column {
    flex: 0 0 80px;
    scroll-snap-align: start;
  }

  .dashboard-evolution__metric {
    position: static;
    display: block;
    width: auto;
    height: auto;
    clip-path: none;
    color: #7a6470;
    font-size: 10px;
    font-weight: 500;
    line-height: 14px;
  }
}
</style>
