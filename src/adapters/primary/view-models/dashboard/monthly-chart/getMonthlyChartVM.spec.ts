import type { DashboardFormat } from '@adapters/primary/view-models/dashboard/dashboard-formats/dashboardFormats'
import { monthsOfYear } from '@adapters/primary/view-models/dashboard/dashboard-period/dashboardMonths'
import type { MonthlyValueVM } from '@adapters/primary/view-models/dashboard/get-dashboard/getDashboardVM'
import {
  getMonthlyChartVM as chartVMOf,
  monthlyValuesOf
} from './getMonthlyChartVM'

const january: MonthlyValueVM = { month: '2026-01', value: 60 }
const february: MonthlyValueVM = { month: '2026-02', value: 120 }
const april: MonthlyValueVM = { month: '2026-04', value: 30 }
const previousJanuary: MonthlyValueVM = { month: '2025-01', value: 12 }

const getMonthlyChartVM = (
  current: MonthlyValueVM[],
  previous: MonthlyValueVM[],
  format: DashboardFormat
) => chartVMOf(current, previous, format, monthsOfYear(2026))

describe('getMonthlyChartVM', () => {
  it('should place both years in the same month', () => {
    expect(
      getMonthlyChartVM([january, february], [previousJanuary], 'count')
        .months[0]
    ).toStrictEqual({
      index: 0,
      month: '2026-01',
      previousYearMonth: '2025-01',
      label: 'Jan',
      shortLabel: 'J',
      year: '2026',
      previousYear: '2025',
      current: { height: 50, label: '60' },
      previous: { height: 10, label: '12' }
    })
  })

  it('should have no value for a month without data', () => {
    expect(
      getMonthlyChartVM([january], [previousJanuary], 'count').months[11]
    ).toStrictEqual({
      index: 11,
      month: '2026-12',
      previousYearMonth: '2025-12',
      label: 'Déc',
      shortLabel: 'D',
      year: '2026',
      previousYear: '2025',
      current: null,
      previous: null
    })
  })

  it('should keep the same month of two years apart', () => {
    const december2025 = { month: '2025-12', value: 30 }
    const december2026 = { month: '2026-12', value: 60 }
    const { months } = chartVMOf([december2025, december2026], [], 'count', [
      ...monthsOfYear(2025),
      ...monthsOfYear(2026)
    ])
    expect([
      months[11].current?.label,
      months[23].current?.label
    ]).toStrictEqual(['30', '60'])
  })

  it('should compare each month with the one of the year before over two years', () => {
    const { months } = chartVMOf(
      [{ month: '2026-12', value: 21 }],
      [
        { month: '2025-12', value: 11 },
        { month: '2026-01', value: 19 }
      ],
      'count',
      ['2026-12', '2027-01']
    )
    expect(
      months.map(({ year, current, previousYear, previous }) => [
        year,
        current?.label,
        previousYear,
        previous?.label
      ])
    ).toStrictEqual([
      ['2026', '21', '2025', '11'],
      ['2027', undefined, '2026', '19']
    ])
  })

  it('should graduate the axis above the highest value', () => {
    expect(
      getMonthlyChartVM([{ month: '2026-01', value: 2295 }], [], 'count').ticks
    ).toStrictEqual(['2\u202f400', '1\u202f600', '800', '0'])
  })

  it('should graduate high amounts in thousands of euros', () => {
    expect(
      getMonthlyChartVM([{ month: '2026-01', value: 110796 }], [], 'currency')
        .ticks
    ).toStrictEqual(['120\u00a0k€', '80\u00a0k€', '40\u00a0k€', '0'])
  })

  it('should graduate rates up to one hundred', () => {
    expect(
      getMonthlyChartVM([{ month: '2026-01', value: 75 }], [], 'percentage')
        .ticks
    ).toStrictEqual(['100', '67', '33', '0'])
  })

  it('should graduate an empty chart', () => {
    expect(getMonthlyChartVM([], [], 'count').ticks).toStrictEqual([
      '3',
      '2',
      '1',
      '0'
    ])
  })

  it('should compare with the previous year when it has values', () => {
    expect(
      getMonthlyChartVM([january], [previousJanuary], 'count').hasPrevious
    ).toBe(true)
  })

  it('should not compare with a previous year without any value', () => {
    expect(
      getMonthlyChartVM([january], [{ month: '2025-01', value: 0 }], 'count')
        .hasPrevious
    ).toBe(false)
  })

  it('should draw a smooth area through consecutive months', () => {
    expect(
      getMonthlyChartVM([january, february], [], 'count').currentArea
    ).toStrictEqual({
      line: 'M25 100 C50 100 50 0 75 0',
      fill: 'M25 100 C50 100 50 0 75 0 L75 200 L25 200 Z'
    })
  })

  it('should not draw the months without data', () => {
    expect(
      getMonthlyChartVM([january, february, april], [], 'count').currentArea
        .line
    ).toBe('M25 100 C50 100 50 0 75 0 M165 150 C175 150 175 150 185 150')
  })

  it('should draw nothing without data', () => {
    expect(getMonthlyChartVM([], [], 'count').currentArea).toStrictEqual({
      line: '',
      fill: ''
    })
  })

  it('should pick the metric to draw', () => {
    const sales = [{ month: '2026-01', count: 12, turnover: 50 }]
    expect(monthlyValuesOf(sales, 'count')).toStrictEqual([
      { month: '2026-01', value: 12 }
    ])
  })
})
