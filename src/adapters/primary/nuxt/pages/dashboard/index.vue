<template lang="pug">
.dashboard-page
  .dashboard-page__content(v-if="permissions.canAccessDashboard")
    DashboardSection
      DashboardReveal.dashboard-page__header
        p.dashboard-page__breadcrumb
          | {{ $t('dashboard.breadcrumb') }}
          span(aria-hidden="true") /
          strong {{ $t('dashboard.title') }}
        h1.dashboard-page__title {{ $t('dashboard.title') }}
        p.dashboard-page__subtitle {{ $t('dashboard.subtitle', { period: period.label, comparedPeriod: period.comparedLabel }) }}
      DashboardFilters(
        v-model="filters"
        :applied-filters="appliedFilters"
        :is-loading="isLoading"
        @refresh="refresh"
        @reset="reset"
      )
    DashboardSkeleton(v-if="isLoading")
    template(v-else)
      DashboardSection.dashboard-page__kpis
        .dashboard-page__kpi-grid
          DashboardReveal(
            v-for="(kpi, index) in salesKpis"
            :key="kpi.name"
            :class="{ 'dashboard-page__turnover': kpi.name === 'turnover' }"
            :delay="index * 70"
          )
            TurnoverMilestoneCard(
              v-if="kpi.name === 'turnover' && dashboard.isTurnoverMilestoneReached"
              :kpi="kpi"
              :compared-period="period.comparedLabel"
            )
            DashboardKpiCard(
              v-else
              :kpi="kpi"
              :compared-period="period.comparedLabel"
              :highlighted="kpi.name === 'turnover'"
            )

      DashboardSection(
        :title="$t('dashboard.sections.sales.title')"
        :subtitle="$t('dashboard.sections.sales.subtitle', { period: period.label, previousPeriod: period.previousYearLabel })"
      )
        .dashboard-page__pair
          DashboardMonthlyChart(
            :title="$t('dashboard.monthlySales')"
            :subtitle="$t('dashboard.salesCount')"
            kind="bars"
            format="count"
            :current="monthlyValuesOf(dashboard.monthlySales, 'count')"
            :previous="monthlyValuesOf(dashboard.previousYearMonthlySales, 'count')"
            :period="period"
            :delay="60"
          )
          DashboardMonthlyChart(
            :title="$t('dashboard.monthlyTurnover')"
            :subtitle="$t('dashboard.inEuros')"
            kind="area"
            format="currency"
            :current="monthlyValuesOf(dashboard.monthlySales, 'turnover')"
            :previous="monthlyValuesOf(dashboard.previousYearMonthlySales, 'turnover')"
            :period="period"
            :delay="140"
          )
        DashboardCard.dashboard-page__next(
          v-if="dashboard.previousYearMonthlySales.length > 0"
          :title="$t('dashboard.evolution.title')"
          :subtitle="$t('dashboard.evolution.subtitle')"
          :delay="200"
        )
          DashboardEvolution(
            :sales="dashboard.monthlySales"
            :compared-sales="dashboard.comparedMonthlySales"
            :months="period.months"
          )
        DashboardUnavailableCard.dashboard-page__next(
          v-else
          :title="$t('dashboard.evolution.title')"
          :reason="$t('dashboard.unavailable.noPreviousYearSales')"
          :delay="200"
        )

      DashboardSection(
        :title="$t('dashboard.sections.breakdown.title')"
        :subtitle="appliedFilters.category ? $t('dashboard.sections.breakdown.subtitleInCategory') : $t('dashboard.sections.breakdown.subtitle')"
      )
        DashboardSalesBreakdown(
          :categories="dashboard.productQuantitiesByCategory"
          :sold-quantity="dashboard.soldQuantity"
          :laboratories="dashboard.ordersByLaboratory"
          :root-name="appliedFilters.category?.name"
        )

      DashboardSection(
        :title="$t('dashboard.sections.explorer.title')"
        :subtitle="$t('dashboard.sections.explorer.subtitle')"
      )
        DashboardCategoryExplorer(:params="params" :root-name="appliedFilters.category?.name")

      DashboardSection(
        :title="$t('dashboard.sections.logistics.title')"
        :subtitle="$t('dashboard.sections.logistics.subtitle')"
      )
        DashboardLogistics(
          :dashboard="dashboard"
          :period="period"
          :show-delivery="!areProductFiltersApplied"
          :show-stock="!areDateFiltersApplied"
        )

      template(v-if="!areProductFiltersApplied")
        DashboardSection(
          :title="$t('dashboard.userStatistics.title')"
          :subtitle="$t('dashboard.sections.users.subtitle')"
        )
          .dashboard-page__small-kpis
            DashboardReveal(v-for="(kpi, index) in userKpis" :key="kpi.titleKey" :delay="index * 70")
              DashboardKpiCard(:kpi="kpi")
          .dashboard-page__pair.dashboard-page__next
            DashboardMonthlyChart(
              :title="$t('dashboard.userStatistics.monthlyTrend')"
              :subtitle="$t('dashboard.userStatistics.subscribers')"
              kind="bars"
              format="count"
              :current="monthlyValuesOf(dashboard.userStatistics.monthlyNewsletterSubscriptions, 'count')"
              :period="period"
              :delay="120"
            )
            DashboardCard(:title="$t('dashboard.userStatistics.adoptionRate')" :delay="200")
              DashboardDonut(:donut="adoptionDonut" :size="isMobile ? 120 : 200")

        DashboardSection(
          :title="$t('dashboard.cartStatistics.title')"
          :subtitle="$t('carts.abandonmentRule')"
        )
          .dashboard-page__small-kpis
            DashboardReveal(v-for="(kpi, index) in cartKpis" :key="kpi.titleKey" :delay="index * 70")
              DashboardKpiCard(:kpi="kpi")
          .dashboard-page__triple.dashboard-page__next
            DashboardMonthlyChart(
              :title="$t('dashboard.cartStatistics.monthlyAbandoned')"
              :subtitle="$t('dashboard.cartStatistics.abandonedCarts')"
              kind="bars"
              format="count"
              :current="dashboard.cartStatistics.monthlyAbandoned"
              :previous="dashboard.cartStatistics.previousYearMonthlyAbandoned"
              :period="period"
              :delay="60"
            )
            DashboardMonthlyChart(
              :title="$t('dashboard.cartStatistics.monthlyAbandonmentRate')"
              :subtitle="$t('dashboard.cartStatistics.abandonmentRate')"
              kind="bars"
              format="percentage"
              :current="dashboard.cartStatistics.monthlyAbandonmentRate"
              :previous="dashboard.cartStatistics.previousYearMonthlyAbandonmentRate"
              :period="period"
              :delay="130"
            )
            DashboardMonthlyChart(
              :title="$t('dashboard.cartStatistics.monthlyAbandonedValue')"
              :subtitle="$t('dashboard.inEuros')"
              kind="bars"
              format="currency"
              :current="dashboard.cartStatistics.monthlyAbandonedValue"
              :previous="dashboard.cartStatistics.previousYearMonthlyAbandonedValue"
              :period="period"
              :delay="200"
            )

      template(v-else)
        DashboardSection
          DashboardUnavailableCard(
            :title="$t('dashboard.userStatistics.title')"
            :reason="$t('dashboard.unavailable.wholeShop')"
          )
        DashboardSection
          DashboardUnavailableCard(
            :title="$t('dashboard.cartStatistics.title')"
            :reason="$t('dashboard.unavailable.wholeCart')"
          )

      .dashboard-page__products
        DashboardSection(
          :class="{ 'dashboard-page__next': isMobile }"
          v-bind="isMobile ? {} : productsHeading"
        )
          DashboardUnavailableCard(
            v-if="isPromotionFilterApplied"
            :title="$t('dashboard.cartStatistics.topAbandonedProducts')"
            :reason="$t('dashboard.unavailable.cartPromotions')"
            :delay="60"
          )
          DashboardTopAbandonedProducts(
            v-else
            :products="dashboard.cartStatistics.topAbandonedProducts"
            :delay="60"
            @download="downloadTopAbandonedProductsCsv"
          )
        DashboardSection(
          :class="{ 'dashboard-page__next': !isMobile }"
          v-bind="isMobile ? productsHeading : {}"
        )
          DashboardTopProducts(:products="dashboard.topProducts" @download="downloadTopProductsCsv")

  .p-8.text-center(v-else)
    h2.text-2xl.font-bold.text-red-600.mb-4 {{ $t('dashboard.accessDenied.title') }}
    p.text-gray-600 {{ $t('dashboard.accessDenied.message') }}
