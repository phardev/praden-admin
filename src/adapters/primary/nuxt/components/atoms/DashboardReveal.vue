<template lang="pug">
.dashboard-reveal(
  :class="{ 'dashboard-reveal--revealed': isRevealed }"
  :style="{ '--dashboard-reveal-delay': `${delay}ms` }"
)
  slot
</template>

<script lang="ts" setup>
import { useIsRevealed } from '@adapters/primary/nuxt/composables/useRevealOnScroll'

withDefaults(defineProps<{ delay?: number }>(), { delay: 0 })

const isRevealed = useIsRevealed()
</script>

<style scoped>
.dashboard-reveal {
  min-width: 0;
  opacity: 0;
  transform: translateY(16px);
  transition:
    opacity 0.6s ease,
    transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1);
  transition-delay: var(--dashboard-reveal-delay);
}

.dashboard-reveal--revealed {
  opacity: 1;
  transform: none;
}
</style>
