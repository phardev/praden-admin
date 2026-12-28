<template lang="pug">
DashboardReveal(:delay="delay")
  .dashboard-card(:class="{ 'dashboard-card--still': still }")
    header.dashboard-card__header(v-if="title")
      div
        h3.dashboard-card__title {{ title }}
        p.dashboard-card__subtitle(v-if="subtitle") {{ subtitle }}
      slot(name="actions")
    .dashboard-card__body
      slot
</template>

<script lang="ts" setup>
withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    delay?: number
    still?: boolean
  }>(),
  { title: undefined, subtitle: undefined, delay: 0, still: false }
)
</script>

<style scoped>
.dashboard-card {
  height: 100%;
  border: 1px solid rgb(59 10 42 / 8%);
  border-radius: 14px;
  background: white;
  box-shadow:
    0 1px 2px rgb(59 10 42 / 4%),
    0 10px 28px -16px rgb(59 10 42 / 12%);
  transition:
    transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1),
    box-shadow 0.3s;
}

.dashboard-card:not(.dashboard-card--still):hover {
  box-shadow:
    0 1px 2px rgb(59 10 42 / 5%),
    0 18px 36px -18px rgb(182 32 122 / 22%);
  transform: translateY(-2px);
}

.dashboard-card__header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px 12px;
  padding: 18px 20px 0;
}

.dashboard-card__title {
  color: #3b0a2a;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.005em;
  line-height: 22px;
}

.dashboard-card__subtitle {
  margin-top: 2px;
  color: #7a6470;
  font-size: 12px;
  line-height: 16px;
}

.dashboard-card__body {
  padding: 16px 20px 20px;
}

@media (max-width: 639px) {
  .dashboard-card__header {
    padding: 16px 16px 0;
  }

  .dashboard-card__body {
    padding: 14px 16px 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dashboard-card:not(.dashboard-card--still):hover {
    transform: none;
  }
}
</style>
