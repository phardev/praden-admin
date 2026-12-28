<template lang="pug">
.evolution-container
  .overflow-x-auto
    table.w-full.text-sm
      thead
        tr.border-b.border-gray-200
          th.py-2.px-3.text-left.text-gray-600.font-medium.w-16
          th.py-2.px-3.text-center.text-gray-600.font-medium(
            v-for="header in headers"
            :key="header"
          ) {{ header }}
      tbody
        tr
          td.py-3.px-3.text-left.text-gray-600.font-medium {{ $t('dashboard.evolution.turnoverLabel') }}
          td.py-3.px-3.text-center(
            v-for="(evolution, index) in turnoverEvolutions"
            :key="'turnover-' + index"
            :class="getEvolutionClass(evolution)"
          ) {{ formatEvolution(evolution) }}
        tr
          td.py-3.px-3.text-left.text-gray-600.font-medium {{ $t('dashboard.evolution.ordersLabel') }}
          td.py-3.px-3.text-center(
            v-for="(evolution, index) in orderCountEvolutions"
            :key="'orders-' + index"
            :class="getEvolutionClass(evolution)"
          ) {{ formatEvolution(evolution) }}
</template>

<script lang="ts" setup>
import {
  computeMonthlyEvolutions,
  type MonthlySalesVM
} from '../../../view-models/dashboard/get-dashboard/getDashboardVM'

interface Props {
  currentYearData: MonthlySalesVM[]
  previousYearData: MonthlySalesVM[]
}

const props = defineProps<Props>()

const MONTH_LABELS = [
  'Jan',
  'Fév',
  'Mar',
  'Avr',
  'Mai',
  'Juin',
  'Juil',
  'Août',
  'Sep',
  'Oct',
  'Nov',
  'Déc'
]

const headers = computed(() => [...MONTH_LABELS, 'Total'])

const turnoverEvolutions = computed(() =>
  computeMonthlyEvolutions(
    props.currentYearData,
    props.previousYearData,
    'turnover'
  )
)

const orderCountEvolutions = computed(() =>
  computeMonthlyEvolutions(
    props.currentYearData,
    props.previousYearData,
    'count'
  )
)

const formatEvolution = (evolution: number | null): string => {
  if (evolution === null) {
    return '--'
  }
  const sign = evolution >= 0 ? '+' : ''
  return `${sign}${evolution.toFixed(0)}%`
}

const getEvolutionClass = (evolution: number | null): string => {
  if (evolution === null) {
    return 'text-gray-400'
  }
  if (evolution > 0) {
    return 'text-green-600 font-medium'
  }
  if (evolution < 0) {
    return 'text-red-600 font-medium'
  }
  return 'text-gray-500'
}
</script>

<style scoped>
.evolution-container {
  width: 100%;
}
</style>
