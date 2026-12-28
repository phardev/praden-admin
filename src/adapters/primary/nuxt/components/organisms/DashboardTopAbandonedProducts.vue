<template lang="pug">
DashboardCard(:title="$t('dashboard.cartStatistics.topAbandonedProducts')" :delay="delay" still)
  template(#actions)
    DashboardCsvButton(:disabled="products.length === 0" @click="emit('download')")
  p.product-ranking__empty(v-if="products.length === 0") {{ $t('dashboard.cartStatistics.noAbandonedProducts') }}
  ol.product-ranking__list(v-else-if="isMobile")
    li.product-ranking__item(v-for="(product, index) in products" :key="product.productUuid")
      span.product-ranking__rank {{ index + 1 }}
      .min-w-0
        p.product-ranking__name {{ product.name }}
        p.product-ranking__details {{ $t('dashboard.cartStatistics.withTax', { price: formatCurrency(product.priceWithTax) }) }} · {{ product.ean13 }}
      p.product-ranking__count
        | {{ formatCount(product.count) }}
        small {{ $t('dashboard.cartStatistics.cartsUnit') }}
      DashboardRankingBar.product-ranking__bar(:width="shares[index]" :index="index")
  .product-ranking__scroll(v-else)
    table.product-ranking__table
      thead
        tr
          th
            span.sr-only {{ $t('dashboard.topProducts.rank') }}
          th {{ $t('dashboard.cartStatistics.headers.product') }}
          th {{ $t('dashboard.cartStatistics.headers.ean13') }}
          th.text-right {{ $t('dashboard.cartStatistics.headers.unitPriceWithTax') }}
          th.text-right {{ $t('dashboard.cartStatistics.headers.carts') }}
      tbody
        tr(v-for="(product, index) in products" :key="product.productUuid")
          td
            span.product-ranking__rank {{ index + 1 }}
          td.font-medium {{ product.name }}
          td.product-ranking__ean {{ product.ean13 }}
          td.text-right.whitespace-nowrap {{ formatCurrency(product.priceWithTax) }}
          td
            .product-ranking__total
              span {{ formatCount(product.count) }}
              DashboardRankingBar.product-ranking__total-bar(:width="shares[index]" :index="index")
</template>

<script lang="ts" setup>
import { useIsMobile } from '@adapters/primary/nuxt/composables/useIsMobile'
import { sharesOfHighest } from '@adapters/primary/view-models/dashboard/ranking/rankingShares'
import type { AbandonedProduct } from '@core/entities/dashboard'
import { formatCount, formatCurrency } from '@utils/formatters'

const props = withDefaults(
  defineProps<{ products: AbandonedProduct[]; delay?: number }>(),
  { delay: 0 }
)

const emit = defineEmits<{ download: [] }>()

const isMobile = useIsMobile()
const shares = computed(() => sharesOfHighest(props.products))
</script>

<style scoped src="./dashboardProductRanking.css"></style>
