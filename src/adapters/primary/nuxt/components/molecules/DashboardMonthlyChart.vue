<template lang="pug">
DashboardCard(:title="title" :subtitle="subtitle" :delay="delay")
  template(#actions)
    ul.monthly-chart__legend(v-if="chart.hasPrevious")
      li.monthly-chart__legend-item.monthly-chart__legend-item--previous {{ period.previousYearLabel }}
      li.monthly-chart__legend-item.monthly-chart__legend-item--current {{ period.label }}
  .monthly-chart(
    :class="{ 'monthly-chart--revealed': isRevealed, 'monthly-chart--dense': chart.months.length > MONTHS_PER_YEAR }"
    :style="{ '--month-count': chart.months.length }"
  )
    .monthly-chart__plot
      .monthly-chart__ticks(aria-hidden="true")
        span(v-for="(tick, index) in chart.ticks" :key="index") {{ tick }}
      .monthly-chart__area
        svg.monthly-chart__svg(
          v-if="kind === 'area'"
          :viewBox="`0 0 ${AREA_WIDTH} ${AREA_HEIGHT}`"
          preserveAspectRatio="none"
          aria-hidden="true"
        )
          template(v-if="chart.hasPrevious")
            path.monthly-chart__fill(:d="chart.previousArea.fill" fill="rgb(236 173 212 / 28%)")
            path.monthly-chart__line(:d="chart.previousArea.line" pathLength="1" stroke="#e38ec3" stroke-width="2.2")
          path.monthly-chart__fill(:d="chart.currentArea.fill" fill="rgb(205 29 141 / 10%)")
          path.monthly-chart__line(:d="chart.currentArea.line" pathLength="1" stroke="#b6207a" stroke-width="2.4")
        ul.monthly-chart__months
          li.monthly-chart__month(
            v-for="month in chart.months"
            :key="month.index"
            :style="{ '--month-index': month.index }"
          )
            template(v-if="kind === 'bars'")
              span.monthly-chart__bar.monthly-chart__bar--previous(
                v-if="chart.hasPrevious"
                :style="{ height: `${month.previous?.height ?? 0}%` }"
              )
              span.monthly-chart__bar(
                :class="{ 'monthly-chart__bar--alone': !chart.hasPrevious }"
                :style="{ height: `${month.current?.height ?? 0}%` }"
              )
            .monthly-chart__tooltip(
              v-if="month.current || (chart.hasPrevious && month.previous)"
              :class="tooltipSideOf(month.index)"
            )
              strong {{ month.label }}
              span(v-if="chart.hasPrevious && month.previous") {{ $t('dashboard.comparison', { year: month.previousYear, value: month.previous.label }) }}
              span(v-if="month.current") {{ $t('dashboard.comparison', { year: month.year, value: month.current.label }) }}
    .monthly-chart__labels(aria-hidden="true")
      span
      span(v-for="month in chart.months" :key="month.index")
        span.monthly-chart__label {{ month.label }}
        span.monthly-chart__short-label {{ month.shortLabel }}
</template>

<script lang="ts" setup>
import { useIsRevealed } from '@adapters/primary/nuxt/composables/useRevealOnScroll'
import type { DashboardFormat } from '@adapters/primary/view-models/dashboard/dashboard-formats/dashboardFormats'
import type { DashboardPeriodVM } from '@adapters/primary/view-models/dashboard/dashboard-period/getDashboardPeriodVM'
import type { MonthlyValueVM } from '@adapters/primary/view-models/dashboard/get-dashboard/getDashboardVM'
import {
  AREA_HEIGHT,
  AREA_WIDTH,
  getMonthlyChartVM
} from '@adapters/primary/view-models/dashboard/monthly-chart/getMonthlyChartVM'

const MONTHS_PER_YEAR = 12
const SIDE_TOOLTIPS_SHARE = 0.25

const props = withDefaults(
  defineProps<{
    title: string
    subtitle: string
    kind: 'bars' | 'area'
    format: DashboardFormat
    current: MonthlyValueVM[]
    previous?: MonthlyValueVM[]
    period: DashboardPeriodVM
    delay?: number
  }>(),
  { previous: () => [], delay: 0 }
)

const isRevealed = useIsRevealed()
const chart = computed(() =>
  getMonthlyChartVM(
    props.current,
    props.previous,
    props.format,
    props.period.months
  )
)

const tooltipSideOf = (monthIndex: number): string => {
  const monthCount = chart.value.months.length
  const sideCount = monthCount * SIDE_TOOLTIPS_SHARE
  if (monthIndex < sideCount) return 'monthly-chart__tooltip--start'
  if (monthIndex >= monthCount - sideCount) return 'monthly-chart__tooltip--end'
  return 'monthly-chart__tooltip--center'
}
</script>

<style scoped>
.monthly-chart {
  --ticks-width: 58px;

  container-type: inline-size;
}

.monthly-chart__legend {
  display: flex;
  gap: 14px;
  color: #6f5a66;
  font-size: 12px;
}

.monthly-chart__legend-item::before {
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-right: 6px;
  border-radius: 50%;
  background: #cd1d8d;
  content: '';
}

.monthly-chart__legend-item--previous::before {
  background: #ecadd4;
}

.monthly-chart__plot {
  display: grid;
  grid-template-columns: var(--ticks-width) minmax(0, 1fr);
  height: 200px;
}

.monthly-chart__ticks {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: space-between;
  margin: -6px 0;
  padding-right: 10px;
  color: #7a6470;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  line-height: 12px;
  white-space: nowrap;
}

.monthly-chart__area {
  position: relative;
  border-bottom: 1px solid rgb(59 10 42 / 16%);
  background-image: linear-gradient(rgb(59 10 42 / 6%) 1px, transparent 1px);
  background-size: 100% 33.333%;
}

.monthly-chart__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.monthly-chart__line {
  fill: none;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 1.7s cubic-bezier(0.4, 0, 0.2, 1) 0.15s;
}

.monthly-chart--revealed .monthly-chart__line {
  stroke-dashoffset: 0;
}

.monthly-chart__fill {
  opacity: 0;
  transition: opacity 1s ease 0.9s;
}

.monthly-chart--revealed .monthly-chart__fill {
  opacity: 1;
}

.monthly-chart__months {
  position: absolute;
  inset: 0;
  display: flex;
}

.monthly-chart__month {
  position: relative;
  display: flex;
  flex: 1;
  align-items: flex-end;
  justify-content: center;
  gap: 3px;
  min-width: 0;
  border-radius: 6px;
  transition: background 0.2s;
}

.monthly-chart__month:hover {
  background: rgb(228 80 181 / 7%);
}

.monthly-chart__bar {
  width: 34%;
  max-width: 16px;
  border-radius: 4px 4px 1px 1px;
  background: #cd1d8d;
  transform: scaleY(0);
  transform-origin: bottom;
  transition: transform 0.9s cubic-bezier(0.2, 0.85, 0.25, 1);
  transition-delay: calc(var(--month-index) * 45ms + 120ms);
}

.monthly-chart__bar--previous {
  background: #ecadd4;
}

.monthly-chart__bar--alone {
  width: 48%;
  max-width: 22px;
}

.monthly-chart--revealed .monthly-chart__bar {
  transform: scaleY(1);
}

.monthly-chart__tooltip {
  position: absolute;
  z-index: 10;
  top: 4px;
  display: flex;
  flex-direction: column;
  padding: 6px 10px;
  border-radius: 8px;
  background: #3b0a2a;
  color: white;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  line-height: 17px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s;
  white-space: nowrap;
}

.monthly-chart__month:hover .monthly-chart__tooltip {
  opacity: 1;
}

.monthly-chart__tooltip--start {
  left: 0;
}

.monthly-chart__tooltip--center {
  left: 50%;
  transform: translateX(-50%);
}

.monthly-chart__tooltip--end {
  right: 0;
}

.monthly-chart__labels {
  display: grid;
  grid-template-columns: var(--ticks-width) repeat(var(--month-count), minmax(0, 1fr));
  margin-top: 8px;
  color: #7a6470;
  font-size: 11px;
  text-align: center;
}

.monthly-chart__short-label {
  display: none;
}

.monthly-chart--dense .monthly-chart__label {
  display: none;
}

.monthly-chart--dense .monthly-chart__short-label {
  display: inline;
}

@container (max-width: 420px) {
  .monthly-chart__label {
    display: none;
  }

  .monthly-chart__short-label {
    display: inline;
  }
}

@media (max-width: 639px) {
  .monthly-chart {
    --ticks-width: 44px;
  }

  .monthly-chart__plot {
    height: 170px;
  }

  .monthly-chart__ticks {
    padding-right: 8px;
    font-size: 10px;
  }

  .monthly-chart__month {
    gap: 2px;
  }

  .monthly-chart__bar {
    width: 40%;
  }
}
</style>
