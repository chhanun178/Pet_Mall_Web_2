<script setup lang="ts">
import { formatMoney, useCart, useStorefrontToast } from '~/composables/cart/useCart'

const {
  items, itemCount, subtotalCents, shippingCents, packagingCents, taxCents, discountCents, totalCents,
  fulfillment, appliedCoupon, couponMessage, applyCoupon, removeCoupon, taxRatePercent, canCheckout,
} = useCart()
const { showToast } = useStorefrontToast()

const code = ref('')
const feedback = ref<{ ok: boolean, message: string } | null>(null)

async function apply() {
  feedback.value = await applyCoupon(code.value)
  if (feedback.value.ok) code.value = ''
}

function clearCoupon() {
  removeCoupon()
  feedback.value = null
}

const installment = computed(() => formatMoney(Math.round(totalCents.value / 4)))
const empty = computed(() => items.value.length === 0)

// Static UI only: checkout and express payments are not wired to any service yet.
function previewOnly(action: string) {
  showToast(`${action} is a preview. Checkout isn't connected yet.`)
}
</script>

<template>
  <aside class="rounded-2xl border border-warm-200 bg-white p-5 shadow-card sm:p-6" aria-labelledby="summary-title">
    <h2 id="summary-title" class="text-base font-bold text-[#141b2b]">Order Summary</h2>

    <dl class="mt-4 space-y-2.5 text-sm">
      <div class="flex justify-between gap-4">
        <dt class="text-stone-500">Items subtotal ({{ itemCount }})</dt>
        <dd class="font-semibold">{{ formatMoney(subtotalCents) }}</dd>
      </div>
      <div class="flex justify-between gap-4">
        <dt class="text-stone-500">{{ fulfillment === 'pickup' ? 'Store pickup' : 'Estimated shipping' }}</dt>
        <dd class="font-semibold" :class="{ 'text-emerald-600': shippingCents === 0 && !empty }">{{ shippingCents === 0 && !empty ? 'Free' : formatMoney(shippingCents) }}</dd>
      </div>
      <div class="flex justify-between gap-4">
        <dt class="text-stone-500">Pet-safe eco packaging</dt>
        <dd class="font-semibold">{{ formatMoney(packagingCents) }}</dd>
      </div>
      <div class="flex justify-between gap-4">
        <dt class="text-stone-500">Estimated tax<template v-if="taxRatePercent !== null"> ({{ taxRatePercent }}%)</template></dt>
        <dd class="font-semibold">{{ formatMoney(taxCents) }}</dd>
      </div>
      <div class="flex justify-between gap-4">
        <dt class="text-stone-500">Coupon discount</dt>
        <dd class="font-semibold" :class="discountCents ? 'text-emerald-600' : 'text-stone-400'">−{{ formatMoney(discountCents) }}</dd>
      </div>
    </dl>

    <form class="mt-5" @submit.prevent="apply">
      <label for="coupon-code" class="text-xs font-semibold text-stone-500">Coupon or gift card</label>
      <div class="mt-1.5 flex gap-2">
        <input
          id="coupon-code"
          v-model="code"
          type="text"
          autocomplete="off"
          placeholder="e.g. PETLOVE10"
          class="h-10 min-w-0 flex-1 rounded-xl border border-warm-200 bg-[#fdf8f6] px-3 text-sm uppercase placeholder:normal-case focus:border-brand-400 focus:outline-none"
          :aria-describedby="feedback ? 'coupon-feedback' : undefined"
        >
        <button type="submit" class="h-10 shrink-0 rounded-xl bg-[#141b2b] px-4 text-xs font-bold text-white hover:bg-stone-800">Apply</button>
      </div>
      <p v-if="feedback" id="coupon-feedback" class="mt-1.5 text-xs" :class="feedback.ok ? 'text-emerald-600' : 'text-red-600'" role="status">{{ feedback.message }}</p>
      <p v-if="appliedCoupon" class="mt-1.5 flex items-center gap-2 text-xs">
        <span class="rounded-full bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700">{{ appliedCoupon }}</span>
        <button type="button" class="font-semibold text-stone-500 hover:text-red-600" @click="clearCoupon">Remove</button>
      </p>
      <p v-if="couponMessage" class="mt-1 text-xs text-amber-700" role="status">{{ couponMessage }}</p>
    </form>

    <div class="mt-5 flex items-baseline justify-between border-t border-warm-200 pt-4">
      <span class="text-sm font-bold">Total</span>
      <span class="text-2xl font-bold text-[#141b2b]">{{ formatMoney(totalCents) }}</span>
    </div>

    <button
      type="button"
      class="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-600 text-sm font-bold text-white shadow-sm shadow-brand-600/30 transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
      :disabled="empty || !canCheckout"
      @click="previewOnly('Checkout')"
    >
      Proceed to Checkout <span aria-hidden="true">→</span>
    </button>

    <div class="my-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
      <span class="h-px flex-1 bg-warm-200" />Express checkout<span class="h-px flex-1 bg-warm-200" />
    </div>
    <div class="grid grid-cols-2 gap-2">
      <button type="button" class="flex h-11 items-center justify-center gap-1 rounded-xl bg-black text-sm font-semibold text-white disabled:opacity-50" :disabled="empty" aria-label="Express checkout with Apple Pay (preview)" @click="previewOnly('Apple Pay')">
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.8c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.65-.39 6.58 1.1 8.73.73 1.05 1.6 2.23 2.73 2.19 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.29-3.49zM14.2 6.33c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.64-1.05 1.67-.92 2.66.97.08 1.96-.49 2.56-1.21z" /></svg>
        Pay
      </button>
      <button type="button" class="flex h-11 items-center justify-center gap-1 rounded-xl border border-warm-300 bg-white text-sm font-semibold text-stone-800 disabled:opacity-50" :disabled="empty" aria-label="Express checkout with Google Pay (preview)" @click="previewOnly('Google Pay')">
        <span class="font-bold"><span class="text-[#4285F4]">G</span></span> Pay
      </button>
    </div>

    <p class="mt-4 rounded-xl bg-[#fbf5f4] px-3 py-2.5 text-xs text-stone-600">
      Or <span class="font-bold text-[#141b2b]">4 interest-free payments of {{ installment }}</span> with pay-later installments at checkout.
    </p>

    <ul class="mt-4 space-y-2 text-xs text-stone-500">
      <li class="flex items-center gap-2">
        <svg class="h-4 w-4 shrink-0 text-emerald-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
        256-bit encrypted, secure checkout
      </li>
      <li class="flex items-center gap-2">
        <svg class="h-4 w-4 shrink-0 text-emerald-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
        Free 30-day returns on unopened items
      </li>
      <li class="flex items-center gap-2">
        <svg class="h-4 w-4 shrink-0 text-emerald-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
        Temperature-safe courier handling for treats
      </li>
    </ul>
  </aside>
</template>
