<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import UserForm from '@/components/UserForm.vue'
import { useUsersStore } from '@/stores/users'
import type { CreateUserDto } from '@/types/user'

const store = useUsersStore()
const router = useRouter()
const isSubmitting = ref(false)
const errorMessage = ref<string | null>(null)

async function onSubmit(values: CreateUserDto): Promise<void> {
  isSubmitting.value = true
  errorMessage.value = null
  try {
    await store.createUser(values)
    await router.push({ name: 'users' })
  } catch (e) {
    errorMessage.value = e instanceof Error ? e.message : 'Failed to create user'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section class="card card-body">
    <div class="d-flex align-items-center justify-content-between mb-3">
      <h1 class="h4 mb-0">New user</h1>
      <RouterLink :to="{ name: 'users' }">Back to list</RouterLink>
    </div>
    <UserForm submit-label="Create user" :is-submitting="isSubmitting" :error-message="errorMessage" @submit="onSubmit" />
  </section>
</template>
