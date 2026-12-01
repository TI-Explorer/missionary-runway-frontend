<script setup>
  import { RouterLink, RouterView } from 'vue-router';
</script>
<template>
  <header>
    <div class="wrapper">
      <nav>
        <RouterLink to="/">Dashboard</RouterLink> |
        <RouterLink to="/add-missionary">Add Missionary</RouterLink> | 
        <RouterLink to="/add-donation">Add Donation</RouterLink> | 
        <RouterLink to="/about">About Us</RouterLink>
      </nav>
    </div>
  </header>
  <RouterView />
</template>

<style scoped>
@import './assets/navigation.css';
@import './assets/main.css';
</style>


