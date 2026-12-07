<script setup lang="ts">
import AppNavigation from '@/components/AppNavigation.vue'
import Logo from '@/components/Logo.vue'
</script>

<template>
  <header class="bg-white border-bottom">
    <div class="container d-flex flex-wrap align-items-center justify-content-between gap-2 py-2" style="max-width: 960px">
      <Logo />
      <AppNavigation />
    </div>
  </header>
</template>
