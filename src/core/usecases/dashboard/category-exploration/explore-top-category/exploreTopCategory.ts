import type {
  DashboardGateway,
  DashboardParams
} from '@core/gateways/dashboardGateway'
import { exploreCategory } from '@core/usecases/dashboard/category-exploration/explore-category/exploreCategory'
import { useStatsStore } from '@store/statsStore'

export const exploreTopCategory = async (
  params: DashboardParams,
  dashboardGateway: DashboardGateway
): Promise<void> => {
  const { exploredUniverseUuid, exploredCategoryUuid, categoryBreakdowns } =
    useStatsStore()
  if (!exploredUniverseUuid || exploredCategoryUuid) return
  const breakdown = categoryBreakdowns[exploredUniverseUuid]
  if (breakdown?.status !== 'loaded' || breakdown.categories.length === 0)
    return
  const topCategory = breakdown.categories.reduce((top, category) =>
    category.count > top.count ? category : top
  )
  await exploreCategory(topCategory.uuid, params, dashboardGateway)
}
