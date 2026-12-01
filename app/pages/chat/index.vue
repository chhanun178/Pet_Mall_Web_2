<script setup lang="ts">
import { computed, ref } from 'vue'
import ChatConversationList, { type ChatConversationSummary } from '~/components/chat/ChatConversationList.vue'
import ChatThread, { type ActiveThreadInfo } from '~/components/chat/ChatThread.vue'
import ChatCustomerDossier, { type CustomerDossier } from '~/components/chat/ChatCustomerDossier.vue'
import { useProducts } from '~/composables/useProducts'

useHead({
  title: 'Messages • Velvet Paws Atelier | Pet Mall',
  meta: [{ name: 'description', content: 'Customer inquiries, pet care notes, and live storefront messaging.' }],
})

interface FullConversation extends ChatConversationSummary {
  lastActiveText: string
  messages: ActiveThreadInfo['messages']
  dossier: CustomerDossier
}

const { showToast } = useProducts()

const searchQuery = ref('')
const activeFilter = ref<'all' | 'unread' | 'orders'>('all')
const draftMessage = ref('')
const selectedId = ref('conv-1')

const conversations = ref<FullConversation[]>([
  {
    id: 'conv-1',
    customerName: 'Elena Vance',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=140&auto=format&fit=crop&q=80',
    petName: 'Barnaby',
    petBreed: 'Golden Retriever',
    orderRef: '#ORD-9028',
    lastMessage: 'Is the Chamomile Paw Balm safe if Barnaby licks his paws right after?',
    timestamp: '10:44 AM',
    unreadCount: 2,
    online: true,
    tag: 'order',
    lastActiveText: 'Online now',
    messages: [
      {
        id: 'm1',
        sender: 'customer',
        text: 'Hi Velvet Paws team! I just placed order #ORD-9028 for Barnaby.',
        timestamp: '10:39 AM',
      },
      {
        id: 'm2',
        sender: 'merchant',
        text: "Hi Elena! Thank you so much for your order. We are packing your fresh batch right now for today's afternoon dispatch.",
        timestamp: '10:41 AM',
        readStatus: 'Read 10:42 AM',
        attachment: {
          title: 'Chamomile & Oat Soothing Paw Balm (60ml)',
          subtitle: 'Order #ORD-9028 • Qty 2',
          price: '$32.00',
          imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=160&auto=format&fit=crop&q=80',
        },
      },
      {
        id: 'm3',
        sender: 'customer',
        text: 'Is the Chamomile Paw Balm safe if Barnaby licks his paws right after? He has sensitive skin and tends to lick new balms.',
        timestamp: '10:44 AM',
      },
    ],
    dossier: {
      customerName: 'Elena Vance',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=140&auto=format&fit=crop&q=80',
      tierLabel: 'VIP Pet Parent',
      memberSince: 'Member since 2024',
      email: 'elena.vance@example.com',
      phone: '(503) 555-0184',
      location: 'Portland, OR',
      lifetimeSpent: '$418.50',
      pet: {
        name: 'Barnaby',
        speciesBreed: 'Dog • Golden Retriever',
        age: '4 yrs',
        weight: '68 lbs',
        photoUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=160&auto=format&fit=crop&q=80',
      },
      allergies: ['Chicken / Poultry', 'Synthetic Fragrance', 'Sensitive Paws'],
      careNotes: 'Prefers unscented or mild Roman chamomile formulas. Apply after evening walks; keep cold-pressed shea salve refrigerated in summer.',
      orders: [
        {
          id: '#ORD-9028',
          date: 'Today, 10:36 AM',
          summary: 'Chamomile & Oat Soothing Paw Balm × 2',
          total: '$32.00',
          status: 'Preparing',
        },
        {
          id: '#ORD-8714',
          date: 'Oct 18, 2026',
          summary: 'Probiotic Skin & Coat Chewables (90ct)',
          total: '$32.50',
          status: 'Delivered',
        },
      ],
    },
  },
  {
    id: 'conv-2',
    customerName: 'Marcus Chen',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=140&auto=format&fit=crop&q=80',
    petName: 'Miso',
    petBreed: 'Scottish Fold',
    orderRef: '#BKG-412',
    lastMessage: "Can we move Miso's calming acupressure session to 3:30 PM?",
    timestamp: '9:18 AM',
    unreadCount: 1,
    online: true,
    tag: 'booking',
    lastActiveText: 'Active 5m ago',
    messages: [
      {
        id: 'm2-1',
        sender: 'customer',
        text: "Good morning! Can we move Miso's calming acupressure session on Friday to 3:30 PM instead of 2:00 PM?",
        timestamp: '9:18 AM',
      },
    ],
    dossier: {
      customerName: 'Marcus Chen',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=140&auto=format&fit=crop&q=80',
      tierLabel: 'Repeat Client',
      memberSince: 'Member since 2025',
      email: 'm.chen@example.com',
      phone: '(503) 555-0149',
      location: 'Lake Oswego, OR',
      lifetimeSpent: '$295.00',
      pet: {
        name: 'Miso',
        speciesBreed: 'Cat • Scottish Fold',
        age: '3 yrs',
        weight: '10 lbs',
        photoUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=160&auto=format&fit=crop&q=80',
      },
      allergies: ['Essential Tea Tree Oil', 'Loud Dryers'],
      careNotes: 'Requires quiet-zone suite with catnip calming mist. Responds well to gentle meridian massage around shoulders.',
      orders: [
        {
          id: '#BKG-412',
          date: 'Fri, Nov 21 • 2:00 PM',
          summary: 'Feline Holistic Acupressure (45 min)',
          total: '$65.00',
          status: 'Scheduled',
        },
        {
          id: '#ORD-8902',
          date: 'Nov 02, 2026',
          summary: 'Organic Lavender Calming Dropper',
          total: '$24.00',
          status: 'Delivered',
        },
      ],
    },
  },
  {
    id: 'conv-3',
    customerName: 'Sofia Rodriguez',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=140&auto=format&fit=crop&q=80',
    petName: 'Luna',
    petBreed: 'French Bulldog',
    orderRef: '#ORD-9019',
    lastMessage: 'Thank you! The tracking link already updated.',
    timestamp: 'Yesterday',
    unreadCount: 0,
    online: false,
    tag: 'order',
    lastActiveText: 'Last seen yesterday',
    messages: [
      {
        id: 'm3-1',
        sender: 'merchant',
        text: 'Hi Sofia, your Herbal Ear Rinse & Botanical Balm bundle has been handed over to courier Express!',
        timestamp: 'Yesterday, 4:10 PM',
        readStatus: 'Read Yesterday',
      },
      {
        id: 'm3-2',
        sender: 'customer',
        text: 'Thank you! The tracking link already updated.',
        timestamp: 'Yesterday, 4:24 PM',
      },
    ],
    dossier: {
      customerName: 'Sofia Rodriguez',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=140&auto=format&fit=crop&q=80',
      tierLabel: 'Verified Buyer',
      memberSince: 'Member since 2025',
      email: 'sofia.r@example.com',
      phone: '(503) 555-0192',
      location: 'Beaverton, OR',
      lifetimeSpent: '$164.00',
      pet: {
        name: 'Luna',
        speciesBreed: 'Dog • French Bulldog',
        age: '2 yrs',
        weight: '24 lbs',
        photoUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=160&auto=format&fit=crop&q=80',
      },
      allergies: ['Grain / Wheat', 'Seasonal Pollen'],
      careNotes: 'Wrinkle fold wipe needed weekly; mild witch hazel ear rinse approved by vet.',
      orders: [
        {
          id: '#ORD-9019',
          date: 'Nov 17, 2026',
          summary: 'Herbal Ear Rinse + Botanical Balm',
          total: '$40.00',
          status: 'Delivered',
        },
      ],
    },
  },
  {
    id: 'conv-4',
    customerName: 'David Park',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=140&auto=format&fit=crop&q=80',
    petName: 'Otis',
    petBreed: 'Corgi',
    lastMessage: 'Do you carry travel-sized calming drops for flights?',
    timestamp: 'Nov 16',
    unreadCount: 0,
    online: false,
    tag: 'inquiry',
    lastActiveText: 'Last seen Nov 16',
    messages: [
      {
        id: 'm4-1',
        sender: 'customer',
        text: 'Do you carry travel-sized calming drops for flights? Flying with Otis next week.',
        timestamp: 'Nov 16, 2:15 PM',
      },
      {
        id: 'm4-2',
        sender: 'merchant',
        text: 'Yes! Our 15ml TSA-friendly Lavender & Valerian dropper is back in stock this week.',
        timestamp: 'Nov 16, 2:22 PM',
        readStatus: 'Read Nov 16',
      },
    ],
    dossier: {
      customerName: 'David Park',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=140&auto=format&fit=crop&q=80',
      tierLabel: 'New Buyer',
      memberSince: 'Member since 2026',
      email: 'david.park@example.com',
      phone: '(503) 555-0117',
      location: 'Seattle, WA',
      lifetimeSpent: '$56.00',
      pet: {
        name: 'Otis',
        speciesBreed: 'Dog • Pembroke Welsh Corgi',
        age: '1.5 yrs',
        weight: '27 lbs',
        photoUrl: 'https://images.unsplash.com/photo-1612536057832-2ff7ead58194?w=160&auto=format&fit=crop&q=80',
      },
      allergies: ['Beef Protein'],
      careNotes: 'Gets anxious during car/flight boarding; responds well to valerian root drops 30 mins prior.',
      orders: [
        {
          id: '#ORD-8805',
          date: 'Oct 29, 2026',
          summary: 'Botanical Paw Protection Balm × 2',
          total: '$44.00',
          status: 'Delivered',
        },
      ],
    },
  },
])

