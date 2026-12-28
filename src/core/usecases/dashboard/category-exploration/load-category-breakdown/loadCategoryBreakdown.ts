import type {
  DashboardGateway,
  DashboardParams
} from '@core/gateways/dashboardGateway'
import type { UUID } from '@core/types/types'
import { type CategoryBreakdown, useStatsStore } from '@store/statsStore'

const SMALLEST_PRODUCT_LIMIT = 1

const fetchBreakdown = async (
  categoryUuid: UUID,
  params: DashboardParams,
  dashboardGateway: DashboardGateway
): Promise<CategoryBreakdown> => {
  try {
    const { productQuantitiesByCategory } =
      await dashboardGateway.getDashboardData({
        ...params,
        categoryUuid,
        productLimit: SMALLEST_PRODUCT_LIMIT
      })
    return {
      status: 'loaded',
      categories: productQuantitiesByCategory.filter(
        ({ parentUuid }) => parentUuid === categoryUuid
      )
    }
  } catch {
    return { status: 'failed' }
  }
}

export const loadCategoryBreakdown = async (
  categoryUuid: UUID,
  params: DashboardParams,
  dashboardGateway: DashboardGateway
): Promise<void> => {
  const statsStore = useStatsStore()
  const known = statsStore.categoryBreakdowns[categoryUuid]
  if (known && known.status !== 'failed') return
  const exploredDashboard = statsStore.dashboard
  statsStore.setCategoryBreakdown(categoryUuid, { status: 'loading' })
  const breakdown = await fetchBreakdown(categoryUuid, params, dashboardGateway)
  if (statsStore.dashboard !== exploredDashboard) return
  statsStore.setCategoryBreakdown(categoryUuid, breakdown)
}
