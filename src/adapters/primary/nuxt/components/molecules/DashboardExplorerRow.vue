<template lang="pug">
component.explorer-row(
  :is="interactive ? 'button' : 'div'"
  :type="interactive ? 'button' : undefined"
  :aria-expanded="interactive ? item.isExplored : undefined"
  :class="{ 'explorer-row--interactive': interactive, 'explorer-row--explored': item.isExplored }"
)
  span.explorer-row__name
    | {{ item.name }}
    span.explorer-row__share(v-if="showShare") {{ $t('dashboard.explorer.share', { share: item.share }) }}
  span.explorer-row__count
    | {{ item.count }}
    UIcon.explorer-row__chevron(
      v-if="interactive"
      :class="{ 'explorer-row__chevron--open': accordion && item.isExplored }"
      name="i-heroicons-chevron-right-20-solid"
    )
  DashboardRankingBar.explorer-row__bar(:width="item.width" :index="index" :light="light")
</template>

<script lang="ts" setup>
import type { ExplorerItemVM } from '@adapters/primary/view-models/dashboard/category-explorer/getCategoryExplorerVM'

withDefaults(
  defineProps<{
    item: ExplorerItemVM
    index: number
    interactive?: boolean
    accordion?: boolean
    showShare?: boolean
    light?: boolean
  }>(),
  { interactive: false, accordion: false, showShare: false, light: false }
)
</script>

<style scoped>
.explorer-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 5px 10px;
  width: 100%;
  padding: 8px 10px;
  border: 1px solid transparent;
  border-radius: 9px;
  color: #3b0a2a;
  text-align: left;
}

.explorer-row--interactive {
  transition:
    background 0.2s,
    border-color 0.2s;
}

.explorer-row--interactive:hover {
  background: #fcf6f9;
}

.explorer-row--interactive:focus-visible {
  outline: 2px solid #e450b5;
  outline-offset: -2px;
}

.explorer-row--explored {
  border-color: rgb(205 29 141 / 45%);
  background: #fcf3fa;
}

.explorer-row__name {
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 500;
  line-height: 17px;
}

.explorer-row__share {
  display: block;
  color: #7a6470;
  font-size: 11px;
  font-weight: 400;
}

.explorer-row__count {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  white-space: nowrap;
}

.explorer-row__chevron {
  width: 16px;
  height: 16px;
  color: #b6207a;
  transition: transform 0.2s;
}

.explorer-row__chevron--open {
  transform: rotate(90deg);
}

.explorer-row__bar {
  grid-column: 1 / -1;
}

@media (max-width: 639px) {
  .explorer-row {
    padding: 11px 6px;
  }
}
</style>
