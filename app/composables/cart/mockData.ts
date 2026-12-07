// Static mock data for the Cart UI. Replace with API data when the cart backend is built.
import type { CartItem, Merchant, PetProfile, Recommendation } from '~/types/storefront'

export const photo = (id: string, size = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${size}&h=${size}&fit=crop&q=75&auto=format`

export const PETS: PetProfile[] = [
  { id: 'buster', name: 'Buster', breed: 'Frenchie', image: photo('1583337130417-3346a1be7dee', 120) },
  { id: 'milo', name: 'Milo', breed: 'Golden', image: photo('1611003228941-98852ba62227', 120) },
  { id: 'luna', name: 'Luna', breed: 'Persian Cat', image: photo('1495360010541-f48722b34f7d', 120) },
]

export const MERCHANTS: Record<string, Merchant> = {
  'velvet-paws': {
    id: 'velvet-paws',
    name: 'Velvet Paws Atelier & Apothecary',
    logo: photo('1611930022073-b7a4ba5fcccd', 120),
    badge: 'Verified Artisan',
  },
  'willow-hemp': {
    id: 'willow-hemp',
    name: 'Willow & Hemp Outfitters',
    logo: photo('1591946614720-90a587da4a36', 120),
    badge: 'Verified Maker',
  },
  'wild-harvest': {
    id: 'wild-harvest',
    name: 'Wild Harvest Pet Kitchen',
    logo: photo('1582798358481-d199fb7347bb', 120),
    badge: 'Small-Batch Kitchen',
  },
}

export const FREE_DELIVERY_THRESHOLD_CENTS = 4500
export const COURIER_FEE_CENTS = 499
export const ECO_PACKAGING_CENTS = 150
export const TAX_RATE = 0.08

export const COUPONS: Record<string, { label: string, percent?: number, amountCents?: number }> = {
  PETLOVE10: { label: '10% off pet care', percent: 10 },
  WELCOME5: { label: '$5 welcome credit', amountCents: 500 },
}

export const INITIAL_CART: CartItem[] = [
  {
    id: 'chamomile-paw-balm',
    name: 'Chamomile & Oat Soothing Paw Balm',
    description: 'Hand-poured beeswax balm with colloidal oat and chamomile for cracked, dry paw pads. 60ml tin.',
    priceCents: 1850,
    image: photo('1601049541289-9b1b7bbbfe19'),
    badges: ['Lick-Safe', 'Organic'],
    merchantId: 'velvet-paws',
    petId: 'buster',
    quantity: 1,
  },
  {
    id: 'lavender-calming-dropper',
    name: 'Organic Lavender Calming Dropper (30ml)',
    description: 'Gentle lavender and valerian tincture to settle anxious pets during travel, storms and vet visits.',
    priceCents: 1400,
    image: photo('1608571423902-eed4a5ad8108'),
    badges: ['Vet-Formulated', 'Alcohol-Free'],
    merchantId: 'velvet-paws',
    petId: 'milo',
    quantity: 1,
  },
]

export const RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'herbal-ear-cleanser',
    name: 'Herbal Ear Cleanser',
    shortDescription: 'Witch hazel & aloe rinse',
    description: 'Soothing witch hazel and aloe ear rinse that gently lifts wax and debris.',
    priceCents: 1200,
    image: photo('1631729371254-42c2892f0e6e'),
    badges: ['Alcohol-Free'],
    merchantId: 'velvet-paws',
    petId: 'buster',
  },
  {
    id: 'braided-hemp-leash',
    name: 'Braided Hemp Leash',
    shortDescription: 'Olive green, 5ft hand-braided',
    description: 'Hand-braided organic hemp leash with a brass clip. Olive green, 5ft.',
    priceCents: 2800,
    image: photo('1591946614720-90a587da4a36'),
    badges: ['Handmade'],
    merchantId: 'willow-hemp',
    petId: 'milo',
  },
  {
    id: 'raw-chicken-nibbles',
    name: 'Raw Chicken Nibbles',
    shortDescription: 'Freeze-dried, single protein',
    description: 'Freeze-dried free-range chicken bites. Single protein, no fillers.',
    priceCents: 950,
    image: photo('1568640347023-a616a30bc3bd'),
    badges: ['Grain-Free'],
    merchantId: 'wild-harvest',
    petId: 'buster',
  },
]
