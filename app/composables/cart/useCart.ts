import type { CartProductInput, FulfillmentId, PetId } from '~/types/storefront'
import {
  COUPONS,
  COURIER_FEE_CENTS,
  ECO_PACKAGING_CENTS,
  FREE_DELIVERY_THRESHOLD_CENTS,
  TAX_RATE,
} from './mockData'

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
  const { data, change } = useShopping()
  const items = computed(() => data.value.items)
  const savedForLater = computed(() => data.value.savedForLater)
  const fulfillment = computed({
    get: () => data.value.fulfillment,
    set: (value: FulfillmentId) => { if (value !== data.value.fulfillment) void change({ type: 'fulfillment', value }) },
  })
  const appliedCoupon = computed(() => data.value.coupon)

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

  const setQuantity = (id: string, quantity: number) => change({ type: 'quantity', id, quantity })
  const setPet = (id: string, petId: PetId) => change({ type: 'pet', id, petId })
  const remove = (id: string) => change({ type: 'remove', id })
  const saveForLater = (id: string) => change({ type: 'later', id })
  const moveSavedToCart = (id: string) => change({ type: 'restore', id })
  const add = (product: CartProductInput) => change({ type: 'add', products: [product] })
  const addMany = (products: CartProductInput[]) => change({ type: 'add', products })

  async function applyCoupon(code: string) {
    const normalized = code.trim().toUpperCase()
    if (!normalized) return { ok: false, message: 'Enter a coupon or gift card code.' }
    const coupon = COUPONS[normalized]
    if (!coupon) return { ok: false, message: 'That code is not valid. Try PETLOVE10 or WELCOME5.' }
    if (!await change({ type: 'coupon', value: normalized })) return { ok: false, message: 'Coupon was not applied.' }
    return { ok: true, message: `${normalized} applied: ${coupon.label}.` }
  }

  function removeCoupon() {
    void change({ type: 'coupon', value: '' })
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
    addMany,
    applyCoupon,
    removeCoupon,
  }
}
