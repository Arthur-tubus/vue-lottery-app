<script setup lang="ts">
import { useRouter } from 'vue-router'
import BaseButton from '@/components/BaseButton.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

async function onLogout(): Promise<void> {
  auth.logout()
  await router.push({ name: 'login' })
}
</script>

<template>
  <nav aria-label="Main navigation">
    <ul class="nav align-items-center">
      <li class="nav-item"><RouterLink to="/" class="nav-link" active-class="active">Home</RouterLink></li>
      <li class="nav-item"><RouterLink to="/about" class="nav-link" active-class="active">About author</RouterLink></li>
      <li class="nav-item"><RouterLink to="/users" class="nav-link" active-class="active">Users</RouterLink></li>
      <li v-if="auth.isAuthenticated" class="nav-item">
        <BaseButton variant="outline-primary" class="btn-sm ms-2" @click="onLogout">Logout</BaseButton>
      </li>
      <li v-else class="nav-item"><RouterLink to="/login" class="nav-link" active-class="active">Login</RouterLink></li>
    </ul>
  </nav>
</template>

<style scoped>
.nav-link.active {
  color: #fff;
  background-color: #3bafda;
  border-radius: 0.375rem;
}
</style>
