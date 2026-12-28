import {
  type EvolutionVM,
  evolutionVMOf
} from '@adapters/primary/view-models/dashboard/dashboard-formats/dashboardFormats'
import {
  computeMonthlyEvolutions,
  type EvolutionMetric,
  type MonthlySalesVM
} from '@adapters/primary/view-models/dashboard/get-dashboard/getDashboardVM'
import { MONTH_LABELS } from '@adapters/primary/view-models/dashboard/monthly-chart/getMonthlyChartVM'

export interface EvolutionColumnVM {
  month: string | null
  turnover: EvolutionVM | null
  orders: EvolutionVM | null
}

export const getEvolutionVM = (
  currentYearSales: MonthlySalesVM[],
  previousYearSales: MonthlySalesVM[]
): EvolutionColumnVM[] => {
  const evolutionsOf = (metric: EvolutionMetric) =>
    computeMonthlyEvolutions(currentYearSales, previousYearSales, metric).map(
      (evolution) =>
        evolution === null
          ? null
          : evolutionVMOf(evolution, { fractionDigits: 0 })
    )
  const turnovers = evolutionsOf('turnover')
  const orders = evolutionsOf('count')
  return [...MONTH_LABELS, null].map((month, index) => ({
    month,
    turnover: turnovers[index],
    orders: orders[index]
  }))
}
