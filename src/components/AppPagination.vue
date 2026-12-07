<script setup lang="ts">
import BaseButton from '@/components/BaseButton.vue'

defineProps<{ page: number; totalPages: number }>()
const emit = defineEmits<{ change: [page: number] }>()
</script>

<template>
  <nav class="d-flex align-items-center justify-content-center gap-3 mt-3" aria-label="Pagination">
    <BaseButton variant="outline-primary" class="btn-sm" :disabled="page <= 1" @click="emit('change', page - 1)">Previous</BaseButton>
    <span class="text-body-secondary">Page {{ page }} of {{ totalPages }}</span>
    <BaseButton variant="outline-primary" class="btn-sm" :disabled="page >= totalPages" @click="emit('change', page + 1)">Next</BaseButton>
  </nav>
</template>
