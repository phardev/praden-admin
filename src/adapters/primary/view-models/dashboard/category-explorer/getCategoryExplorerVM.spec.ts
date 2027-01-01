import { emptyDashboard } from '@core/entities/dashboard'
import { useStatsStore } from '@store/statsStore'
import {
  babySales,
  dermocosmeticSales,
  faceSales,
  skinSales,
  solarSales
} from '@utils/testData/categorySales'
import { createPinia, setActivePinia } from 'pinia'
import { getCategoryExplorerVM } from './getCategoryExplorerVM'

const unexplored = { status: 'unexplored', parentName: '', items: [] }

describe('getCategoryExplorerVM', () => {
  let statsStore: ReturnType<typeof useStatsStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    statsStore = useStatsStore()
  })

  it('should be empty without dashboard', () => {
    expect(getCategoryExplorerVM()).toStrictEqual({
      universes: [],
      categories: unexplored,
      subCategories: unexplored
    })
  })

  describe('There are some sales', () => {
    beforeEach(() => {
      statsStore.setDashboard({
        ...emptyDashboard(),
        productQuantitiesByCategory: [babySales, dermocosmeticSales],
        soldQuantity: 375
      })
    })

    it('should rank the universes', () => {
      expect(getCategoryExplorerVM()).toStrictEqual({
        universes: [
          {
            uuid: dermocosmeticSales.uuid,
            name: dermocosmeticSales.name,
            boxes: 300,
            count: '300',
            share: '80,0\u00a0%',
            width: 100,
            isExplored: false
          },
          {
            uuid: babySales.uuid,
            name: babySales.name,
            boxes: 100,
            count: '100',
            share: '26,7\u00a0%',
            width: 33.3,
            isExplored: false
          }
        ],
        categories: unexplored,
        subCategories: unexplored
      })
    })

    it('should rank the categories of the explored universe', () => {
      givenDermocosmeticIsExplored()
      expect(getCategoryExplorerVM().categories).toStrictEqual({
        status: 'loaded',
        parentName: dermocosmeticSales.name,
        items: [
          {
            uuid: faceSales.uuid,
            name: faceSales.name,
            boxes: 200,
            count: '200',
            share: '66,7\u00a0%',
            width: 100,
            isExplored: false
          },
          {
            uuid: solarSales.uuid,
            name: solarSales.name,
            boxes: 50,
            count: '50',
            share: '16,7\u00a0%',
            width: 25,
            isExplored: false
          }
        ]
      })
    })

    it('should rank the sub categories of the explored category', () => {
      givenDermocosmeticIsExplored()
      statsStore.exploreCategory(faceSales.uuid)
      statsStore.setCategoryBreakdown(faceSales.uuid, {
        status: 'loaded',
        soldQuantity: faceSales.count,
        categories: [skinSales]
      })
      expect(getCategoryExplorerVM().subCategories).toStrictEqual({
        status: 'loaded',
        parentName: faceSales.name,
        items: [
          {
            uuid: skinSales.uuid,
            name: skinSales.name,
            boxes: 80,
            count: '80',
            share: '40,0\u00a0%',
            width: 100,
            isExplored: false
          }
        ]
      })
    })

    it('should have empty shares when nothing was sold', () => {
      statsStore.setDashboard({
        ...emptyDashboard(),
        productQuantitiesByCategory: [{ ...babySales, count: 0 }],
        soldQuantity: 0
      })
      expect(getCategoryExplorerVM().universes[0].share).toBe('0,0\u00a0%')
    })

    it('should be empty when the universe has no categories', () => {
      statsStore.exploreUniverse(babySales.uuid)
      statsStore.setCategoryBreakdown(babySales.uuid, {
        status: 'loaded',
        soldQuantity: babySales.count,
        categories: []
      })
      expect(getCategoryExplorerVM().categories).toStrictEqual({
        status: 'empty',
        parentName: babySales.name,
        items: []
      })
    })

    it.each(['loading', 'failed'] as const)(
      'should tell when the categories are %s',
      (status) => {
        statsStore.exploreUniverse(babySales.uuid)
        statsStore.setCategoryBreakdown(babySales.uuid, { status })
        expect(getCategoryExplorerVM().categories).toStrictEqual({
          status,
          parentName: babySales.name,
          items: []
        })
      }
    )
  })

  const givenDermocosmeticIsExplored = () => {
    statsStore.exploreUniverse(dermocosmeticSales.uuid)
    statsStore.setCategoryBreakdown(dermocosmeticSales.uuid, {
      status: 'loaded',
      soldQuantity: dermocosmeticSales.count,
      categories: [solarSales, faceSales]
    })
  }
})
