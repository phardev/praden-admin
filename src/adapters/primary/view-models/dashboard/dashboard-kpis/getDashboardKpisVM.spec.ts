import {
  emptyCartStatisticsVM,
  type TotalSalesVM
} from '@adapters/primary/view-models/dashboard/get-dashboard/getDashboardVM'
import { emptyDashboard } from '@core/entities/dashboard'
import {
  getCartKpisVM,
  getSalesKpisVM,
  getUserKpisVM,
  type SalesKpiName,
  type SalesKpiVM
} from './getDashboardKpisVM'

const totalSales: TotalSalesVM = {
  count: 200,
  turnover: 3000,
  turnoverHT: 2500,
  canceledTurnover: 110,
  deliveryPrice: 90,
  averageBasketValue: 15
}

const previousYearTotalSales: TotalSalesVM = {
  count: 100,
  turnover: 2000,
  turnoverHT: 2000,
  canceledTurnover: 100,
  deliveryPrice: 100,
  averageBasketValue: 20
}

const kpiNamed = (
  name: SalesKpiName,
  areProductFiltersApplied: boolean = false
): SalesKpiVM | undefined =>
  getSalesKpisVM(
    totalSales,
    previousYearTotalSales,
    areProductFiltersApplied
  ).find((kpi) => kpi.name === name)

describe('getDashboardKpisVM', () => {
  describe('Sales', () => {
    it('should put the turnover in the middle of the first row', () => {
      expect(
        getSalesKpisVM(totalSales, previousYearTotalSales, false).map(
          ({ name }) => name
        )
      ).toStrictEqual([
        'count',
        'turnover',
        'turnoverHT',
        'canceledTurnover',
        'deliveryPrice',
        'averageBasketValue'
      ])
    })

    it('should compare the sales count with the previous year', () => {
      expect(kpiNamed('count')).toStrictEqual({
        name: 'count',
        titleKey: 'dashboard.totalSales',
        amount: totalSales.count,
        format: 'count',
        hint: { key: 'dashboard.orders', values: {} },
        previousValue: '100',
        evolution: {
          label: '+100,0\u00a0%',
          isIncrease: true,
          tone: 'positive'
        }
      })
    })

    it('should show a growing canceled turnover as unfavorable', () => {
      expect(kpiNamed('canceledTurnover')?.evolution).toStrictEqual({
        label: '+10,0\u00a0%',
        isIncrease: true,
        tone: 'negative'
      })
    })

    it('should show a decreasing average basket as unfavorable', () => {
      expect(kpiNamed('averageBasketValue')?.evolution).toStrictEqual({
        label: '-25,0\u00a0%',
        isIncrease: false,
        tone: 'negative'
      })
    })

    it.each<SalesKpiName>(['deliveryPrice', 'averageBasketValue'])(
      'should have no %s amount when product filters are applied',
      (name) => {
        expect(kpiNamed(name, true)?.amount).toBe(null)
      }
    )

    it('should explain why a kpi has no amount instead of comparing it', () => {
      expect(kpiNamed('deliveryPrice', true)).toStrictEqual({
        name: 'deliveryPrice',
        titleKey: 'dashboard.deliveryPrice',
        amount: null,
        format: 'currency',
        hint: { key: 'dashboard.unavailable.wholeOrder', values: {} }
      })
    })
  })

  describe('Sales without orders', () => {
    const withoutSales: TotalSalesVM = {
      count: 0,
      turnover: 0,
      turnoverHT: 0,
      canceledTurnover: 0,
      deliveryPrice: 0,
      averageBasketValue: 0
    }

    it('should have no average basket nor evolution without orders', () => {
      const averageBasket = getSalesKpisVM(
        withoutSales,
        previousYearTotalSales,
        false
      ).find(({ name }) => name === 'averageBasketValue')
      expect(averageBasket).toStrictEqual({
        name: 'averageBasketValue',
        titleKey: 'dashboard.averageBasket',
        amount: null,
        format: 'currency',
        hint: { key: 'dashboard.perOrder', values: {} },
        previousValue: '20,00\u00a0€',
        evolution: null
      })
    })

    it('should have no evolution when the previous year had no sales', () => {
      expect(
        getSalesKpisVM(totalSales, withoutSales, false).map(
          ({ evolution }) => evolution
        )
      ).toStrictEqual([null, null, null, null, null, null])
    })
  })

  it('should list the user kpis', () => {
    const userStatistics = {
      ...emptyDashboard().userStatistics,
      totalCustomers: 63793,
      customersWithOrders: 19705,
      newsletterSubscribers: 45800
    }
    expect(getUserKpisVM(userStatistics)).toStrictEqual([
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
    ])
  })

  it('should list the cart kpis', () => {
    const cartStatistics = {
      ...emptyCartStatisticsVM(),
      created: 90,
      guestCreated: 35,
      converted: 55,
      abandoned: 30,
      inProgress: 5,
      abandonmentRate: 35.3,
      conversionRate: 64.7,
      averageAbandonedValue: 30
    }
    expect(getCartKpisVM(cartStatistics)).toStrictEqual([
      {
        titleKey: 'dashboard.cartStatistics.created',
        amount: cartStatistics.created,
        format: 'count',
        hint: {
          key: 'dashboard.cartStatistics.guestShare',
          values: { count: '35' }
        }
      },
      {
        titleKey: 'dashboard.cartStatistics.abandonmentRate',
        amount: cartStatistics.abandonmentRate,
        format: 'percentage',
        hint: {
          key: 'dashboard.cartStatistics.breakdown',
          values: { abandoned: '30', converted: '55', inProgress: '5' }
        }
      },
      {
        titleKey: 'dashboard.cartStatistics.conversionRate',
        amount: cartStatistics.conversionRate,
        format: 'percentage',
        hint: { key: 'dashboard.cartStatistics.conversionHint', values: {} }
      },
      {
        titleKey: 'dashboard.cartStatistics.averageAbandoned',
        amount: cartStatistics.averageAbandonedValue,
        format: 'currency',
        hint: {
          key: 'dashboard.cartStatistics.averageAbandonedHint',
          values: {}
        }
      }
    ])
  })
})
