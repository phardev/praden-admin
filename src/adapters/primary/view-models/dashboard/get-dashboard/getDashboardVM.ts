import {
  type Month,
  monthVMsOf
} from '@adapters/primary/view-models/dashboard/dashboard-period/dashboardMonths'
import type {
  AbandonedProduct,
  CartStatistics,
  MonthlyCarts,
  MonthlySales,
  OrderByDeliveryMethod,
  OrderByLaboratory,
  ProductByCategory,
  ProductStockStats,
  RevenueByTaxRate,
  RevenueByTaxRateKind,
  TopProduct,
  TotalSales,
  UserStatistics
} from '@core/entities/dashboard'
import { useStatsStore } from '@store/statsStore'

export const TURNOVER_MILESTONE_IN_EUROS = 1_000_000

const isTurnoverMilestoneReachedFor = (turnoverInEuros: number): boolean =>
  turnoverInEuros >= TURNOVER_MILESTONE_IN_EUROS

export const calculateEvolution = (
  current: number,
  previous: number
): number | null => {
  if (previous === 0) return null
  return ((current - previous) / previous) * 100
}

export interface MonthlySalesVM
  extends Omit<
    MonthlySales,
    'turnover' | 'canceledTurnover' | 'deliveryPrice' | 'averageBasketValue'
  > {
  turnover: number
  canceledTurnover: number
  deliveryPrice: number
  averageBasketValue: number
}

export type EvolutionMetric = 'count' | 'turnover'

const metricByMonth = (
  data: MonthlySalesVM[],
  metric: EvolutionMetric
): Map<Month, number> => new Map(data.map((item) => [item.month, item[metric]]))

const sumMetric = (data: MonthlySalesVM[], metric: EvolutionMetric): number =>
  data.reduce((total, item) => total + item[metric], 0)

export const computeMonthlyEvolutions = (
  sales: MonthlySalesVM[],
  comparedSales: MonthlySalesVM[],
  metric: EvolutionMetric,
  months: Month[]
): (number | null)[] => {
  const current = metricByMonth(sales, metric)
  const compared = metricByMonth(comparedSales, metric)
  const monthlyEvolutions = monthVMsOf(months).map(
    ({ month, previousYearMonth }) =>
      calculateEvolution(
        current.get(month) ?? 0,
        compared.get(previousYearMonth) ?? 0
      )
  )
  const totalEvolution = calculateEvolution(
    sumMetric(sales, metric),
    sumMetric(comparedSales, metric)
  )
  return [...monthlyEvolutions, totalEvolution]
}

export interface TotalSalesVM
  extends Omit<
    TotalSales,
    | 'turnover'
    | 'turnoverHT'
    | 'canceledTurnover'
    | 'deliveryPrice'
    | 'averageBasketValue'
  > {
  turnover: number
  turnoverHT: number
  canceledTurnover: number
  deliveryPrice: number
  averageBasketValue: number
}

export interface RevenueByTaxRateVM {
  percentTaxRate: number
  revenueTTC: number
  kind: RevenueByTaxRateKind
}

export interface MonthlyValueVM {
  month: string
  value: number
}

export interface CartStatisticsVM {
  created: number
  guestCreated: number
  converted: number
  abandoned: number
  inProgress: number
  abandonmentRate: number
  conversionRate: number
  averageAbandonedValue: number
  monthlyAbandoned: MonthlyValueVM[]
  previousYearMonthlyAbandoned: MonthlyValueVM[]
  monthlyAbandonmentRate: MonthlyValueVM[]
  previousYearMonthlyAbandonmentRate: MonthlyValueVM[]
  monthlyAbandonedValue: MonthlyValueVM[]
  previousYearMonthlyAbandonedValue: MonthlyValueVM[]
  topAbandonedProducts: AbandonedProduct[]
}

const roundToOneDecimal = (value: number): number => Math.round(value * 10) / 10

const percentage = (part: number, total: number): number =>
  total === 0 ? 0 : roundToOneDecimal((part / total) * 100)

const abandonmentRateOf = (month: {
  abandoned: number
  converted: number
}): number => percentage(month.abandoned, month.abandoned + month.converted)

const monthlyAbandonedOf = (months: MonthlyCarts[]): MonthlyValueVM[] =>
  months.map(({ month, abandoned }) => ({ month, value: abandoned }))

const monthlyAbandonedValueOf = (months: MonthlyCarts[]): MonthlyValueVM[] =>
  months.map(({ month, abandonedValue }) => ({
    month,
    value: abandonedValue / 100
  }))

const abandonedProductVMOf = (product: AbandonedProduct): AbandonedProduct => ({
  ...product,
  priceWithTax: product.priceWithTax / 100
})

const monthlyAbandonmentRateOf = (months: MonthlyCarts[]): MonthlyValueVM[] =>
  months.map((month) => ({
    month: month.month,
    value: abandonmentRateOf(month)
  }))

export const emptyCartStatisticsVM = (): CartStatisticsVM => ({
  created: 0,
  guestCreated: 0,
  converted: 0,
  abandoned: 0,
  inProgress: 0,
  abandonmentRate: 0,
  conversionRate: 0,
  averageAbandonedValue: 0,
  monthlyAbandoned: [],
  previousYearMonthlyAbandoned: [],
  monthlyAbandonmentRate: [],
  previousYearMonthlyAbandonmentRate: [],
  monthlyAbandonedValue: [],
  previousYearMonthlyAbandonedValue: [],
  topAbandonedProducts: []
})

