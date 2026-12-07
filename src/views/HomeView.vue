<script setup lang="ts">
const technologies = ['Vue 3 (Composition API, script setup)', 'TypeScript', 'Vue Router', 'Pinia', 'VeeValidate + Yup', 'Bootstrap 5 (SCSS)', 'Vite', 'ESLint']
const repoUrl = 'https://github.com/Arthur-tubus/vue-lottery-app'
</script>

<template>
  <section class="card card-body">
    <h1 class="h3">Vue Lottery</h1>
    <p>
      Навчальний застосунок-лотерея: реєстрація учасників, вибір переможців, робота з користувачами
      через REST API DummyJSON та авторизація на основі JWT.
    </p>
    <h2 class="h5 mt-3">Технології</h2>
    <ul>
      <li v-for="item in technologies" :key="item">{{ item }}</li>
    </ul>
    <p class="mb-0">
      Код проєкту:
      <a :href="repoUrl" target="_blank" rel="noopener noreferrer">GitHub</a>
    </p>
  </section>
</template>
