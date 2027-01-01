import type { UUID } from '@core/types/types'

export interface ProductStockStats {
  inStockCount: number
  outOfStockCount: number
}

export interface MonthlyNewsletterSubscription {
  month: string
  count: number
}

export interface NewsletterAdoption {
  subscribers: number
  nonSubscribers: number
}

export interface UserStatistics {
  totalCustomers: number
  customersWithOrders: number
  newsletterSubscribers: number
  monthlyNewsletterSubscriptions: MonthlyNewsletterSubscription[]
  newsletterAdoptionRate: NewsletterAdoption
}

export interface MonthlySales {
  month: string
  count: number
  turnover: number
  canceledTurnover: number
  deliveryPrice: number
  averageBasketValue: number
}

export interface TotalSales {
  count: number
  turnover: number
  turnoverHT: number
  canceledTurnover: number
  deliveryPrice: number
  averageBasketValue: number
}

export type RevenueByTaxRateKind = 'PRODUCT' | 'DELIVERY'

export interface RevenueByTaxRate {
  percentTaxRate: number
  revenueTTC: number
  kind: RevenueByTaxRateKind
}

export interface TopProductCategory {
  uuid: UUID
  name: string
}

export interface TopProductLaboratory {
  uuid: UUID
  name: string
}

export interface TopProduct {
  productUuid: string
  name: string
  ean13: string
  count: number
  categories: Array<TopProductCategory>
  laboratory: TopProductLaboratory
}

export interface OrderByDeliveryMethod {
  deliveryMethodUuid: UUID
  deliveryMethodName: string
  count: number
}

export interface OrderByLaboratory {
  laboratoryUuid: UUID
  laboratoryName: string
  count: number
}

export interface ProductByCategory {
  uuid: UUID
  name: string
  count: number
  parentUuid?: UUID | null
}

export interface CategoryQuantities {
  soldQuantity: number
  categories: ProductByCategory[]
}

export interface MonthlyCarts {
  month: string
  created: number
  guestCreated: number
  converted: number
  abandoned: number
  abandonedWithValue: number
  inProgress: number
  abandonedValue: number
}

export interface CartTotals {
  created: number
  guestCreated: number
  converted: number
  abandoned: number
  abandonedWithValue: number
  inProgress: number
  abandonedValue: number
}

export interface AbandonedProduct {
  productUuid: string
  name: string
  ean13: string
  priceWithTax: number
  count: number
}

export interface CartStatistics {
  totals: CartTotals
  monthly: MonthlyCarts[]
  previousYearMonthly: MonthlyCarts[]
  topAbandonedProducts: AbandonedProduct[]
}

export const emptyCartStatistics = (): CartStatistics => ({
  totals: {
    created: 0,
    guestCreated: 0,
    converted: 0,
    abandoned: 0,
    abandonedWithValue: 0,
    inProgress: 0,
    abandonedValue: 0
  },
  monthly: [],
  previousYearMonthly: [],
  topAbandonedProducts: []
})

export interface DashboardPeriod {
  startDate: string
  endDate: string
}

export interface Dashboard {
  period: DashboardPeriod
  comparedPeriod: DashboardPeriod
  monthlySales: MonthlySales[]
  previousYearMonthlySales: MonthlySales[]
  comparedMonthlySales: MonthlySales[]
  totalSales: TotalSales
  previousYearTotalSales: TotalSales
  topProducts: TopProduct[]
  ordersByDeliveryMethod: OrderByDeliveryMethod[]
  ordersByLaboratory: OrderByLaboratory[]
  productQuantitiesByCategory: ProductByCategory[]
  soldQuantity: number
  productStockStats: ProductStockStats
  userStatistics: UserStatistics
  revenueByTaxRate: RevenueByTaxRate[]
  cartStatistics: CartStatistics
}

const emptyTotalSales = (): TotalSales => ({
  count: 0,
  turnover: 0,
  turnoverHT: 0,
  canceledTurnover: 0,
  averageBasketValue: 0,
  deliveryPrice: 0
})

export const emptyDashboard = (): Dashboard => ({
  period: {
    startDate: '2026-01-01T00:00:00Z',
    endDate: '2026-12-31T23:59:59Z'
  },
  comparedPeriod: {
    startDate: '2025-01-01T00:00:00Z',
    endDate: '2025-12-31T23:59:59Z'
  },
  monthlySales: [],
  previousYearMonthlySales: [],
  comparedMonthlySales: [],
  totalSales: emptyTotalSales(),
  previousYearTotalSales: emptyTotalSales(),
  topProducts: [],
  ordersByDeliveryMethod: [],
  ordersByLaboratory: [],
  productQuantitiesByCategory: [],
  soldQuantity: 0,
  productStockStats: { inStockCount: 0, outOfStockCount: 0 },
  userStatistics: {
    totalCustomers: 0,
    customersWithOrders: 0,
    newsletterSubscribers: 0,
    monthlyNewsletterSubscriptions: [],
    newsletterAdoptionRate: { subscribers: 0, nonSubscribers: 0 }
  },
  revenueByTaxRate: [],
  cartStatistics: emptyCartStatistics()
})
