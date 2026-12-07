import { defineStore } from 'pinia'
import { ref } from 'vue'
import { ServiceProvider } from '@/services/service-provider'
import type { CreateUserDto, UpdateUserDto, User } from '@/types/user'
import { fullName } from '@/utils/user'

export const PAGE_SIZE = 10
const FIRST_LOCAL_ID = 209 // на DummyJSON 208 користувачів

function matchesQuery(user: User, q: string): boolean {
  const needle = q.trim().toLowerCase()
  return !needle || `${fullName(user)} ${user.username} ${user.email}`.toLowerCase().includes(needle)
}

// DummyJSON лише імітує POST/PUT/DELETE, тому зміни зберігаємо тут і накладаємо на кожну відповідь GET
export const useUsersStore = defineStore('users', () => {
  const items = ref<User[]>([])
  const total = ref(0)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const selected = ref<User | null>(null)
  const selectedLoading = ref(false)
  const selectedError = ref<string | null>(null)

  const createdUsers = ref<User[]>([])
  const edited = ref<Record<number, User>>({})
  const removedIds = ref<number[]>([])

  let listRequest = 0
  let userRequest = 0

  const message = (e: unknown, fallback: string): string => (e instanceof Error ? e.message : fallback)

  async function fetchUsers(page: number, q: string): Promise<void> {
    const requestId = ++listRequest
    isLoading.value = true
    error.value = null
    try {
      const result = await ServiceProvider.users.getAll({ limit: PAGE_SIZE, skip: (page - 1) * PAGE_SIZE, q })
      if (requestId !== listRequest) return
      total.value = result.total
      const server = result.items.filter((u) => !removedIds.value.includes(u.id)).map((u) => edited.value[u.id] ?? u)
      const local = page === 1 ? createdUsers.value.filter((u) => matchesQuery(u, q)) : []
      items.value = [...local, ...server]
    } catch (e) {
      if (requestId !== listRequest) return
      error.value = message(e, 'Failed to load users')
      items.value = []
    } finally {
      if (requestId === listRequest) isLoading.value = false
    }
  }

  async function resolveUser(id: number): Promise<User> {
    if (removedIds.value.includes(id)) throw new Error(`User with id '${id}' not found`)
    return createdUsers.value.find((u) => u.id === id) ?? edited.value[id] ?? (await ServiceProvider.users.getById(id))
  }

  async function loadUser(id: number): Promise<void> {
    const requestId = ++userRequest
    if (selected.value?.id !== id) selected.value = null
    selectedError.value = null
    selectedLoading.value = true
    try {
      const user = await resolveUser(id)
      if (requestId === userRequest) selected.value = user
    } catch (e) {
      if (requestId === userRequest) selectedError.value = message(e, 'Failed to load user')
    } finally {
      if (requestId === userRequest) selectedLoading.value = false
    }
  }

  async function createUser(dto: CreateUserDto): Promise<User> {
    // сервер повертає лише надіслані поля та id, тому тип відповіді неповний
    const response: Partial<User> = await ServiceProvider.users.create(dto)
    // сервер щоразу повертає той самий id, тому видаємо унікальні локальні id
    const id = Math.max(response.id ?? FIRST_LOCAL_ID, FIRST_LOCAL_ID, ...createdUsers.value.map((u) => u.id + 1))
    const user: User = { birthDate: '', image: '', ...dto, ...response, id }
    createdUsers.value.unshift(user)
    return user
  }

  async function updateUser(id: number, dto: UpdateUserDto): Promise<User> {
    const base = await resolveUser(id)
    const isLocal = createdUsers.value.some((u) => u.id === id)
    // створеного локально користувача на сервері немає (PUT дав би 404), тому оновлюємо лише стан
    const response: Partial<User> = isLocal ? {} : await ServiceProvider.users.update(id, dto)
    const updated: User = { ...base, ...dto, ...response }
    if (isLocal) createdUsers.value = createdUsers.value.map((u) => (u.id === id ? updated : u))
    else edited.value[id] = updated
    items.value = items.value.map((u) => (u.id === id ? updated : u))
    if (selected.value?.id === id) selected.value = updated
    return updated
  }

  async function removeUser(user: User): Promise<void> {
    if (createdUsers.value.some((u) => u.id === user.id)) {
      createdUsers.value = createdUsers.value.filter((u) => u.id !== user.id)
    } else {
      await ServiceProvider.users.delete(user.id)
      removedIds.value.push(user.id)
    }
    items.value = items.value.filter((u) => u.id !== user.id)
    if (selected.value?.id === user.id) selected.value = null
  }

  return {
    items, total, isLoading, error,
    selected, selectedLoading, selectedError,
    fetchUsers, loadUser, createUser, updateUser, removeUser,
  }
})
