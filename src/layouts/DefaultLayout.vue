<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'
</script>

<template>
  <div class="d-flex flex-column min-vh-100">
    <AppHeader />
    <main class="container py-4 flex-grow-1" style="max-width: 960px">
      <slot />
    </main>
  </div>
</template>
