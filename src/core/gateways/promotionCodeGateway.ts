import {
  CreatePromotionCodeDTO,
  PromotionCode
} from '@core/entities/promotionCode'
import { PromotionCodeStats } from '@core/entities/promotionCodeStats'
import { UUID } from '@core/types/types'
import { EditPromotionCodeDTO } from '../usecases/promotion-codes/promotion-code-edition/editPromotionCode'

export interface PromotionCodeGateway {
  list(): Promise<Array<PromotionCode>>
  getByUuid(uuid: UUID): Promise<PromotionCode>
  create(dto: CreatePromotionCodeDTO): Promise<PromotionCode>
  edit(uuid: UUID, dto: EditPromotionCodeDTO): Promise<PromotionCode>
  getStats(uuid: UUID): Promise<PromotionCodeStats>
}
