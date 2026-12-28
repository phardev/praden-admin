import { sharesOfHighest } from './rankingShares'

describe('rankingShares', () => {
  it('should compare every count with the highest one', () => {
    expect(
      sharesOfHighest([{ count: 200 }, { count: 50 }, { count: 0 }])
    ).toStrictEqual([100, 25, 0])
  })

  it('should have empty shares when every count is zero', () => {
    expect(sharesOfHighest([{ count: 0 }])).toStrictEqual([0])
  })
})
