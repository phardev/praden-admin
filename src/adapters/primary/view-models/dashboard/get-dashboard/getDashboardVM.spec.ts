import { monthsOfYear } from '@adapters/primary/view-models/dashboard/dashboard-period/dashboardMonths'
import {
  type CartStatistics,
  type Dashboard,
  emptyCartStatistics,
  emptyDashboard
} from '@core/entities/dashboard'
import { useStatsStore } from '@store/statsStore'
import { createPinia, setActivePinia } from 'pinia'
import {
  calculateEvolution,
  computeMonthlyEvolutions,
  DashboardVM,
  emptyCartStatisticsVM,
  getDashboardVM,
  type MonthlySalesVM,
  TURNOVER_MILESTONE_IN_EUROS
} from './getDashboardVM'

describe('getDashboardVM', () => {
  let res: DashboardVM
  let statsStore: any

  beforeEach(() => {
    setActivePinia(createPinia())
    statsStore = useStatsStore()
  })

  it('should convert prices from cents to euros', () => {
    const comparedJanuary = {
      month: '2025-01',
      count: 90,
      turnover: 750000,
      canceledTurnover: 12000,
      averageBasketValue: 8333,
      deliveryPrice: 6000
    }
    const mockDashboard: Dashboard = {
      ...emptyDashboard(),
      comparedMonthlySales: [comparedJanuary],
      monthlySales: [
        {
          month: '2026-01',
          count: 160,
          turnover: 1350000,
          canceledTurnover: 22000,
          averageBasketValue: 8438,
          deliveryPrice: 11000
        },
        {
          month: '2026-02',
          count: 210,
          turnover: 1900000,
          canceledTurnover: 27000,
          averageBasketValue: 9048,
          deliveryPrice: 16000
        }
      ],
      previousYearMonthlySales: [
        {
          month: '2025-01',
          count: 150,
          turnover: 1250000,
          canceledTurnover: 20000,
          averageBasketValue: 8333,
          deliveryPrice: 10000
        },
        {
          month: '2025-02',
          count: 200,
          turnover: 1800000,
          canceledTurnover: 25000,
          averageBasketValue: 9000,
          deliveryPrice: 15000
        }
      ],
      totalSales: {
        count: 370,
        turnover: 3250000,
        turnoverHT: 2800000,
        canceledTurnover: 49000,
        averageBasketValue: 8784,
        deliveryPrice: 27000
      },
      previousYearTotalSales: {
        count: 350,
        turnover: 3050000,
        turnoverHT: 2600000,
        canceledTurnover: 45000,
        averageBasketValue: 8714,
        deliveryPrice: 25000
      },
      topProducts: [
        {
          productUuid: '123',
          name: 'Product A',
          ean13: '3401598753214',
          count: 50,
          categories: [
            {
              uuid: '67362b96-80f7-452b-9ef0-7b85b90d7608',
              name: 'Product A Category'
            }
          ],
          laboratory: {
            uuid: '67362b96-80f7-452b-9ef0-7b85b90d7608',
            name: 'Product A Laboratory'
          }
        }
      ],
      ordersByDeliveryMethod: [
        {
          deliveryMethodUuid: '505209a2-7acb-4891-b933-e084d786d7ea',
          deliveryMethodName: 'Livraison en point relais Colissimo',
          count: 1154
        }
      ],
      ordersByLaboratory: [
        {
          laboratoryUuid: '67362b96-80f7-452b-9ef0-7b85b90d7608',
          laboratoryName: 'Laboratory A',
          count: 1154
        }
      ],
      productQuantitiesByCategory: [
        {
          uuid: '67362b96-80f7-452b-9ef0-7b85b90d7608',
          name: 'Category A',
          count: 1154,
          parentUuid: null
        }
      ],
      soldQuantity: 1154,
      productStockStats: {
        inStockCount: 750,
        outOfStockCount: 250
      },
      userStatistics: {
        totalCustomers: 1250,
        customersWithOrders: 820,
        newsletterSubscribers: 680,
        monthlyNewsletterSubscriptions: [
          { month: '2026-01', count: 78 },
          { month: '2026-02', count: 86 }
        ],
        newsletterAdoptionRate: {
          subscribers: 680,
          nonSubscribers: 570
        }
      },
      revenueByTaxRate: [
        { percentTaxRate: 2.1, revenueTTC: 500000, kind: 'PRODUCT' },
        { percentTaxRate: 20, revenueTTC: 1200000, kind: 'PRODUCT' },
        { percentTaxRate: 20, revenueTTC: 80000, kind: 'DELIVERY' }
      ],
      cartStatistics: emptyCartStatistics()
    }

    statsStore.dashboard = mockDashboard

    const mapSalesToExpected = (sales: typeof mockDashboard.monthlySales) =>
      sales.map((sale) => ({
        ...sale,
        turnover: sale.turnover / 100,
        canceledTurnover: sale.canceledTurnover / 100,
        averageBasketValue: sale.averageBasketValue / 100,
        deliveryPrice: sale.deliveryPrice / 100
      }))

    res = getDashboardVM()
    expect(res).toStrictEqual({
      monthlySales: mapSalesToExpected(mockDashboard.monthlySales),
      previousYearMonthlySales: mapSalesToExpected(
        mockDashboard.previousYearMonthlySales
      ),
      comparedMonthlySales: mapSalesToExpected(
        mockDashboard.comparedMonthlySales
      ),
      totalSales: {
        count: mockDashboard.totalSales.count,
        turnover: mockDashboard.totalSales.turnover / 100,
        turnoverHT: mockDashboard.totalSales.turnoverHT / 100,
        canceledTurnover: mockDashboard.totalSales.canceledTurnover / 100,
        averageBasketValue: mockDashboard.totalSales.averageBasketValue / 100,
        deliveryPrice: mockDashboard.totalSales.deliveryPrice / 100
      },
      previousYearTotalSales: {
        count: mockDashboard.previousYearTotalSales.count,
        turnover: mockDashboard.previousYearTotalSales.turnover / 100,
        turnoverHT: mockDashboard.previousYearTotalSales.turnoverHT / 100,
        canceledTurnover:
          mockDashboard.previousYearTotalSales.canceledTurnover / 100,
        averageBasketValue:
          mockDashboard.previousYearTotalSales.averageBasketValue / 100,
        deliveryPrice: mockDashboard.previousYearTotalSales.deliveryPrice / 100
      },
      topProducts: mockDashboard.topProducts,
      ordersByDeliveryMethod: mockDashboard.ordersByDeliveryMethod,
      ordersByLaboratory: mockDashboard.ordersByLaboratory,
      productQuantitiesByCategory: mockDashboard.productQuantitiesByCategory,
      soldQuantity: mockDashboard.soldQuantity,
      productStockStats: mockDashboard.productStockStats,
      userStatistics: mockDashboard.userStatistics,
      revenueByTaxRate: mockDashboard.revenueByTaxRate.map((entry) => ({
        percentTaxRate: entry.percentTaxRate,
        revenueTTC: entry.revenueTTC / 100,
        kind: entry.kind
      })),
      cartStatistics: emptyCartStatisticsVM(),
      isTurnoverMilestoneReached: false
    })
  })

  it('should derive the cart rates and amounts in euros from the cart statistics', () => {
    const cartStatistics: CartStatistics = {
      totals: {
        created: 90,
        guestCreated: 35,
        converted: 55,
        abandoned: 30,
        abandonedWithValue: 25,
        inProgress: 5,
        abandonedValue: 90000
      },
      monthly: [
        {
          month: '2026-01',
          created: 40,
          guestCreated: 15,
          converted: 25,
          abandoned: 12,
          abandonedWithValue: 12,
          inProgress: 3,
          abandonedValue: 36000
        },
        {
          month: '2026-02',
          created: 50,
          guestCreated: 20,
          converted: 30,
          abandoned: 18,
          abandonedWithValue: 18,
          inProgress: 2,
          abandonedValue: 54000
        }
      ],
      previousYearMonthly: [
        {
          month: '2025-01',
          created: 30,
          guestCreated: 10,
          converted: 20,
          abandoned: 10,
          abandonedWithValue: 10,
          inProgress: 0,
          abandonedValue: 27000
        }
      ],
      topAbandonedProducts: [
        {
          productUuid: '123',
          name: 'Product A',
          ean13: '3401598753214',
          priceWithTax: 1290,
          count: 7
        }
      ]
    }
    statsStore.dashboard = { ...emptyDashboard(), cartStatistics }

    expect(getDashboardVM().cartStatistics).toStrictEqual({
      created: 90,
      guestCreated: 35,
      converted: 55,
      abandoned: 30,
      inProgress: 5,
      abandonmentRate: 35.3,
      conversionRate: 64.7,
      averageAbandonedValue: 36,
      monthlyAbandoned: [
        { month: '2026-01', value: 12 },
        { month: '2026-02', value: 18 }
      ],
      previousYearMonthlyAbandoned: [{ month: '2025-01', value: 10 }],
      monthlyAbandonmentRate: [
        { month: '2026-01', value: 32.4 },
        { month: '2026-02', value: 37.5 }
      ],
      previousYearMonthlyAbandonmentRate: [{ month: '2025-01', value: 33.3 }],
      monthlyAbandonedValue: [
        { month: '2026-01', value: 360 },
        { month: '2026-02', value: 540 }
      ],
      previousYearMonthlyAbandonedValue: [{ month: '2025-01', value: 270 }],
      topAbandonedProducts: [
        {
          productUuid: '123',
          name: 'Product A',
          ean13: '3401598753214',
          priceWithTax: 12.9,
          count: 7
        }
      ]
    })
  })

  it('should handle empty data', () => {
    res = getDashboardVM()

    expect(res).toStrictEqual({
      monthlySales: [],
      previousYearMonthlySales: [],
      comparedMonthlySales: [],
      totalSales: {
        count: 0,
        turnover: 0,
        turnoverHT: 0,
        canceledTurnover: 0,
        averageBasketValue: 0,
        deliveryPrice: 0
      },
      previousYearTotalSales: {
        count: 0,
        turnover: 0,
        turnoverHT: 0,
        canceledTurnover: 0,
        averageBasketValue: 0,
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
      cartStatistics: emptyCartStatisticsVM(),
      isTurnoverMilestoneReached: false
    })
  })
})

describe('turnover milestone', () => {
  const milestoneInCents = TURNOVER_MILESTONE_IN_EUROS * 100

  const givenTotalTurnoverInCents = (turnover: number) => {
    const dashboard = emptyDashboard()
    useStatsStore().dashboard = {
      ...dashboard,
      totalSales: { ...dashboard.totalSales, turnover }
    }
  }

  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should not be reached below the milestone', () => {
    givenTotalTurnoverInCents(milestoneInCents - 1)

    expect(getDashboardVM().isTurnoverMilestoneReached).toBe(false)
  })

  it('should be reached exactly at the milestone', () => {
    givenTotalTurnoverInCents(milestoneInCents)

    expect(getDashboardVM().isTurnoverMilestoneReached).toBe(true)
  })

  it('should be reached above the milestone', () => {
    givenTotalTurnoverInCents(milestoneInCents + 1)

    expect(getDashboardVM().isTurnoverMilestoneReached).toBe(true)
  })
})

