<template lang="pug">
.dashboard-filter-fields(:class="{ 'dashboard-filter-fields--stacked': stacked }")
  UFormGroup.dashboard-filter-fields__option(:label="$t('dashboard.filters.category')" name="category")
    FtAutocomplete(
      v-model="category"
      :options="categories"
      option-attribute="name"
      by="uuid"
      :search="searchCategories"
      :placeholder="$t('dashboard.filters.allCategories')"
    )
  UFormGroup.dashboard-filter-fields__option(:label="$t('dashboard.filters.laboratory')" name="laboratory")
    FtAutocomplete(
      v-model="laboratory"
      :options="laboratories"
      option-attribute="name"
      by="uuid"
      :search="searchLaboratories"
      :placeholder="$t('dashboard.filters.allLaboratories')"
    )
  UFormGroup.dashboard-filter-fields__period(
    :label="$t('dashboard.filters.period')"
    name="period"
    :error="isPeriodInverted(filters) && $t('dashboard.filters.invertedPeriod')"
  )
    DashboardPeriodField(v-model:start="startDate" v-model:end="endDate" :inline="stacked")
  UFormGroup.dashboard-filter-fields__limit(:label="$t('dashboard.filters.productLimit')" name="productLimit")
    UInput(v-model.number="productLimit" type="number" size="lg" :min="1" :max="100")
  label.dashboard-filter-fields__promotion
    UToggle(v-model="promotionOnly")
    | {{ $t('dashboard.promotionOnly') }}
</template>

<script lang="ts" setup>
import { getCategoriesVM } from '@adapters/primary/view-models/categories/get-categories/getCategoriesVM'
import {
  type DashboardFilters,
  type FilterOption,
  isPeriodInverted,
  searchOptions
} from '@adapters/primary/view-models/dashboard/dashboard-filters/dashboardFilters'
import { getLaboratoriesVM } from '@adapters/primary/view-models/laboratories/get-laboratories/getLaboratoriesVM'

withDefaults(defineProps<{ stacked?: boolean }>(), { stacked: false })

const filters = defineModel<DashboardFilters>({ required: true })

const fieldOf = <Name extends keyof DashboardFilters>(name: Name) =>
  computed<DashboardFilters[Name]>({
    get: () => filters.value[name],
    set: (value) => {
      filters.value = { ...filters.value, [name]: value }
    }
  })

const category = fieldOf('category')
const laboratory = fieldOf('laboratory')
const startDate = fieldOf('startDate')
const endDate = fieldOf('endDate')
const productLimit = fieldOf('productLimit')
const promotionOnly = fieldOf('promotionOnly')

const categories = computed<FilterOption[]>(() => getCategoriesVM().items)
const laboratories = computed<FilterOption[]>(() => getLaboratoriesVM().items)

const searchCategories = (query: string) =>
  searchOptions(categories.value, query)
const searchLaboratories = (query: string) =>
  searchOptions(laboratories.value, query)
</script>

<style scoped>
.dashboard-filter-fields {
  display: contents;
}

.dashboard-filter-fields__option {
  flex: 1.3 1 180px;
  min-width: 0;
}

.dashboard-filter-fields__period {
  flex: 1.5 1 270px;
  min-width: 0;
}

.dashboard-filter-fields__limit {
  flex: 0 1 100px;
}

.dashboard-filter-fields__promotion {
  display: flex;
  flex: none;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  color: #3b0a2a;
  font-size: 14px;
  white-space: nowrap;
  cursor: pointer;
}

.dashboard-filter-fields--stacked {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dashboard-filter-fields--stacked > * {
  flex: none;
}

.dashboard-filter-fields--stacked .dashboard-filter-fields__promotion {
  flex-direction: row-reverse;
  justify-content: space-between;
}
</style>
