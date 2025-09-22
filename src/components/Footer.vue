<template>
  <footer class="footer">
    <div class="container">
      <p>&copy; 2025 Baiondata. All rights reserved.</p>
      <nav class="footer-nav">
        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: var(--bg-color);
  color: var(--text-color);
  padding: 30px 20px;
  text-align: center;
  margin-top: 80px;
}
.footer-nav {
  margin-top: 10px;
}
.footer-nav a {
  margin: 0 10px;
  color: var(--text-color);
  text-decoration: none;
  transition: color 0.3s ease;
}
.footer-nav a:hover {
  color: var(--btn-bg);
}
</style>
