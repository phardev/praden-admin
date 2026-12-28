<template lang="pug">
UButton(
  color="primary"
  variant="soft"
  size="lg"
  icon="i-heroicons-arrow-down-tray"
  :disabled="disabled"
  :aria-label="$t('dashboard.topProducts.downloadCsv')"
)
  span(class="max-sm:hidden") {{ $t('dashboard.topProducts.downloadCsv') }}
</template>

<script lang="ts" setup>
withDefaults(defineProps<{ disabled?: boolean }>(), { disabled: false })
</script>
