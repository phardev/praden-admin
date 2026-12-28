import {
  comparedYearsOf,
  type DashboardFilters,
  dashboardParamsOf,
  defaultDashboardFilters,
  filterChipsOf,
  hasDateFilters,
  hasProductFilters,
  periodVMOf,
  searchOptions
} from './dashboardFilters'

const category = { uuid: 'category-uuid', name: 'Bébé' }
const laboratory = { uuid: 'laboratory-uuid', name: 'AVÈNE' }
const startDate = new Date('2025-03-01T12:00:00Z').getTime()
const endDate = new Date('2025-04-30T12:00:00Z').getTime()

const filtersWith = (filters: Partial<DashboardFilters>): DashboardFilters => ({
  ...defaultDashboardFilters(),
  ...filters
})

describe('dashboardFilters', () => {
  it('should only ask for a product limit by default', () => {
    expect(dashboardParamsOf(defaultDashboardFilters())).toStrictEqual({
      productLimit: 50
    })
  })

  it('should ask for every applied filter', () => {
    expect(
      dashboardParamsOf({
        category,
        laboratory,
        startDate,
        endDate,
        productLimit: 20,
        promotionOnly: true
      })
    ).toStrictEqual({
      productLimit: 20,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      laboratoryUuid: laboratory.uuid,
      categoryUuid: category.uuid,
      promotionOnly: true
    })
  })

  it.each([
    { name: 'category', filters: { category } },
    { name: 'laboratory', filters: { laboratory } },
    { name: 'promotion', filters: { promotionOnly: true } }
  ])('should see the $name as a product filter', ({ filters }) => {
    expect(hasProductFilters(filtersWith(filters))).toBe(true)
  })

  it('should not see the dates as a product filter', () => {
    expect(hasProductFilters(filtersWith({ startDate }))).toBe(false)
  })

  it.each([{ startDate }, { endDate }])(
    'should have a date filter with only one date',
    (filters) => {
      expect(hasDateFilters(filtersWith(filters))).toBe(true)
    }
  )

  it('should have no date filter by default', () => {
    expect(hasDateFilters(defaultDashboardFilters())).toBe(false)
  })

  it('should compare the present year with the one before', () => {
    const now = new Date('2026-06-15T12:00:00Z').getTime()
    expect(comparedYearsOf(defaultDashboardFilters(), now)).toStrictEqual({
      current: '2026',
      previous: '2025'
    })
  })

  it('should compare the year of the end date with the one before', () => {
    const now = new Date('2026-06-15T12:00:00Z').getTime()
    expect(comparedYearsOf(filtersWith({ endDate }), now)).toStrictEqual({
      current: '2025',
      previous: '2024'
    })
  })

  it('should show the dates of the period', () => {
    expect(periodVMOf({ startDate, endDate: null })).toStrictEqual({
      start: '1 mars 2025',
      end: null
    })
  })

  it('should summarize the default filters', () => {
    expect(filterChipsOf(defaultDashboardFilters())).toStrictEqual([
      {
        name: 'category',
        labelKey: 'dashboard.filters.allCategories',
        values: {},
        isActive: false
      },
      {
        name: 'laboratory',
        labelKey: 'dashboard.filters.allLaboratories',
        values: {},
        isActive: false
      },
      {
        name: 'period',
        labelKey: 'dashboard.filters.period',
        values: {},
        isActive: false
      },
      {
        name: 'productLimit',
        labelKey: 'dashboard.filters.chips.productLimit',
        values: { count: '50' },
        isActive: false
      }
    ])
  })

  it('should summarize the applied filters', () => {
    expect(
      filterChipsOf({
        category,
        laboratory,
        startDate,
        endDate,
        productLimit: 20,
        promotionOnly: true
      })
    ).toStrictEqual([
      {
        name: 'category',
        labelKey: 'dashboard.filters.chips.option',
        values: { name: category.name },
        isActive: true
      },
      {
        name: 'laboratory',
        labelKey: 'dashboard.filters.chips.option',
        values: { name: laboratory.name },
        isActive: true
      },
      {
        name: 'period',
        labelKey: 'dashboard.filters.chips.period',
        values: { start: '1 mars 2025', end: '30 avr. 2025' },
        isActive: true
      },
      {
        name: 'productLimit',
        labelKey: 'dashboard.filters.chips.productLimit',
        values: { count: '20' },
        isActive: false
      },
      {
        name: 'promotionOnly',
        labelKey: 'dashboard.promotionOnly',
        values: {},
        isActive: true
      }
    ])
  })

  it.each([
    {
      filters: { startDate },
      labelKey: 'dashboard.filters.chips.periodFrom'
    },
    { filters: { endDate }, labelKey: 'dashboard.filters.chips.periodUntil' }
  ])('should summarize a half open period', ({ filters, labelKey }) => {
    expect(filterChipsOf(filtersWith(filters))[2].labelKey).toBe(labelKey)
  })

  it('should search without accents nor case', () => {
    expect(
      searchOptions([category, laboratory, { uuid: 'x', name: 'SVR' }], 'avene')
    ).toStrictEqual([laboratory])
  })
})
