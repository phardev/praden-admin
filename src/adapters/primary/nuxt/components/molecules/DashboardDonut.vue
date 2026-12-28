<template lang="pug">
p.dashboard-donut__empty(v-if="!donut.leader") {{ $t('dashboard.noData') }}
.dashboard-donut(
  v-else
  :class="[`dashboard-donut--${layout}`, { 'dashboard-donut--revealed': isRevealed }]"
  :style="{ '--donut-size': `${size}px` }"
)
  .dashboard-donut__chart(aria-hidden="true")
    .dashboard-donut__ring(:style="{ background: donut.gradient }")
    .dashboard-donut__hole
      span.dashboard-donut__caption(v-if="leadCaption") {{ leadCaption }}
      span.dashboard-donut__percentage {{ donut.leader.percentage }}
      span.dashboard-donut__caption {{ donut.leader.label }}
  ul.dashboard-donut__legend
    li.dashboard-donut__item(
      v-for="(item, index) in displayedItems"
      :key="item.label"
      :style="{ '--item-index': index }"
    )
      span.dashboard-donut__color(:style="{ background: item.color }")
      span.dashboard-donut__label {{ item.label }}
      span.dashboard-donut__share {{ item.percentage }}
</template>

<script lang="ts" setup>
import { useIsRevealed } from '@adapters/primary/nuxt/composables/useRevealOnScroll'
import type { DonutVM } from '@adapters/primary/view-models/dashboard/donut/getDonutVM'

const props = withDefaults(
  defineProps<{
    donut: DonutVM
    layout?: 'side' | 'stacked'
    size?: number
    leadCaption?: string
    maxItems?: number
  }>(),
  {
    layout: 'side',
    size: 168,
    leadCaption: undefined,
    maxItems: Number.POSITIVE_INFINITY
  }
)

const isRevealed = useIsRevealed()
const displayedItems = computed(() =>
  props.donut.items.slice(0, props.maxItems)
)
</script>

<style scoped>
@property --dashboard-donut-sweep {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

.dashboard-donut {
  display: grid;
  align-items: center;
  justify-items: center;
  gap: 18px;
}

.dashboard-donut--side {
  grid-template-columns: var(--donut-size) minmax(0, 1fr);
  gap: 28px;
}

.dashboard-donut__empty {
  padding: 28px 16px;
  border: 1px dashed rgb(59 10 42 / 18%);
  border-radius: 10px;
  color: #7a6470;
  font-size: 13px;
  text-align: center;
}

.dashboard-donut__chart {
  position: relative;
  width: var(--donut-size);
  height: var(--donut-size);
}

.dashboard-donut__ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  mask: conic-gradient(#000 var(--dashboard-donut-sweep), transparent 0);
  transition: --dashboard-donut-sweep 1.3s cubic-bezier(0.45, 0, 0.2, 1) 0.15s;
}

.dashboard-donut--revealed .dashboard-donut__ring {
  --dashboard-donut-sweep: 360deg;
}

.dashboard-donut__hole {
  position: absolute;
  inset: 17.5%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0 6px;
  border-radius: 50%;
  background: white;
  text-align: center;
}

.dashboard-donut__percentage {
  color: #3b0a2a;
  font-size: 24px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 28px;
}

.dashboard-donut__caption {
  max-width: 96px;
  overflow: hidden;
  color: #7a6470;
  font-size: 11px;
  line-height: 14px;
  text-overflow: ellipsis;
}

.dashboard-donut__legend {
  width: 100%;
  min-width: 0;
}

.dashboard-donut__item {
  display: grid;
  grid-template-columns: 10px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  padding: 5px 6px;
  border-radius: 6px;
  color: #3b0a2a;
  font-size: 13px;
  line-height: 18px;
  opacity: 0;
  transform: translateX(8px);
  transition:
    opacity 0.5s ease,
    transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
  transition-delay: calc(var(--item-index) * 40ms);
}

.dashboard-donut--revealed .dashboard-donut__item {
  opacity: 1;
  transform: none;
}

.dashboard-donut__item:hover {
  background: #fcf6f9;
}

.dashboard-donut__color {
  width: 10px;
  height: 10px;
  border-radius: 3px;
}

.dashboard-donut__label {
  overflow-wrap: anywhere;
}

.dashboard-donut__share {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}
</style>
