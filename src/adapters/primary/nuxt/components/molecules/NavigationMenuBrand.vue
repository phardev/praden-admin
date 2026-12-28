<template lang="pug">
nuxt-link.brand(to="/" :aria-label="title")
  span.brand__logo(aria-hidden="true")
    span.brand__logo-top Pharma
    span.brand__logo-bottom BEST
  span.brand__text(v-if="!isCompact")
    span.brand__title {{ title }}
    span.brand__subtitle {{ $t('navigationMenu.backOffice') }}
</template>

<script lang="ts" setup>
withDefaults(defineProps<{ title: string; isCompact?: boolean }>(), {
  isCompact: false
})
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

.brand__logo {
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: linear-gradient(135deg, #e2007a, theme('colors.customPrimary.700'));
  box-shadow: 0 8px 18px -10px rgb(182 32 122 / 80%);
  color: #fff;
  line-height: 1;
}

.brand__logo-top {
  font-size: 7px;
}

.brand__logo-bottom {
  font-size: 11px;
  font-weight: 800;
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
