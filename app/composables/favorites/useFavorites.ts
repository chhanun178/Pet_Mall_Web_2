import type { CartProductInput, FavoriteItem } from '~/types/storefront'
import { BOUTIQUES } from './mockData'

export function useFavorites() {
  const { data, change } = useShopping()
  const items = computed(() => data.value.favorites)
  const followedBoutiqueIds = computed(() => data.value.followed)
  const isPrivate = computed({
    get: () => data.value.privateWishlist,
    set: (value: boolean) => { void change({ type: 'privateWishlist', value }) },
  })
  const isFavorite = (id: string) => items.value.some(item => item.id === id)
  const toggleFavorite = (item: FavoriteItem) => change({ type: 'favorite', item, saved: !isFavorite(item.id) })
  const toggleBoutique = (id: string) => change({ type: 'follow', id, followed: !followedBoutiqueIds.value.includes(id) })
  const savedCount = computed(() => items.value.length)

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
    items,
    boutiques: BOUTIQUES,
    toggleBoutique,
    followedBoutiqueIds,
    isPrivate,
    isFavorite,
    savedCount,
    toggleFavorite,
    isPurchasable,
    toCartProduct,
  }
}
