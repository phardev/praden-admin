<template lang="pug">
DashboardCard(v-if="isMobile")
  .sales-breakdown__tabs(role="tablist")
    button.sales-breakdown__tab(
      v-for="tab in tabs"
      :key="tab.name"
      type="button"
      role="tab"
      :aria-selected="tab.name === selectedName"
      :class="{ 'sales-breakdown__tab--selected': tab.name === selectedName }"
      @click="select(tab.name)"
    ) {{ tab.label }}
  div(role="tabpanel" :aria-label="selectedTab.title")
    DashboardCategoryDistribution(
      v-if="selectedName === 'categories'"
      :items="categoryDistribution"
      :max-items="maxItems"
    )
    DashboardDonut(
      v-else
      :donut="laboratoriesDonut"
      layout="stacked"
      :size="180"
      :lead-caption="$t('dashboard.leader')"
      :max-items="maxItems"
    )
    UButton.mt-2(
      v-if="selectedTab.itemCount > COLLAPSED_ITEMS"
      color="primary"
      variant="outline"
      size="lg"
      block
      :aria-expanded="isExpanded"
      @click="isExpanded = !isExpanded"
    ) {{ isExpanded ? $t('dashboard.sections.breakdown.showLess') : $t('dashboard.sections.breakdown.showAll', { count: selectedTab.itemCount }) }}
.sales-breakdown__cards(v-else)
  DashboardCard(:title="categoriesTab.title" :subtitle="$t('dashboard.boxesShare')" :delay="60")
    DashboardCategoryDistribution(:items="categoryDistribution")
  DashboardCard(:title="$t('dashboard.laboratoriesDistribution')" :subtitle="$t('dashboard.boxesShare')" :delay="140")
    DashboardDonut(
      :donut="laboratoriesDonut"
      :size="220"
      :lead-caption="$t('dashboard.leader')"
    )
</template>

<script lang="ts" setup>
import { useIsMobile } from '@adapters/primary/nuxt/composables/useIsMobile'
import { getCategoryDistributionVM } from '@adapters/primary/view-models/dashboard/category-distribution/getCategoryDistributionVM'
import {
  DONUT_COLORS,
  getDonutVM,
  groupSmallestSlices
} from '@adapters/primary/view-models/dashboard/donut/getDonutVM'
import type {
  OrderByLaboratory,
  ProductByCategory
} from '@core/entities/dashboard'

type BreakdownName = 'categories' | 'laboratories'

const COLLAPSED_ITEMS = 6
const LABORATORY_COLORS = [...DONUT_COLORS, ...DONUT_COLORS.slice(0, 4)]

const props = defineProps<{
  categories: ProductByCategory[]
  soldQuantity: number
  laboratories: OrderByLaboratory[]
  rootName?: string
}>()

const { t } = useI18n()
const isMobile = useIsMobile()
const selectedName = ref<BreakdownName>('categories')
const isExpanded = ref(false)

const categoryDistribution = computed(() =>
  getCategoryDistributionVM(props.categories, props.soldQuantity)
)

const laboratoriesDonut = computed(() => {
  const otherLabel = t('dashboard.others')
  const slices = props.laboratories.map(
    ({ laboratoryName, count }: OrderByLaboratory) => ({
      label: laboratoryName,
      value: count
    })
  )
  return getDonutVM(groupSmallestSlices(slices, otherLabel), {
    colors: LABORATORY_COLORS,
    otherLabel
  })
})

const categoriesTab = computed(() => ({
  name: 'categories' as const,
  label: props.rootName
    ? t('dashboard.sections.breakdown.categories')
    : t('dashboard.sections.breakdown.universes'),
  title: props.rootName
    ? t('dashboard.categoriesDistribution')
    : t('dashboard.universesDistribution'),
  itemCount: categoryDistribution.value.length
}))

const laboratoriesTab = computed(() => ({
  name: 'laboratories' as const,
  label: t('dashboard.sections.breakdown.laboratories'),
  title: t('dashboard.laboratoriesDistribution'),
  itemCount: laboratoriesDonut.value.items.length
}))

const tabs = computed(() => [categoriesTab.value, laboratoriesTab.value])
const selectedTab = computed(() =>
  selectedName.value === 'categories'
    ? categoriesTab.value
    : laboratoriesTab.value
)
const maxItems = computed(() =>
  isExpanded.value ? undefined : COLLAPSED_ITEMS
)

const select = (name: BreakdownName) => {
  selectedName.value = name
  isExpanded.value = false
}
</script>

<style scoped>
.sales-breakdown__cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr));
  gap: 16px;
}

.sales-breakdown__tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3px;
  margin-bottom: 18px;
  padding: 3px;
  border-radius: 11px;
  background: #f6edf2;
}

.sales-breakdown__tab {
  height: 36px;
  border-radius: 9px;
  color: #6f5a66;
  font-size: 13px;
  font-weight: 600;
}

.sales-breakdown__tab--selected {
  background: white;
  box-shadow: 0 1px 3px rgb(59 10 42 / 12%);
  color: #b6207a;
}
</style>
