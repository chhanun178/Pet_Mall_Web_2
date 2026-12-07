<script setup lang="ts">
import { formatMoney } from '~/composables/cart/useCart'
import type { Availability, FavoriteItem } from '~/types/storefront'

const props = defineProps<{ item: FavoriteItem, favorite: boolean, inCart: boolean }>()
defineEmits<{ toggle: [], 'move-to-cart': [], book: [] }>()

const availabilityMeta: Record<Availability, { label: string, class: string }> = {
  'in-stock': { label: 'In Stock', class: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  'low-stock': { label: 'Low Stock', class: 'bg-amber-50 text-amber-700 border-amber-200' },
  'out-of-stock': { label: 'Back-Order', class: 'bg-stone-100 text-stone-600 border-stone-200' },
  'unavailable': { label: 'Unavailable', class: 'bg-stone-100 text-stone-600 border-stone-200' },
  'bookable': { label: 'Slots Open', class: 'bg-sky-50 text-sky-700 border-sky-200' },
}
const badge = computed(() => availabilityMeta[props.item.availability])
const isService = computed(() => props.item.kind === 'service')
const soldOut = computed(() => props.item.availability === 'out-of-stock' || props.item.availability === 'unavailable')
</script>

<template>
  <article
    class="group flex flex-col overflow-hidden rounded-2xl border border-warm-200 bg-white shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
    :class="{ 'opacity-60': !favorite }"
  >
    <div class="relative">
      <StorefrontPhoto :src="item.image" :alt="item.name" class="aspect-[4/3] w-full" />
      <span class="absolute left-3 top-3 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide backdrop-blur" :class="badge.class">
        {{ badge.label }}
      </span>
      <button
        type="button"
        class="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/95 shadow-sm transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
        :aria-pressed="favorite"
        :aria-label="favorite ? `Remove ${item.name} from favorites` : `Save ${item.name} to favorites`"
        @click="$emit('toggle')"
      >
        <svg class="h-5 w-5" :class="favorite ? 'fill-brand-600 text-brand-600' : 'fill-none text-stone-500'" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>
    </div>

    <div class="flex flex-1 flex-col p-4">
      <p class="truncate text-[11px] font-semibold uppercase tracking-wide text-brand-600">{{ item.boutique }}</p>
      <h3 class="mt-1 line-clamp-2 min-h-[2.5rem] text-sm font-bold leading-snug text-[#141b2b]">{{ item.name }}</h3>
      <div v-if="item.reviews" class="mt-1.5 flex items-center gap-1 text-xs text-stone-500">
        <svg class="h-3.5 w-3.5 fill-amber-400" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.05 2.93c.3-.92 1.6-.92 1.9 0l1.07 3.29a1 1 0 00.95.69h3.46c.97 0 1.37 1.24.59 1.81l-2.8 2.03a1 1 0 00-.36 1.12l1.07 3.29c.3.92-.76 1.69-1.54 1.12l-2.8-2.03a1 1 0 00-1.18 0l-2.8 2.03c-.78.57-1.84-.2-1.54-1.12l1.07-3.29a1 1 0 00-.36-1.12L2.98 8.72c-.78-.57-.38-1.81.59-1.81h3.46a1 1 0 00.95-.69l1.07-3.29z" /></svg>
        <span class="font-semibold text-stone-700">{{ item.rating.toFixed(1) }}</span>
        <span>({{ item.reviews }} {{ isService ? 'bookings' : 'reviews' }})</span>
      </div>
      <p class="mt-1 text-xs text-stone-400">{{ item.detail }}</p>

      <div class="mt-auto flex items-center justify-between gap-2 pt-4">
        <span class="text-base font-bold text-[#141b2b]">
          {{ formatMoney(item.priceCents) }}<span v-if="isService" class="text-xs font-medium text-stone-400"> /session</span>
        </span>
        <button
          v-if="isService"
          type="button"
          class="rounded-full bg-[#141b2b] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-stone-700"
          @click="$emit('book')"
        >Book Appointment</button>
        <button
          v-else
          type="button"
          class="rounded-full px-3.5 py-2 text-xs font-bold transition-colors disabled:cursor-not-allowed"
          :class="inCart
            ? 'bg-emerald-50 text-emerald-700'
            : soldOut
              ? 'bg-stone-100 text-stone-400'
              : 'bg-brand-600 text-white hover:bg-brand-700'"
          :disabled="soldOut"
          @click="$emit('move-to-cart')"
        >{{ inCart ? '✓ In Cart' : soldOut ? 'Unavailable' : 'Move to Cart' }}</button>
      </div>
    </div>
  </article>
</template>
