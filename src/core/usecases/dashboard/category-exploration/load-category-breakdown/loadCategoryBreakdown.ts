import type {
  DashboardGateway,
  DashboardParams
} from '@core/gateways/dashboardGateway'
import type { UUID } from '@core/types/types'
import { type CategoryBreakdown, useStatsStore } from '@store/statsStore'

const fetchBreakdown = async (
  categoryUuid: UUID,
  { productLimit: _productLimit, ...filters }: DashboardParams,
  dashboardGateway: DashboardGateway
): Promise<CategoryBreakdown> => {
  try {
    const { soldQuantity, categories } =
      await dashboardGateway.getCategoryQuantities({
        ...filters,
        categoryUuid
      })
    return {
      status: 'loaded',
      soldQuantity,
      categories: categories.filter(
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
