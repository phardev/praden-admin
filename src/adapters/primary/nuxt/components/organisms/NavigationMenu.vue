<template lang="pug">
nav.menu(ref="menuElement" :aria-label="$t('navigationMenu.label')")
  div(v-for="section in sections" :key="section.title")
    hr.menu__separator(v-if="isCompact")
    button.menu__title(
      v-else
      type="button"
      :class="{ 'menu__title--touch': isTouch }"
      :aria-expanded="section.isExpanded"
      @click="section.isExpanded ? collapseGroup(section.title) : expandGroup(section.title)"
    )
      span {{ section.title }}
      navigation-menu-icon.menu__chevron(
        name="chevron"
        :class="{ 'menu__chevron--closed': !section.isExpanded }"
      )
    div.menu__group(:class="{ 'menu__group--closed': !isCompact && !section.isExpanded }")
      div.menu__entries
        navigation-menu-entry(
          v-for="link in section.links"
          :key="link.href"
          :name="link.name"
          :icon="link.icon"
          :href="link.href"
          :order="entryOrder(link.href)"
          :is-active="link.isActive"
          :is-compact="isCompact"
          :is-touch="isTouch"
          @click="emit('navigate')"
          @mouseenter="emit('point', $event.currentTarget, link.name)"
          @mouseleave="emit('leave')"
          @focus="emit('point', $event.currentTarget, link.name)"
          @blur="emit('leave')"
        )
</template>

<script lang="ts" setup>
import type {
  NavigationMenuLinkVM,
  NavigationMenuSectionVM
} from '@adapters/primary/view-models/navigation-menu/get-navigation-menu/getNavigationMenuVM'
import { collapseNavigationMenuGroup } from '@core/usecases/navigation-menu/navigation-menu-group-collapsing/collapseNavigationMenuGroup'
import { expandNavigationMenuGroup } from '@core/usecases/navigation-menu/navigation-menu-group-expanding/expandNavigationMenuGroup'
import { useNavigationMenuPreferencesGateway } from '../../../../../../gateways/navigationMenuPreferencesGateway'

const props = withDefaults(
  defineProps<{
    sections: Array<NavigationMenuSectionVM>
    isCompact?: boolean
    isTouch?: boolean
  }>(),
  { isCompact: false, isTouch: false }
)

const emit = defineEmits<{
  (e: 'navigate'): void
  (e: 'point', anchor: HTMLElement, label: string): void
  (e: 'leave'): void
}>()

const hrefs = computed(() =>
  props.sections.flatMap(({ links }: NavigationMenuSectionVM) =>
    links.map(({ href }) => href)
  )
)

const entryOrder = (href: string) => hrefs.value.indexOf(href)

const activeHref = computed(
  () =>
    props.sections
      .flatMap(({ links }: NavigationMenuSectionVM) => links)
      .find((link: NavigationMenuLinkVM) => link.isActive)?.href
)

const menuElement = ref<HTMLElement | undefined>(undefined)

const waitForTransitions = async (element: HTMLElement) => {
  const transitions = element
    .getAnimations({ subtree: true })
    .filter((animation) => animation instanceof CSSTransition)
  await Promise.allSettled(transitions.map(({ finished }) => finished))
}

const revealActiveEntry = async () => {
  await nextTick()
  if (!menuElement.value) return
  await waitForTransitions(menuElement.value)
  menuElement.value
    ?.querySelector('[aria-current="page"]')
    ?.scrollIntoView({ block: 'nearest' })
}

watch([activeHref, () => props.isCompact], revealActiveEntry, {
  immediate: true
})

const collapseGroup = (title: string) => {
  collapseNavigationMenuGroup(title, useNavigationMenuPreferencesGateway())
}

const expandGroup = (title: string) => {
  expandNavigationMenuGroup(title, useNavigationMenuPreferencesGateway())
}
</script>

<style scoped>
.menu {
  display: flex;
  flex-direction: column;
}

.menu__title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 14px 10px 6px;
  border-radius: 8px;
  color: #85707b;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  line-height: 16px;
  text-transform: uppercase;
  transition: color 0.2s;
}

.menu__title--touch {
  height: 44px;
  padding: 6px 10px 0;
}

.menu__title:hover {
  color: theme('colors.primary12');
}

.menu__title:focus-visible {
  outline: 2px solid theme('colors.primary11');
  outline-offset: -2px;
}

.menu__chevron {
  width: 14px;
  height: 14px;
  transition: transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.menu__chevron--closed {
  transform: rotate(-90deg);
}

.menu__separator {
  width: 22px;
  margin: 14px auto 8px;
  border-color: rgb(59 10 42 / 14%);
}

.menu__group {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 0.35s cubic-bezier(0.2, 0.7, 0.2, 1), visibility 0.35s;
}

.menu__group--closed {
  grid-template-rows: 0fr;
  visibility: hidden;
}

.menu__entries {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

@media (prefers-reduced-motion: reduce) {
  .menu__title,
  .menu__chevron,
  .menu__group {
    transition: none;
  }
}
</style>
