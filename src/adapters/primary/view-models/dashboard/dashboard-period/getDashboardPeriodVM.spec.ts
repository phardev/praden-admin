import { type DashboardPeriod, emptyDashboard } from '@core/entities/dashboard'
import { useStatsStore } from '@store/statsStore'
import { createPinia, setActivePinia } from 'pinia'
import { monthsOfYear } from './dashboardMonths'
import { getDashboardPeriodVM } from './getDashboardPeriodVM'

describe('getDashboardPeriodVM', () => {
  const now = new Date('2027-06-30T10:00:00Z').getTime()

  const givenPeriods = (
    period: DashboardPeriod,
    comparedPeriod: DashboardPeriod
  ) => {
    useStatsStore().dashboard = { ...emptyDashboard(), period, comparedPeriod }
  }

  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should announce the current year before the dashboard is loaded', () => {
    expect(getDashboardPeriodVM(now)).toStrictEqual({
      label: '2027',
      comparedLabel: '2026',
      previousYearLabel: '2026',
      months: monthsOfYear(2027)
    })
  })

  it('should give the exact days compared with the year in progress', () => {
    givenPeriods(
      { startDate: '2027-01-01T00:00:00Z', endDate: '2027-12-31T23:59:59Z' },
      { startDate: '2026-01-01T00:00:00Z', endDate: '2026-06-30T10:00:00Z' }
    )
    expect(getDashboardPeriodVM(now)).toStrictEqual({
      label: '2027',
      comparedLabel: '1 janv. → 30 juin 2026',
      previousYearLabel: '2026',
      months: monthsOfYear(2027)
    })
  })

  it('should give the real years of a period over two years', () => {
    givenPeriods(
      { startDate: '2026-12-31T00:00:00Z', endDate: '2027-01-01T23:59:59Z' },
      { startDate: '2025-12-31T00:00:00Z', endDate: '2026-01-01T23:59:59Z' }
    )
    expect(getDashboardPeriodVM(now)).toStrictEqual({
      label: '31 déc. 2026 → 1 janv. 2027',
      comparedLabel: '31 déc. 2025 → 1 janv. 2026',
      previousYearLabel: '31 déc. 2025 → 1 janv. 2026',
      months: ['2026-12', '2027-01']
    })
  })

  it('should give a single day once', () => {
    givenPeriods(
      { startDate: '2026-12-31T00:00:00Z', endDate: '2026-12-31T23:59:59Z' },
      { startDate: '2025-12-31T00:00:00Z', endDate: '2025-12-31T23:59:59Z' }
    )
    expect(getDashboardPeriodVM(now).label).toBe('31 déc. 2026')
  })
})
