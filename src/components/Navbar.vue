<template>
  <header class="header">
    <!-- Logo -->
    <div class="logo-container">
      <img
        :src="isDarkMode ? '/logo-darkmode.png' : '/logo.png'"
        alt="Logo"
        class="logo"
      />
    </div>

    <!-- Navigation -->
    <nav class="navbar-menu">
      <router-link to="/" class="nav-link">Home</router-link>
      <router-link to="/about" class="nav-link">About</router-link>
      <router-link to="/services" class="nav-link">Services</router-link>
      <router-link to="/contact" class="nav-link">Contact</router-link>
    </nav>

    <!-- Toggle -->
    <div class="toggle-switch">
      <label class="switch">
        <input type="checkbox" v-model="isDarkMode" @change="toggleTheme" />
        <span class="slider"></span>
      </label>
      <span class="mode-label">{{ isDarkMode ? "🌙 Dark" : "☀️ Light" }}</span>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const isDarkMode = ref(false);

const toggleTheme = () => {
  const theme = isDarkMode.value ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
};

onMounted(() => {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  isDarkMode.value = savedTheme === 'dark';
  toggleTheme();
});
</script>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 40px;
  flex-wrap: wrap;
  gap: 20px;
}

.logo-container {
  display: flex;
  align-items: center;
}
.logo {
  height: 150px; /* 🔼 Increased from 48px to 80px */
  width: auto;
  object-fit: contain;
}

/* Menu */
.navbar-menu {
  display: flex;
  flex: 1;
  justify-content: center;
  gap: 2.5rem;
  flex-wrap: wrap;
}
.nav-link {
  color: var(--text-color);
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  padding: 8px 12px;
  transition: color 0.3s;
}
.nav-link:hover {
  color: var(--btn-bg);
}

/* Toggle */
.toggle-switch {
  display: flex;
  align-items: center;
  gap: 10px;
}
.switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 26px;
}
.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}
.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  border-radius: 34px;
  transition: 0.4s;
}
.slider:before {
  position: absolute;
  content: "";
  height: 20px;
  width: 20px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  border-radius: 50%;
  transition: 0.4s;
}
input:checked + .slider {
  background-color: #2196f3;
}
input:checked + .slider:before {
  transform: translateX(24px);
}
.mode-label {
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--text-color);
}
</style>
