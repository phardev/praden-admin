import type { Dashboard, ProductByCategory } from '@core/entities/dashboard'

export interface DashboardParams {
  productLimit?: number
  startDate?: Date
  endDate?: Date
  laboratoryUuid?: string
  categoryUuid?: string
  promotionOnly?: boolean
  timezone?: string
}

export type CategoryQuantitiesParams = Omit<DashboardParams, 'productLimit'>

export interface DashboardGateway {
  getDashboardData(params: DashboardParams): Promise<Dashboard>
  getCategoryQuantities(
    params: CategoryQuantitiesParams
  ): Promise<ProductByCategory[]>
}
