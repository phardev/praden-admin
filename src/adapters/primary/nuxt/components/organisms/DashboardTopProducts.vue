<template lang="pug">
DashboardCard(:title="$t('dashboard.topProducts.title')" :delay="delay" still)
  template(#actions)
    DashboardCsvButton(:disabled="products.length === 0" @click="emit('download')")
  p.product-ranking__empty(v-if="products.length === 0") {{ $t('dashboard.topProducts.noProducts') }}
  ol.product-ranking__list(v-else-if="isMobile")
    li.product-ranking__item(v-for="(product, index) in products" :key="product.productUuid")
      span.product-ranking__rank {{ index + 1 }}
      .min-w-0
        p.product-ranking__name {{ product.name }}
        p.product-ranking__details {{ [product.laboratory?.name, product.ean13].filter(Boolean).join(' · ') }}
        .product-ranking__badges
          span.product-ranking__badge(v-for="category in product.categories" :key="category.uuid") {{ category.name }}
      p.product-ranking__count
        | {{ formatCount(product.count) }}
        small {{ $t('dashboard.topProducts.boxes') }}
      DashboardRankingBar.product-ranking__bar(:width="shares[index]" :index="index")
  .product-ranking__scroll(v-else)
    table.product-ranking__table
      thead
        tr
          th
            span.sr-only {{ $t('dashboard.topProducts.rank') }}
          th {{ $t('dashboard.topProducts.productName') }}
          th {{ $t('dashboard.topProducts.ean13') }}
          th {{ $t('dashboard.topProducts.categories') }}
          th {{ $t('dashboard.topProducts.laboratory') }}
          th.text-right {{ $t('dashboard.topProducts.orderCount') }}
      tbody
        tr(v-for="(product, index) in products" :key="product.productUuid")
          td
            span.product-ranking__rank {{ index + 1 }}
          td.font-medium {{ product.name }}
          td.product-ranking__ean {{ product.ean13 }}
          td
            .product-ranking__badges
              span.product-ranking__badge(v-for="category in product.categories" :key="category.uuid") {{ category.name }}
          td.product-ranking__laboratory {{ product.laboratory?.name }}
          td
            .product-ranking__total
              span {{ formatCount(product.count) }}
              DashboardRankingBar.product-ranking__total-bar(:width="shares[index]" :index="index")
</template>

<script lang="ts" setup>
import { useIsMobile } from '@adapters/primary/nuxt/composables/useIsMobile'
import { sharesOfHighest } from '@adapters/primary/view-models/dashboard/ranking/rankingShares'
import type { TopProduct } from '@core/entities/dashboard'
import { formatCount } from '@utils/formatters'

const props = withDefaults(
  defineProps<{ products: TopProduct[]; delay?: number }>(),
  { delay: 0 }
)

const emit = defineEmits<{ download: [] }>()

const isMobile = useIsMobile()
const shares = computed(() => sharesOfHighest(props.products))
</script>

<style scoped src="./dashboardProductRanking.css"></style>
