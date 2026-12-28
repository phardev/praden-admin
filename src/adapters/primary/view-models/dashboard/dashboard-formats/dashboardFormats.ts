import { formatCount, formatCurrency } from '@utils/formatters'

export type DashboardFormat = 'count' | 'currency' | 'percentage'

export type EvolutionTone = 'positive' | 'negative' | 'neutral'

export interface EvolutionVM {
  label: string
  isIncrease: boolean
  tone: EvolutionTone
}

const NON_BREAKING_SPACE = '\u00a0'

export const formatPercentage = (
  value: number,
  fractionDigits: number = 1
): string =>
  `${value.toLocaleString('fr-FR', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits
  })}${NON_BREAKING_SPACE}%`

const FORMATTERS: Record<DashboardFormat, (value: number) => string> = {
  count: formatCount,
  currency: (value) => formatCurrency(value),
  percentage: (value) => formatPercentage(value)
}

export const formatDashboardValue = (
  value: number,
  format: DashboardFormat
): string => FORMATTERS[format](value)

const toneOf = (
  evolution: number,
  isIncreaseFavorable: boolean
): EvolutionTone => {
  if (evolution === 0) return 'neutral'
  return evolution > 0 === isIncreaseFavorable ? 'positive' : 'negative'
}

const roundTo = (value: number, fractionDigits: number): number =>
  Math.round(value * 10 ** fractionDigits) / 10 ** fractionDigits || 0

export const evolutionVMOf = (
  evolution: number,
  {
    fractionDigits = 1,
    isIncreaseFavorable = true
  }: { fractionDigits?: number; isIncreaseFavorable?: boolean } = {}
): EvolutionVM => {
  const rounded = roundTo(evolution, fractionDigits)
  return {
    label: `${rounded > 0 ? '+' : ''}${formatPercentage(rounded, fractionDigits)}`,
    isIncrease: rounded >= 0,
    tone: toneOf(rounded, isIncreaseFavorable)
  }
}
