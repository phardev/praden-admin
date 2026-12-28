import { formatPercentage } from '@adapters/primary/view-models/dashboard/dashboard-formats/dashboardFormats'
import { percentageOf } from '@adapters/primary/view-models/dashboard/ranking/rankingShares'
import type { ProductByCategory } from '@core/entities/dashboard'
import type { UUID } from '@core/types/types'

export interface CategoryDistributionItemVM {
  uuid: UUID
  name: string
  share: string
  width: number
}

const roundToOneDecimal = (value: number): number => Math.round(value * 10) / 10

export const getCategoryDistributionVM = (
  categories: ProductByCategory[],
  soldQuantity: number
): CategoryDistributionItemVM[] => {
  if (soldQuantity === 0) return []
  return [...categories]
    .sort((a, b) => b.count - a.count)
    .map(({ uuid, name, count }) => {
      const share = percentageOf(count, soldQuantity)
      return {
        uuid,
        name,
        share: formatPercentage(share),
        width: roundToOneDecimal(share)
      }
    })
}
