import { axiosWithBearer } from '@adapters/primary/nuxt/utils/axios'
import { RealGateway } from '@adapters/secondary/order-gateways/RealOrderGateway'
import type { Dashboard, ProductByCategory } from '@core/entities/dashboard'
import type {
  CategoryQuantitiesParams,
  DashboardGateway,
  DashboardParams
} from '@core/gateways/dashboardGateway'

export class RealDashboardGateway
  extends RealGateway
  implements DashboardGateway
{
  constructor(baseUrl: string) {
    super(baseUrl)
  }

  async getDashboardData(params: DashboardParams): Promise<Dashboard> {
    return this.fetchWithParams<Dashboard>('/dashboard', params)
  }

  async getCategoryQuantities(
    params: CategoryQuantitiesParams
  ): Promise<ProductByCategory[]> {
    return this.fetchWithParams<ProductByCategory[]>(
      '/dashboard/category-quantities',
      params
    )
  }

  private async fetchWithParams<T>(
    path: string,
    params: DashboardParams
  ): Promise<T> {
    const queryParams = new URLSearchParams()

    if (params.productLimit) {
      queryParams.append('productLimit', params.productLimit.toString())
    }
    if (params.startDate) {
      queryParams.append('startDate', params.startDate.toISOString())
    }
    if (params.endDate) {
      queryParams.append('endDate', params.endDate.toISOString())
    }
    if (params.laboratoryUuid) {
      queryParams.append('laboratoryUuid', params.laboratoryUuid)
    }

    if (params.categoryUuid) {
      queryParams.append('categoryUuid', params.categoryUuid)
    }

    if (params.promotionOnly) {
      queryParams.append('promotionOnly', params.promotionOnly.toString())
    }

    if (params.timezone) {
      queryParams.append('timezone', params.timezone)
    }

    const url = `${this.baseUrl}${path}${
      queryParams.toString() ? '?' + queryParams.toString() : ''
    }`

    try {
      const response = await axiosWithBearer.get<T>(url)
      return response.data
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      throw error
    }
  }
}
