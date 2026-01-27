<script setup>
import { onMounted } from 'vue'
import { useHardwareStore } from './stores/hardwareStore'
import { useBuildStore } from './stores/buildStore'
import NavBar from './components/NavBar.vue'
import ComponentCard from './components/ComponentCard.vue'
import CurrentBuildWidget from './components/CurrentBuildWidget.vue'

const hardwareStore = useHardwareStore()
const buildStore = useBuildStore()

onMounted(() => {
  hardwareStore.carregarHardware()
})
</script>

<template>
  <div class="app">
    <NavBar />
    <main class="main-container">
      <h1 class="title">TechBuilds</h1>
      <section class="grid">
        <ComponentCard
          v-for="item in hardwareStore.hardware"
          :key="item.name"
          :component="item"
          @add="buildStore.addComponent"
        />
      </section>
    </main>
    <CurrentBuildWidget />
  </div>
</template>

<style>
.app {
  background-color: #f7f7f7;
  min-height: 100vh;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
}

.main-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.title {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1.5rem;
}
</style>