</template>

<script lang="ts" setup>
import { useDashboardPage } from '@adapters/primary/nuxt/composables/useDashboardPage'
import { useIsMobile } from '@adapters/primary/nuxt/composables/useIsMobile'
import {
  getCartKpisVM,
  getSalesKpisVM,
  getUserKpisVM
} from '@adapters/primary/view-models/dashboard/dashboard-kpis/getDashboardKpisVM'
import { getDonutVM } from '@adapters/primary/view-models/dashboard/donut/getDonutVM'
import { monthlyValuesOf } from '@adapters/primary/view-models/dashboard/monthly-chart/getMonthlyChartVM'
import { getPermissionsVM } from '@adapters/primary/view-models/permissions/getPermissionsVM'
import { listCategories } from '@core/usecases/categories/list-categories/listCategories'
import {
  type ExportTopAbandonedProductsLabels,
  exportTopAbandonedProductsCSV
} from '@core/usecases/dashboard/export-top-abandoned-products-csv/exportTopAbandonedProductsCSV'
import {
  type ExportTopProductsLabels,
  exportTopProductsCSV
} from '@core/usecases/dashboard/export-top-products-csv/exportTopProductsCSV'
import { listLaboratories } from '@core/usecases/laboratories/laboratory-listing/listLaboratories'
import { useUserProfileStore } from '@store/userProfileStore'
import { useCategoryGateway } from '../../../../../../gateways/categoryGateway'
import { useDateProvider } from '../../../../../../gateways/dateProvider'
import { useFileDownloadService } from '../../../../../../gateways/fileDownloadService'
import { useLaboratoryGateway } from '../../../../../../gateways/laboratoryGateway'

