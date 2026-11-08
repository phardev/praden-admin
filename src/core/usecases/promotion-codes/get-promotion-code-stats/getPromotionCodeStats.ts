import { PromotionCodeGateway } from '@core/gateways/promotionCodeGateway'
import { UUID } from '@core/types/types'
import { usePromotionCodeStore } from '@store/promotionCodeStore'

export const getPromotionCodeStats = async (
  uuid: UUID,
  promotionCodeGateway: PromotionCodeGateway
): Promise<void> => {
  const promotionCodeStore = usePromotionCodeStore()
  promotionCodeStore.startLoading()
  const stats = await promotionCodeGateway.getStats(uuid)
  promotionCodeStore.setStats(stats)
  promotionCodeStore.stopLoading()
}
