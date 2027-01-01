import {
  type EvolutionVM,
  evolutionVMOf
} from '@adapters/primary/view-models/dashboard/dashboard-formats/dashboardFormats'
import {
  type Month,
  monthVMsOf
} from '@adapters/primary/view-models/dashboard/dashboard-period/dashboardMonths'
import {
  computeMonthlyEvolutions,
  type EvolutionMetric,
  type MonthlySalesVM
} from '@adapters/primary/view-models/dashboard/get-dashboard/getDashboardVM'

export interface EvolutionColumnVM {
  month: string | null
  turnover: EvolutionVM | null
  orders: EvolutionVM | null
}

export const getEvolutionVM = (
  sales: MonthlySalesVM[],
  comparedSales: MonthlySalesVM[],
  months: Month[]
): EvolutionColumnVM[] => {
  const evolutionsOf = (metric: EvolutionMetric) =>
    computeMonthlyEvolutions(sales, comparedSales, metric, months).map(
      (evolution) =>
        evolution === null
          ? null
          : evolutionVMOf(evolution, { fractionDigits: 0 })
    )
  const turnovers = evolutionsOf('turnover')
  const orders = evolutionsOf('count')
  const labels = monthVMsOf(months).map(({ label }) => label)
  return [...labels, null].map((month, index) => ({
    month,
    turnover: turnovers[index],
    orders: orders[index]
  }))
}
