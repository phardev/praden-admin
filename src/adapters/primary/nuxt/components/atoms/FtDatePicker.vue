<template lang="pug">
VCalendarDatePicker(
  v-model="date"
  v-bind="{ ...attrs, ...$attrs }"
  locale="fr"
  @dayclick="onDayClick"
)
</template>

<script setup lang="ts">
import { DatePicker as VCalendarDatePicker } from 'v-calendar'
import type {
  DatePickerDate,
  DatePickerRangeObject
} from 'v-calendar/dist/types/src/use/datePicker'
import 'v-calendar/dist/style.css'

const props = defineProps({
  modelValue: {
    type: [Date, Object] as PropType<
      DatePickerDate | DatePickerRangeObject | null
    >,
    default: null
  },
  isEndDate: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:model-value', 'close'])

const date = computed({
  get: () => props.modelValue,
  set: (value) => {
    if (!value) {
      emit('update:model-value', null)
      return
    }
    const tmp = new Date(value)
    if (props.isEndDate) {
      tmp.setHours(23, 59, 59, 999)
    }
    const timestamp = tmp.getTime()
    emit('update:model-value', timestamp)
    emit('close')
  }
})

const attrs = {
  transparent: true,
  borderless: true,
  color: 'primary',
  'is-dark': { selector: 'html', darkClass: 'dark' },
  'first-day-of-week': 2
}
const onDayClick = (day: any, event: MouseEvent) => {
  if (event?.target instanceof HTMLElement) {
    event.target.blur()
  }
}
</script>

<style>
.vc-primary {
  --vc-accent-50: rgb(var(--color-primary-50));
  --vc-accent-100: rgb(var(--color-primary-100));
  --vc-accent-200: rgb(var(--color-primary-200));
  --vc-accent-300: rgb(var(--color-primary-300));
  --vc-accent-400: rgb(var(--color-primary-400));
  --vc-accent-500: rgb(var(--color-primary-500));
  --vc-accent-600: rgb(var(--color-primary-600));
  --vc-accent-700: rgb(var(--color-primary-700));
  --vc-accent-800: rgb(var(--color-primary-800));
  --vc-accent-900: rgb(var(--color-primary-900));
}
</style>
