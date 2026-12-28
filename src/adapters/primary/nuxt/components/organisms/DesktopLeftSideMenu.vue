<template lang="pug">
aside.side-menu.hidden(
  class="md:flex"
  :class="{ 'side-menu--collapsed': menu.isCollapsed }"
)
  div.side-menu__brand
    navigation-menu-brand(
      :logo="menu.logo"
      :title="menu.title"
      :is-compact="menu.isCollapsed"
    )
  navigation-menu.side-menu__entries(
    :sections="menu.sections"
    :is-compact="menu.isCollapsed"
    @point="showTooltip"
    @leave="hideTooltip"
  )
  div.side-menu__footer
    button.side-menu__resize(
      type="button"
      :aria-label="resizeLabel"
      @click="menu.isCollapsed ? expand() : collapse()"
      @mouseenter="showTooltip($event.currentTarget, resizeLabel)"
      @mouseleave="hideTooltip"
      @focus="showTooltip($event.currentTarget, resizeLabel)"
      @blur="hideTooltip"
    )
      navigation-menu-icon.side-menu__resize-icon(name="collapse")
      span(v-if="!menu.isCollapsed") {{ resizeLabel }}
  navigation-menu-tooltip(
    :anchor="menu.isCollapsed ? tooltipAnchor : undefined"
    :label="tooltipLabel"
  )
</template>

<script lang="ts" setup>
import type { GetNavigationMenuVM } from '@adapters/primary/view-models/navigation-menu/get-navigation-menu/getNavigationMenuVM'
import { collapseNavigationMenu } from '@core/usecases/navigation-menu/navigation-menu-collapsing/collapseNavigationMenu'
import { expandNavigationMenu } from '@core/usecases/navigation-menu/navigation-menu-expanding/expandNavigationMenu'
import { useNavigationMenuPreferencesGateway } from '../../../../../../gateways/navigationMenuPreferencesGateway'

const props = defineProps<{ menu: GetNavigationMenuVM }>()

const { t } = useI18n()

const resizeLabel = computed(() =>
  props.menu.isCollapsed
    ? t('navigationMenu.expand')
    : t('navigationMenu.collapse')
)

const tooltipAnchor = shallowRef<HTMLElement | undefined>(undefined)
const tooltipLabel = ref('')

const showTooltip = (anchor: EventTarget | null, label: string) => {
  tooltipAnchor.value = anchor as HTMLElement
  tooltipLabel.value = label
}

const hideTooltip = () => {
  tooltipAnchor.value = undefined
}

const collapse = () => {
  hideTooltip()
  collapseNavigationMenu(useNavigationMenuPreferencesGateway())
}

const expand = () => {
  hideTooltip()
  expandNavigationMenu(useNavigationMenuPreferencesGateway())
}
</script>

<style scoped>
.side-menu {
  position: sticky;
  top: 0;
  flex-direction: column;
  width: 264px;
  height: 100vh;
  border-right: 1px solid rgb(59 10 42 / 7%);
  background: linear-gradient(180deg, #fff 0%, #fdf6fa 100%);
  transition: width 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.side-menu--collapsed {
  width: 76px;
}

.side-menu__brand {
  flex: none;
  margin: 0 12px;
  padding: 20px 6px 18px;
  overflow: hidden;
  border-bottom: 1px solid rgb(59 10 42 / 7%);
  white-space: nowrap;
}

.side-menu--collapsed .side-menu__brand {
  padding-inline: 0;
}

.side-menu__entries {
  flex: 1;
  min-height: 0;
  padding: 6px 12px 12px;
  overflow: hidden auto;
  scrollbar-width: thin;
}

.side-menu__footer {
  flex: none;
  padding: 12px;
  border-top: 1px solid rgb(59 10 42 / 7%);
}

.side-menu__resize {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: 38px;
  padding: 0 12px;
  overflow: hidden;
  border: 1px solid rgb(59 10 42 / 8%);
  border-radius: 10px;
  background: #fff;
  color: #6f5a66;
  font-size: 13px;
  white-space: nowrap;
  transition: background 0.2s, color 0.2s;
}

.side-menu__resize:hover {
  background: #fbf0f6;
  color: theme('colors.customPrimary.700');
}

.side-menu__resize:focus-visible {
  outline: 2px solid theme('colors.primary11');
  outline-offset: 2px;
}

.side-menu__resize-icon {
  flex: none;
  width: 16px;
  height: 16px;
  transition: transform 0.35s;
}

.side-menu--collapsed .side-menu__resize {
  justify-content: center;
  padding: 0;
}

.side-menu--collapsed .side-menu__resize-icon {
  transform: scaleX(-1);
}

@media (prefers-reduced-motion: reduce) {
  .side-menu,
  .side-menu__resize,
  .side-menu__resize-icon {
    transition: none;
  }
}
</style>
