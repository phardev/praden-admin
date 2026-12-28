import type { RevenueByTaxRateVM } from '@adapters/primary/view-models/dashboard/get-dashboard/getDashboardVM'

const DELIVERY_COLOR = '#3b82f6'
const UNKNOWN_TAX_RATE_COLOR = '#cdbac5'
const PRODUCT_TAX_RATE_COLORS: Record<number, string> = {
  0: '#94a3b8',
  2.1: '#0ea5a4',
  5.5: '#7c3aed',
  10: '#f59e0b',
  20: '#cd1d8d'
}

export const taxRateColorOf = ({
  kind,
  percentTaxRate
}: Pick<RevenueByTaxRateVM, 'kind' | 'percentTaxRate'>): string =>
  kind === 'DELIVERY'
    ? DELIVERY_COLOR
    : (PRODUCT_TAX_RATE_COLORS[percentTaxRate] ?? UNKNOWN_TAX_RATE_COLOR)
