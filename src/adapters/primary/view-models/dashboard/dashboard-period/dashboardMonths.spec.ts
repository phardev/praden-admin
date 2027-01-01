import { monthsOf, monthsOfYear, monthVMsOf } from './dashboardMonths'

describe('dashboardMonths', () => {
  it('should cover the whole year of a period within one year', () => {
    expect(
      monthsOf({
        startDate: '2026-12-01T00:00:00Z',
        endDate: '2026-12-31T23:59:59Z'
      })
    ).toStrictEqual([
      '2026-01',
      '2026-02',
      '2026-03',
      '2026-04',
      '2026-05',
      '2026-06',
      '2026-07',
      '2026-08',
      '2026-09',
      '2026-10',
      '2026-11',
      '2026-12'
    ])
  })

  it('should only cover the months of a period over two years', () => {
    expect(
      monthsOf({
        startDate: '2026-12-31T00:00:00Z',
        endDate: '2027-01-01T23:59:59Z'
      })
    ).toStrictEqual(['2026-12', '2027-01'])
  })

  it('should cover every month of a period longer than a year', () => {
    expect(
      monthsOf({
        startDate: '2025-01-01T00:00:00Z',
        endDate: '2026-12-31T23:59:59Z'
      })
    ).toStrictEqual([...monthsOfYear(2025), ...monthsOfYear(2026)])
  })

  it('should name a month without its year within one year', () => {
    expect(monthVMsOf(['2026-12'])).toStrictEqual([
      {
        month: '2026-12',
        previousYearMonth: '2025-12',
        label: 'Déc',
        shortLabel: 'D',
        year: '2026',
        previousYear: '2025'
      }
    ])
  })

  it('should name the months with their real year over several years', () => {
    expect(
      monthVMsOf(['2026-12', '2027-01']).map(({ label }) => label)
    ).toStrictEqual(['Déc 26', 'Jan 27'])
  })
})
