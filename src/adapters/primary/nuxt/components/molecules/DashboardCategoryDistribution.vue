<template lang="pug">
p.category-distribution__empty(v-if="items.length === 0") {{ $t('dashboard.noData') }}
div(v-else)
  p.category-distribution__note {{ $t('dashboard.overlappingCategories') }}
  ul.category-distribution__items
    li.category-distribution__item(v-for="(item, index) in displayedItems" :key="item.uuid")
      span.category-distribution__name {{ item.name }}
      span.category-distribution__share {{ item.share }}
      DashboardRankingBar.category-distribution__bar(:width="item.width" :index="index")
</template>

<script lang="ts" setup>
import type { CategoryDistributionItemVM } from '@adapters/primary/view-models/dashboard/category-distribution/getCategoryDistributionVM'

const props = withDefaults(
  defineProps<{
    items: CategoryDistributionItemVM[]
    maxItems?: number
  }>(),
  { maxItems: Number.POSITIVE_INFINITY }
)

const displayedItems = computed(() => props.items.slice(0, props.maxItems))
</script>

<style scoped>
.category-distribution__empty {
  padding: 28px 16px;
  border: 1px dashed rgb(59 10 42 / 18%);
  border-radius: 10px;
  color: #7a6470;
  font-size: 13px;
  text-align: center;
}

.category-distribution__note {
  margin-bottom: 12px;
  color: #7a6470;
  font-size: 13px;
}

.category-distribution__items {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 600px;
  overflow-y: auto;
}

.category-distribution__item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 5px 10px;
  padding: 6px;
  color: #3b0a2a;
  font-size: 13px;
  line-height: 18px;
}

.category-distribution__name {
  overflow-wrap: anywhere;
}

.category-distribution__share {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}

.category-distribution__bar {
  grid-column: 1 / -1;
}

@media (max-width: 639px) {
  .category-distribution__items {
    max-height: none;
  }
}
</style>
