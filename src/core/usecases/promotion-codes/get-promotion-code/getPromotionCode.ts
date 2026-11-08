import { PromotionCodeGateway } from '@core/gateways/promotionCodeGateway'
import { UUID } from '@core/types/types'
import { usePromotionCodeStore } from '@store/promotionCodeStore'

export const getPromotionCode = async (
  uuid: UUID,
  promotionCodeGateway: PromotionCodeGateway
) => {
  const promotionCodeStore = usePromotionCodeStore()
  promotionCodeStore.startLoading()
  const promotionCode = await promotionCodeGateway.getByUuid(uuid)
  promotionCodeStore.setCurrent(promotionCode)
  promotionCodeStore.stopLoading()
}
