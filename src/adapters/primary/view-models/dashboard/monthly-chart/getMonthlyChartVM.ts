import {
  type DashboardFormat,
  formatDashboardValue
} from '@adapters/primary/view-models/dashboard/dashboard-formats/dashboardFormats'
import type { MonthlyValueVM } from '@adapters/primary/view-models/dashboard/get-dashboard/getDashboardVM'
import { formatCount } from '@utils/formatters'

export const MONTH_LABELS = [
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

export const AREA_WIDTH = 600
export const AREA_HEIGHT = 200

const SCALE_STEPS = [1.2, 1.5, 1.8, 2.4, 3, 4.5, 6, 7.5, 9, 12]
const SMALLEST_SCALE = 3
const FULL_PERCENTAGE = 100
const TICK_RATIOS = [1, 2 / 3, 1 / 3, 0]
const THOUSANDS_THRESHOLD = 3000
const MONTH_WIDTH = AREA_WIDTH / MONTH_LABELS.length
const LONE_MONTH_HALF_WIDTH = 10

export interface MonthlyPointVM {
  height: number
  label: string
}

export interface MonthVM {
  index: number
  label: string
  shortLabel: string
  current: MonthlyPointVM | null
  previous: MonthlyPointVM | null
}

export interface AreaVM {
  line: string
  fill: string
}

export interface MonthlyChartVM {
  ticks: string[]
  months: MonthVM[]
  hasPrevious: boolean
  currentArea: AreaVM
  previousArea: AreaVM
}

type Point = [number, number]

const monthIndexOf = (month: string): number => Number(month.split('-')[1]) - 1

const valuesByMonth = (data: MonthlyValueVM[]): Map<number, number> =>
  new Map(
    [...data]
      .sort((a, b) => a.month.localeCompare(b.month))
      .map(({ month, value }) => [monthIndexOf(month), value])
  )

const scaleOf = (values: number[], format: DashboardFormat): number => {
  if (format === 'percentage') return FULL_PERCENTAGE
  const max = Math.max(...values, SMALLEST_SCALE)
  const magnitude = 10 ** Math.floor(Math.log10(max))
  const step = SCALE_STEPS.find((candidate) => candidate * magnitude >= max)
  return Math.round((step ?? 12) * magnitude * 10) / 10
}

const ticksOf = (scale: number, format: DashboardFormat): string[] => {
  const isInThousands = format === 'currency' && scale >= THOUSANDS_THRESHOLD
  return TICK_RATIOS.map((ratio) => {
    const value = scale * ratio
    if (isInThousands && value > 0) {
      const thousands = (value / 1000).toLocaleString('fr-FR', {
        maximumFractionDigits: 1
      })
      return `${thousands}\u00a0k€`
    }
    return formatCount(value)
  })
}

const coordinate = (value: number): string =>
  String(Math.round(value * 10) / 10)

const pointAt = ([x, y]: Point): string => `${coordinate(x)} ${coordinate(y)}`

const smoothLineOf = (points: Point[]): string =>
  points.slice(1).reduce(
    (path, point, index) => {
      const previous = points[index]
      const middle = (previous[0] + point[0]) / 2
      return `${path} C${pointAt([middle, previous[1]])} ${pointAt([middle, point[1]])} ${pointAt(point)}`
    },
    `M${pointAt(points[0])}`
  )

const closedUnder = (points: Point[]): string =>
  `${smoothLineOf(points)} L${pointAt([points[points.length - 1][0], AREA_HEIGHT])} L${pointAt([points[0][0], AREA_HEIGHT])} Z`

const consecutiveRunsOf = (points: (Point | null)[]): Point[][] =>
  points
    .reduce<Point[][]>(
      (runs, point) => {
        if (!point) return [...runs, []]
        const lastRun = runs[runs.length - 1]
        return [...runs.slice(0, -1), [...lastRun, point]]
      },
      [[]]
    )
    .filter((run) => run.length > 0)

const widenLonePoint = (run: Point[]): Point[] => {
  if (run.length > 1) return run
  const [[x, y]] = run
  return [
    [x - LONE_MONTH_HALF_WIDTH, y],
    [x + LONE_MONTH_HALF_WIDTH, y]
  ]
}

const areaOf = (points: (MonthlyPointVM | null)[]): AreaVM => {
  const runs = consecutiveRunsOf(
    points.map((point, index) =>
      point
        ? [(index + 0.5) * MONTH_WIDTH, AREA_HEIGHT * (1 - point.height / 100)]
        : null
    )
  ).map(widenLonePoint)
  return {
    line: runs.map(smoothLineOf).join(' '),
    fill: runs.map(closedUnder).join(' ')
  }
}

const hasValues = (data: MonthlyValueVM[]): boolean =>
  data.some(({ value }) => value > 0)

export const monthlyValuesOf = <Metric extends string>(
  data: Array<{ month: string } & Record<Metric, number>>,
  metric: Metric
): MonthlyValueVM[] =>
  data.map((item) => ({ month: item.month, value: item[metric] }))

export const getMonthlyChartVM = (
  current: MonthlyValueVM[],
  previous: MonthlyValueVM[],
  format: DashboardFormat
): MonthlyChartVM => {
  const currentByMonth = valuesByMonth(current)
  const previousByMonth = valuesByMonth(previous)
  const scale = scaleOf(
    [...currentByMonth.values(), ...previousByMonth.values()],
    format
  )
  const pointOf = (value: number | undefined): MonthlyPointVM | null =>
    value === undefined
      ? null
      : {
          height: Math.round((value / scale) * 1000) / 10,
          label: formatDashboardValue(value, format)
        }
  const months = MONTH_LABELS.map((label, index) => ({
    index,
    label,
    shortLabel: label[0],
    current: pointOf(currentByMonth.get(index)),
    previous: pointOf(previousByMonth.get(index))
  }))
  return {
    ticks: ticksOf(scale, format),
    months,
    hasPrevious: hasValues(previous),
    currentArea: areaOf(months.map((month) => month.current)),
    previousArea: areaOf(months.map((month) => month.previous))
  }
}
