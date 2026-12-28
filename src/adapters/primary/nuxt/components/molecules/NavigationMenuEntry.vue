<template lang="pug">
component.entry(
  :is="href ? NuxtLink : 'button'"
  v-bind="target"
  :class="{ 'entry--active': isActive, 'entry--compact': isCompact, 'entry--touch': isTouch }"
  :style="{ '--entry-order': order }"
  :aria-label="isCompact ? name : undefined"
  :aria-current="isActive ? 'page' : undefined"
)
  span.entry__icon
    navigation-menu-icon.entry__drawing(:name="icon")
  span.entry__name(v-if="!isCompact") {{ name }}
</template>

<script lang="ts" setup>
const props = withDefaults(
  defineProps<{
    name: string
    icon: string
    href?: string
    order?: number
    isActive?: boolean
    isCompact?: boolean
    isTouch?: boolean
  }>(),
  {
    href: undefined,
    order: 0,
    isActive: false,
    isCompact: false,
    isTouch: false
  }
)

const NuxtLink = resolveComponent('NuxtLink')

const target = computed(() =>
  props.href ? { to: props.href } : { type: 'button' }
)
</script>

<style scoped>
.entry {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: 38px;
  padding: 0 10px 0 6px;
  border-radius: 10px;
  color: #4f3a46;
  font-size: 14px;
  text-align: left;
  transition: background 0.2s, color 0.2s, box-shadow 0.2s;
  animation: entry-appear 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) both;
  animation-delay: calc(var(--entry-order) * 22ms);
}

.entry__icon {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  color: #8a7380;
  transition: background 0.2s, color 0.2s, transform 0.25s cubic-bezier(0.3, 1.5, 0.5, 1);
}

.entry__drawing {
  width: 17px;
  height: 17px;
}

.entry__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.entry:hover {
  background: #fbf0f6;
  color: theme('colors.primary12');
}

.entry:hover .entry__icon {
  color: theme('colors.primary11');
  transform: scale(1.08);
}

.entry:focus-visible {
  outline: 2px solid theme('colors.primary11');
  outline-offset: -2px;
}

.entry--touch {
  gap: 12px;
  height: 46px;
  padding: 0 12px 0 8px;
  border-radius: 12px;
  font-size: 15px;
  animation-duration: 0.45s;
  animation-delay: calc(var(--entry-order) * 18ms + 80ms);
}

.entry--touch .entry__icon {
  width: 30px;
  height: 30px;
  border-radius: 9px;
}

.entry--touch .entry__drawing {
  width: 18px;
  height: 18px;
}

.entry--compact {
  justify-content: center;
  padding: 0;
}

.entry--active,
.entry--active:hover {
  background: #fff;
  box-shadow: 0 1px 2px rgb(59 10 42 / 6%), 0 8px 18px -10px rgb(205 29 141 / 45%);
  color: theme('colors.customPrimary.700');
  font-weight: 600;
}

.entry--active .entry__icon,
.entry--active:hover .entry__icon {
  background: linear-gradient(
    135deg,
    theme('colors.customPrimary.500'),
    theme('colors.customPrimary.700')
  );
  color: #fff;
}

.entry--active:not(.entry--compact) {
  padding-right: 26px;
}

.entry--active:not(.entry--compact)::after {
  position: absolute;
  top: 50%;
  right: 12px;
  width: 6px;
  height: 6px;
  margin-top: -3px;
  border-radius: 50%;
  background: theme('colors.primary11');
  content: '';
}

@keyframes entry-appear {
  from {
    opacity: 0;
    transform: translateX(-8px);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .entry,
  .entry__icon {
    animation: none;
    transition: none;
  }

  .entry:hover .entry__icon {
    transform: none;
  }
}
</style>
