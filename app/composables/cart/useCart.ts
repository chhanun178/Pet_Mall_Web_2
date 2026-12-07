// Frontend-only cart state shared by the storefront header, Cart page and Favorites page.
// Lives in memory (useState) for this session; there is no backend persistence yet.
import type { CartItem, CartProductInput, FulfillmentId, PetId } from '~/types/storefront'
import {
  COUPONS,
  COURIER_FEE_CENTS,
  ECO_PACKAGING_CENTS,
  FREE_DELIVERY_THRESHOLD_CENTS,
  INITIAL_CART,
  TAX_RATE,
} from './mockData'

const MAX_QUANTITY = 10

export const formatMoney = (cents: number) =>
  `$${(Math.max(0, cents) / 100).toFixed(2)}`

export function useStorefrontToast() {
  const message = useState('storefront_toast_message', () => '')
  function showToast(text: string) {
    message.value = text
    setTimeout(() => {
      if (message.value === text) message.value = ''
    }, 3000)
  }
  return { toastMessage: message, showToast }
}

export function useCart() {
  const items = useState<CartItem[]>('storefront_cart_items', () => INITIAL_CART.map(item => ({ ...item })))
  const savedForLater = useState<CartItem[]>('storefront_cart_saved', () => [])
  const fulfillment = useState<FulfillmentId>('storefront_cart_fulfillment', () => 'courier')
  const appliedCoupon = useState<string | null>('storefront_cart_coupon', () => null)
  const { showToast } = useStorefrontToast()

  const itemCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const subtotalCents = computed(() => items.value.reduce((sum, item) => sum + item.priceCents * item.quantity, 0))
  const remainingForFreeDeliveryCents = computed(() => Math.max(0, FREE_DELIVERY_THRESHOLD_CENTS - subtotalCents.value))
  const freeDeliveryProgress = computed(() => Math.min(100, Math.round((subtotalCents.value / FREE_DELIVERY_THRESHOLD_CENTS) * 100)))

  const shippingCents = computed(() => {
    if (!items.value.length || fulfillment.value === 'pickup') return 0
    return remainingForFreeDeliveryCents.value === 0 ? 0 : COURIER_FEE_CENTS
  })
  const packagingCents = computed(() => (items.value.length ? ECO_PACKAGING_CENTS : 0))
  const discountCents = computed(() => {
    const coupon = appliedCoupon.value ? COUPONS[appliedCoupon.value] : undefined
    if (!coupon) return 0
    const raw = coupon.percent ? Math.round(subtotalCents.value * coupon.percent / 100) : (coupon.amountCents ?? 0)
    return Math.min(raw, subtotalCents.value)
  })
  const taxCents = computed(() => Math.round((subtotalCents.value - discountCents.value) * TAX_RATE))
  const totalCents = computed(() =>
    subtotalCents.value + shippingCents.value + packagingCents.value + taxCents.value - discountCents.value,
  )

  function setQuantity(id: string, quantity: number) {
    const item = items.value.find(entry => entry.id === id)
    if (!item) return
    item.quantity = Math.min(MAX_QUANTITY, Math.max(1, quantity))
  }

  function setPet(id: string, petId: PetId) {
    const item = items.value.find(entry => entry.id === id)
    if (item) item.petId = petId
  }

  function remove(id: string) {
    const item = items.value.find(entry => entry.id === id)
    items.value = items.value.filter(entry => entry.id !== id)
    if (item) showToast(`Removed ${item.name}`)
  }

  function saveForLater(id: string) {
    const item = items.value.find(entry => entry.id === id)
    if (!item) return
    items.value = items.value.filter(entry => entry.id !== id)
    savedForLater.value = [...savedForLater.value.filter(entry => entry.id !== id), item]
    showToast('Saved for later')
  }

  function moveSavedToCart(id: string) {
    const item = savedForLater.value.find(entry => entry.id === id)
    if (!item) return
    savedForLater.value = savedForLater.value.filter(entry => entry.id !== id)
    add(item, item.quantity, false)
    showToast('Moved back to your cart')
  }

  function add(product: CartProductInput, quantity = 1, notify = true) {
    const existing = items.value.find(entry => entry.id === product.id)
    if (existing) {
      existing.quantity = Math.min(MAX_QUANTITY, existing.quantity + quantity)
    } else {
      items.value = [...items.value, { ...product, quantity }]
    }
    if (notify) showToast(`Added ${product.name} to cart`)
  }

  function applyCoupon(code: string): { ok: boolean, message: string } {
    const normalized = code.trim().toUpperCase()
    if (!normalized) return { ok: false, message: 'Enter a coupon or gift card code.' }
    const coupon = COUPONS[normalized]
    if (!coupon) return { ok: false, message: 'That code is not valid. Try PETLOVE10 or WELCOME5.' }
    appliedCoupon.value = normalized
    return { ok: true, message: `${normalized} applied: ${coupon.label}.` }
  }

  function removeCoupon() {
    appliedCoupon.value = null
  }

  return {
    items,
    savedForLater,
    fulfillment,
    appliedCoupon,
    itemCount,
    subtotalCents,
    remainingForFreeDeliveryCents,
    freeDeliveryProgress,
    shippingCents,
    packagingCents,
    discountCents,
    taxCents,
    totalCents,
    setQuantity,
    setPet,
    remove,
    saveForLater,
    moveSavedToCart,
    add,
    applyCoupon,
    removeCoupon,
  }
}
