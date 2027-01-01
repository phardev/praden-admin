<template lang="pug">
.dashboard-kpi(:class="{ 'dashboard-kpi--highlighted': highlighted }")
  slot(name="corner")
  p.dashboard-kpi__title {{ $t(kpi.titleKey) }}
  .dashboard-kpi__amount
    span.sr-only {{ finalAmount }}
    slot(name="amount" :amount="displayedAmount")
      span.dashboard-kpi__value(aria-hidden="true") {{ displayedAmount }}
  .dashboard-kpi__comparison(v-if="kpi.previousValue !== undefined")
    DashboardEvolutionBadge(v-if="kpi.evolution" :evolution="kpi.evolution")
    span.dashboard-kpi__previous(v-else) {{ $t('dashboard.evolution.unavailable') }}
    span.dashboard-kpi__previous {{ $t('dashboard.comparison', { year: comparedPeriod, value: kpi.previousValue }) }}
  p.dashboard-kpi__hint(v-if="kpi.hint") {{ $t(kpi.hint.key, kpi.hint.values) }}
</template>

<script lang="ts" setup>
import { useCountUp } from '@adapters/primary/nuxt/composables/useCountUp'
import { useIsRevealed } from '@adapters/primary/nuxt/composables/useRevealOnScroll'
import { formatDashboardValue } from '@adapters/primary/view-models/dashboard/dashboard-formats/dashboardFormats'
import type { KpiVM } from '@adapters/primary/view-models/dashboard/dashboard-kpis/getDashboardKpisVM'

const COUNT_UP_DURATION_MS = 1800

const props = withDefaults(
  defineProps<{
    kpi: KpiVM
    comparedPeriod?: string
    highlighted?: boolean
  }>(),
  { comparedPeriod: '', highlighted: false }
)

const { t } = useI18n()
const isRevealed = useIsRevealed()
const countedAmount = useCountUp(
  () => props.kpi.amount ?? 0,
  COUNT_UP_DURATION_MS,
  () => isRevealed.value
)

const formatAmount = (amount: number): string =>
  props.kpi.amount === null
    ? t('dashboard.notApplicable')
    : formatDashboardValue(amount, props.kpi.format)

const displayedAmount = computed(() => formatAmount(countedAmount.value))
const finalAmount = computed(() => formatAmount(props.kpi.amount ?? 0))
</script>

<style scoped>
.dashboard-kpi {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 20px 18px 18px;
  border: 1px solid rgb(59 10 42 / 8%);
  border-radius: 14px;
  background: white;
  box-shadow:
    0 1px 2px rgb(59 10 42 / 4%),
    0 10px 28px -16px rgb(59 10 42 / 12%);
  text-align: center;
  transition:
    transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1),
    box-shadow 0.3s;
}

.dashboard-kpi:hover {
  box-shadow:
    0 1px 2px rgb(59 10 42 / 5%),
    0 18px 36px -18px rgb(182 32 122 / 22%);
  transform: translateY(-2px);
}

.dashboard-kpi--highlighted {
  border-color: rgb(214 64 159 / 35%);
  background: linear-gradient(180deg, white, #fff7fb);
}

.dashboard-kpi__title {
  color: #6f5a66;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.dashboard-kpi--highlighted .dashboard-kpi__title {
  color: #a01d6c;
}

.dashboard-kpi__amount {
  width: 100%;
  margin-top: 6px;
  color: #3b0a2a;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.2;
  white-space: nowrap;
  container-type: inline-size;
}

.dashboard-kpi__value {
  font-size: clamp(14px, 12cqi, 30px);
}

.dashboard-kpi--highlighted .dashboard-kpi__value {
  font-size: clamp(14px, 11cqi, 34px);
}

.dashboard-kpi__comparison {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 4px 8px;
  margin-top: 8px;
}

.dashboard-kpi__previous {
  color: #7a6470;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.dashboard-kpi__hint {
  margin-top: 6px;
  color: #7a6470;
  font-size: 12px;
  line-height: 16px;
}

@media (max-width: 639px) {
  .dashboard-kpi:not(.dashboard-kpi--highlighted) {
    align-items: flex-start;
    justify-content: flex-start;
    padding: 14px;
    text-align: left;
  }

  .dashboard-kpi:not(.dashboard-kpi--highlighted) .dashboard-kpi__comparison {
    justify-content: flex-start;
    order: 1;
  }

  .dashboard-kpi:not(.dashboard-kpi--highlighted) .dashboard-kpi__title {
    font-size: 12px;
    line-height: 16px;
  }

  .dashboard-kpi__previous,
  .dashboard-kpi__hint {
    font-size: 11px;
    line-height: 15px;
  }

  .dashboard-kpi__value {
    font-size: clamp(14px, 13cqi, 24px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dashboard-kpi:hover {
    transform: none;
  }
}
</style>
