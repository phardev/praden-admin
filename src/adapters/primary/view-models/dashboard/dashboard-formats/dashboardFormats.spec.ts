import {
  evolutionVMOf,
  formatDashboardValue,
  formatPercentage
} from './dashboardFormats'

describe('dashboardFormats', () => {
  it('should format a count without decimals', () => {
    expect(formatDashboardValue(21693.4, 'count')).toBe('21\u202f693')
  })

  it('should format a currency with two decimals', () => {
    expect(formatDashboardValue(49.5, 'currency')).toBe('49,50\u00a0€')
  })

  it('should format a percentage with one decimal', () => {
    expect(formatDashboardValue(75.38, 'percentage')).toBe('75,4\u00a0%')
  })

  it('should format a percentage without decimals on demand', () => {
    expect(formatPercentage(36.5, 0)).toBe('37\u00a0%')
  })

  it('should show an increase as positive', () => {
    expect(evolutionVMOf(107.38)).toStrictEqual({
      label: '+107,4\u00a0%',
      isIncrease: true,
      tone: 'positive'
    })
  })

  it('should show a decrease as negative', () => {
    expect(evolutionVMOf(-12.34)).toStrictEqual({
      label: '-12,3\u00a0%',
      isIncrease: false,
      tone: 'negative'
    })
  })

  it('should show an increase as negative when it is unfavorable', () => {
    expect(evolutionVMOf(10, { isIncreaseFavorable: false })).toStrictEqual({
      label: '+10,0\u00a0%',
      isIncrease: true,
      tone: 'negative'
    })
  })

  it('should show an evolution rounded to zero as neutral', () => {
    expect(evolutionVMOf(-0.3, { fractionDigits: 0 })).toStrictEqual({
      label: '0\u00a0%',
      isIncrease: true,
      tone: 'neutral'
    })
  })
})
