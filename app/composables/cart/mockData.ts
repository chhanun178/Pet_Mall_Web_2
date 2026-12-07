// Placeholder pets for the Cart & Favorites UI. Cart items, prices, fees, coupons and
// recommendations now come from the backend; replace PETS when pet profiles exist.
import type { PetProfile } from '~/types/storefront'

export const photo = (id: string, size = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${size}&h=${size}&fit=crop&q=75&auto=format`

export const PETS: PetProfile[] = [
  { id: 'buster', name: 'Buster', breed: 'Frenchie', image: photo('1583337130417-3346a1be7dee', 120) },
  { id: 'milo', name: 'Milo', breed: 'Golden', image: photo('1611003228941-98852ba62227', 120) },
  { id: 'luna', name: 'Luna', breed: 'Persian Cat', image: photo('1495360010541-f48722b34f7d', 120) },
]
