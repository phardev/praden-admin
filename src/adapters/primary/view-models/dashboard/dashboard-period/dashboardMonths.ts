import type { DashboardPeriod } from '@core/entities/dashboard'

export type Month = string

export interface DashboardMonthVM {
  month: Month
  previousYearMonth: Month
  label: string
  shortLabel: string
  year: string
  previousYear: string
}

const MONTH_LABELS = [
  'Jan',
  'Fév',
  'Mar',
  'Avr',
  'Mai',
  'Juin',
  'Juil',
  'Août',
  'Sep',
  'Oct',
  'Nov',
  'Déc'
]
const MONTHS_PER_YEAR = MONTH_LABELS.length

const monthAt = (rank: number): Month => {
  const year = Math.floor(rank / MONTHS_PER_YEAR)
  const number = (rank % MONTHS_PER_YEAR) + 1
  return `${year}-${String(number).padStart(2, '0')}`
}

const rankOf = (date: Date): number =>
  date.getFullYear() * MONTHS_PER_YEAR + date.getMonth()

const monthsBetween = (firstRank: number, lastRank: number): Month[] =>
  Array.from({ length: lastRank - firstRank + 1 }, (_, index) =>
    monthAt(firstRank + index)
  )

export const isWithinOneYear = ({
  startDate,
  endDate
}: DashboardPeriod): boolean =>
  new Date(startDate).getFullYear() === new Date(endDate).getFullYear()

export const monthsOfYear = (year: number): Month[] =>
  monthsBetween(year * MONTHS_PER_YEAR, (year + 1) * MONTHS_PER_YEAR - 1)

export const monthsOf = (period: DashboardPeriod): Month[] => {
  const start = new Date(period.startDate)
  return isWithinOneYear(period)
    ? monthsOfYear(start.getFullYear())
    : monthsBetween(rankOf(start), rankOf(new Date(period.endDate)))
}

const yearOf = (month: Month): number => Number(month.split('-')[0])

export const monthVMsOf = (months: Month[]): DashboardMonthVM[] => {
  const areOfSeveralYears = new Set(months.map(yearOf)).size > 1
  return months.map((month) => {
    const [year, number] = month.split('-')
    const name = MONTH_LABELS[Number(number) - 1]
    const previousYear = String(Number(year) - 1)
    return {
      month,
      previousYearMonth: `${previousYear}-${number}`,
      label: areOfSeveralYears ? `${name} ${year.slice(-2)}` : name,
      shortLabel: name[0],
      year,
      previousYear
    }
  })
}
