import { axiosWithBearer } from '@adapters/primary/nuxt/utils/axios'
import {
  CreatePromotionCodeDTO,
  PromotionCode
} from '@core/entities/promotionCode'
import { PromotionCodeStats } from '@core/entities/promotionCodeStats'
import { PromotionCodeGateway } from '@core/gateways/promotionCodeGateway'
import { UUID } from '@core/types/types'
import { EditPromotionCodeDTO } from '@core/usecases/promotion-codes/promotion-code-edition/editPromotionCode'
import { RealGateway } from '../order-gateways/RealOrderGateway'

export class RealPromotionCodeGateway
  extends RealGateway
  implements PromotionCodeGateway
{
  constructor(url: string) {
    super(url)
  }

  async list(): Promise<Array<PromotionCode>> {
    const res = await axiosWithBearer.get(`${this.baseUrl}/promotion-codes`)
    return Promise.resolve(res.data)
  }

  async getByUuid(uuid: UUID): Promise<PromotionCode> {
    const res = await axiosWithBearer.get(
      `${this.baseUrl}/promotion-codes/${uuid}`
    )
    return Promise.resolve(res.data)
  }

  async getStats(uuid: UUID): Promise<PromotionCodeStats> {
    const res = await axiosWithBearer.get(
      `${this.baseUrl}/promotion-codes/${uuid}/stats`
    )
    return Promise.resolve({
      usageCount: res.data.totalUsage,
      totalSales: res.data.totalSales,
      totalDiscountGiven: res.data.totalReduction,
      emailUsages: res.data.userEmails.map(
        (user: { email: string; usageCount: number }) => ({
          email: user.email,
          usageCount: user.usageCount
        })
      )
    })
  }

  async create(dto: CreatePromotionCodeDTO): Promise<PromotionCode> {
    const res = await axiosWithBearer.post(
      `${this.baseUrl}/promotion-codes`,
      this.createBody(dto),
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )
    return Promise.resolve(res.data)
  }

  async edit(uuid: UUID, dto: EditPromotionCodeDTO): Promise<PromotionCode> {
    const res = await axiosWithBearer.patch(
      `${this.baseUrl}/promotion-codes/${uuid}`,
      this.createBody(dto),
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )
    return Promise.resolve(res.data)
  }

  private createBody(
    dto: CreatePromotionCodeDTO | EditPromotionCodeDTO
  ): object {
    return {
      ...dto,
      conditions: {
        ...dto.conditions,
        productUuids: dto.conditions?.products
          ? dto.conditions.products.map((p) => p.uuid)
          : undefined
      }
    }
  }
}
