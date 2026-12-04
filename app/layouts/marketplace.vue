<template>
  <div class="flex min-h-dvh flex-col bg-[#fbf5f4] font-sans text-stone-800 selection:bg-brand-500 selection:text-white">
    <div class="bg-brand-700 px-4 py-1.5 text-center text-xs font-bold text-white">
      <NuxtLink to="/marketplace?type=all#catalog" class="inline-flex items-center gap-1 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
        Browse all pet products and services <span aria-hidden="true">→</span>
      </NuxtLink>
    </div>
    <LayoutAppHeader home-to="/marketplace" hide-notifications responsive-navigation>
      <template #navigation>
        <MarketplaceCatalogNavigation />
      </template>
    </LayoutAppHeader>
    <main class="mx-auto w-full max-w-[1440px] flex-1 px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
      <slot />
    </main>
    <LayoutTrustBadges />
    <LayoutAppFooter>
      <template #links>
        <div>
          <h2 class="mb-3 text-xs font-bold uppercase tracking-wider text-stone-200">Shop &amp; Explore</h2>
          <ul class="space-y-2 text-sm text-stone-400">
            <li><NuxtLink to="/marketplace?type=product&petType=dogs#catalog" class="hover:text-brand-400">Puppy products</NuxtLink></li>
            <li><NuxtLink to="/marketplace?type=product&petType=cats#catalog" class="hover:text-brand-400">Cat essentials</NuxtLink></li>
            <li><NuxtLink to="/marketplace?type=product#catalog" class="hover:text-brand-400">All products</NuxtLink></li>
          </ul>
        </div>
        <div>
          <h2 class="mb-3 text-xs font-bold uppercase tracking-wider text-stone-200">Services</h2>
          <ul class="space-y-2 text-sm text-stone-400">
            <li><NuxtLink to="/marketplace?type=service&petType=dogs#catalog" class="hover:text-brand-400">Dog services</NuxtLink></li>
            <li><NuxtLink to="/marketplace?type=service&petType=cats#catalog" class="hover:text-brand-400">Cat services</NuxtLink></li>
            <li><NuxtLink to="/marketplace?type=service#catalog" class="hover:text-brand-400">All services</NuxtLink></li>
          </ul>
        </div>
      </template>
    </LayoutAppFooter>
  </div>
</template>
