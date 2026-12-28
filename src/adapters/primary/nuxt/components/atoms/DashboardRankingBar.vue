<template lang="pug">
span.dashboard-ranking-bar(aria-hidden="true")
  span.dashboard-ranking-bar__fill(
    :class="{ 'dashboard-ranking-bar__fill--revealed': isRevealed, 'dashboard-ranking-bar__fill--light': light }"
    :style="{ '--dashboard-bar-width': `${width}%`, '--dashboard-bar-delay': `${Math.min(index, MAX_DELAYED_BARS) * 40}ms` }"
  )
</template>

<script lang="ts" setup>
import { useIsRevealed } from '@adapters/primary/nuxt/composables/useRevealOnScroll'

const MAX_DELAYED_BARS = 12

withDefaults(defineProps<{ width: number; index: number; light?: boolean }>(), {
  light: false
})

const isRevealed = useIsRevealed()
</script>

<style scoped>
.dashboard-ranking-bar {
  display: block;
  width: 100%;
  height: 5px;
  overflow: hidden;
  border-radius: 3px;
  background: #f6edf2;
}

.dashboard-ranking-bar__fill {
  display: block;
  width: 0;
  height: 100%;
  border-radius: 3px;
  background: #cd1d8d;
}

.dashboard-ranking-bar__fill--light {
  background: #e38ec3;
}

.dashboard-ranking-bar__fill--revealed {
  width: var(--dashboard-bar-width);
  animation: dashboard-bar-grow 1s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: var(--dashboard-bar-delay);
}

@keyframes dashboard-bar-grow {
  from {
    width: 0;
  }
}
</style>
