<script setup lang="ts">
import Logo from '@/components/Logo.vue'
</script>

<template>
  <div class="min-vh-100 d-flex flex-column align-items-center justify-content-center gap-4 p-3">
    <Logo />
    <div class="w-100" style="max-width: 420px">
      <slot />
    </div>
  </div>
</template>
