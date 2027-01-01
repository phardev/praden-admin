import { RealDashboardGateway } from '@adapters/secondary/dashboard-gateways/realDashboardGateway'
import { emptyDashboard } from '@core/entities/dashboard'
import { DashboardGateway } from '@core/gateways/dashboardGateway'
import { InMemoryDashboardGateway } from '@core/usecases/dashboard/get-dashboard/inMemoryDashboardGateway'
import { isLocalEnv } from '@utils/env'

const gateway = new InMemoryDashboardGateway()
gateway.feedWith({
  ...emptyDashboard(),
  monthlySales: [
    {
      month: '2026-01',
      count: 220,
      turnover: 1100000,
      averageBasketValue: 5000,
      canceledTurnover: 0,
      deliveryPrice: 0
    },
    {
      month: '2026-02',
      count: 330,
      turnover: 1650000,
      averageBasketValue: 5000,
      canceledTurnover: 0,
      deliveryPrice: 0
    }
  ],
  previousYearMonthlySales: [
    {
      month: '2025-01',
      count: 200,
      turnover: 1000000,
      averageBasketValue: 5000,
      canceledTurnover: 0,
      deliveryPrice: 0
    },
    {
      month: '2025-02',
      count: 300,
      turnover: 1500000,
      averageBasketValue: 5000,
      canceledTurnover: 0,
      deliveryPrice: 0
    },
    {
      month: '2025-03',
      count: 500,
      turnover: 2000000,
      averageBasketValue: 4000,
      canceledTurnover: 0,
      deliveryPrice: 0
    }
  ],
  totalSales: {
    count: 550,
    turnover: 2750000,
    turnoverHT: 2400000,
    averageBasketValue: 5000,
    canceledTurnover: 0,
    deliveryPrice: 0
  },
  previousYearTotalSales: {
    count: 1000,
    turnover: 4500000,
    turnoverHT: 3900000,
    averageBasketValue: 4500,
    canceledTurnover: 0,
    deliveryPrice: 0
  },
  topProducts: [
    {
      productUuid: '67362b96-80f7-452b-9ef0-7b85b90d7608',
      name: 'Modilac Expert Riz 3 Lait dès 12 mois 800 g',
      ean13: '3401598753214',
      count: 52,
      categories: [
        {
          uuid: '67362b96-80f7-452b-9ef0-7b85b90d7608',
          name: 'Modilac'
        }
      ],
      laboratory: {
        uuid: '67362b96-80f7-452b-9ef0-7b85b90d7608',
        name: 'Modilac'
      }
    },
    {
      productUuid: '88362b96-80f7-452b-9ef0-7b85b90d7609',
      name: 'Product 2',
      ean13: '3401598753215',
      count: 45,
      categories: [
        {
          uuid: '67362b96-80f7-452b-9ef0-7b85b90d7608',
          name: 'Product 2 Category'
        }
      ],
      laboratory: {
        uuid: '67362b96-80f7-452b-9ef0-7b85b90d7608',
        name: 'Product 2 Laboratory'
      }
    },
    {
      productUuid: '99362b96-80f7-452b-9ef0-7b85b90d7610',
      name: 'Product 3',
      ean13: '3401598753216',
      count: 38,
      categories: [
        {
          uuid: '67362b96-80f7-452b-9ef0-7b85b90d7608',
          name: 'Product 3 Category'
        },
        {
          uuid: '67362b96-80f7-452b-9ef0-7b85b90d7602',
          name: 'Product 3 Category-2'
        }
      ],
      laboratory: {
        uuid: '67362b96-80f7-452b-9ef0-7b85b90d7608',
        name: 'Product 3 Laboratory'
      }
    }
  ],
  ordersByDeliveryMethod: [
    {
      deliveryMethodUuid: '11111111-1111-1111-1111-111111111111',
      deliveryMethodName: 'Standard',
      count: 500
    },
    {
      deliveryMethodUuid: '22222222-2222-2222-2222-222222222222',
      deliveryMethodName: 'Express',
      count: 300
    }
  ],
  ordersByLaboratory: [
    {
      laboratoryUuid: '67362b96-80f7-452b-9ef0-7b85b90d7608',
      laboratoryName: 'Modilac',
      count: 200
    }
  ],
  productQuantitiesByCategory: [
    {
      uuid: '67362b96-80f7-452b-9ef0-7b85b90d7608',
      name: 'Category 1',
      count: 100
    }
  ],
  soldQuantity: 200,
  productStockStats: {
    inStockCount: 450,
    outOfStockCount: 50
  },
  userStatistics: {
    totalCustomers: 1250,
    customersWithOrders: 820,
    newsletterSubscribers: 680,
    monthlyNewsletterSubscriptions: [
      { month: '2025-03', count: 45 },
      { month: '2025-04', count: 52 },
      { month: '2025-05', count: 38 },
      { month: '2025-06', count: 61 },
      { month: '2025-07', count: 55 },
      { month: '2025-08', count: 48 },
      { month: '2025-09', count: 72 },
      { month: '2025-10', count: 68 },
      { month: '2025-11', count: 85 },
      { month: '2025-12', count: 92 },
      { month: '2026-01', count: 78 },
      { month: '2026-02', count: 86 }
    ],
    newsletterAdoptionRate: {
      subscribers: 680,
      nonSubscribers: 570
    }
  },
  revenueByTaxRate: [
    { percentTaxRate: 2.1, revenueTTC: 450000, kind: 'PRODUCT' },
    { percentTaxRate: 5.5, revenueTTC: 950000, kind: 'PRODUCT' },
    { percentTaxRate: 10, revenueTTC: 650000, kind: 'PRODUCT' },
    { percentTaxRate: 20, revenueTTC: 700000, kind: 'PRODUCT' },
    { percentTaxRate: 20, revenueTTC: 120000, kind: 'DELIVERY' }
  ],
  cartStatistics: {
    totals: {
      created: 90,
      guestCreated: 35,
      converted: 55,
      abandoned: 30,
      abandonedWithValue: 30,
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
    topAbandonedProducts: []
  }
})

export const useDashboardGateway = (): DashboardGateway => {
  if (isLocalEnv()) {
    return gateway
  }
  const { BACKEND_URL } = useRuntimeConfig().public
  return new RealDashboardGateway(BACKEND_URL)
}
