import {
  type CategoryQuantities,
  type Dashboard,
  emptyCartStatistics
} from '@core/entities/dashboard'
import type {
  CategoryQuantitiesParams,
  DashboardGateway,
  DashboardParams
} from '@core/gateways/dashboardGateway'
import type { UUID } from '@core/types/types'

export class InMemoryDashboardGateway implements DashboardGateway {
  private mockData: Dashboard
  public receivedTimezone?: string
  receivedCategoryQuantitiesParams: CategoryQuantitiesParams[] = []
  private categoryQuantities: Record<UUID, CategoryQuantities> = {}
  private error: Error | undefined

  constructor() {
    this.mockData = {
      monthlySales: [],
      previousYearMonthlySales: [],
      totalSales: {
        count: 0,
        turnover: 0,
        turnoverHT: 0,
        averageBasketValue: 0,
        canceledTurnover: 0,
        deliveryPrice: 0
      },
      previousYearTotalSales: {
        count: 0,
        turnover: 0,
        turnoverHT: 0,
        averageBasketValue: 0,
        canceledTurnover: 0,
        deliveryPrice: 0
      },
      topProducts: [],
      ordersByDeliveryMethod: [],
      ordersByLaboratory: [],
      productQuantitiesByCategory: [],
      soldQuantity: 0,
      productStockStats: {
        inStockCount: 0,
        outOfStockCount: 0
      },
      userStatistics: {
        totalCustomers: 0,
        customersWithOrders: 0,
        newsletterSubscribers: 0,
        monthlyNewsletterSubscriptions: [],
        newsletterAdoptionRate: {
          subscribers: 0,
          nonSubscribers: 0
        }
      },
      revenueByTaxRate: [],
      cartStatistics: emptyCartStatistics()
    }
  }

  async getDashboardData(params: DashboardParams): Promise<Dashboard> {
    this.receivedTimezone = params.timezone
    if (this.error) throw this.error
    let filteredTopProducts = this.mockData.topProducts

    if (params.laboratoryUuid) {
      filteredTopProducts = filteredTopProducts.filter(
        (product) => product.laboratory.uuid === params.laboratoryUuid
      )
    }

    if (params.categoryUuid) {
      filteredTopProducts = filteredTopProducts.filter((product) =>
        product.categories.some(
          (category) => category.uuid === params.categoryUuid
        )
      )
    }

    if (params.productLimit) {
      filteredTopProducts = filteredTopProducts.slice(0, params.productLimit)
    }

    let filteredMonthlySales = [...this.mockData.monthlySales]

    if (params.startDate || params.endDate) {
      filteredMonthlySales = this.mockData.monthlySales.filter((sale) => {
        const saleDate = new Date(sale.month + '-01')
        const isAfterStart = params.startDate
          ? saleDate >= params.startDate
          : true
        const isBeforeEnd = params.endDate ? saleDate <= params.endDate : true
        return isAfterStart && isBeforeEnd
      })
    }

    const totalCount = filteredMonthlySales.reduce(
      (sum, sale) => sum + sale.count,
      0
    )
    const totalTurnover = filteredMonthlySales.reduce(
      (sum, sale) => sum + sale.turnover,
      0
    )
    const averageBasketValue = totalCount > 0 ? totalTurnover / totalCount : 0

    const { soldQuantity, categories } = this.categoryQuantitiesFor(params)

    return {
      monthlySales: filteredMonthlySales,
      previousYearMonthlySales: this.mockData.previousYearMonthlySales,
      totalSales: {
        count: totalCount,
        turnover: totalTurnover,
        turnoverHT: this.mockData.totalSales.turnoverHT,
        averageBasketValue,
        canceledTurnover: 0,
        deliveryPrice: 0
      },
      previousYearTotalSales: this.mockData.previousYearTotalSales,
      topProducts: filteredTopProducts,
      ordersByDeliveryMethod: this.mockData.ordersByDeliveryMethod,
      ordersByLaboratory: this.mockData.ordersByLaboratory,
      productQuantitiesByCategory: categories,
      soldQuantity,
      productStockStats: this.mockData.productStockStats,
      userStatistics: this.mockData.userStatistics,
      revenueByTaxRate: this.mockData.revenueByTaxRate,
      cartStatistics: this.mockData.cartStatistics
    }
  }

  async getCategoryQuantities(
    params: CategoryQuantitiesParams
  ): Promise<CategoryQuantities> {
    this.receivedCategoryQuantitiesParams.push(params)
    if (this.error) throw this.error
    return this.categoryQuantitiesFor(params)
  }

  private categoryQuantitiesFor({
    categoryUuid
  }: CategoryQuantitiesParams): CategoryQuantities {
    const fed = categoryUuid && this.categoryQuantities[categoryUuid]
    return (
      fed || {
        soldQuantity: this.mockData.soldQuantity,
        categories: this.mockData.productQuantitiesByCategory
      }
    )
  }

  feedWithCategoryQuantities(
    categoryUuid: UUID,
    quantities: CategoryQuantities
  ) {
    this.categoryQuantities[categoryUuid] = quantities
  }

  failWith(error: Error) {
    this.error = error
  }

  feedWith(mockData: Dashboard) {
    this.mockData = mockData
  }
}
