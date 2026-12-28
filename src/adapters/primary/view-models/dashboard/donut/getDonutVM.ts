import { formatPercentage } from '@adapters/primary/view-models/dashboard/dashboard-formats/dashboardFormats'

export interface DonutSlice {
  label: string
  value: number
}

export interface DonutItemVM {
  label: string
  percentage: string
  color: string
}

export interface DonutVM {
  items: DonutItemVM[]
  gradient: string
  leader: { label: string; percentage: string } | null
}

export interface DonutOptions {
  colors?: string[]
  otherLabel?: string
}

export const DONUT_COLORS = [
  '#cd1d8d',
  '#7c3aed',
  '#f59e0b',
  '#0ea5a4',
  '#3b82f6',
  '#ecadd4',
  '#84cc16',
  '#f97316'
]
const SMALL_SLICE_COLORS = [
  '#cdbac5',
  '#d8c9d1',
  '#e3d7dd',
  '#ebe2e7',
  '#f0e9ed'
]
const OTHER_COLOR = '#eadfe5'
export const MAX_NAMED_SLICES = 12

const sumOf = (slices: DonutSlice[]): number =>
  slices.reduce((total, { value }) => total + value, 0)

export const groupSmallestSlices = (
  slices: DonutSlice[],
  otherLabel: string
): DonutSlice[] => {
  const sorted = [...slices].sort((a, b) => b.value - a.value)
  if (sorted.length <= MAX_NAMED_SLICES + 1) return sorted
  return [
    ...sorted.slice(0, MAX_NAMED_SLICES),
    { label: otherLabel, value: sumOf(sorted.slice(MAX_NAMED_SLICES)) }
  ]
}

const colorAt = (index: number, colors: string[]): string =>
  colors[index] ??
  SMALL_SLICE_COLORS[
    Math.min(index - colors.length, SMALL_SLICE_COLORS.length - 1)
  ]

const angleOf = (ratio: number): string => `${Math.round(ratio * 10000) / 100}%`

const gradientOf = (
  slices: DonutSlice[],
  colors: string[],
  total: number
): string => {
  const stops = slices.map((slice, index) => {
    const start = sumOf(slices.slice(0, index))
    return `${colors[index]} ${angleOf(start / total)} ${angleOf((start + slice.value) / total)}`
  })
  return `conic-gradient(${stops.join(', ')})`
}

const leaderOf = (slices: DonutSlice[]): DonutSlice =>
  slices.reduce((leader, slice) =>
    slice.value > leader.value ? slice : leader
  )

export const getDonutVM = (
  slices: DonutSlice[],
  { colors = DONUT_COLORS, otherLabel }: DonutOptions = {}
): DonutVM => {
  const total = sumOf(slices)
  if (total === 0) return { items: [], gradient: '', leader: null }
  const isOther = ({ label }: DonutSlice) => label === otherLabel
  const sliceColors = slices.map((slice, index) =>
    isOther(slice) ? OTHER_COLOR : colorAt(index, colors)
  )
  const leader = leaderOf(slices.filter((slice) => !isOther(slice)))
  return {
    items: slices.map(({ label, value }, index) => ({
      label,
      percentage: formatPercentage((value / total) * 100),
      color: sliceColors[index]
    })),
    gradient: gradientOf(slices, sliceColors, total),
    leader: {
      label: leader.label,
      percentage: formatPercentage((leader.value / total) * 100, 0)
    }
  }
}
