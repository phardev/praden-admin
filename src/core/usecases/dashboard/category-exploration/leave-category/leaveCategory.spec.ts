import { useStatsStore } from '@store/statsStore'
import { dermocosmeticSales, faceSales } from '@utils/testData/categorySales'
import { createPinia, setActivePinia } from 'pinia'
import { leaveCategory } from './leaveCategory'

describe('Leave category', () => {
  let statsStore: ReturnType<typeof useStatsStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    statsStore = useStatsStore()
    statsStore.exploreUniverse(dermocosmeticSales.uuid)
    statsStore.exploreCategory(faceSales.uuid)
    leaveCategory()
  })

  it('should leave the category', () => {
    expect(statsStore.exploredCategoryUuid).toBe(undefined)
  })

  it('should stay in the universe', () => {
    expect(statsStore.exploredUniverseUuid).toBe(dermocosmeticSales.uuid)
  })
})
