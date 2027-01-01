<template lang="pug">
.dashboard-logistics(:class="{ 'dashboard-logistics--without-delivery': !showDelivery }")
  .dashboard-logistics__donuts
    DashboardCard.dashboard-logistics__wide-donut(
      v-if="showDelivery"
      :title="$t('dashboard.deliveryMethodsDistribution')"
      :delay="60"
    )
      DashboardDonut(:donut="deliveryDonut" layout="stacked" :size="donutSize")
    DashboardCard(
      v-if="showStock"
      :title="$t('dashboard.productStockDistribution')"
      :delay="60"
    )
      DashboardDonut(:donut="stockDonut" layout="stacked" :size="donutSize")
    DashboardCard(
      :class="{ 'dashboard-logistics__wide-donut': !showStock }"
      :title="$t('dashboard.turnoverByTaxRate.title')"
      :delay="140"
    )
      DashboardDonut(:donut="taxRateDonut" layout="stacked" :size="donutSize")
  DashboardMonthlyChart(
    v-if="showDelivery"
    :title="$t('dashboard.monthlyDeliveryPrice')"
    :subtitle="$t('dashboard.inEuros')"
    kind="area"
    format="currency"
    :current="monthlyValuesOf(dashboard.monthlySales, 'deliveryPrice')"
    :previous="monthlyValuesOf(dashboard.previousYearMonthlySales, 'deliveryPrice')"
    :period="period"
    :delay="140"
  )
  DashboardMonthlyChart(
    :title="$t('dashboard.monthlyCanceledTurnover')"
    :subtitle="$t('dashboard.inEuros')"
    kind="area"
    format="currency"
    :current="monthlyValuesOf(dashboard.monthlySales, 'canceledTurnover')"
    :previous="monthlyValuesOf(dashboard.previousYearMonthlySales, 'canceledTurnover')"
    :period="period"
    :delay="220"
  )
</template>

<script lang="ts" setup>
import { useIsMobile } from '@adapters/primary/nuxt/composables/useIsMobile'
import type { DashboardPeriodVM } from '@adapters/primary/view-models/dashboard/dashboard-period/getDashboardPeriodVM'
import { getDonutVM } from '@adapters/primary/view-models/dashboard/donut/getDonutVM'
import { taxRateColorOf } from '@adapters/primary/view-models/dashboard/donut/taxRateColor'
import type {
  DashboardVM,
  RevenueByTaxRateVM
} from '@adapters/primary/view-models/dashboard/get-dashboard/getDashboardVM'
import { monthlyValuesOf } from '@adapters/primary/view-models/dashboard/monthly-chart/getMonthlyChartVM'
import type { OrderByDeliveryMethod } from '@core/entities/dashboard'
import { useMediaQuery } from '@vueuse/core'

const NARROW_DESKTOP_QUERY = '(min-width: 1100px) and (max-width: 1279px)'
const MOBILE_DONUT_SIZE = 150
const COMPACT_DONUT_SIZE = 136
const DEFAULT_DONUT_SIZE = 168

const DELIVERY_COLORS = ['#cd1d8d', '#ecadd4', '#7c3aed', '#f59e0b']
const STOCK_COLORS = ['#0ea5a4', '#e5484d']

const props = defineProps<{
  dashboard: DashboardVM
  period: DashboardPeriodVM
  showDelivery: boolean
  showStock: boolean
}>()

const { t } = useI18n()
const isMobile = useIsMobile()
const isNarrowDesktop = useMediaQuery(NARROW_DESKTOP_QUERY)
const isOnlyDeliveryHidden = computed(
  () => props.showStock && !props.showDelivery
)
const donutSize = computed(() => {
  if (isMobile.value) return MOBILE_DONUT_SIZE
  return isNarrowDesktop.value && isOnlyDeliveryHidden.value
    ? COMPACT_DONUT_SIZE
    : DEFAULT_DONUT_SIZE
})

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
    { colors: props.dashboard.revenueByTaxRate.map(taxRateColorOf) }
  )
)
</script>

<style scoped>
.dashboard-logistics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.dashboard-logistics__donuts {
  display: grid;
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
  grid-column: 1 / -1;
  gap: 16px;
}

.dashboard-logistics--without-delivery .dashboard-logistics__donuts {
  grid-column: auto;
}

@media (max-width: 1099px) {
  .dashboard-logistics {
    grid-template-columns: minmax(0, 1fr);
  }

  .dashboard-logistics__donuts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-flow: row;
  }

  .dashboard-logistics__wide-donut {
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
    scroll-snap-align: start;
  }

  .dashboard-logistics__donuts > :only-child {
    flex-basis: 100%;
  }
}
</style>
