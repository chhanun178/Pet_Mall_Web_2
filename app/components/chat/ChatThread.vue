<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'

export interface ChatMessage {
  id: string
  sender: 'customer' | 'merchant'
  text: string
  timestamp: string
  readStatus?: string
  attachment?: {
    title: string
    subtitle: string
    price: string
    imageUrl: string
  }
}

export interface ActiveThreadInfo {
  id: string
  customerName: string
  avatarUrl: string
  online: boolean
  lastActiveText: string
  petName: string
  petBreed: string
  orderRef?: string
  messages: ChatMessage[]
}

const props = defineProps<{
  thread: ActiveThreadInfo
  quickReplies: string[]
  draftMessage: string
}>()

const emit = defineEmits<{
  'update:draftMessage': [value: string]
  sendMessage: [text: string]
  useQuickReply: [text: string]
  markResolved: []
  attachProduct: []
}>()

const messageContainer = ref<HTMLElement | null>(null)

const scrollToBottom = async () => {
  await nextTick()
  if (messageContainer.value) {
    messageContainer.value.scrollTop = messageContainer.value.scrollHeight
  }
}

watch(
  () => [props.thread.id, props.thread.messages.length],
  () => {
    void scrollToBottom()
  },
)

const handleSend = () => {
  const trimmed = props.draftMessage.trim()
  if (!trimmed) return
  emit('sendMessage', trimmed)
}
</script>

