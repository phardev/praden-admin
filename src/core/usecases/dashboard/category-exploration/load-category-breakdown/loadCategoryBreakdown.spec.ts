import { emptyDashboard } from '@core/entities/dashboard'
import type {
  CategoryQuantitiesParams,
  DashboardParams
} from '@core/gateways/dashboardGateway'
import { InMemoryDashboardGateway } from '@core/usecases/dashboard/get-dashboard/inMemoryDashboardGateway'
import { useStatsStore } from '@store/statsStore'
import {
  dermocosmeticSales,
  faceSales,
  solarSales
} from '@utils/testData/categorySales'
import { createPinia, setActivePinia } from 'pinia'
import { loadCategoryBreakdown } from './loadCategoryBreakdown'

describe('Load category breakdown', () => {
  let statsStore: ReturnType<typeof useStatsStore>
  let dashboardGateway: InMemoryDashboardGateway
  const filters: CategoryQuantitiesParams = {
    laboratoryUuid: 'laboratory-uuid',
    timezone: 'Europe/Paris'
  }
  const params: DashboardParams = { ...filters, productLimit: 50 }

  beforeEach(() => {
    setActivePinia(createPinia())
    statsStore = useStatsStore()
    statsStore.setDashboard(emptyDashboard())
    dashboardGateway = new InMemoryDashboardGateway()
    dashboardGateway.feedWithCategoryQuantities(dermocosmeticSales.uuid, {
      soldQuantity: dermocosmeticSales.count,
      categories: [faceSales, solarSales]
    })
  })

  it('should save the sales of the child categories with the boxes sold in the category', async () => {
    await whenLoadBreakdown()
    expectBreakdownToEqual({
      status: 'loaded',
      soldQuantity: dermocosmeticSales.count,
      categories: [faceSales, solarSales]
    })
  })

  it('should keep the applied filters', async () => {
    await whenLoadBreakdown()
    expect(dashboardGateway.receivedCategoryQuantitiesParams).toStrictEqual([
      { ...filters, categoryUuid: dermocosmeticSales.uuid }
    ])
  })

  it('should have no child category when the category only returns itself', async () => {
    dashboardGateway.feedWithCategoryQuantities(dermocosmeticSales.uuid, {
      soldQuantity: dermocosmeticSales.count,
      categories: [dermocosmeticSales]
    })
    await whenLoadBreakdown()
    expectBreakdownToEqual({
      status: 'loaded',
      soldQuantity: dermocosmeticSales.count,
      categories: []
    })
  })

  it('should be loading while the sales are fetched', () => {
    whenLoadBreakdown()
    expectBreakdownToEqual({ status: 'loading' })
  })

  it('should not fetch a known breakdown again', async () => {
    await whenLoadBreakdown()
    await whenLoadBreakdown()
    expect(dashboardGateway.receivedCategoryQuantitiesParams.length).toBe(1)
  })

  it('should not replace the dashboard', async () => {
    await whenLoadBreakdown()
    expect(statsStore.dashboard).toStrictEqual(emptyDashboard())
  })

  it('should be failed when the sales can not be fetched', async () => {
    dashboardGateway.failWith(new Error('timeout'))
    await whenLoadBreakdown()
    expectBreakdownToEqual({ status: 'failed' })
  })

  it('should fetch a failed breakdown again', async () => {
    statsStore.setCategoryBreakdown(dermocosmeticSales.uuid, {
      status: 'failed'
    })
    await whenLoadBreakdown()
    expectBreakdownToEqual({
      status: 'loaded',
      soldQuantity: dermocosmeticSales.count,
      categories: [faceSales, solarSales]
    })
  })

  it('should ignore the sales of a dashboard refreshed in the meantime', async () => {
    const loading = whenLoadBreakdown()
    statsStore.setDashboard(emptyDashboard())
    statsStore.resetCategoryExploration()
    await loading
    expectBreakdownToEqual(undefined)
  })

  const whenLoadBreakdown = async () => {
    await loadCategoryBreakdown(
      dermocosmeticSales.uuid,
      params,
      dashboardGateway
    )
  }

  const expectBreakdownToEqual = (expected: unknown) => {
    expect(
      statsStore.categoryBreakdowns[dermocosmeticSales.uuid]
    ).toStrictEqual(expected)
  }
})
