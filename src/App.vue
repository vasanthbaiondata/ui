<template>
  <div>
    <Navbar />
    <router-view />   <!-- dynamically renders Home, Services, About, etc. -->
    <Footer />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
</script>

<style>
:root[data-theme='light'] {
  --bg-color: #ffffff;
  --text-color: #121212;
  --btn-bg: #007bff;
}
:root[data-theme='dark'] {
  --bg-color: #121212;
  --text-color: #ffffff;
  --btn-bg: #64b5f6;
}

body {
  margin: 0;
  font-family: 'Inter', sans-serif;
  background-color: var(--bg-color);
  color: var(--text-color);
  transition: all 0.4s ease;
}
</style>
