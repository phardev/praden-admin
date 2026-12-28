import { useStatsStore } from '@store/statsStore'

export const leaveUniverse = (): void => {
  useStatsStore().exploreUniverse(undefined)
}
