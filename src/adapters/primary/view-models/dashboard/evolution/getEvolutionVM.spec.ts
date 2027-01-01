import { monthsOfYear } from '@adapters/primary/view-models/dashboard/dashboard-period/dashboardMonths'
import type { MonthlySalesVM } from '@adapters/primary/view-models/dashboard/get-dashboard/getDashboardVM'
import { getEvolutionVM } from './getEvolutionVM'

const salesOf = (
  month: string,
  count: number,
  turnover: number
): MonthlySalesVM => ({
  month,
  count,
  turnover,
  canceledTurnover: 0,
  deliveryPrice: 0,
  averageBasketValue: 0
})

const evolutions = getEvolutionVM(
  [salesOf('2026-01', 150, 900)],
  [salesOf('2025-01', 100, 1000)],
  monthsOfYear(2026)
)

describe('getEvolutionVM', () => {
  it('should have twelve months and a total', () => {
    expect(evolutions.length).toBe(13)
  })

  it('should compare the turnover and the orders of a month', () => {
    expect(evolutions[0]).toStrictEqual({
      month: 'Jan',
      turnover: { label: '-10\u00a0%', isIncrease: false, tone: 'negative' },
      orders: { label: '+50\u00a0%', isIncrease: true, tone: 'positive' }
    })
  })

  it('should not compare a month without compared sales', () => {
    expect(evolutions[1]).toStrictEqual({
      month: 'Fév',
      turnover: null,
      orders: null
    })
  })

  it('should end with the total', () => {
    expect(evolutions[12]).toStrictEqual({
      month: null,
      turnover: { label: '-10\u00a0%', isIncrease: false, tone: 'negative' },
      orders: { label: '+50\u00a0%', isIncrease: true, tone: 'positive' }
    })
  })
})
