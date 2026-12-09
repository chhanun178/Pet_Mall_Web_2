<script setup lang="ts">
import type { CatalogProduct } from '~/types/catalog'
import { formatProductPrice } from '~/utils/formatProductPrice'

defineProps<{ product: CatalogProduct }>()
</script>

<template>
  <NuxtLink
    :to="`/marketplace/products/${product.id}`"
    class="group flex h-full flex-col rounded-xl border border-warm-200 bg-white p-2 shadow-card transition-[box-shadow,transform] hover:shadow-card-hover motion-safe:hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
  >
    <div class="relative">
      <MarketplaceProductImage :src="product.imageUrl" alt="" class="aspect-square w-full rounded-lg" />
      <span v-if="product.imageUrl" class="absolute left-2 top-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-stone-700">
        {{ product.category }}
      </span>
    </div>
    <div class="flex flex-1 flex-col gap-1 p-1 pt-2 sm:p-2">
      <p class="text-xs font-semibold text-brand-700 [overflow-wrap:anywhere]">{{ product.sellerName }}</p>
      <h3 class="line-clamp-2 text-sm font-bold leading-snug text-stone-900 group-hover:text-brand-700 [overflow-wrap:anywhere]">{{ product.name }}</h3>
      <p v-if="product.subtitle" class="text-xs text-stone-600 [overflow-wrap:anywhere]">{{ product.subtitle }}</p>
      <p v-if="!product.inStock" class="text-xs font-medium text-stone-600">{{ product.type === 'service' ? 'Unavailable' : 'Out of stock' }}</p>
      <div class="mt-auto flex flex-wrap items-center justify-between gap-1.5 pt-2">
        <p class="text-sm font-extrabold tabular-nums text-stone-900">{{ formatProductPrice(product.priceCents) }}</p>
        <span class="rounded-lg bg-brand-700 px-2 py-1 text-xs font-bold text-white group-hover:bg-brand-800">Details</span>
      </div>
    </div>
  </NuxtLink>
</template>
