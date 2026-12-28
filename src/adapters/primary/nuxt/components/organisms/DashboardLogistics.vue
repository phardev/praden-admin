<template lang="pug">
.dashboard-logistics
  .dashboard-logistics__donuts
    DashboardCard.dashboard-logistics__delivery(
      v-if="showDelivery"
      :title="$t('dashboard.deliveryMethodsDistribution')"
      :delay="60"
    )
      DashboardDonut(:donut="deliveryDonut" :layout="isMobile ? 'stacked' : 'side'" :size="donutSize")
    DashboardCard.dashboard-logistics__small(
      v-if="showStock"
      :title="$t('dashboard.productStockDistribution')"
      :delay="60"
    )
      DashboardDonut(:donut="stockDonut" layout="stacked" :size="donutSize")
    DashboardCard.dashboard-logistics__small(
      :class="{ 'dashboard-logistics__small--wide': !showStock }"
      :title="$t('dashboard.turnoverByTaxRate.title')"
      :delay="140"
    )
      DashboardDonut(:donut="taxRateDonut" layout="stacked" :size="donutSize")
  DashboardMonthlyChart.dashboard-logistics__delivery(
    v-if="showDelivery"
    :title="$t('dashboard.monthlyDeliveryPrice')"
    :subtitle="$t('dashboard.inEuros')"
    kind="area"
    format="currency"
    :current="monthlyValuesOf(dashboard.monthlySales, 'deliveryPrice')"
    :previous="monthlyValuesOf(dashboard.previousYearMonthlySales, 'deliveryPrice')"
    :years="years"
    :delay="140"
  )
  DashboardMonthlyChart.dashboard-logistics__canceled(
    :class="{ 'dashboard-logistics__small--wide': !showStock }"
    :title="$t('dashboard.monthlyCanceledTurnover')"
    :subtitle="$t('dashboard.inEuros')"
    kind="area"
    format="currency"
    :current="monthlyValuesOf(dashboard.monthlySales, 'canceledTurnover')"
    :previous="monthlyValuesOf(dashboard.previousYearMonthlySales, 'canceledTurnover')"
    :years="years"
    :delay="220"
  )
</template>

<script lang="ts" setup>
import { useIsMobile } from '@adapters/primary/nuxt/composables/useIsMobile'
import type { ComparedYears } from '@adapters/primary/view-models/dashboard/dashboard-filters/dashboardFilters'
import { getDonutVM } from '@adapters/primary/view-models/dashboard/donut/getDonutVM'
import type {
  DashboardVM,
  RevenueByTaxRateVM
} from '@adapters/primary/view-models/dashboard/get-dashboard/getDashboardVM'
import { monthlyValuesOf } from '@adapters/primary/view-models/dashboard/monthly-chart/getMonthlyChartVM'
import type { OrderByDeliveryMethod } from '@core/entities/dashboard'

const DELIVERY_COLORS = ['#cd1d8d', '#ecadd4', '#7c3aed', '#f59e0b']
const STOCK_COLORS = ['#0ea5a4', '#e5484d']
const TAX_RATE_COLORS = [
  '#94a3b8',
  '#0ea5a4',
  '#7c3aed',
  '#f59e0b',
  '#cd1d8d',
  '#3b82f6'
]

const props = defineProps<{
  dashboard: DashboardVM
  years: ComparedYears
  showDelivery: boolean
  showStock: boolean
}>()

const { t } = useI18n()
const isMobile = useIsMobile()
const donutSize = computed(() => (isMobile.value ? 150 : 168))

const deliveryDonut = computed(() =>
  getDonutVM(
    props.dashboard.ordersByDeliveryMethod.map(
      ({ deliveryMethodName, count }: OrderByDeliveryMethod) => ({
        label: deliveryMethodName,
        value: count
      })
    ),
    { colors: DELIVERY_COLORS }
  )
)

const stockDonut = computed(() =>
  getDonutVM(
    [
      {
        label: t('dashboard.stock.inStock'),
        value: props.dashboard.productStockStats.inStockCount
      },
      {
        label: t('dashboard.stock.outOfStock'),
        value: props.dashboard.productStockStats.outOfStockCount
      }
    ],
    { colors: STOCK_COLORS }
  )
)

const taxRateLabelOf = ({ kind, percentTaxRate }: RevenueByTaxRateVM): string =>
  t(
    kind === 'DELIVERY'
      ? 'dashboard.turnoverByTaxRate.deliveryLabel'
      : 'dashboard.turnoverByTaxRate.productLabel',
    { rate: percentTaxRate }
  )

const taxRateDonut = computed(() =>
  getDonutVM(
    props.dashboard.revenueByTaxRate.map((revenue: RevenueByTaxRateVM) => ({
      label: taxRateLabelOf(revenue),
      value: revenue.revenueTTC
    })),
    { colors: TAX_RATE_COLORS }
  )
)
</script>

<style scoped>
.dashboard-logistics {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 16px;
}

.dashboard-logistics__donuts {
  display: contents;
}

.dashboard-logistics__delivery {
  grid-column: span 3;
}

.dashboard-logistics__small,
.dashboard-logistics__canceled {
  grid-column: span 2;
  order: 1;
}

.dashboard-logistics__small--wide {
  grid-column: span 3;
}

@media (max-width: 1100px) {
  .dashboard-logistics__delivery,
  .dashboard-logistics__canceled {
    grid-column: 1 / -1;
  }

  .dashboard-logistics__small {
    grid-column: span 3;
  }

  .dashboard-logistics__small--wide {
    grid-column: 1 / -1;
  }
}

@media (max-width: 639px) {
  .dashboard-logistics {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .dashboard-logistics__donuts {
    display: flex;
    gap: 12px;
    margin: 0 -16px;
    padding: 0 16px 6px;
    overflow-x: auto;
    scroll-padding: 0 16px;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
  }

  .dashboard-logistics__donuts > * {
    flex: 0 0 86%;
    order: 0;
    scroll-snap-align: start;
  }

  .dashboard-logistics__donuts > :only-child {
    flex-basis: 100%;
  }
}
</style>
