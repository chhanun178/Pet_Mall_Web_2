<script setup lang="ts">
import type { CartItem, Merchant } from '~/types/storefront'

defineProps<{ merchant: Merchant, items: CartItem[] }>()
</script>

<template>
  <section class="rounded-2xl border border-warm-200 bg-white shadow-card" :aria-label="`Items from ${merchant.name}`">
    <header class="flex flex-wrap items-center justify-between gap-3 border-b border-warm-200 px-4 py-3 sm:px-5">
      <div class="flex min-w-0 items-center gap-3">
        <StorefrontPhoto :src="merchant.logo" :alt="`${merchant.name} logo`" class="h-10 w-10 shrink-0 rounded-full ring-2 ring-[#f6ebe7]" />
        <div class="min-w-0">
          <h2 class="truncate text-sm font-bold text-[#141b2b]">{{ merchant.name }}</h2>
          <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
            <svg class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd" /></svg>
            {{ merchant.badge }}
          </span>
        </div>
      </div>
      <NuxtLink to="/chat" class="inline-flex items-center gap-1.5 rounded-full border border-warm-200 px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:border-brand-300 hover:bg-brand-50">
        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        Chat with Artisan
      </NuxtLink>
    </header>
    <div class="divide-y divide-warm-200 px-4 py-5 sm:px-5">
      <CartLineItem v-for="item in items" :key="item.id" :item="item" />
    </div>
  </section>
</template>
