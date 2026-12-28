<template lang="pug">
div
  .explorer-level__skeletons(v-if="level.status === 'loading'" role="status" :aria-label="$t('dashboard.explorer.loading')")
    USkeleton.explorer-level__skeleton(v-for="index in SKELETON_COUNT" :key="index")
  .explorer-level__message(v-else-if="level.status === 'failed'")
    p {{ $t('dashboard.explorer.failed', { name: level.parentName }) }}
    UButton.mt-2(color="primary" variant="soft" size="sm" @click="emit('retry')") {{ $t('dashboard.explorer.retry') }}
  p.explorer-level__message(v-else-if="level.status === 'empty'") {{ $t('dashboard.explorer.noCategories', { name: level.parentName }) }}
  p.explorer-level__message(v-else-if="level.status === 'unexplored'") {{ unexploredMessage }}
  ul.explorer-level__items(v-else)
    li(v-for="(item, index) in level.items" :key="item.uuid")
      DashboardExplorerRow(
        :item="item"
        :index="index"
        :share-label="$t(shareOfParentKeyOf(level.parentName), { share: item.share, name: level.parentName })"
        :interactive="interactive"
        :accordion="accordion"
        :light="light"
        @click="interactive && emit('explore', item)"
      )
      slot(v-if="item.isExplored" name="nested")
</template>

<script lang="ts" setup>
import type {
  ExplorerItemVM,
  ExplorerLevelVM
} from '@adapters/primary/view-models/dashboard/category-explorer/getCategoryExplorerVM'
import { shareOfParentKeyOf } from '@adapters/primary/view-models/dashboard/category-explorer/shareOfParentKey'

const SKELETON_COUNT = 5

withDefaults(
  defineProps<{
    level: ExplorerLevelVM
    unexploredMessage?: string
    interactive?: boolean
    accordion?: boolean
    light?: boolean
  }>(),
  { unexploredMessage: '', interactive: false, accordion: false, light: false }
)

const emit = defineEmits<{
  explore: [item: ExplorerItemVM]
  retry: []
}>()
</script>

<style scoped>
.explorer-level__items,
.explorer-level__skeletons {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.explorer-level__skeleton {
  height: 36px;
  margin: 3px 10px;
}

.explorer-level__message {
  padding: 28px 16px;
  border: 1px dashed rgb(59 10 42 / 18%);
  border-radius: 10px;
  color: #7a6470;
  font-size: 13px;
  text-align: center;
}

@media (max-width: 639px) {
  .explorer-level__message {
    padding: 16px 12px;
  }
}
</style>
