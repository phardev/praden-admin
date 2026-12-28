import { emptyDashboard } from '@core/entities/dashboard'
import { InMemoryDashboardGateway } from '@core/usecases/dashboard/get-dashboard/inMemoryDashboardGateway'
import { useStatsStore } from '@store/statsStore'
import {
  dermocosmeticSales,
  faceSales,
  skinSales,
  solarSales
} from '@utils/testData/categorySales'
import { createPinia, setActivePinia } from 'pinia'
import { exploreTopCategory } from './exploreTopCategory'

describe('Explore top category', () => {
  let statsStore: ReturnType<typeof useStatsStore>
  let dashboardGateway: InMemoryDashboardGateway

  beforeEach(() => {
    setActivePinia(createPinia())
    statsStore = useStatsStore()
    statsStore.setDashboard(emptyDashboard())
    statsStore.exploreUniverse(dermocosmeticSales.uuid)
    statsStore.setCategoryBreakdown(dermocosmeticSales.uuid, {
      status: 'loaded',
      soldQuantity: dermocosmeticSales.count,
      categories: [solarSales, faceSales]
    })
    dashboardGateway = new InMemoryDashboardGateway()
    dashboardGateway.feedWithCategoryQuantities(faceSales.uuid, {
      soldQuantity: faceSales.count,
      categories: [skinSales]
    })
  })

  it('should explore the best selling category of the universe', async () => {
    await whenExploreTopCategory()
    expect(statsStore.exploredCategoryUuid).toBe(faceSales.uuid)
  })

  it('should load its sub categories', async () => {
    await whenExploreTopCategory()
    expect(statsStore.categoryBreakdowns[faceSales.uuid]).toStrictEqual({
      status: 'loaded',
      soldQuantity: faceSales.count,
      categories: [skinSales]
    })
  })

  it('should keep the category already explored', async () => {
    statsStore.exploreCategory(solarSales.uuid)
    await whenExploreTopCategory()
    expect(statsStore.exploredCategoryUuid).toBe(solarSales.uuid)
  })

  it('should explore nothing in a universe without categories', async () => {
    statsStore.setCategoryBreakdown(dermocosmeticSales.uuid, {
      status: 'loaded',
      soldQuantity: dermocosmeticSales.count,
      categories: []
    })
    await whenExploreTopCategory()
    expect(statsStore.exploredCategoryUuid).toBe(undefined)
  })

  it('should explore nothing without explored universe', async () => {
    statsStore.exploreUniverse(undefined)
    await whenExploreTopCategory()
    expect(statsStore.exploredCategoryUuid).toBe(undefined)
  })

  const whenExploreTopCategory = async () => {
    await exploreTopCategory({}, dashboardGateway)
  }
})
