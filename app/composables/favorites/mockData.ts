// Static mock data for the Favorites & Wishlist UI. Replace with API data when the wishlist backend is built.
import type { Boutique, FavoriteItem } from '~/types/storefront'
import { photo } from '~/composables/cart/mockData'

// savedOrder: higher = saved more recently. The first eight are the ones shown in the design.
export const FAVORITES: FavoriteItem[] = [
  { id: 'chamomile-paw-balm', kind: 'product', category: 'canine', name: 'Chamomile & Oat Paw Balm (60ml)', boutique: 'Velvet Paws Atelier', merchantId: 'velvet-paws', image: photo('1601049541289-9b1b7bbbfe19'), rating: 4.9, reviews: 312, priceCents: 1850, detail: 'Lick-safe beeswax balm', availability: 'in-stock', petId: 'buster', savedOrder: 14 },
  { id: 'braided-hemp-leash', kind: 'product', category: 'canine', name: 'Braided Hemp Leash (Olive Green)', boutique: 'Willow & Hemp Outfitters', merchantId: 'willow-hemp', image: photo('1591946614720-90a587da4a36'), rating: 4.8, reviews: 186, priceCents: 2800, detail: '5ft · Brass clip', availability: 'low-stock', petId: 'milo', savedOrder: 13 },
  { id: 'organic-salmon-bites', kind: 'product', category: 'canine', name: 'Organic Salmon Bites Chews', boutique: 'Wild Harvest Pet Kitchen', merchantId: 'wild-harvest', image: photo('1582798358481-d199fb7347bb'), rating: 4.7, reviews: 428, priceCents: 1250, detail: '150g · Omega-3 rich', availability: 'in-stock', petId: 'buster', savedOrder: 12 },
  { id: 'ceramic-whisker-bowl', kind: 'product', category: 'feline', name: 'Ceramic Whisker-Relief Bowl', boutique: 'Velvet Paws Atelier', merchantId: 'velvet-paws', image: photo('1589924691995-400dc9ecc119'), rating: 4.9, reviews: 97, priceCents: 2400, detail: 'Wide & shallow · Glazed', availability: 'out-of-stock', petId: 'luna', savedOrder: 11 },
  { id: 'canine-acupressure-spa', kind: 'service', category: 'service', name: 'Holistic Canine Acupressure Spa', boutique: 'PAW Global Spa & Academy', merchantId: 'paw-global', image: photo('1516734212186-a967f81ad0d7'), rating: 5.0, reviews: 64, priceCents: 6500, detail: '60 min session · In-studio', availability: 'bookable', petId: 'milo', savedOrder: 10 },
  { id: 'natural-calming-mist', kind: 'product', category: 'canine', name: 'Natural Calming Mist Spray', boutique: 'Velvet Paws Atelier', merchantId: 'velvet-paws', image: photo('1612817288484-6f916006741a'), rating: 4.6, reviews: 151, priceCents: 1600, detail: '100ml · Lavender & chamomile', availability: 'in-stock', petId: 'buster', savedOrder: 9 },
  { id: 'feline-groom-spa', kind: 'service', category: 'service', name: 'Feline Stress-Free Groom & Spa', boutique: 'PAW Global Spa & Academy', merchantId: 'paw-global', image: photo('1573865526739-10659fec78a5'), rating: 4.9, reviews: 88, priceCents: 5500, detail: '45 min · Quiet-zone suite', availability: 'bookable', petId: 'luna', savedOrder: 8 },
  { id: 'probiotic-chew-sticks', kind: 'product', category: 'canine', name: 'Grain-Free Probiotic Chew Sticks', boutique: 'Wild Harvest Pet Kitchen', merchantId: 'wild-harvest', image: photo('1543466835-00a7907e9de1'), rating: 4.7, reviews: 233, priceCents: 1450, detail: '12 sticks · Gut health', availability: 'low-stock', petId: 'milo', savedOrder: 7 },
  { id: 'oatmeal-shampoo-bar', kind: 'product', category: 'canine', name: 'Oatmeal & Shea Shampoo Bar', boutique: 'Velvet Paws Atelier', merchantId: 'velvet-paws', image: photo('1619451334792-150fd785ee74'), rating: 4.8, reviews: 140, priceCents: 1100, detail: '110g · Soap-free', availability: 'in-stock', petId: 'milo', savedOrder: 6 },
  { id: 'peanut-butter-biscuits', kind: 'product', category: 'canine', name: 'Organic Peanut Butter Biscuits', boutique: 'Wild Harvest Pet Kitchen', merchantId: 'wild-harvest', image: photo('1568640347023-a616a30bc3bd'), rating: 4.9, reviews: 512, priceCents: 900, detail: '200g · Xylitol-free', availability: 'in-stock', petId: 'buster', savedOrder: 5 },
  { id: 'cooling-bandana', kind: 'product', category: 'canine', name: 'Linen Cooling Bandana', boutique: 'Willow & Hemp Outfitters', merchantId: 'willow-hemp', image: photo('1597633425046-08f5110420b5'), rating: 4.5, reviews: 76, priceCents: 1500, detail: 'Size M · Sage', availability: 'in-stock', petId: 'milo', savedOrder: 4 },
  { id: 'catnip-wool-mouse', kind: 'product', category: 'feline', name: 'Felted Wool Catnip Mouse', boutique: 'Willow & Hemp Outfitters', merchantId: 'willow-hemp', image: photo('1592194996308-7b43878e84a6'), rating: 4.8, reviews: 203, priceCents: 800, detail: 'Set of 2 · Organic catnip', availability: 'in-stock', petId: 'luna', savedOrder: 3 },
  { id: 'silvervine-dental-sticks', kind: 'product', category: 'feline', name: 'Silvervine Dental Sticks', boutique: 'Wild Harvest Pet Kitchen', merchantId: 'wild-harvest', image: photo('1514888286974-6c03e2ca1dba'), rating: 4.6, reviews: 119, priceCents: 1050, detail: '6 sticks · Natural chew', availability: 'low-stock', petId: 'luna', savedOrder: 2 },
  { id: 'sardine-puree', kind: 'product', category: 'feline', name: 'Wild Sardine Purée Treats', boutique: 'Wild Harvest Pet Kitchen', merchantId: 'wild-harvest', image: photo('1574158622682-e40e69881006'), rating: 4.7, reviews: 167, priceCents: 1300, detail: '8 tubes · Grain-free', availability: 'in-stock', petId: 'luna', savedOrder: 1 },
]

