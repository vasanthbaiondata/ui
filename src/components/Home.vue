<template>
  <div>
    <section id="hero" class="container">
      <h2>Welcome to Baiondata</h2>
      <p>Your trusted IT partner delivering scalable solutions.</p>
      <button>Get Started</button>
    </section>

    <Services />
    <About />
    <Contact />
  </div>
</template>

<script setup>
import Services from './Services.vue'
import About from './About.vue'
import Contact from './Contact.vue'
</script>

<style scoped>
#hero {
  padding: 80px 20px;
  text-align: center;
}
h2 {
  font-size: 2.8rem;
  margin-bottom: 20px;
}
p {
  font-size: 1.2rem;
  margin-bottom: 30px;
}
</style>
