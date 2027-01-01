import {
  type DashboardFilters,
  dashboardParamsOf,
  defaultDashboardFilters,
  hasDateFilters,
  hasProductFilters,
  isPeriodInverted
} from '@adapters/primary/view-models/dashboard/dashboard-filters/dashboardFilters'
import { getDashboardPeriodVM } from '@adapters/primary/view-models/dashboard/dashboard-period/getDashboardPeriodVM'
import { getDashboardVM } from '@adapters/primary/view-models/dashboard/get-dashboard/getDashboardVM'
import type { DashboardParams } from '@core/gateways/dashboardGateway'
import { getDashboard } from '@core/usecases/dashboard/get-dashboard/getDashboard'
import { useDashboardGateway } from '../../../../../gateways/dashBoardGateway'
import { useDateProvider } from '../../../../../gateways/dateProvider'

const viewerTimezone = (): string =>
  Intl.DateTimeFormat().resolvedOptions().timeZone

export const useDashboardPage = () => {
  const filters = ref<DashboardFilters>(defaultDashboardFilters())
  const appliedFilters = ref<DashboardFilters>(defaultDashboardFilters())
  const isLoading = ref(true)

  const paramsOf = (dashboardFilters: DashboardFilters): DashboardParams => ({
    ...dashboardParamsOf(dashboardFilters),
    timezone: viewerTimezone()
  })

  const refresh = async () => {
    if (isPeriodInverted(filters.value)) return
    const requestedFilters = { ...filters.value }
    isLoading.value = true
    try {
      await getDashboard(paramsOf(requestedFilters), useDashboardGateway())
      appliedFilters.value = requestedFilters
    } finally {
      isLoading.value = false
    }
  }

  const reset = async () => {
    filters.value = defaultDashboardFilters()
    await refresh()
  }

  return {
    filters,
    appliedFilters,
    isLoading,
    refresh,
    reset,
    dashboard: computed(() => getDashboardVM()),
    params: computed(() => paramsOf(appliedFilters.value)),
    period: computed(() => getDashboardPeriodVM(useDateProvider().now())),
    areProductFiltersApplied: computed(() =>
      hasProductFilters(appliedFilters.value)
    ),
    areDateFiltersApplied: computed(() => hasDateFilters(appliedFilters.value)),
    isPromotionFilterApplied: computed(() => appliedFilters.value.promotionOnly)
  }
}
