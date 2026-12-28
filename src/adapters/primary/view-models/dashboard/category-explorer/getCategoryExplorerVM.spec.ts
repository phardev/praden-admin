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
        productQuantitiesByCategory: [babySales, dermocosmeticSales]
      })
    })

    it('should rank the universes', () => {
      expect(getCategoryExplorerVM()).toStrictEqual({
        universes: [
          {
            uuid: dermocosmeticSales.uuid,
            name: dermocosmeticSales.name,
            count: '300',
            share: '75,0\u00a0%',
            width: 100,
            isExplored: false
          },
          {
            uuid: babySales.uuid,
            name: babySales.name,
            count: '100',
            share: '25,0\u00a0%',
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
            count: '200',
            share: '80,0\u00a0%',
            width: 100,
            isExplored: false
          },
          {
            uuid: solarSales.uuid,
            name: solarSales.name,
            count: '50',
            share: '20,0\u00a0%',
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
        categories: [skinSales]
      })
      expect(getCategoryExplorerVM().subCategories).toStrictEqual({
        status: 'loaded',
        parentName: faceSales.name,
        items: [
          {
            uuid: skinSales.uuid,
            name: skinSales.name,
            count: '80',
            share: '100,0\u00a0%',
            width: 100,
            isExplored: false
          }
        ]
      })
    })

    it('should be empty when the universe has no categories', () => {
      statsStore.exploreUniverse(babySales.uuid)
      statsStore.setCategoryBreakdown(babySales.uuid, {
        status: 'loaded',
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
      categories: [solarSales, faceSales]
    })
  }
})
