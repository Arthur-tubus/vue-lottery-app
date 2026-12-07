<script setup lang="ts">
import { computed, watch } from 'vue'
import { RouterView } from 'vue-router'
import { useUsersStore } from '@/stores/users'
import { fullName } from '@/utils/user'

const props = defineProps<{ id: string }>() // приходить з маршруту завдяки props: true
const store = useUsersStore()
const userId = computed(() => Number(props.id))

watch(userId, (id) => store.loadUser(id), { immediate: true })
</script>

<template>
  <section>
    <p v-if="store.selectedLoading && !store.selected" class="text-body-secondary">Loading…</p>
    <div v-else-if="store.selectedError" class="card card-body" role="alert">
      <p class="text-danger">{{ store.selectedError }}</p>
      <div><RouterLink :to="{ name: 'users' }">Back to list</RouterLink></div>
    </div>
    <template v-else-if="store.selected">
      <div class="card card-body">
        <div class="d-flex flex-wrap align-items-center gap-3 mb-3">
          <img v-if="store.selected.image" :src="store.selected.image" :alt="fullName(store.selected)" width="72" height="72" class="rounded-circle bg-body-secondary" />
          <div class="flex-grow-1">
            <h1 class="h4 mb-0">{{ fullName(store.selected) }}</h1>
            <span class="text-body-secondary">@{{ store.selected.username }}</span>
          </div>
          <div class="d-flex gap-2">
            <RouterLink :to="{ name: 'users' }" class="btn btn-outline-primary">Back to list</RouterLink>
            <RouterLink :to="{ name: 'user-edit', params: { id } }" class="btn btn-primary">Edit</RouterLink>
          </div>
        </div>
        <dl class="row mb-0">
          <dt class="col-sm-3">ID</dt><dd class="col-sm-9">{{ store.selected.id }}</dd>
          <dt class="col-sm-3">Email</dt><dd class="col-sm-9">{{ store.selected.email }}</dd>
          <dt class="col-sm-3">Phone</dt><dd class="col-sm-9">{{ store.selected.phone }}</dd>
          <dt class="col-sm-3">Age</dt><dd class="col-sm-9">{{ store.selected.age }}</dd>
          <dt class="col-sm-3">Gender</dt><dd class="col-sm-9">{{ store.selected.gender }}</dd>
          <dt v-if="store.selected.birthDate" class="col-sm-3">Birth date</dt>
          <dd v-if="store.selected.birthDate" class="col-sm-9">{{ store.selected.birthDate }}</dd>
          <dt v-if="store.selected.address" class="col-sm-3">Address</dt>
          <dd v-if="store.selected.address" class="col-sm-9">
            {{ store.selected.address.address }}, {{ store.selected.address.city }}, {{ store.selected.address.country }}
          </dd>
          <dt v-if="store.selected.company" class="col-sm-3">Company</dt>
          <dd v-if="store.selected.company" class="col-sm-9">
            {{ store.selected.company.name }}, {{ store.selected.company.title }}
          </dd>
        </dl>
      </div>
      <!-- сюди підставляється вкладений маршрут /users/:id/edit -->
      <RouterView />
    </template>
  </section>
</template>