<template>
  <section class="flex flex-col bg-white rounded-2xl border border-warm-200/90 shadow-card overflow-hidden h-full min-h-[420px] lg:min-h-[540px] lg:max-h-[760px]">
    <!-- Chat Conversation Header -->
    <div class="px-5 py-3.5 border-b border-warm-200/80 flex items-center justify-between gap-3 bg-white">
      <div class="flex items-center gap-3 min-w-0">
        <div class="relative shrink-0">
          <img
            :src="props.thread.avatarUrl"
            :alt="props.thread.customerName"
            class="w-10 h-10 rounded-full object-cover ring-1 ring-warm-200"
          />
          <span
            v-if="props.thread.online"
            class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white"
          />
        </div>

        <div class="min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <h2 class="text-sm sm:text-base font-bold text-stone-900 truncate">
              {{ props.thread.customerName }}
            </h2>
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFF4E5] text-[#D46213] border border-[#FED7AA] text-[11px] font-semibold">
              {{ props.thread.petName }} • {{ props.thread.petBreed }}
            </span>
          </div>
          <p class="text-xs text-stone-500 flex items-center gap-2 mt-0.5">
            <span class="inline-flex items-center gap-1">
              <span
                class="w-1.5 h-1.5 rounded-full"
                :class="props.thread.online ? 'bg-emerald-500' : 'bg-stone-400'"
              />
              {{ props.thread.lastActiveText }}
            </span>
            <span v-if="props.thread.orderRef" class="text-stone-300">•</span>
            <span v-if="props.thread.orderRef" class="font-semibold text-stone-700">
              Linked {{ props.thread.orderRef }}
            </span>
          </p>
        </div>
      </div>

      <!-- Conversation Actions -->
      <div class="flex items-center gap-2 shrink-0">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-warm-200 bg-white hover:bg-warm-50 text-xs font-semibold text-stone-700 transition-colors cursor-pointer"
          @click="emit('markResolved')"
        >
          <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span class="hidden sm:inline">Mark Resolved</span>
        </button>
      </div>
    </div>

    <!-- Messages Body -->
    <div ref="messageContainer" class="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-warm-50/45">
      <!-- Date Divider -->
      <div class="flex items-center justify-center">
        <span class="px-3 py-1 rounded-full bg-white border border-warm-200/80 text-[11px] font-semibold text-stone-500 shadow-sm">
          Today
        </span>
      </div>

      <!-- Message Bubbles -->
      <div
        v-for="msg in props.thread.messages"
        :key="msg.id"
        class="flex flex-col"
        :class="msg.sender === 'merchant' ? 'items-end' : 'items-start'"
      >
        <div
          class="max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm"
          :class="
            msg.sender === 'merchant'
              ? 'bg-[#9A3412] text-white rounded-br-md'
              : 'bg-white border border-warm-200/90 text-stone-800 rounded-bl-md'
          "
        >
          <p>{{ msg.text }}</p>

          <!-- Optional Product / Order Snippet Card -->
          <div
            v-if="msg.attachment"
            class="mt-2.5 p-2.5 rounded-xl flex items-center gap-3 border"
            :class="
              msg.sender === 'merchant'
                ? 'bg-white/10 border-white/20 text-white'
                : 'bg-warm-50 border-warm-200 text-stone-800'
            "
          >
            <img
              :src="msg.attachment.imageUrl"
              :alt="msg.attachment.title"
              class="w-11 h-11 rounded-lg object-cover shrink-0"
            />
            <div class="min-w-0 flex-1">
              <div class="text-xs font-bold truncate">{{ msg.attachment.title }}</div>
              <div
                class="text-[11px] truncate"
                :class="msg.sender === 'merchant' ? 'text-orange-100' : 'text-stone-500'"
              >
                {{ msg.attachment.subtitle }}
              </div>
            </div>
            <span class="text-xs font-extrabold shrink-0">{{ msg.attachment.price }}</span>
          </div>
        </div>

        <!-- Timestamp + Read Status -->
        <div class="mt-1 px-1 flex items-center gap-1.5 text-[11px] text-stone-400 font-medium">
          <span>{{ msg.timestamp }}</span>
          <template v-if="msg.sender === 'merchant' && msg.readStatus">
            <span>•</span>
            <span class="inline-flex items-center gap-0.5 text-[#1B6B52] font-semibold">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {{ msg.readStatus }}
            </span>
          </template>
        </div>
      </div>
    </div>

    <!-- Quick Replies & Message Composer -->
    <div class="border-t border-warm-200/80 bg-white p-3.5 sm:p-4 space-y-3">
      <!-- Quick Replies -->
      <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
        <span class="text-[11px] font-bold uppercase tracking-wider text-stone-400 shrink-0">
          Quick Replies:
        </span>
        <button
          v-for="reply in props.quickReplies"
          :key="reply"
          type="button"
          class="px-3 py-1 rounded-full bg-warm-50 hover:bg-[#FFF6ED] border border-warm-200 hover:border-[#FED7AA] text-xs font-semibold text-stone-700 hover:text-[#9A3412] transition-colors shrink-0 cursor-pointer"
          @click="emit('useQuickReply', reply)"
        >
          {{ reply }}
        </button>
      </div>

      <!-- Input Box & Actions -->
      <form class="flex items-end gap-2" @submit.prevent="handleSend">
        <div class="flex items-center gap-1 pb-1">
          <button
            type="button"
            title="Attach file or lab sheet"
            class="p-2 rounded-xl text-stone-500 hover:text-stone-800 hover:bg-warm-50 transition-colors cursor-pointer"
            @click="emit('attachProduct')"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
            </svg>
          </button>
          <button
            type="button"
            title="Recommend storefront product"
            class="p-2 rounded-xl text-stone-500 hover:text-stone-800 hover:bg-warm-50 transition-colors cursor-pointer"
            @click="emit('attachProduct')"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>
        </div>

        <input
          :value="props.draftMessage"
          type="text"
          placeholder="Reply to customer inquiry..."
          class="flex-1 px-4 py-2.5 rounded-xl bg-warm-50/70 border border-warm-200 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:bg-white focus:border-brand-500 transition-colors"
          @input="emit('update:draftMessage', ($event.target as HTMLInputElement).value)"
        />

        <button
          type="submit"
          class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#9A3412] hover:bg-[#7C2D12] text-white text-sm font-bold shadow-sm transition-all active:scale-95 cursor-pointer shrink-0"
        >
          <span>Send</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </form>
    </div>
  </section>
</template>
