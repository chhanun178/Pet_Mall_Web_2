// Frontend-only wishlist state. In memory for this session; no backend persistence yet.
import type { CartProductInput, FavoriteItem } from '~/types/storefront'
import { BOUTIQUES, FAVORITES } from './mockData'

export function useFavorites() {
  const favoriteIds = useState<string[]>('storefront_favorite_ids', () => FAVORITES.map(item => item.id))
  const followedBoutiqueIds = useState<string[]>('storefront_followed_boutiques', () => BOUTIQUES.map(b => b.id))
  const isPrivate = useState('storefront_wishlist_private', () => true)

  const isFavorite = (id: string) => favoriteIds.value.includes(id)
  const savedCount = computed(() => favoriteIds.value.length)

  function toggleFavorite(id: string) {
    favoriteIds.value = isFavorite(id)
      ? favoriteIds.value.filter(entry => entry !== id)
      : [...favoriteIds.value, id]
  }

  const isPurchasable = (item: FavoriteItem) =>
    item.kind === 'product' && (item.availability === 'in-stock' || item.availability === 'low-stock')

  function toCartProduct(item: FavoriteItem): CartProductInput {
    return {
      id: item.id,
      name: item.name,
      description: item.detail,
      priceCents: item.priceCents,
      image: item.image,
      badges: [item.availability === 'low-stock' ? 'Low Stock' : 'In Stock'],
      merchantId: item.merchantId,
      petId: item.petId,
    }
  }

  return {
    items: FAVORITES,
    boutiques: BOUTIQUES,
    favoriteIds,
    followedBoutiqueIds,
    isPrivate,
    isFavorite,
    savedCount,
    toggleFavorite,
    isPurchasable,
    toCartProduct,
  }
}
