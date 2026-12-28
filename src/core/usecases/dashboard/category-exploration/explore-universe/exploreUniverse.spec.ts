import { emptyDashboard } from '@core/entities/dashboard'
import { InMemoryDashboardGateway } from '@core/usecases/dashboard/get-dashboard/inMemoryDashboardGateway'
import { useStatsStore } from '@store/statsStore'
import {
  babySales,
  dermocosmeticSales,
  faceSales
} from '@utils/testData/categorySales'
import { createPinia, setActivePinia } from 'pinia'
import { exploreUniverse } from './exploreUniverse'

describe('Explore universe', () => {
  let statsStore: ReturnType<typeof useStatsStore>

  beforeEach(async () => {
    setActivePinia(createPinia())
    statsStore = useStatsStore()
    statsStore.setDashboard(emptyDashboard())
    statsStore.exploreUniverse(babySales.uuid)
    statsStore.exploreCategory('category-of-baby')
    const dashboardGateway = new InMemoryDashboardGateway()
    dashboardGateway.feedWithCategoryQuantities(dermocosmeticSales.uuid, {
      soldQuantity: dermocosmeticSales.count,
      categories: [faceSales]
    })
    await exploreUniverse(dermocosmeticSales.uuid, {}, dashboardGateway)
  })

  it('should explore the universe', () => {
    expect(statsStore.exploredUniverseUuid).toBe(dermocosmeticSales.uuid)
  })

  it('should leave the category of the previous universe', () => {
    expect(statsStore.exploredCategoryUuid).toBe(undefined)
  })

  it('should load the categories of the universe', () => {
    expect(statsStore.categoryBreakdowns).toStrictEqual({
      [dermocosmeticSales.uuid]: {
        status: 'loaded',
        soldQuantity: dermocosmeticSales.count,
        categories: [faceSales]
      }
    })
  })
})
