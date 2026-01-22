<script setup>
defineProps({ component: Object })
const emit = defineEmits(['add'])
</script>

<template>
  <div class="card" @click="emit('add', component)">
    <img :src="component.image" alt="" />
    <h3>{{ component.name }}</h3>
    <p>{{ component.type }}</p>
    <strong>{{ component.price }}€</strong>
    <span class="add-btn">Añadir</span>
  </div>
</template>

<style>
.card {
  background-color: #fff;
  border-radius: 16px;
  padding: 1rem;
  text-align: center;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  cursor: pointer;
  transition: all 0.2s ease;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.12);
}

.card img {
  width: 96px;
  height: 96px;
  object-fit: contain;
  margin-bottom: 0.75rem;
}

.card h3 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.card p {
  color: #666;
  margin-bottom: 0.5rem;
}

.card strong {
  color: #4f46e5;
  display: block;
  margin-bottom: 0.5rem;
}

.add-btn {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background-color: #ede9fe;
  color: #4f46e5;
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 600;
}
</style>
