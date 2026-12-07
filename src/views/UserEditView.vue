<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import UserForm from '@/components/UserForm.vue'
import { useUsersStore } from '@/stores/users'
import type { CreateUserDto } from '@/types/user'
import { toUserDto } from '@/utils/user'

const props = defineProps<{ id: string }>()
const store = useUsersStore()
const router = useRouter()
const userId = computed(() => Number(props.id))
const isSubmitting = ref(false)
const errorMessage = ref<string | null>(null)

async function onSubmit(values: CreateUserDto): Promise<void> {
  isSubmitting.value = true
  errorMessage.value = null
  try {
    await store.updateUser(userId.value, values)
    await router.push({ name: 'user-details', params: { id: props.id } })
  } catch (e) {
    errorMessage.value = e instanceof Error ? e.message : 'Failed to update user'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section class="card card-body mt-3">
    <h2 class="h5 mb-3">Edit user</h2>
    <UserForm
      v-if="store.selected && store.selected.id === userId"
      :initial="toUserDto(store.selected)"
      submit-label="Save changes"
      :is-submitting="isSubmitting"
      :error-message="errorMessage"
      @submit="onSubmit"
    />
    <p v-else-if="!store.selectedError" class="text-body-secondary mb-0">Loading…</p>
  </section>
</template>
