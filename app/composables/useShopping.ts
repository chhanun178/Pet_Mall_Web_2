import { useAuth } from '~/composables/auth/useAuth'
import { applyShoppingChange, emptyShopping, type ShoppingChange, type ShoppingData } from '~/utils/shopping'

const path = '/api/v1/customer/shopping'
const pendingKey = 'pm.pendingShopping'
interface Snapshot { revision: number; data: ShoppingData | null }
interface Pending { token: string; change: ShoppingChange; returnTo: string }
let queue = Promise.resolve()

export function useShopping() {
  const { user, authorizedFetch } = useAuth()
  const route = useRoute()
  const router = useRouter()
  const owner = computed(() => user.value?.role === 'CUSTOMER' ? user.value.id : null)
  const snapshot = useState<Snapshot & { owner: string | null }>('shopping', () => ({ owner: null, revision: 0, data: null }))
  const data = computed(() => owner.value && snapshot.value.owner === owner.value
    ? snapshot.value.data ?? emptyShopping()
    : emptyShopping())
  const notice = useState('shopping-notice', () => '')

  async function load() {
    const id = owner.value
    snapshot.value = { owner: null, revision: 0, data: null }
    if (!id) return
    try {
      const result = await authorizedFetch<Snapshot>(path)
      if (owner.value === id && snapshot.value.revision <= result.revision) snapshot.value = { ...result, owner: id }
    } catch {
      if (owner.value === id) notice.value = 'Your saved shopping details could not load. Refresh to try again.'
    }
  }

  async function save(change: ShoppingChange, id: string) {
    for (let attempt = 0; attempt < 3; attempt++) {
      if (owner.value !== id) return false
      const latest = await authorizedFetch<Snapshot>(path)
      if (owner.value !== id) return false
      const updated = latest.data ?? emptyShopping()
      applyShoppingChange(updated, change)
      try {
        const result = await authorizedFetch<Snapshot>(path, { method: 'PUT', retry: 0, body: { revision: latest.revision, data: updated } })
        if (owner.value === id) {
          snapshot.value = { ...result, owner: id }
          notice.value = 'Changes saved to your account.'
        }
        return true
      } catch (err) {
        if ((err as { status?: number }).status !== 409 || attempt === 2) throw err
      }
    }
    return false
  }

  function commit(change: ShoppingChange) {
    const id = owner.value
    if (!id) return Promise.resolve(false)
    const task = queue.then(() => save(change, id)).catch(() => {
      if (owner.value === id) notice.value = 'Could not save your change. Please try again.'
      return false
    })
    queue = task.then(() => {})
    return task
  }

  function change(action: ShoppingChange) {
    if (owner.value) return commit(action)
    if (user.value) {
      notice.value = 'Use a customer account to save shopping changes.'
      return
    }
    const token = crypto.randomUUID()
    const returnTo = route.fullPath
    const pending: Pending = { token, returnTo, change: action }
    sessionStorage.setItem(pendingKey, JSON.stringify(pending))
    const redirect = router.resolve({ path: route.path, query: { ...route.query, resume: token }, hash: route.hash }).fullPath
    void router.push({ path: '/auth/register', query: { redirect } })
    return Promise.resolve(false)
  }

  async function resume() {
    const token = route.query.resume
    if (!owner.value || typeof token !== 'string') return
    const raw = sessionStorage.getItem(pendingKey)
    if (!raw) return
    const pending = JSON.parse(raw) as Pending
    if (token !== pending.token) return
    sessionStorage.removeItem(pendingKey)
    await router.replace(safeRedirectPath(pending.returnTo))
    await commit(pending.change)
  }
  return { data, owner, notice, load, change, resume }
}
