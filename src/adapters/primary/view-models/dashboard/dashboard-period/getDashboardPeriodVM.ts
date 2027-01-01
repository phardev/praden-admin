import {
  isWithinOneYear,
  type Month,
  monthsOf
} from '@adapters/primary/view-models/dashboard/dashboard-period/dashboardMonths'
import type { DashboardPeriod } from '@core/entities/dashboard'
import { useStatsStore } from '@store/statsStore'

export interface DashboardPeriodVM {
  label: string
  comparedLabel: string
  previousYearLabel: string
  months: Month[]
}

const DECEMBER = 11
const LAST_DAY_OF_DECEMBER = 31

const yearPeriodOf = (year: number): DashboardPeriod => ({
  startDate: new Date(year, 0, 1).toISOString(),
  endDate: new Date(
    year,
    DECEMBER,
    LAST_DAY_OF_DECEMBER,
    23,
    59,
    59
  ).toISOString()
})

const oneYearBefore = (date: string): string => {
  const moment = new Date(date)
  moment.setFullYear(moment.getFullYear() - 1)
  return moment.toISOString()
}

const isWholeYear = (period: DashboardPeriod): boolean => {
  const start = new Date(period.startDate)
  const end = new Date(period.endDate)
  return (
    isWithinOneYear(period) &&
    start.getMonth() === 0 &&
    start.getDate() === 1 &&
    end.getMonth() === DECEMBER &&
    end.getDate() === LAST_DAY_OF_DECEMBER
  )
}

const dayOf = (date: string, options: Intl.DateTimeFormatOptions = {}) =>
  new Date(date).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    ...options
  })

const labelOf = (period: DashboardPeriod): string => {
  if (isWholeYear(period))
    return String(new Date(period.startDate).getFullYear())
  const end = dayOf(period.endDate, { year: 'numeric' })
  if (dayOf(period.startDate, { year: 'numeric' }) === end) return end
  const start = dayOf(
    period.startDate,
    isWithinOneYear(period) ? {} : { year: 'numeric' }
  )
  return `${start} → ${end}`
}

const defaultPeriodsOf = (now: number) => {
  const year = new Date(now).getFullYear()
  return { period: yearPeriodOf(year), comparedPeriod: yearPeriodOf(year - 1) }
}

export const getDashboardPeriodVM = (now: number): DashboardPeriodVM => {
  const { period, comparedPeriod } =
    useStatsStore().dashboard ?? defaultPeriodsOf(now)
  return {
    label: labelOf(period),
    comparedLabel: labelOf(comparedPeriod),
    previousYearLabel: labelOf({
      startDate: oneYearBefore(period.startDate),
      endDate: oneYearBefore(period.endDate)
    }),
    months: monthsOf(period)
  }
}
