<template lang="pug">
section.dashboard-section(ref="target" :aria-label="title")
  DashboardReveal.dashboard-section__heading(v-if="title")
    h2.dashboard-section__title {{ title }}
    p.dashboard-section__subtitle(v-if="subtitle") {{ subtitle }}
  slot
</template>

<script lang="ts" setup>
import { useRevealOnScroll } from '@adapters/primary/nuxt/composables/useRevealOnScroll'

defineProps<{ title?: string; subtitle?: string }>()

const { target } = useRevealOnScroll()
</script>

<style scoped>
.dashboard-section__heading {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 2px 12px;
  margin: 44px 0 14px;
}

.dashboard-section__title {
  color: #3b0a2a;
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 26px;
}

.dashboard-section__subtitle {
  color: #7a6470;
  font-size: 13px;
}

@media (max-width: 639px) {
  .dashboard-section__heading {
    margin: 32px 0 12px;
  }

  .dashboard-section__title {
    width: 100%;
    font-size: 18px;
    line-height: 24px;
  }

  .dashboard-section__subtitle {
    font-size: 12px;
  }
}
</style>
