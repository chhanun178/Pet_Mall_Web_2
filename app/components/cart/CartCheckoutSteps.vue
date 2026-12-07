<script setup lang="ts">
const steps = ['Cart Review', 'Pet Delivery', 'Payment']
const active = 0
</script>

<template>
  <ol class="flex items-center gap-2 text-xs font-semibold sm:gap-3 sm:text-sm" aria-label="Checkout progress">
    <li v-for="(step, index) in steps" :key="step" class="flex items-center gap-2 sm:gap-3">
      <span class="flex items-center gap-2" :aria-current="index === active ? 'step' : undefined">
        <span
          class="grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold"
          :class="index === active ? 'bg-brand-600 text-white shadow-sm shadow-brand-600/30' : 'border border-warm-300 bg-white text-stone-400'"
        >{{ index + 1 }}</span>
        <span :class="index === active ? 'text-[#141b2b]' : 'text-stone-400'" class="whitespace-nowrap">{{ step }}</span>
      </span>
      <span v-if="index < steps.length - 1" class="h-px w-4 bg-warm-300 sm:w-10" aria-hidden="true" />
    </li>
  </ol>
</template>
