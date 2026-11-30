<script setup lang="ts">
export interface ChatConversationSummary {
  id: string
  customerName: string
  avatarUrl: string
  petName: string
  petBreed: string
  orderRef?: string
  lastMessage: string
  timestamp: string
  unreadCount: number
  online: boolean
  tag: 'order' | 'booking' | 'inquiry'
}

const props = defineProps<{
  conversations: ChatConversationSummary[]
  selectedId: string
  searchQuery: string
  activeFilter: 'all' | 'unread' | 'orders'
  totalUnread: number
}>()

const emit = defineEmits<{
  'update:searchQuery': [value: string]
  'update:activeFilter': [value: 'all' | 'unread' | 'orders']
  select: [id: string]
}>()

const filterTabs: Array<{ id: 'all' | 'unread' | 'orders'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'unread', label: 'Unread' },
  { id: 'orders', label: 'Orders' },
]
</script>

<template>
  <aside class="flex flex-col bg-white rounded-2xl border border-warm-200/90 shadow-card overflow-hidden h-full min-h-[420px] lg:min-h-[540px] lg:max-h-[760px]">
    <!-- Sidebar Header -->
    <div class="p-4 border-b border-warm-200/80 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <h2 class="text-base font-bold text-stone-900">Conversations</h2>
          <span
            v-if="totalUnread > 0"
            class="px-2 py-0.5 rounded-full bg-[#E53E3E] text-white text-[11px] font-bold leading-none"
          >
            {{ totalUnread }} new
          </span>
        </div>
        <span class="text-[11px] font-semibold text-stone-500">
          {{ conversations.length }} threads
        </span>
      </div>

      <!-- Search Conversations, Pets, or Orders -->
      <div class="relative">
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35" />
          </svg>
        </div>
        <input
          :value="props.searchQuery"
          type="text"
          placeholder="Search conversations, pets, or orders..."
          class="w-full pl-9 pr-3 py-2 rounded-xl bg-warm-50/70 border border-warm-200 text-xs sm:text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:bg-white focus:border-brand-500 transition-colors"
          @input="emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
        />
      </div>

      <!-- Filter Pills -->
      <div class="grid grid-cols-3 gap-1 bg-warm-100/80 p-1 rounded-xl border border-warm-200/80">
        <button
          v-for="tab in filterTabs"
          :key="tab.id"
          type="button"
          class="py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
          :class="
            props.activeFilter === tab.id
              ? 'bg-white text-stone-900 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          "
          @click="emit('update:activeFilter', tab.id)"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <!-- Conversation List -->
    <div class="flex-1 overflow-y-auto divide-y divide-warm-100">
      <button
        v-for="item in props.conversations"
        :key="item.id"
        type="button"
        class="w-full text-left p-3.5 transition-colors flex items-start gap-3 cursor-pointer"
        :class="
          item.id === props.selectedId
            ? 'bg-[#FFF6ED] border-l-4 border-l-[#D46213]'
            : 'hover:bg-warm-50/80 border-l-4 border-l-transparent'
        "
        @click="emit('select', item.id)"
      >
        <!-- Customer Avatar + Online Dot -->
        <div class="relative shrink-0">
          <img
            :src="item.avatarUrl"
            :alt="item.customerName"
            class="w-11 h-11 rounded-full object-cover ring-1 ring-warm-200 bg-warm-100"
          />
          <span
            v-if="item.online"
            class="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white"
            title="Active now"
          />
        </div>

        <!-- Thread Metadata -->
        <div class="min-w-0 flex-1">
          <div class="flex items-center justify-between gap-2">
            <span class="text-sm font-bold text-stone-900 truncate">
              {{ item.customerName }}
            </span>
            <span
              class="text-[11px] shrink-0"
              :class="item.unreadCount > 0 ? 'font-bold text-[#D46213]' : 'font-medium text-stone-400'"
            >
              {{ item.timestamp }}
            </span>
          </div>

          <div class="flex items-center gap-1.5 mt-0.5 flex-wrap">
            <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-warm-100 text-stone-700 text-[10px] font-semibold">
              {{ item.petName }} • {{ item.petBreed }}
            </span>
            <span
              v-if="item.orderRef"
              class="text-[10px] font-bold text-[#B45309]"
            >
              {{ item.orderRef }}
            </span>
          </div>

          <div class="flex items-center justify-between gap-2 mt-1.5">
            <p
              class="text-xs truncate"
              :class="item.unreadCount > 0 ? 'font-semibold text-stone-800' : 'text-stone-500'"
            >
              {{ item.lastMessage }}
            </p>
            <span
              v-if="item.unreadCount > 0"
              class="w-5 h-5 rounded-full bg-[#E53E3E] text-white text-[10px] font-bold flex items-center justify-center shrink-0"
            >
              {{ item.unreadCount }}
            </span>
          </div>
        </div>
      </button>

      <!-- Empty State -->
      <div
        v-if="props.conversations.length === 0"
        class="p-8 text-center space-y-2"
      >
        <p class="text-sm font-bold text-stone-700">No conversations found</p>
        <p class="text-xs text-stone-500">Try clearing your search or filter selection.</p>
      </div>
    </div>
  </aside>
</template>
