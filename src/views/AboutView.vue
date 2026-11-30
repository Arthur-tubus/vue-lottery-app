<script setup lang="ts">
const fullName = "Малофій Артур";
const githubUrl = "https://github.com/Arthur-tubus/vue-lottery-app";
const skills = [
  "HTML, CSS/SCSS",
  "JavaScript, TypeScript",
  "Vue 3, Vue Router, Pinia",
  "Git, GitHub",
  "REST API, JWT",
];
</script>

<template>
  <section class="card card-body">
    <h1 class="h3">About author</h1>
    <p class="fs-5">{{ fullName }}</p>
    <h2 class="h5">Technical skills</h2>
    <ul>
      <li v-for="skill in skills" :key="skill">{{ skill }}</li>
    </ul>
    <p class="mb-0">
      GitHub:
      <a :href="githubUrl" target="_blank" rel="noopener noreferrer">{{ githubUrl }}</a>
    </p>
  </section>
</template>
