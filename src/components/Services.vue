<template>
  <section id="services" class="container">
    <h2>Our Services</h2>
    <div class="service-list">
      <div class="service-card">
        <h3>Web Development</h3>
        <p>We build responsive and scalable websites using modern technologies.</p>
      </div>
      <div class="service-card">
        <h3>Cloud Solutions</h3>
        <p>Deploy your systems on secure cloud infrastructure like AWS, GCP, or Azure.</p>
      </div>
      <div class="service-card">
        <h3>Data Analytics</h3>
        <p>Turn raw data into valuable business insights using smart analytics.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
h2 {
  text-align: center;
  margin-bottom: 40px;
}
.service-list {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  justify-content: center;
}
.service-card {
  background: var(--bg-color);
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  flex: 1 1 250px;
  max-width: 300px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}
.service-card h3 {
  margin-bottom: 10px;
}
</style>
