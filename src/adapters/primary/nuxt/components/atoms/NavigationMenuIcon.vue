<template lang="pug">
svg(
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.8"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
)
  path(:d="NAVIGATION_MENU_ICONS[name]")
</template>

<script lang="ts" setup>
import { NAVIGATION_MENU_ICONS } from '@adapters/primary/view-models/navigation-menu/navigation-menu-icons/navigationMenuIcons'

defineProps<{ name: string }>()
</script>
