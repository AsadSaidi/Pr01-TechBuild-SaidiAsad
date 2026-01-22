<script setup>
  import { useUserSessionStore } from '@/stores/userSessionsStore';
const userStore = useUserSessionStore()
</script>

<template>
  <nav class="navbar">
    <span class="username">{{ userStore.userName }}</span>
    <button @click="userStore.visitGithub">GitHub</button>
  </nav>
</template>

<style>
.navbar {
  background-color: #fff;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 10;
}

.username {
  font-weight: bold;
  font-size: 1.2rem;
}

.navbar button {
  background-color: #4f46e5;
  color: #fff;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
}

.navbar button:hover {
  background-color: #4338ca;
}
</style>
