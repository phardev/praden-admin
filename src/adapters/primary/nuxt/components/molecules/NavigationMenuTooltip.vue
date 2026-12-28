<template lang="pug">
Teleport(to="body")
  div.tooltip.no-printme(
    v-if="anchor"
    aria-hidden="true"
    :style="{ top: `${top + height / 2}px`, left: `${right + 10}px` }"
  ) {{ label }}
</template>

<script lang="ts" setup>
import { useElementBounding } from '@vueuse/core'

const props = defineProps<{ anchor: HTMLElement | undefined; label: string }>()

const { top, right, height, update } = useElementBounding(() => props.anchor)

watch(() => props.anchor, update)
</script>

<style scoped>
.tooltip {
  position: fixed;
  z-index: 60;
  padding: 5px 9px;
  border-radius: 6px;
  background: theme('colors.primary12');
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  pointer-events: none;
  transform: translateY(-50%);
  white-space: nowrap;
}
</style>
