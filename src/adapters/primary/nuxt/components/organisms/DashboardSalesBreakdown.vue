<template lang="pug">
DashboardCard(v-if="isMobile")
  .sales-breakdown__tabs(role="tablist")
    button.sales-breakdown__tab(
      v-for="breakdown in breakdowns"
      :key="breakdown.name"
      type="button"
      role="tab"
      :aria-selected="breakdown.name === selectedName"
      :class="{ 'sales-breakdown__tab--selected': breakdown.name === selectedName }"
      @click="select(breakdown.name)"
    ) {{ breakdown.tab }}
  div(role="tabpanel" :aria-label="selectedBreakdown.title")
    DashboardDonut(
      :key="selectedName"
      :donut="selectedBreakdown.donut"
      layout="stacked"
      :size="180"
      :lead-caption="$t('dashboard.leader')"
      :max-items="isExpanded ? undefined : COLLAPSED_ITEMS"
    )
    UButton.mt-2(
      v-if="selectedBreakdown.donut.items.length > COLLAPSED_ITEMS"
      color="primary"
      variant="outline"
      size="lg"
      block
      :aria-expanded="isExpanded"
      @click="isExpanded = !isExpanded"
    ) {{ isExpanded ? $t('dashboard.sections.breakdown.showLess') : $t('dashboard.sections.breakdown.showAll', { count: selectedBreakdown.donut.items.length }) }}
.sales-breakdown__cards(v-else)
  DashboardCard(
    v-for="(breakdown, index) in breakdowns"
    :key="breakdown.name"
    :title="breakdown.title"
    :delay="60 + index * 80"
  )
    DashboardDonut.sales-breakdown__donut(
      :donut="breakdown.donut"
      :size="220"
      :lead-caption="$t('dashboard.leader')"
    )
</template>

<script lang="ts" setup>
import { useIsMobile } from '@adapters/primary/nuxt/composables/useIsMobile'
import {
  DONUT_COLORS,
  type DonutSlice,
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
  laboratories: OrderByLaboratory[]
}>()

const { t } = useI18n()
const isMobile = useIsMobile()
const selectedName = ref<BreakdownName>('categories')
const isExpanded = ref(false)

const donutOf = (slices: DonutSlice[], colors: string[]) => {
  const otherLabel = t('dashboard.others')
  return getDonutVM(groupSmallestSlices(slices, otherLabel), {
    colors,
    otherLabel
  })
}

const categoriesBreakdown = computed(() => ({
  name: 'categories' as const,
  tab: t('dashboard.sections.breakdown.categories'),
  title: t('dashboard.categoriesDistribution'),
  donut: donutOf(
    props.categories.map(({ name, count }: ProductByCategory) => ({
      label: name,
      value: count
    })),
    DONUT_COLORS
  )
}))

const laboratoriesBreakdown = computed(() => ({
  name: 'laboratories' as const,
  tab: t('dashboard.sections.breakdown.laboratories'),
  title: t('dashboard.laboratoriesDistribution'),
  donut: donutOf(
    props.laboratories.map(({ laboratoryName, count }: OrderByLaboratory) => ({
      label: laboratoryName,
      value: count
    })),
    LABORATORY_COLORS
  )
}))

const breakdowns = computed(() => [
  categoriesBreakdown.value,
  laboratoriesBreakdown.value
])
const selectedBreakdown = computed(() =>
  selectedName.value === 'categories'
    ? categoriesBreakdown.value
    : laboratoriesBreakdown.value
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
