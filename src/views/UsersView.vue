<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppPagination from '@/components/AppPagination.vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseModal from '@/components/BaseModal.vue'
import SearchBar from '@/components/SearchBar.vue'
import UsersTable from '@/components/UsersTable.vue'
import { PAGE_SIZE, useUsersStore } from '@/stores/users'
import type { User } from '@/types/user'
import { fullName } from '@/utils/user'

const route = useRoute()
const router = useRouter()
const store = useUsersStore()

// Сторінка й пошук живуть в URL: /users?page=2&q=john
const page = computed(() => {
  const value = Number(route.query.page)
  return Number.isInteger(value) && value > 0 ? value : 1
})
const query = computed(() => (typeof route.query.q === 'string' ? route.query.q : ''))
const totalPages = computed(() => Math.max(1, Math.ceil(store.total / PAGE_SIZE)))

const removing = ref<User | null>(null)
const removeError = ref<string | null>(null)

watch([page, query], ([p, q]) => store.fetchUsers(p, q), { immediate: true })

async function onSearch(value: string): Promise<void> {
  await router.replace({ query: value ? { q: value } : {} }) // новий пошук повертає на 1 сторінку
}

async function onPageChange(value: number): Promise<void> {
  await router.push({ query: { ...route.query, page: value > 1 ? String(value) : undefined } })
}

function askRemove(user: User): void {
  removeError.value = null
  removing.value = user
}

async function confirmRemove(): Promise<void> {
  const target = removing.value
  if (!target) return
  try {
    await store.removeUser(target)
    removing.value = null
  } catch (e) {
    removeError.value = e instanceof Error ? e.message : 'Failed to delete user'
  }
}
</script>

<template>
  <section class="card card-body">
    <div class="d-flex align-items-center justify-content-between gap-3 mb-3">
      <h1 class="h4 mb-0">Users</h1>
      <RouterLink :to="{ name: 'user-create' }" class="btn btn-primary">Add user</RouterLink>
    </div>

    <SearchBar :initial-value="query" @filter-by-name="onSearch" />

    <p v-if="store.isLoading" class="text-body-secondary mb-0">Loading…</p>
    <div v-else-if="store.error" role="alert">
      <p class="text-danger">{{ store.error }}</p>
      <BaseButton variant="outline-primary" @click="store.fetchUsers(page, query)">Retry</BaseButton>
    </div>
    <template v-else>
      <UsersTable :users="store.items" @remove="askRemove" />
      <AppPagination :page="page" :total-pages="totalPages" @change="onPageChange" />
    </template>

    <BaseModal :open="removing !== null" title="Видалення користувача" @close="removing = null">
      <p v-if="removing" class="mb-0">
        Ви дійсно бажаєте видалити користувача "{{ fullName(removing) }}", "{{ removing.email }}"?
      </p>
      <p v-if="removeError" class="text-danger small mt-2 mb-0" role="alert">{{ removeError }}</p>
      <template #footer>
        <BaseButton variant="danger" @click="confirmRemove">Так</BaseButton>
        <BaseButton variant="secondary" @click="removing = null">Ні</BaseButton>
      </template>
    </BaseModal>
  </section>
</template>