describe('calculateEvolution', () => {
  it('should calculate negative evolution when current year is lower than previous year', () => {
    const result = calculateEvolution(500, 1000)

    expect(result).toBe(-50)
  })

  it('should calculate positive evolution when current year is higher than previous year', () => {
    const result = calculateEvolution(1200, 1000)

    expect(result).toBe(20)
  })

  it('should have no evolution without anything to compare with', () => {
    expect(calculateEvolution(1200, 0)).toBe(null)
  })
})

describe('computeMonthlyEvolutions', () => {
  const monthlySales = (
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

  const currentYear = [
    monthlySales('2026-01', 150, 1100),
    monthlySales('2026-02', 50, 400)
  ]
  const compared = [
    monthlySales('2025-01', 100, 1000),
    monthlySales('2025-02', 100, 500),
    monthlySales('2025-03', 50, 500)
  ]
  const monthsNotCompared = Array(9).fill(null)

  it('should compute order count evolution per month and for the whole period', () => {
    expect(
      computeMonthlyEvolutions(
        currentYear,
        compared,
        'count',
        monthsOfYear(2026)
      )
    ).toStrictEqual([50, -50, -100, ...monthsNotCompared, -20])
  })

  it('should compute turnover evolution per month and for the whole period', () => {
    expect(
      computeMonthlyEvolutions(
        currentYear,
        compared,
        'turnover',
        monthsOfYear(2026)
      )
    ).toStrictEqual([10, -20, -100, ...monthsNotCompared, -25])
  })

  it('should compare each month with the year before over several years', () => {
    expect(
      computeMonthlyEvolutions(
        [monthlySales('2025-12', 60, 0), monthlySales('2026-01', 30, 0)],
        [monthlySales('2024-12', 40, 0), monthlySales('2025-01', 60, 0)],
        'count',
        ['2025-12', '2026-01']
      )
    ).toStrictEqual([50, -50, -10])
  })
})
