<template lang="pug">
TransitionRoot(as="template" :show="isOpened")
  Dialog.fixed.inset-0.z-40(
    as="div"
    class="md:hidden"
    :aria-label="$t('navigationMenu.label')"
    @close="close"
  )
    TransitionChild(
      as="template"
      enter="transition-opacity duration-300 motion-reduce:transition-none"
      enter-from="opacity-0"
      enter-to="opacity-100"
      leave="transition-opacity duration-300 motion-reduce:transition-none"
      leave-from="opacity-100"
      leave-to="opacity-0"
    )
      div.drawer-backdrop(aria-hidden="true" @click="close")
    TransitionChild(
      as="template"
      enter="drawer-slide"
      enter-from="-translate-x-full"
      enter-to="translate-x-0"
      leave="drawer-slide"
      leave-from="translate-x-0"
      leave-to="-translate-x-full"
    )
      DialogPanel.drawer
        div.drawer__head
          navigation-menu-brand.flex-1(
            :logo="menu.logo"
            :title="menu.title"
            @click="close"
          )
          button.drawer__close(
            type="button"
            :aria-label="$t('navigationMenu.close')"
            @click="close"
          )
            navigation-menu-icon.w-5.h-5(name="close")
        navigation-menu.drawer__entries(
          :sections="menu.sections"
          is-touch
          @navigate="close"
        )
        div.drawer__footer
          navigation-menu-entry(
            :name="$t('navigationMenu.shop')"
            icon="shop"
            :href="shopUrl"
            is-touch
            @click="close"
          )
          navigation-menu-entry(
            :name="$t('navigationMenu.logout')"
            icon="logout"
            is-touch
            @click="logout"
          )
</template>

<script lang="ts" setup>
import { useLogout } from '@adapters/primary/nuxt/composables/useLogout'
import type { GetNavigationMenuVM } from '@adapters/primary/view-models/navigation-menu/get-navigation-menu/getNavigationMenuVM'
import {
  Dialog,
  DialogPanel,
  TransitionChild,
  TransitionRoot
} from '@headlessui/vue'

defineProps<{ menu: GetNavigationMenuVM; isOpened: boolean }>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const shopUrl = useRuntimeConfig().public.SHOP_URL
const { logout } = useLogout()

const close = () => {
  emit('close')
}
</script>

<style scoped>
.drawer-backdrop {
  position: fixed;
  inset: 0;
  background: rgb(59 10 42 / 38%);
}

.drawer {
  position: fixed;
  inset: 0 auto 0 0;
  display: flex;
  flex-direction: column;
  width: 304px;
  max-width: 86vw;
  background: linear-gradient(180deg, #fff 0%, #fdf6fa 100%);
  box-shadow: 20px 0 40px -20px rgb(59 10 42 / 35%);
}

.drawer-slide {
  transition: transform 0.38s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.drawer__head {
  display: flex;
  flex: none;
  align-items: center;
  gap: 12px;
  padding: 14px 12px 14px 16px;
  border-bottom: 1px solid rgb(59 10 42 / 7%);
}

.drawer__close {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  color: theme('colors.primary12');
}

.drawer__close:hover {
  background: #fbf0f6;
}

.drawer__close:focus-visible {
  outline: 2px solid theme('colors.primary11');
  outline-offset: -2px;
}

.drawer__entries {
  flex: 1;
  min-height: 0;
  padding: 4px 12px 12px;
  overflow-y: auto;
}

.drawer__footer {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 4px;
  padding: 12px 12px 20px;
  border-top: 1px solid rgb(59 10 42 / 7%);
}

@media (prefers-reduced-motion: reduce) {
  .drawer-slide {
    transition: none;
  }
}
</style>
