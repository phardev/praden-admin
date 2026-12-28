import { useStatsStore } from '@store/statsStore'

export const leaveCategory = (): void => {
  useStatsStore().exploreCategory(undefined)
}