export const BOUTIQUES: Boutique[] = [
  {
    id: 'velvet-paws',
    name: 'Velvet Paws Atelier & Apothecary',
    image: photo('1611930022073-b7a4ba5fcccd', 400),
    badge: 'Verified Artisan',
    description: 'Small-batch botanical balms, calming tinctures and lick-safe skincare made in a family studio.',
    rating: 4.9,
    stat: '1.2k reviews',
    location: 'Portland, OR',
    cta: 'Visit Storefront',
    mode: 'alerts',
  },
  {
    id: 'paw-global',
    name: 'PAW Global Spa & Academy',
    image: photo('1535930749574-1399327ce78f', 400),
    badge: 'Spa Stall #12',
    description: 'Certified holistic groomers offering acupressure, quiet-zone feline spas and puppy etiquette classes.',
    rating: 5.0,
    stat: '840+ bookings',
    location: 'Seattle, WA',
    cta: 'Explore Services',
    mode: 'bookmarked',
  },
  {
    id: 'wild-harvest',
    name: 'Wild Harvest Pet Kitchen',
    image: photo('1582798358481-d199fb7347bb', 400),
    badge: 'Verified Kitchen',
    description: 'Single-protein treats and freeze-dried chews, baked weekly from locally sourced ingredients.',
    rating: 4.8,
    stat: '2.3k reviews',
    location: 'Boise, ID',
    cta: 'Visit Storefront',
    mode: 'alerts',
  },
]
