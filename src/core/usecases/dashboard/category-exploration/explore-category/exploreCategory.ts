import type {
  DashboardGateway,
  DashboardParams
} from '@core/gateways/dashboardGateway'
import type { UUID } from '@core/types/types'
import { loadCategoryBreakdown } from '@core/usecases/dashboard/category-exploration/load-category-breakdown/loadCategoryBreakdown'
import { useStatsStore } from '@store/statsStore'

export const exploreCategory = async (
  categoryUuid: UUID,
  params: DashboardParams,
  dashboardGateway: DashboardGateway
): Promise<void> => {
  useStatsStore().exploreCategory(categoryUuid)
  await loadCategoryBreakdown(categoryUuid, params, dashboardGateway)
}
