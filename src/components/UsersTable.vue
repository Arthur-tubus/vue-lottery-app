<script setup lang="ts">
import BaseButton from '@/components/BaseButton.vue'
import type { User } from '@/types/user'
import { fullName } from '@/utils/user'

defineProps<{ users: User[] }>()
const emit = defineEmits<{ remove: [user: User] }>()
</script>

<template>
  <div class="table-responsive">
    <table class="table align-middle mb-0">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Username</th>
          <th>Email</th>
          <th>Phone</th>
          <th><span class="visually-hidden">Actions</span></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td class="text-primary">{{ user.id }}</td>
          <td>
            <RouterLink :to="{ name: 'user-details', params: { id: user.id } }" class="d-inline-flex align-items-center gap-2 text-decoration-none">
              <img v-if="user.image" :src="user.image" :alt="fullName(user)" width="32" height="32" class="rounded-circle bg-body-secondary" />
              {{ fullName(user) }}
            </RouterLink>
          </td>
          <td>{{ user.username }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.phone }}</td>
          <td class="text-end text-nowrap">
            <RouterLink :to="{ name: 'user-edit', params: { id: user.id } }" class="btn btn-sm btn-outline-primary me-2">Edit</RouterLink>
            <BaseButton variant="danger" class="btn-sm" @click="emit('remove', user)">Delete</BaseButton>
          </td>
        </tr>
        <tr v-if="users.length === 0">
          <td colspan="6" class="text-center text-body-tertiary py-3">No users found.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
