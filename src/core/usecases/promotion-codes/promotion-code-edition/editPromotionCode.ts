import { CreatePromotionCodeDTO } from '@core/entities/promotionCode'
import { PromotionCodeGateway } from '@core/gateways/promotionCodeGateway'
import { UUID } from '@core/types/types'
import { usePromotionCodeStore } from '@store/promotionCodeStore'

export type EditPromotionCodeDTO = Partial<CreatePromotionCodeDTO>

export const editPromotionCode = async (
  uuid: UUID,
  dto: EditPromotionCodeDTO,
  promotionCodeGateway: PromotionCodeGateway
) => {
  const promotionCodeStore = usePromotionCodeStore()
  promotionCodeStore.startLoading()
  const edited = await promotionCodeGateway.edit(uuid, dto)
  promotionCodeStore.edit(edited)
  promotionCodeStore.stopLoading()
}