const ADOPTION_COLORS = ['#cd1d8d', '#ecadd4']

definePageMeta({ layout: 'main' })

const { t } = useI18n()
const isMobile = useIsMobile()

const {
  filters,
  appliedFilters,
  isLoading,
  refresh,
  reset,
  dashboard,
  params,
  period,
  areProductFiltersApplied,
  areDateFiltersApplied,
  isPromotionFilterApplied
} = useDashboardPage()

const permissions = computed(() => getPermissionsVM())
const userProfileStore = useUserProfileStore()

const salesKpis = computed(() =>
  getSalesKpisVM(
    dashboard.value.totalSales,
    dashboard.value.previousYearTotalSales,
    areProductFiltersApplied.value
  )
)
const userKpis = computed(() => getUserKpisVM(dashboard.value.userStatistics))
const cartKpis = computed(() => getCartKpisVM(dashboard.value.cartStatistics))

const productsHeading = computed(() => ({
  title: t('dashboard.sections.products.title'),
  subtitle: t('dashboard.sections.products.subtitle')
}))

const adoptionDonut = computed(() => {
  const { subscribers, nonSubscribers } =
    dashboard.value.userStatistics.newsletterAdoptionRate
  return getDonutVM(
    [
      { label: t('dashboard.userStatistics.subscribers'), value: subscribers },
      {
        label: t('dashboard.userStatistics.nonSubscribers'),
        value: nonSubscribers
      }
    ],
    { colors: ADOPTION_COLORS }
  )
})

onMounted(() => {
  listLaboratories(useLaboratoryGateway())
  listCategories(useCategoryGateway())
})

const stopWaitingForProfile = watch(
  () => userProfileStore.current,
  (profile) => {
    if (!profile || !permissions.value.canAccessDashboard) return
    refresh()
    nextTick(() => stopWaitingForProfile())
  },
  { immediate: true }
)