const cartStatisticsVMOf = ({
  totals,
  monthly,
  previousYearMonthly,
  topAbandonedProducts
}: CartStatistics): CartStatisticsVM => {
  const decided = totals.abandoned + totals.converted
  const abandonedValue = totals.abandonedValue / 100
  return {
    created: totals.created,
    guestCreated: totals.guestCreated,
    converted: totals.converted,
    abandoned: totals.abandoned,
    inProgress: totals.inProgress,
    abandonmentRate: percentage(totals.abandoned, decided),
    conversionRate: percentage(totals.converted, decided),
    averageAbandonedValue:
      totals.abandonedWithValue === 0
        ? 0
        : Math.round((abandonedValue / totals.abandonedWithValue) * 100) / 100,
    monthlyAbandoned: monthlyAbandonedOf(monthly),
    previousYearMonthlyAbandoned: monthlyAbandonedOf(previousYearMonthly),
    monthlyAbandonmentRate: monthlyAbandonmentRateOf(monthly),
    previousYearMonthlyAbandonmentRate:
      monthlyAbandonmentRateOf(previousYearMonthly),
    monthlyAbandonedValue: monthlyAbandonedValueOf(monthly),
    previousYearMonthlyAbandonedValue:
      monthlyAbandonedValueOf(previousYearMonthly),
    topAbandonedProducts: topAbandonedProducts.map(abandonedProductVMOf)
  }
}

export interface DashboardVM {
  monthlySales: MonthlySalesVM[]
  previousYearMonthlySales: MonthlySalesVM[]
  comparedMonthlySales: MonthlySalesVM[]
  totalSales: TotalSalesVM
  previousYearTotalSales: TotalSalesVM
  topProducts: TopProduct[]
  ordersByDeliveryMethod: OrderByDeliveryMethod[]
  ordersByLaboratory: OrderByLaboratory[]
  productQuantitiesByCategory: ProductByCategory[]
  soldQuantity: number
  productStockStats: ProductStockStats
  userStatistics: UserStatistics
  revenueByTaxRate: RevenueByTaxRateVM[]
  cartStatistics: CartStatisticsVM
  isTurnoverMilestoneReached: boolean
}

export const getDashboardVM = (): DashboardVM => {
  const statsStore = useStatsStore()
  const dashboard = statsStore.dashboard
  if (!dashboard) {
    return {
      monthlySales: [],
      previousYearMonthlySales: [],
      comparedMonthlySales: [],
      totalSales: {
        count: 0,
        turnover: 0,
        turnoverHT: 0,
        canceledTurnover: 0,
        deliveryPrice: 0,
        averageBasketValue: 0
      },
      previousYearTotalSales: {
        count: 0,
        turnover: 0,
        turnoverHT: 0,
        canceledTurnover: 0,
        deliveryPrice: 0,
        averageBasketValue: 0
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
      cartStatistics: emptyCartStatisticsVM(),
      isTurnoverMilestoneReached: false
    }
  }

  const mapSalesToVM = (sales: MonthlySales[]) =>
    sales.map((sale) => ({
      ...sale,
      turnover: sale.turnover / 100,
      canceledTurnover: sale.canceledTurnover / 100,
      deliveryPrice: sale.deliveryPrice / 100,
      averageBasketValue: sale.averageBasketValue / 100
    }))

  const turnoverInEuros = dashboard.totalSales.turnover / 100

  return {
    monthlySales: mapSalesToVM(dashboard.monthlySales),
    previousYearMonthlySales: mapSalesToVM(dashboard.previousYearMonthlySales),
    comparedMonthlySales: mapSalesToVM(dashboard.comparedMonthlySales),
    totalSales: {
      ...dashboard.totalSales,
      turnover: turnoverInEuros,
      turnoverHT: dashboard.totalSales.turnoverHT / 100,
      canceledTurnover: dashboard.totalSales.canceledTurnover / 100,
      deliveryPrice: dashboard.totalSales.deliveryPrice / 100,
      averageBasketValue: dashboard.totalSales.averageBasketValue / 100
    },
    previousYearTotalSales: {
      ...dashboard.previousYearTotalSales,
      turnover: dashboard.previousYearTotalSales.turnover / 100,
      turnoverHT: dashboard.previousYearTotalSales.turnoverHT / 100,
      canceledTurnover: dashboard.previousYearTotalSales.canceledTurnover / 100,
      deliveryPrice: dashboard.previousYearTotalSales.deliveryPrice / 100,
      averageBasketValue:
        dashboard.previousYearTotalSales.averageBasketValue / 100
    },
    topProducts: dashboard.topProducts,
    ordersByDeliveryMethod: dashboard.ordersByDeliveryMethod,
    ordersByLaboratory: dashboard.ordersByLaboratory,
    productQuantitiesByCategory: dashboard.productQuantitiesByCategory,
    soldQuantity: dashboard.soldQuantity,
    productStockStats: dashboard.productStockStats,
    userStatistics: dashboard.userStatistics,
    revenueByTaxRate: dashboard.revenueByTaxRate.map((entry) => ({
      percentTaxRate: entry.percentTaxRate,
      revenueTTC: entry.revenueTTC / 100,
      kind: entry.kind
    })),
    cartStatistics: cartStatisticsVMOf(dashboard.cartStatistics),
    isTurnoverMilestoneReached: isTurnoverMilestoneReachedFor(turnoverInEuros)
  }
}
