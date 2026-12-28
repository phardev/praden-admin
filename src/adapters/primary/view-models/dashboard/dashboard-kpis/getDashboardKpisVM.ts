import {
  type DashboardFormat,
  type EvolutionVM,
  evolutionVMOf,
  formatDashboardValue
} from '@adapters/primary/view-models/dashboard/dashboard-formats/dashboardFormats'
import {
  type CartStatisticsVM,
  calculateEvolution,
  type TotalSalesVM
} from '@adapters/primary/view-models/dashboard/get-dashboard/getDashboardVM'
import type { UserStatistics } from '@core/entities/dashboard'

export interface KpiHintVM {
  key: string
  values: Record<string, string>
}

export interface KpiVM {
  titleKey: string
  amount: number | null
  format: DashboardFormat
  hint?: KpiHintVM
  previousValue?: string
  evolution?: EvolutionVM
}

export type SalesKpiName = keyof TotalSalesVM

interface SalesKpiDefinition {
  name: SalesKpiName
  titleKey: string
  hintKey: string
  format: DashboardFormat
  isApplicableWithProductFilters: boolean
  isIncreaseFavorable: boolean
}

export type SalesKpiVM = KpiVM & { name: SalesKpiName }

const SALES_KPIS: SalesKpiDefinition[] = [
  {
    name: 'count',
    titleKey: 'dashboard.totalSales',
    hintKey: 'dashboard.orders',
    format: 'count',
    isApplicableWithProductFilters: true,
    isIncreaseFavorable: true
  },
  {
    name: 'turnover',
    titleKey: 'dashboard.totalTurnover',
    hintKey: 'dashboard.revenue',
    format: 'currency',
    isApplicableWithProductFilters: true,
    isIncreaseFavorable: true
  },
  {
    name: 'turnoverHT',
    titleKey: 'dashboard.totalTurnoverHT',
    hintKey: 'dashboard.revenueHT',
    format: 'currency',
    isApplicableWithProductFilters: true,
    isIncreaseFavorable: true
  },
  {
    name: 'canceledTurnover',
    titleKey: 'dashboard.canceledTurnover',
    hintKey: 'dashboard.canceledRevenue',
    format: 'currency',
    isApplicableWithProductFilters: true,
    isIncreaseFavorable: false
  },
  {
    name: 'deliveryPrice',
    titleKey: 'dashboard.deliveryPrice',
    hintKey: 'dashboard.deliveryRevenue',
    format: 'currency',
    isApplicableWithProductFilters: false,
    isIncreaseFavorable: true
  },
  {
    name: 'averageBasketValue',
    titleKey: 'dashboard.averageBasket',
    hintKey: 'dashboard.perOrder',
    format: 'currency',
    isApplicableWithProductFilters: false,
    isIncreaseFavorable: true
  }
]

const hintOf = (
  key: string,
  values: Record<string, string> = {}
): KpiHintVM => ({ key, values })

export const getSalesKpisVM = (
  totalSales: TotalSalesVM,
  previousYearTotalSales: TotalSalesVM,
  areProductFiltersApplied: boolean
): SalesKpiVM[] =>
  SALES_KPIS.map((definition) => {
    const { name, titleKey, hintKey, format } = definition
    const kpi = { name, titleKey, format, hint: hintOf(hintKey) }
    if (areProductFiltersApplied && !definition.isApplicableWithProductFilters)
      return { ...kpi, amount: null }
    const amount = totalSales[name]
    const previousAmount = previousYearTotalSales[name]
    return {
      ...kpi,
      amount,
      previousValue: formatDashboardValue(previousAmount, format),
      evolution: evolutionVMOf(calculateEvolution(amount, previousAmount), {
        isIncreaseFavorable: definition.isIncreaseFavorable
      })
    }
  })

export const getUserKpisVM = (userStatistics: UserStatistics): KpiVM[] => [
  {
    titleKey: 'dashboard.userStatistics.totalCustomers',
    amount: userStatistics.totalCustomers,
    format: 'count'
  },
  {
    titleKey: 'dashboard.userStatistics.customersWithOrders',
    amount: userStatistics.customersWithOrders,
    format: 'count'
  },
  {
    titleKey: 'dashboard.userStatistics.newsletterSubscribers',
    amount: userStatistics.newsletterSubscribers,
    format: 'count'
  }
]

export const getCartKpisVM = (cartStatistics: CartStatisticsVM): KpiVM[] => {
  const countOf = (value: number) => formatDashboardValue(value, 'count')
  return [
    {
      titleKey: 'dashboard.cartStatistics.created',
      amount: cartStatistics.created,
      format: 'count',
      hint: hintOf('dashboard.cartStatistics.guestShare', {
        count: countOf(cartStatistics.guestCreated)
      })
    },
    {
      titleKey: 'dashboard.cartStatistics.abandonmentRate',
      amount: cartStatistics.abandonmentRate,
      format: 'percentage',
      hint: hintOf('dashboard.cartStatistics.breakdown', {
        abandoned: countOf(cartStatistics.abandoned),
        converted: countOf(cartStatistics.converted),
        inProgress: countOf(cartStatistics.inProgress)
      })
    },
    {
      titleKey: 'dashboard.cartStatistics.conversionRate',
      amount: cartStatistics.conversionRate,
      format: 'percentage',
      hint: hintOf('dashboard.cartStatistics.conversionHint')
    },
    {
      titleKey: 'dashboard.cartStatistics.averageAbandoned',
      amount: cartStatistics.averageAbandonedValue,
      format: 'currency',
      hint: hintOf('dashboard.cartStatistics.averageAbandonedHint')
    }
  ]
}
