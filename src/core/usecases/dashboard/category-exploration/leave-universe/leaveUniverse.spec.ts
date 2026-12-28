import { useStatsStore } from '@store/statsStore'
import { dermocosmeticSales, faceSales } from '@utils/testData/categorySales'
import { createPinia, setActivePinia } from 'pinia'
import { leaveUniverse } from './leaveUniverse'

describe('Leave universe', () => {
  let statsStore: ReturnType<typeof useStatsStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    statsStore = useStatsStore()
    statsStore.exploreUniverse(dermocosmeticSales.uuid)
    statsStore.exploreCategory(faceSales.uuid)
    leaveUniverse()
  })

  it('should leave the category', () => {
    expect(statsStore.exploredCategoryUuid).toBe(undefined)
  })

  it('should leave the universe', () => {
    expect(statsStore.exploredUniverseUuid).toBe(undefined)
  })
})
