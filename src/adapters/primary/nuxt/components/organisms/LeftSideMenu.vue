<template lang="pug">
div.flex.min-h-screen
  mobile-left-side-menu(
    :menu="menu"
    :is-opened="isOpened"
    @close="close"
  )
  desktop-left-side-menu(:menu="menu")
</template>
<script lang="ts" setup>
import { getNavigationMenuVM } from '@adapters/primary/view-models/navigation-menu/get-navigation-menu/getNavigationMenuVM'
import { getNavigationMenu } from '@core/usecases/navigation-menu/navigation-menu-get/getNavigationMenu'
import { expandNavigationMenuGroup } from '@core/usecases/navigation-menu/navigation-menu-group-expanding/expandNavigationMenuGroup'
import { loadNavigationMenuPreferences } from '@core/usecases/navigation-menu/navigation-menu-preferences-loading/loadNavigationMenuPreferences'
import { useNavigationMenuGateway } from '../../../../../../gateways/navigationMenuGateway'
import { useNavigationMenuPreferencesGateway } from '../../../../../../gateways/navigationMenuPreferencesGateway'

defineProps({
  isOpened: {
    type: Boolean,
    default: () => {
      return false
    }
  }
})

const emit = defineEmits<{
  (e: 'close'): void
}>()

const route = useRoute()

loadNavigationMenuPreferences(useNavigationMenuPreferencesGateway())

onMounted(() => {
  getNavigationMenu(useNavigationMenuGateway())
})

const menu = computed(() => getNavigationMenuVM(route.path))

watch(
  [() => route.path, () => menu.value.activeGroup],
  ([, activeGroup]) => {
    if (!activeGroup) return
    expandNavigationMenuGroup(
      activeGroup,
      useNavigationMenuPreferencesGateway()
    )
  },
  { immediate: true }
)

const close = () => {
  emit('close')
}
</script>
