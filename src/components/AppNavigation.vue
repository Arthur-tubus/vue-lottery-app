<template>
  <nav aria-label="Main navigation">
    <ul class="nav">
      <li class="nav-item"><RouterLink to="/" class="nav-link" active-class="active">Home</RouterLink></li>
      <li class="nav-item"><RouterLink to="/about" class="nav-link" active-class="active">About author</RouterLink></li>
      <li class="nav-item"><RouterLink to="/users" class="nav-link" active-class="active">Users</RouterLink></li>
      <li class="nav-item"><RouterLink to="/login" class="nav-link" active-class="active">Login</RouterLink></li>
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
