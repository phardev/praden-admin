import { babySales, dermocosmeticSales } from '@utils/testData/categorySales'
import { getCategoryDistributionVM } from './getCategoryDistributionVM'

describe('getCategoryDistributionVM', () => {
  const soldQuantity = 375

  it('should give the share of the sold boxes of every category, the biggest first', () => {
    expect(
      getCategoryDistributionVM([babySales, dermocosmeticSales], soldQuantity)
    ).toStrictEqual([
      {
        uuid: dermocosmeticSales.uuid,
        name: dermocosmeticSales.name,
        share: '80,0\u00a0%',
        width: 80
      },
      {
        uuid: babySales.uuid,
        name: babySales.name,
        share: '26,7\u00a0%',
        width: 26.7
      }
    ])
  })

  it('should be empty when nothing was sold', () => {
    expect(
      getCategoryDistributionVM([{ ...babySales, count: 0 }], 0)
    ).toStrictEqual([])
  })
})