const downloadTopProductsCsv = () => {
  const labels: ExportTopProductsLabels = {
    filenamePrefix: t('dashboard.filenamePrefix'),
    productName: t('dashboard.topProducts.productName'),
    ean13: t('dashboard.topProducts.ean13'),
    orderCount: t('dashboard.topProducts.orderCount')
  }
  exportTopProductsCSV(
    dashboard.value.topProducts,
    useFileDownloadService(),
    useDateProvider(),
    labels
  )
}

const downloadTopAbandonedProductsCsv = () => {
  const labels: ExportTopAbandonedProductsLabels = {
    filenamePrefix: t('dashboard.cartStatistics.filenamePrefix'),
    productName: t('dashboard.cartStatistics.headers.product'),
    ean13: t('dashboard.cartStatistics.headers.ean13'),
    unitPriceWithTax: t('dashboard.cartStatistics.headers.unitPriceWithTax'),
    cartCount: t('dashboard.cartStatistics.headers.carts')
  }
  exportTopAbandonedProductsCSV(
    useFileDownloadService(),
    useDateProvider(),
    labels
  )
}
</script>

<style scoped>
.dashboard-page {
  min-height: 100vh;
  contain: inline-size;
  overflow-x: clip;
  padding: 28px 28px 64px;
  background: #fdf9fb;
  color: #3b0a2a;
}

.dashboard-page__content {
  max-width: 1320px;
  margin: 0 auto;
}

.dashboard-page__header {
  margin-bottom: 20px;
}

.dashboard-page__breadcrumb {
  margin-bottom: 12px;
  color: #7a6470;
  font-size: 13px;
}

.dashboard-page__breadcrumb span {
  margin: 0 6px;
}

.dashboard-page__breadcrumb strong {
  color: #3b0a2a;
  font-weight: 600;
}

.dashboard-page__title {
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 34px;
}

.dashboard-page__subtitle {
  margin-top: 6px;
  color: #6f5a66;
  font-size: 14px;
}

.dashboard-page__kpis {
  margin-top: 24px;
}

.dashboard-page__kpi-grid,
.dashboard-page__pair,
.dashboard-page__triple,
.dashboard-page__small-kpis {
  display: grid;
  gap: 16px;
}

.dashboard-page__kpi-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.dashboard-page__pair {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr));
}

.dashboard-page__triple {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
}

.dashboard-page__small-kpis {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
}

.dashboard-page__next {
  margin-top: 16px;
}

.dashboard-page__products {
  display: flex;
  flex-direction: column;
}

@media (max-width: 900px) {
  .dashboard-page__kpi-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 639px) {
  .dashboard-page {
    padding: 16px 16px 48px;
  }

  .dashboard-page__header {
    margin-bottom: 12px;
  }

  .dashboard-page__breadcrumb {
    display: none;
  }

  .dashboard-page__title {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }

  .dashboard-page__subtitle {
    margin-top: 0;
    font-size: 13px;
  }

  .dashboard-page__kpis {
    margin-top: 16px;
  }

  .dashboard-page__kpi-grid,
  .dashboard-page__small-kpis {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .dashboard-page__turnover {
    grid-column: 1 / -1;
    order: -1;
  }

  .dashboard-page__kpi-grid > :last-child,
  .dashboard-page__small-kpis > :last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }

  .dashboard-page__pair,
  .dashboard-page__triple,
  .dashboard-page__next {
    gap: 12px;
    margin-top: 12px;
  }

  .dashboard-page__pair {
    margin-top: 0;
  }

  .dashboard-page__products {
    flex-direction: column-reverse;
  }

  .dashboard-page__triple {
    display: flex;
    margin-right: -16px;
    margin-left: -16px;
    padding: 0 16px 6px;
    overflow-x: auto;
    scroll-padding: 0 16px;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
  }

  .dashboard-page__triple > * {
    flex: 0 0 86%;
    scroll-snap-align: start;
  }

  .dashboard-page__pair.dashboard-page__next {
    margin-top: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dashboard-page :deep(*),
  .dashboard-page :deep(*)::before,
  .dashboard-page :deep(*)::after {
    animation: none !important;
    transition: none !important;
  }
}
</style>
