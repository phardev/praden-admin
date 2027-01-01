<template lang="pug">
div
  template(v-if="isMobile")
    .dashboard-filters__chips
      button.dashboard-filters__chip.dashboard-filters__chip--main(type="button" @click="isPanelOpen = true")
        UIcon(name="i-heroicons-adjustments-horizontal")
        | {{ $t('dashboard.filters.title') }}
      button.dashboard-filters__chip(
        v-for="chip in chips"
        :key="chip.name"
        type="button"
        :class="{ 'dashboard-filters__chip--active': chip.isActive }"
        @click="isPanelOpen = true"
      ) {{ $t(chip.labelKey, chip.values) }}
    USlideover(
      v-model="isPanelOpen"
      side="bottom"
      :transition="!isMotionReduced"
      :ui="{ height: 'h-auto max-h-[88vh]', rounded: 'rounded-t-2xl', overlay: { background: 'bg-[#3b0a2a]/40' } }"
    )
      form.dashboard-filters__panel(:aria-label="$t('dashboard.filters.title')" @submit.prevent="applyFromPanel")
        .dashboard-filters__grab(aria-hidden="true")
        .flex.items-center.justify-between.mb-3
          h2.text-lg.font-semibold {{ $t('dashboard.filters.title') }}
          UButton(
            color="gray"
            variant="ghost"
            size="lg"
            icon="i-heroicons-x-mark"
            :aria-label="$t('dashboard.filters.close')"
            @click="isPanelOpen = false"
          )
        DashboardFilterFields(v-model="filters" stacked)
        .dashboard-filters__panel-actions
          UButton(color="gray" variant="soft" size="xl" block :disabled="isLoading" @click="resetFromPanel") {{ $t('common.reset') }}
          UButton(type="submit" size="xl" block :loading="isLoading" :disabled="isPeriodInvalid") {{ $t('dashboard.refresh') }}
  DashboardCard(v-else :delay="80" still)
    form.dashboard-filters__bar(:aria-label="$t('dashboard.filters.title')" @submit.prevent="emit('refresh')")
      DashboardFilterFields(v-model="filters")
      .dashboard-filters__actions
        UButton(
          color="gray"
          variant="ghost"
          size="lg"
          icon="i-heroicons-x-mark"
          :disabled="isLoading"
          @click="emit('reset')"
        ) {{ $t('common.reset') }}
        UButton(
          type="submit"
          size="lg"
          icon="i-heroicons-arrow-path"
          :loading="isLoading"
          :disabled="isPeriodInvalid"
        ) {{ $t('dashboard.refresh') }}
</template>

<script lang="ts" setup>
import { prefersReducedMotion } from '@adapters/primary/nuxt/composables/prefersReducedMotion'
import { useIsMobile } from '@adapters/primary/nuxt/composables/useIsMobile'
import {
  type DashboardFilters,
  filterChipsOf,
  isPeriodInverted
} from '@adapters/primary/view-models/dashboard/dashboard-filters/dashboardFilters'

const props = defineProps<{
  appliedFilters: DashboardFilters
  isLoading: boolean
}>()

const filters = defineModel<DashboardFilters>({ required: true })

const emit = defineEmits<{
  refresh: []
  reset: []
}>()

const isMobile = useIsMobile()
const isMotionReduced = prefersReducedMotion()
const isPanelOpen = ref(false)
const isPeriodInvalid = computed(() => isPeriodInverted(filters.value))
const chips = computed(() => filterChipsOf(props.appliedFilters))

const applyFromPanel = () => {
  isPanelOpen.value = false
  emit('refresh')
}

const resetFromPanel = () => {
  isPanelOpen.value = false
  emit('reset')
}
</script>

<style scoped>
.dashboard-filters__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px;
  margin: -2px -4px -6px;
}

.dashboard-filters__actions {
  display: flex;
  flex: none;
  gap: 6px;
  margin-left: auto;
}

.dashboard-filters__chips {
  display: flex;
  gap: 8px;
  margin: 0 -16px;
  padding: 2px 16px 4px;
  overflow-x: auto;
  scrollbar-width: none;
}

.dashboard-filters__chip {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 12px;
  border: 1px solid rgb(59 10 42 / 12%);
  border-radius: 999px;
  background: white;
  color: #3b0a2a;
  font-size: 13px;
  white-space: nowrap;
}

.dashboard-filters__chip--active {
  border-color: rgb(214 64 159 / 35%);
  background: #fcf3fa;
  color: #a01d6c;
  font-weight: 600;
}

.dashboard-filters__chip--main {
  border-color: #3b0a2a;
  background: #3b0a2a;
  color: white;
}

.dashboard-filters__panel {
  padding: 8px 16px 20px;
  overflow-y: auto;
  color: #3b0a2a;
}

.dashboard-filters__grab {
  width: 40px;
  height: 5px;
  margin: 4px auto 12px;
  border-radius: 3px;
  background: #e6d9e0;
}

.dashboard-filters__panel-actions {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 10px;
  margin-top: 20px;
}
</style>
