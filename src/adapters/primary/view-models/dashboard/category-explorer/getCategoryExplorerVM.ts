import { formatPercentage } from '@adapters/primary/view-models/dashboard/dashboard-formats/dashboardFormats'
import { sharesOfHighest } from '@adapters/primary/view-models/dashboard/ranking/rankingShares'
import type { ProductByCategory } from '@core/entities/dashboard'
import type { UUID } from '@core/types/types'
import { useStatsStore } from '@store/statsStore'
import { formatCount } from '@utils/formatters'

export interface ExplorerItemVM {
  uuid: UUID
  name: string
  count: string
  share: string
  width: number
  isExplored: boolean
}

export type ExplorerLevelStatus =
  | 'unexplored'
  | 'loading'
  | 'failed'
  | 'empty'
  | 'loaded'

export interface ExplorerLevelVM {
  status: ExplorerLevelStatus
  parentName: string
  items: ExplorerItemVM[]
}

export interface CategoryExplorerVM {
  universes: ExplorerItemVM[]
  categories: ExplorerLevelVM
  subCategories: ExplorerLevelVM
}

const explorerItemsOf = (
  categories: ProductByCategory[],
  exploredUuid: UUID | undefined
): ExplorerItemVM[] => {
  const sorted = [...categories].sort((a, b) => b.count - a.count)
  const total = sorted.reduce((sum, { count }) => sum + count, 0)
  const widths = sharesOfHighest(sorted)
  return sorted.map(({ uuid, name, count }, index) => ({
    uuid,
    name,
    count: formatCount(count),
    share: formatPercentage(total === 0 ? 0 : (count / total) * 100),
    width: widths[index],
    isExplored: uuid === exploredUuid
  }))
}

export const getCategoryExplorerVM = (): CategoryExplorerVM => {
  const {
    dashboard,
    categoryBreakdowns,
    exploredUniverseUuid,
    exploredCategoryUuid
  } = useStatsStore()

  const levelUnder = (
    parent: ExplorerItemVM | undefined,
    exploredUuid?: UUID
  ): ExplorerLevelVM => {
    if (!parent) return { status: 'unexplored', parentName: '', items: [] }
    const breakdown = categoryBreakdowns[parent.uuid]
    const level = { parentName: parent.name, items: [] }
    if (!breakdown) return { ...level, status: 'loading' }
    if (breakdown.status !== 'loaded')
      return { ...level, status: breakdown.status }
    const items = explorerItemsOf(breakdown.categories, exploredUuid)
    return { ...level, status: items.length > 0 ? 'loaded' : 'empty', items }
  }

  const isExplored = (item: ExplorerItemVM) => item.isExplored
  const universes = explorerItemsOf(
    dashboard?.productQuantitiesByCategory ?? [],
    exploredUniverseUuid
  )
  const categories = levelUnder(
    universes.find(isExplored),
    exploredCategoryUuid
  )
  return {
    universes,
    categories,
    subCategories: levelUnder(categories.items.find(isExplored))
  }
}
