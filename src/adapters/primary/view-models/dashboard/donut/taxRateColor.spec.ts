import { taxRateColorOf } from './taxRateColor'

describe('taxRateColorOf', () => {
  it.each([
    { percentTaxRate: 0, color: '#94a3b8' },
    { percentTaxRate: 2.1, color: '#0ea5a4' },
    { percentTaxRate: 5.5, color: '#7c3aed' },
    { percentTaxRate: 10, color: '#f59e0b' },
    { percentTaxRate: 20, color: '#cd1d8d' }
  ])(
    'should give its own color to the products taxed at $percentTaxRate%',
    ({ percentTaxRate, color }) => {
      expect(taxRateColorOf({ kind: 'PRODUCT', percentTaxRate })).toBe(color)
    }
  )

  it('should distinguish the delivery from the products taxed at the same rate', () => {
    expect(taxRateColorOf({ kind: 'DELIVERY', percentTaxRate: 20 })).toBe(
      '#3b82f6'
    )
  })

  it('should use a neutral color for an unknown rate', () => {
    expect(taxRateColorOf({ kind: 'PRODUCT', percentTaxRate: 8.5 })).toBe(
      '#cdbac5'
    )
  })
})
