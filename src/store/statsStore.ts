import { Dashboard, ProductByCategory } from '@core/entities/dashboard'
import { OperatorStatisticsReport } from '@core/entities/operatorStatistics'
import { Reminders } from '@core/entities/reminders'
import type { UUID } from '@core/types/types'
import { defineStore } from 'pinia'

export type OperatorMetric = 'orders' | 'lines' | 'boxes'

export type CategoryBreakdown =
  | { status: 'loading' }
  | { status: 'failed' }
  | { status: 'loaded'; categories: ProductByCategory[] }

export const useStatsStore = defineStore('StatsStore', {
  state: () => {
    return {
      dashboard: undefined as Dashboard | undefined,
      categoryBreakdowns: {} as Record<UUID, CategoryBreakdown>,
      exploredUniverseUuid: undefined as UUID | undefined,
      exploredCategoryUuid: undefined as UUID | undefined,
      reminders: undefined as Reminders | undefined,
      operatorStatistics: undefined as OperatorStatisticsReport | undefined,
      isLoadingOperatorStatistics: false,
      selectedOperatorUuid: undefined as string | undefined,
      selectedMetric: 'orders' as OperatorMetric
    }
  },
  actions: {
    setDashboard(dashboard: Dashboard) {
      this.dashboard = JSON.parse(JSON.stringify(dashboard))
    },
    setCategoryBreakdown(categoryUuid: UUID, breakdown: CategoryBreakdown) {
      this.categoryBreakdowns[categoryUuid] = JSON.parse(
        JSON.stringify(breakdown)
      )
    },
    exploreUniverse(universeUuid: UUID | undefined) {
      this.exploredUniverseUuid = universeUuid
      this.exploredCategoryUuid = undefined
    },
    exploreCategory(categoryUuid: UUID | undefined) {
      this.exploredCategoryUuid = categoryUuid
    },
    resetCategoryExploration() {
      this.categoryBreakdowns = {}
      this.exploredUniverseUuid = undefined
      this.exploredCategoryUuid = undefined
    },
    setReminders(reminders: Reminders) {
      this.reminders = JSON.parse(JSON.stringify(reminders))
    },
    setOperatorStatistics(report: OperatorStatisticsReport) {
      this.operatorStatistics = JSON.parse(JSON.stringify(report))
    },
    startLoadingOperatorStatistics() {
      this.isLoadingOperatorStatistics = true
    },
    stopLoadingOperatorStatistics() {
      this.isLoadingOperatorStatistics = false
    },
    selectOperator(operatorUuid: string | undefined) {
      this.selectedOperatorUuid = operatorUuid
    },
    selectMetric(metric: OperatorMetric) {
      this.selectedMetric = metric
    }
  }
})
