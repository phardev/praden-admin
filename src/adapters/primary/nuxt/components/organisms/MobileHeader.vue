<template lang="pug">
header.mobile-header
  button.mobile-header__button(
    type="button"
    :aria-label="$t('navigationMenu.open')"
    @click="emit('open-menu')"
  )
    navigation-menu-icon.mobile-header__icon(name="menu")
  div.mobile-header__titles
    p.mobile-header__title(v-if="menu.activeLinkName") {{ menu.activeLinkName }}
    p.mobile-header__subtitle {{ menu.title }}
  button.mobile-header__button(
    v-if="canAccessAssistance"
    type="button"
    :aria-label="$t('assistance.report')"
    @click="open"
  )
    navigation-menu-icon.mobile-header__icon(name="report")
</template>

<script lang="ts" setup>
import { useAssistancePanel } from '@adapters/primary/nuxt/composables/useAssistancePanel'
import { usePermissions } from '@adapters/primary/nuxt/composables/usePermissions'
import { getNavigationMenuVM } from '@adapters/primary/view-models/navigation-menu/get-navigation-menu/getNavigationMenuVM'
import { PermissionResource } from '@core/entities/permissionResource'

const emit = defineEmits<{
  (e: 'open-menu'): void
}>()

const route = useRoute()
const menu = computed(() => getNavigationMenuVM(route.path))

const { hasPermission } = usePermissions()
const canAccessAssistance = computed(() =>
  hasPermission(PermissionResource.ASSISTANCE)
)
const { open } = useAssistancePanel()
</script>

<style scoped>
.mobile-header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 56px;
  padding: 0 8px;
  border-bottom: 1px solid rgb(59 10 42 / 7%);
  background: rgb(253 249 251 / 86%);
  backdrop-filter: blur(12px);
}

.mobile-header__button {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  color: theme('colors.primary12');
}

.mobile-header__button:hover {
  background: #f6edf2;
}

.mobile-header__button:focus-visible {
  outline: 2px solid theme('colors.primary11');
  outline-offset: -2px;
}

.mobile-header__icon {
  width: 22px;
  height: 22px;
}

.mobile-header__titles {
  flex: 1;
  min-width: 0;
}

.mobile-header__title,
.mobile-header__subtitle {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mobile-header__title {
  color: theme('colors.primary12');
  font-size: 16px;
  font-weight: 600;
  line-height: 20px;
}

.mobile-header__subtitle {
  color: #7a6470;
  font-size: 11px;
  line-height: 14px;
}

@media (min-width: 768px) {
  .mobile-header {
    display: none;
  }
}
</style>
