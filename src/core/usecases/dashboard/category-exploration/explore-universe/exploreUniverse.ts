import type {
  DashboardGateway,
  DashboardParams
} from '@core/gateways/dashboardGateway'
import type { UUID } from '@core/types/types'
import { loadCategoryBreakdown } from '@core/usecases/dashboard/category-exploration/load-category-breakdown/loadCategoryBreakdown'
import { useStatsStore } from '@store/statsStore'

export const exploreUniverse = async (
  universeUuid: UUID,
  params: DashboardParams,
  dashboardGateway: DashboardGateway
): Promise<void> => {
  useStatsStore().exploreUniverse(universeUuid)
  await loadCategoryBreakdown(universeUuid, params, dashboardGateway)
}
