<template lang="pug">
nuxt-link.brand(
  to="/"
  :class="{ 'brand--compact': isCompact }"
  :aria-label="title"
)
  img.brand__logo(:src="logo" alt="")
  span.brand__text(v-if="!isCompact")
    span.brand__title {{ title }}
    span.brand__subtitle {{ $t('navigationMenu.backOffice') }}
</template>

<script lang="ts" setup>
withDefaults(
  defineProps<{ logo: string; title: string; isCompact?: boolean }>(),
  {
    isCompact: false
  }
)
</script>

<style scoped>
.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  border-radius: 12px;
}

.brand:focus-visible {
  outline: 2px solid theme('colors.primary11');
  outline-offset: 2px;
}

.brand--compact {
  justify-content: center;
}

.brand__logo {
  flex: none;
  width: 48px;
  height: auto;
}

.brand__text {
  min-width: 0;
}

.brand__title,
.brand__subtitle {
  display: block;
}

.brand__title {
  color: theme('colors.primary12');
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
}

.brand__subtitle {
  color: #7a6470;
  font-size: 12px;
  line-height: 16px;
}
</style>
