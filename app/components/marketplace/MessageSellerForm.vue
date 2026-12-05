<script setup lang="ts">
import BaseButton from '~/components/ui/BaseButton.vue'
import { messageApiError, useMessagesApi } from '~/composables/chat/useMessages'
import { MESSAGE_MAX_LENGTH } from '~/types/messages'

const props = defineProps<{
  productId: string
  productName: string
  sellerName: string
}>()

const emit = defineEmits<{ close: [] }>()

const api = useMessagesApi()
const body = ref(`Hi! I have a question about “${props.productName}”: `)
const sending = ref(false)
const error = ref('')
const textarea = ref<HTMLTextAreaElement | null>(null)

onMounted(() => {
  const el = textarea.value
  if (!el) return
  el.focus()
  el.setSelectionRange(el.value.length, el.value.length)
})

async function submit() {
  const text = body.value.trim()
  if (!text || sending.value) return
  sending.value = true
  error.value = ''
  try {
    const conversation = await api.startConversation(props.productId, text)
    await navigateTo({ path: '/messages', query: { c: conversation.id } })
  } catch (err) {
    error.value = messageApiError(err, 'Your message could not be sent. Please try again.')
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <form class="space-y-2 rounded-2xl border border-warm-200 bg-warm-50 p-3" @submit.prevent="submit">
    <label for="message-seller" class="block text-sm font-semibold text-stone-800">
      Message {{ sellerName }}
    </label>
    <textarea
      id="message-seller"
      ref="textarea"
      v-model="body"
      rows="3"
      required
      :maxlength="MESSAGE_MAX_LENGTH"
      class="w-full resize-y rounded-xl border border-warm-200 bg-white px-3 py-2 text-base sm:text-sm text-stone-800 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/15"
      @keydown.esc="emit('close')"
    />
    <p v-if="error" role="alert" class="text-sm font-semibold text-red-700">{{ error }}</p>
    <div class="flex justify-end gap-2">
      <BaseButton @click="emit('close')">Cancel</BaseButton>
      <BaseButton type="submit" variant="primary" :disabled="sending || !body.trim()">
        {{ sending ? 'Sending…' : 'Send message' }}
      </BaseButton>
    </div>
  </form>
</template>