const quickReplies = [
  'Yes! 100% food-grade & lick-safe.',
  'Your order ships out today at 4 PM.',
  'I can move that appointment for you!',
]

const totalUnread = computed(() =>
  conversations.value.reduce((sum, item) => sum + item.unreadCount, 0),
)

const filteredConversations = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return conversations.value.filter((item) => {
    if (activeFilter.value === 'unread' && item.unreadCount === 0) return false
    if (activeFilter.value === 'orders' && !item.orderRef) return false
    if (!q) return true
    return (
      item.customerName.toLowerCase().includes(q) ||
      item.petName.toLowerCase().includes(q) ||
      item.petBreed.toLowerCase().includes(q) ||
      (item.orderRef && item.orderRef.toLowerCase().includes(q)) ||
      item.lastMessage.toLowerCase().includes(q)
    )
  })
})

const activeConversation = computed<FullConversation>(() => {
  return (
    conversations.value.find((item) => item.id === selectedId.value) ??
    conversations.value[0]!
  )
})

const selectConversation = (id: string) => {
  selectedId.value = id
  const found = conversations.value.find((c) => c.id === id)
  if (found) found.unreadCount = 0
}

const handleSendMessage = (text: string) => {
  const target = activeConversation.value
  target.messages.push({
    id: `m-${Date.now()}`,
    sender: 'merchant',
    text,
    timestamp: 'Just now',
    readStatus: 'Sent',
  })
  target.lastMessage = text
  target.timestamp = 'Just now'
  draftMessage.value = ''
}

