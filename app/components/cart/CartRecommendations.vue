<script setup lang="ts">
import { formatMoney, useCart } from '~/composables/cart/useCart'
import type { Recommendation } from '~/types/storefront'

const { items, add } = useCart()
// Real in-stock catalog products (public API), not mock ids the cart API would reject.
const { data: catalog } = useCatalog().list({ type: 'product', sort: 'newest', page: 1, pageSize: 12 })
const recommendations = computed<Recommendation[]>(() => (catalog.value?.items ?? [])
  .filter(product => product.inStock && !items.value.some(item => item.id === product.id))
  .slice(0, 3)
  .map(product => ({
    id: product.id,
    name: product.name,
    shortDescription: product.subtitle || product.category,
    description: product.subtitle,
    priceCents: product.priceCents,
    image: product.imageUrl ?? '',
    badges: ['In Stock'],
    merchantId: product.sellerName,
    petId: 'unassigned',
  })))
function addRecommendation({ shortDescription: _shortDescription, ...product }: Recommendation) {
  return add(product)
}
const inCart = (id: string) => items.value.some(item => item.id === id)
</script>

<template>
  <section v-if="recommendations.length" aria-labelledby="recs-title">
    <h2 id="recs-title" class="mb-3 text-sm font-bold text-[#141b2b]">Pet Parents Also Added</h2>
    <div v-reveal.group class="grid gap-3 sm:grid-cols-3">
      <article v-for="rec in recommendations" :key="rec.id" class="flex gap-3 rounded-2xl border border-warm-200 bg-white p-3 shadow-card sm:flex-col">
        <StorefrontPhoto :src="rec.image" :alt="rec.name" class="aspect-square w-20 shrink-0 rounded-xl sm:w-full" />
        <div class="flex min-w-0 flex-1 flex-col">
          <h3 class="text-sm font-bold leading-snug text-[#141b2b]">{{ rec.name }}</h3>
          <p class="mt-0.5 text-xs text-stone-500">{{ rec.shortDescription }}</p>
          <div class="mt-auto flex items-center justify-between gap-2 pt-2">
            <span class="text-sm font-bold">{{ formatMoney(rec.priceCents) }}</span>
            <button
              type="button"
              class="rounded-full px-3 py-1.5 text-xs font-bold transition-colors"
              :class="inCart(rec.id) ? 'bg-emerald-50 text-emerald-700' : 'bg-brand-50 text-brand-700 hover:bg-brand-600 hover:text-white'"
              :aria-label="`Add ${rec.name} to cart`"
              @click="addRecommendation(rec)"
            >{{ inCart(rec.id) ? '✓ Added' : '+ Add' }}</button>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
