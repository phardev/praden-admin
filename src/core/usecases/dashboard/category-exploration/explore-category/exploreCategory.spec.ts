import { emptyDashboard } from '@core/entities/dashboard'
import { InMemoryDashboardGateway } from '@core/usecases/dashboard/get-dashboard/inMemoryDashboardGateway'
import { useStatsStore } from '@store/statsStore'
import {
  dermocosmeticSales,
  faceSales,
  skinSales
} from '@utils/testData/categorySales'
import { createPinia, setActivePinia } from 'pinia'
import { exploreCategory } from './exploreCategory'

describe('Explore category', () => {
  let statsStore: ReturnType<typeof useStatsStore>

  beforeEach(async () => {
    setActivePinia(createPinia())
    statsStore = useStatsStore()
    statsStore.setDashboard(emptyDashboard())
    statsStore.exploreUniverse(dermocosmeticSales.uuid)
    const dashboardGateway = new InMemoryDashboardGateway()
    dashboardGateway.feedWithCategoryQuantities(faceSales.uuid, {
      soldQuantity: faceSales.count,
      categories: [skinSales]
    })
    await exploreCategory(faceSales.uuid, {}, dashboardGateway)
  })

  it('should explore the category', () => {
    expect(statsStore.exploredCategoryUuid).toBe(faceSales.uuid)
  })

  it('should stay in the universe', () => {
    expect(statsStore.exploredUniverseUuid).toBe(dermocosmeticSales.uuid)
  })

  it('should load the sub categories', () => {
    expect(statsStore.categoryBreakdowns).toStrictEqual({
      [faceSales.uuid]: {
        status: 'loaded',
        soldQuantity: faceSales.count,
        categories: [skinSales]
      }
    })
  })
})