const handleUseQuickReply = (text: string) => {
  draftMessage.value = text
}

const handleMarkResolved = () => {
  activeConversation.value.unreadCount = 0
  showToast(`Marked conversation with ${activeConversation.value.customerName} as resolved.`)
}

const handleViewOrder = (orderId: string) => {
  showToast(`Opening order details for ${orderId} (static preview).`)
}

const handleCreateInvoice = () => {
  showToast(`Draft invoice prepared for ${activeConversation.value.customerName}.`)
}

const handleAttachProduct = () => {
  showToast('Product & attachment picker is static in this UI preview.')
}
</script>

<template>
  <div class="space-y-5">
    <!-- Top Merchant Header Banner -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div class="flex items-center gap-3.5">
        <div class="relative shrink-0">
          <img
            src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=160&auto=format&fit=crop&q=80"
            alt="Velvet Paws Atelier & Apothecary"
            class="w-12 h-12 rounded-2xl object-cover ring-1 ring-warm-300 shadow-sm"
          />
          <span class="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />
        </div>

        <div>
          <div class="flex items-center gap-2.5 flex-wrap">
            <h1 class="text-2xl font-bold text-stone-900 tracking-tight">Customer Messages</h1>
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FFF4E5] text-[#D46213] border border-[#FED7AA]">
              <span class="w-1.5 h-1.5 rounded-full bg-[#EA580C] animate-pulse" />
              Live Concierge
            </span>
          </div>
          <p class="text-xs sm:text-sm text-stone-500 mt-0.5">
            Velvet Paws Atelier &amp; Apothecary • Respond to product questions, pet care notes, and order inquiries.
          </p>
        </div>
      </div>

      <div class="flex items-center gap-2.5 self-start sm:self-center">
        <div class="px-3 py-1.5 rounded-xl bg-white border border-warm-200/90 text-xs font-semibold text-stone-700 shadow-sm">
          Avg. Response: <span class="font-bold text-[#1B6B52]">12 mins</span>
        </div>
      </div>
    </div>

    <!-- 3-Column Messaging Workspace -->
    <div class="grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)] xl:grid-cols-[290px_minmax(0,1fr)_305px] gap-4 items-stretch">
      <!-- Left: Conversations Sidebar -->
      <ChatConversationList
        :conversations="filteredConversations"
        :selected-id="activeConversation.id"
        :search-query="searchQuery"
        :active-filter="activeFilter"
        :total-unread="totalUnread"
        @update:search-query="searchQuery = $event"
        @update:active-filter="activeFilter = $event"
        @select="selectConversation"
      />

      <!-- Center: Active Chat Thread -->
      <ChatThread
        :thread="activeConversation"
        :quick-replies="quickReplies"
        :draft-message="draftMessage"
        @update:draft-message="draftMessage = $event"
        @send-message="handleSendMessage"
        @use-quick-reply="handleUseQuickReply"
        @mark-resolved="handleMarkResolved"
        @attach-product="handleAttachProduct"
      />

      <!-- Right: Customer & Pet Information Dossier -->
      <div class="lg:col-span-2 xl:col-span-1">
        <ChatCustomerDossier
          :dossier="activeConversation.dossier"
          @view-order="handleViewOrder"
          @create-invoice="handleCreateInvoice"
        />
      </div>
    </div>
  </div>
</template>
