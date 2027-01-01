<template lang="pug">
DashboardCard(:title="title" :delay="delay" still)
  p.dashboard-unavailable {{ reason }}
</template>

<script lang="ts" setup>
withDefaults(defineProps<{ title: string; reason: string; delay?: number }>(), {
  delay: 0
})
</script>

<style scoped>
.dashboard-unavailable {
  padding: 28px 16px;
  border: 1px dashed rgb(59 10 42 / 18%);
  border-radius: 10px;
  color: #7a6470;
  font-size: 13px;
  text-align: center;
}
</style>
