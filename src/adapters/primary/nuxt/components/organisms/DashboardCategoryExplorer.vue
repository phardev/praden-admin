<template lang="pug">
DashboardCard(:title="$t('dashboard.explorer.title')" :subtitle="$t('dashboard.explorer.hint')" :delay="60" still)
  template(#actions)
    nav.category-explorer__breadcrumb(:aria-label="$t('dashboard.explorer.breadcrumb')")
      ol
        li {{ rootName ?? $t('dashboard.explorer.allUniverses') }}
        li(v-for="name in exploredNames" :key="name") {{ name }}
  p.category-explorer__note(v-if="explorer.universes.length > 0") {{ $t('dashboard.overlappingCategories') }}
  p.category-explorer__empty(v-if="explorer.universes.length === 0") {{ $t('dashboard.noData') }}
  ul.category-explorer__accordion(v-else-if="isMobile")
    li(v-for="(universe, index) in explorer.universes" :key="universe.uuid")
      DashboardExplorerRow(
        :item="universe"
        :index="index"
        interactive
        accordion
        :share-label="universeShareOf(universe)"
        @click="toggleUniverse(universe)"
      )
      DashboardExplorerLevel.category-explorer__nested(
        v-if="universe.isExplored"
        :level="explorer.categories"
        interactive
        accordion
        @explore="toggleCategory"
        @retry="openUniverse(universe)"
      )
        template(#nested)
          DashboardExplorerLevel.category-explorer__nested(
            :level="explorer.subCategories"
            light
            @retry="retryCategory"
          )
  .category-explorer__columns(v-else)
    div
      h4.category-explorer__caption {{ rootName ? $t('dashboard.explorer.categoriesOf', { name: rootName }) : $t('dashboard.explorer.universes') }}
      ul.category-explorer__universes
        li(v-for="universe in explorer.universes" :key="universe.uuid")
          button.category-explorer__universe(
            type="button"
            :class="{ 'category-explorer__universe--explored': universe.isExplored }"
            :aria-pressed="universe.isExplored"
            @click="openUniverseAndTopCategory(universe)"
          )
            span.category-explorer__universe-name
              | {{ universe.name }}
              small {{ universeShareOf(universe) }}
            span.category-explorer__universe-count {{ $t('dashboard.explorer.boxes', { count: universe.count }, universe.boxes) }}
    div
      h4.category-explorer__caption {{ categoriesCaption }}
      DashboardExplorerLevel(
        :level="explorer.categories"
        :unexplored-message="$t('dashboard.explorer.chooseUniverse')"
        interactive
        @explore="openCategory"
        @retry="retryUniverse"
      )
    div
      h4.category-explorer__caption {{ subCategoriesCaption }}
      DashboardExplorerLevel(
        :level="explorer.subCategories"
        :unexplored-message="$t('dashboard.explorer.chooseCategory')"
        light
        @retry="retryCategory"
      )
</template>

<script lang="ts" setup>
import { useIsMobile } from '@adapters/primary/nuxt/composables/useIsMobile'
import { useIsRevealed } from '@adapters/primary/nuxt/composables/useRevealOnScroll'
import {
  type ExplorerItemVM,
  getCategoryExplorerVM
} from '@adapters/primary/view-models/dashboard/category-explorer/getCategoryExplorerVM'
import { shareOfParentKeyOf } from '@adapters/primary/view-models/dashboard/category-explorer/shareOfParentKey'
import type { DashboardParams } from '@core/gateways/dashboardGateway'
import { exploreCategory } from '@core/usecases/dashboard/category-exploration/explore-category/exploreCategory'
import { exploreTopCategory } from '@core/usecases/dashboard/category-exploration/explore-top-category/exploreTopCategory'
import { exploreUniverse } from '@core/usecases/dashboard/category-exploration/explore-universe/exploreUniverse'
import { leaveCategory } from '@core/usecases/dashboard/category-exploration/leave-category/leaveCategory'
import { leaveUniverse } from '@core/usecases/dashboard/category-exploration/leave-universe/leaveUniverse'
import { useDashboardGateway } from '../../../../../../gateways/dashBoardGateway'

const props = defineProps<{
  params: DashboardParams
  rootName?: string
}>()

const { t } = useI18n()
const isMobile = useIsMobile()
const isRevealed = useIsRevealed()
const explorer = computed(() => getCategoryExplorerVM())

const exploredUniverse = computed(() =>
  explorer.value.universes.find(({ isExplored }) => isExplored)
)
const exploredCategory = computed(() =>
  explorer.value.categories.items.find(({ isExplored }) => isExplored)
)
const exploredNames = computed(() =>
  [exploredUniverse.value, exploredCategory.value].flatMap((item) =>
    item ? [item.name] : []
  )
)

const universeShareOf = ({ share }: ExplorerItemVM): string =>
  props.rootName
    ? t(shareOfParentKeyOf(props.rootName), { share, name: props.rootName })
    : t('dashboard.explorer.share', { share })

const captionOf = (name: string | undefined, isSubLevel: boolean): string => {
  const level = isSubLevel ? 'subCategories' : 'categories'
  return name
    ? t(`dashboard.explorer.${level}Of`, { name })
    : t(`dashboard.explorer.${level}`)
}

const categoriesCaption = computed(() =>
  captionOf(exploredUniverse.value?.name, !!props.rootName)
)
const subCategoriesCaption = computed(() =>
  captionOf(exploredCategory.value?.name, true)
)

const openUniverse = (universe: ExplorerItemVM) =>
  exploreUniverse(universe.uuid, props.params, useDashboardGateway())

const openCategory = (category: ExplorerItemVM) =>
  exploreCategory(category.uuid, props.params, useDashboardGateway())

const openUniverseAndTopCategory = async (universe: ExplorerItemVM) => {
  await openUniverse(universe)
  await exploreTopCategory(props.params, useDashboardGateway())
}

const toggleUniverse = (universe: ExplorerItemVM) =>
  universe.isExplored ? leaveUniverse() : openUniverse(universe)

const toggleCategory = (category: ExplorerItemVM) =>
  category.isExplored ? leaveCategory() : openCategory(category)

const retryUniverse = () => {
  if (exploredUniverse.value) openUniverseAndTopCategory(exploredUniverse.value)
}

const retryCategory = () => {
  if (exploredCategory.value) openCategory(exploredCategory.value)
}

const exploreFirstUniverse = () => {
  const [firstUniverse] = explorer.value.universes
  if (isMobile.value || exploredUniverse.value || !firstUniverse) return
  openUniverseAndTopCategory(firstUniverse)
}

watch(isRevealed, (revealed) => revealed && exploreFirstUniverse(), {
  immediate: true
})
</script>

<style scoped>
.category-explorer__breadcrumb {
  align-self: center;
  color: #7a6470;
  font-size: 13px;
}

.category-explorer__breadcrumb li {
  display: inline;
}

.category-explorer__breadcrumb li + li {
  color: #3b0a2a;
  font-weight: 600;
}

.category-explorer__breadcrumb li + li::before {
  margin: 0 6px;
  color: #7a6470;
  font-weight: 400;
  content: '›';
}

.category-explorer__breadcrumb li:nth-child(3) {
  color: #b6207a;
}

.category-explorer__columns {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr) minmax(0, 1.1fr);
  align-items: start;
  gap: 24px;
}

.category-explorer__caption {
  margin-bottom: 10px;
  color: #85707b;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.category-explorer__universes {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 560px;
  padding: 2px;
  overflow-y: auto;
}

.category-explorer__universe {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 10px 12px;
  border: 1px solid rgb(59 10 42 / 10%);
  border-radius: 10px;
  color: #3b0a2a;
  font-size: 14px;
  font-weight: 600;
  text-align: left;
  transition:
    background 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;
}

.category-explorer__universe:hover {
  border-color: rgb(205 29 141 / 35%);
}

.category-explorer__universe:focus-visible {
  outline: 2px solid #e450b5;
  outline-offset: 1px;
}

.category-explorer__universe--explored {
  border-color: #cd1d8d;
  background: #cd1d8d;
  box-shadow: 0 8px 20px -10px rgb(205 29 141 / 70%);
  color: white;
}

.category-explorer__universe-name {
  min-width: 0;
}

.category-explorer__universe-name small {
  display: block;
  color: #7a6470;
  font-size: 11px;
  font-weight: 400;
}

.category-explorer__universe--explored small {
  color: rgb(255 255 255 / 85%);
}

.category-explorer__universe-count {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.category-explorer__accordion > li + li {
  border-top: 1px solid rgb(59 10 42 / 6%);
}

.category-explorer__nested {
  margin: 4px 0 8px 10px;
  padding-left: 8px;
  border-left: 2px solid #f9d1f0;
}

.category-explorer__note {
  margin-bottom: 14px;
  color: #7a6470;
  font-size: 13px;
}

.category-explorer__empty {
  color: #7a6470;
  font-size: 13px;
}

@media (max-width: 1100px) {
  .category-explorer__columns {
    grid-template-columns: 1fr;
  }

  .category-explorer__universes {
    max-height: 320px;
  }
}
</style>
