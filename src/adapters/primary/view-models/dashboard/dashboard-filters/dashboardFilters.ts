import type { DashboardParams } from '@core/gateways/dashboardGateway'
import { formatCount } from '@utils/formatters'

export const DEFAULT_PRODUCT_LIMIT = 50

export interface FilterOption {
  uuid: string
  name: string
}

export interface DashboardFilters {
  category: FilterOption | null
  laboratory: FilterOption | null
  startDate: number | null
  endDate: number | null
  productLimit: number
  promotionOnly: boolean
}

export const defaultDashboardFilters = (): DashboardFilters => ({
  category: null,
  laboratory: null,
  startDate: null,
  endDate: null,
  productLimit: DEFAULT_PRODUCT_LIMIT,
  promotionOnly: false
})

const startOfDay = (timestamp: number): Date => {
  const day = new Date(timestamp)
  day.setHours(0, 0, 0, 0)
  return day
}

export const dashboardParamsOf = (
  filters: DashboardFilters
): DashboardParams => ({
  ...(filters.productLimit && { productLimit: filters.productLimit }),
  ...(filters.startDate && { startDate: startOfDay(filters.startDate) }),
  ...(filters.endDate && { endDate: new Date(filters.endDate) }),
  ...(filters.laboratory && { laboratoryUuid: filters.laboratory.uuid }),
  ...(filters.category && { categoryUuid: filters.category.uuid }),
  ...(filters.promotionOnly && { promotionOnly: true })
})

export const hasProductFilters = (filters: DashboardFilters): boolean =>
  !!filters.laboratory || !!filters.category || filters.promotionOnly

export const hasDateFilters = (filters: DashboardFilters): boolean =>
  !!filters.startDate || !!filters.endDate

export const isPeriodInverted = ({
  startDate,
  endDate
}: Pick<DashboardFilters, 'startDate' | 'endDate'>): boolean =>
  !!startDate && !!endDate && startOfDay(startDate) > new Date(endDate)

const formatDay = (timestamp: number): string =>
  new Date(timestamp).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })

export interface PeriodVM {
  start: string | null
  end: string | null
}

export const periodVMOf = ({
  startDate,
  endDate
}: Pick<DashboardFilters, 'startDate' | 'endDate'>): PeriodVM => ({
  start: startDate ? formatDay(startDate) : null,
  end: endDate ? formatDay(endDate) : null
})

export interface FilterChipVM {
  name: 'category' | 'laboratory' | 'period' | 'productLimit' | 'promotionOnly'
  labelKey: string
  values: Record<string, string>
  isActive: boolean
}

const periodChipOf = (filters: DashboardFilters): FilterChipVM => {
  const { start, end } = periodVMOf(filters)
  const chip = { name: 'period' as const, isActive: hasDateFilters(filters) }
  if (start && end)
    return {
      ...chip,
      labelKey: 'dashboard.filters.chips.period',
      values: { start, end }
    }
  if (start)
    return {
      ...chip,
      labelKey: 'dashboard.filters.chips.periodFrom',
      values: { start }
    }
  if (end)
    return {
      ...chip,
      labelKey: 'dashboard.filters.chips.periodUntil',
      values: { end }
    }
  return { ...chip, labelKey: 'dashboard.filters.period', values: {} }
}

const optionChipOf = (
  name: 'category' | 'laboratory',
  option: FilterOption | null,
  allKey: string
): FilterChipVM => ({
  name,
  labelKey: option ? 'dashboard.filters.chips.option' : allKey,
  values: option ? { name: option.name } : {},
  isActive: !!option
})

export const filterChipsOf = (filters: DashboardFilters): FilterChipVM[] => [
  optionChipOf('category', filters.category, 'dashboard.filters.allCategories'),
  optionChipOf(
    'laboratory',
    filters.laboratory,
    'dashboard.filters.allLaboratories'
  ),
  periodChipOf(filters),
  {
    name: 'productLimit',
    labelKey: 'dashboard.filters.chips.productLimit',
    values: { count: formatCount(filters.productLimit) },
    isActive: false
  },
  ...(filters.promotionOnly
    ? [
        {
          name: 'promotionOnly' as const,
          labelKey: 'dashboard.promotionOnly',
          values: {},
          isActive: true
        }
      ]
    : [])
]

const normalize = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

export const searchOptions = <Option extends { name: string }>(
  options: Option[],
  query: string
): Option[] => {
  const normalizedQuery = normalize(query)
  return options.filter(({ name }) => normalize(name).includes(normalizedQuery))
}
