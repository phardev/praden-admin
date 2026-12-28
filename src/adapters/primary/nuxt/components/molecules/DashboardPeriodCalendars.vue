<template lang="pug">
.flex.flex-col.gap-4(class="sm:flex-row")
  div
    .flex.items-center.justify-between.px-2
      span.text-sm.font-medium {{ $t('dashboard.filters.startDate') }}
      UButton(
        v-if="start"
        color="gray"
        variant="ghost"
        size="xs"
        icon="i-heroicons-x-mark-20-solid"
        :aria-label="$t('dashboard.filters.clearStartDate')"
        @click="start = null"
      )
    ft-date-picker(v-model="start")
  div
    .flex.items-center.justify-between.px-2
      span.text-sm.font-medium {{ $t('dashboard.filters.endDate') }}
      UButton(
        v-if="end"
        color="gray"
        variant="ghost"
        size="xs"
        icon="i-heroicons-x-mark-20-solid"
        :aria-label="$t('dashboard.filters.clearEndDate')"
        @click="end = null"
      )
    ft-date-picker(v-model="end" :is-end-date="true")
</template>

<script lang="ts" setup>
const start = defineModel<number | null>('start', { required: true })
const end = defineModel<number | null>('end', { required: true })
</script>
