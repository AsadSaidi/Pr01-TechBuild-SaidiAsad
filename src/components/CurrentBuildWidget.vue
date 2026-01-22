<script setup>
import { ref } from 'vue'
import { useBuildStore } from '../stores/buildStore'

const buildStore = useBuildStore()
const showModal = ref(false)
</script>

<template>
  <div class="widget">
    <button class="open-btn" @click="showModal = true">
      Total: {{ buildStore.totalPrice }}€
    </button>

    <div v-if="showModal" class="modal-overlay">
      <div class="modal">
        <h2>Tu PC</h2>

        <div v-for="(items, type) in buildStore.groupedByType" :key="type" class="group">
          <h3>{{ type }}</h3>
          <ul>
            <li v-for="(item, index) in items" :key="index" class="group-item">
              <span>{{ item.name }} - {{ item.price }}€</span>
              <button @click="buildStore.removeComponent(index)">Eliminar</button>
            </li>
          </ul>
        </div>

        <div class="modal-buttons">
          <button @click="buildStore.checkout" class="checkout-btn">Checkout</button>
          <button @click="showModal = false" class="close-btn">Cerrar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.widget {
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
}

.open-btn {
  background-color: #4f46e5;
  color: #fff;
  padding: 0.75rem 1.25rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  font-weight: bold;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
}

.open-btn:hover {
  background-color: #4338ca;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 50;
}

.modal {
  background-color: #fff;
  border-radius: 16px;
  padding: 2rem;
  width: 90%;
  max-width: 600px;
  max-height: 80%;
  overflow-y: auto;
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
}

.modal h2 {
  font-size: 1.75rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.group h3 {
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.group-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f5f5f5;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  margin-bottom: 0.5rem;
}

.group-item button {
  background: none;
  border: none;
  cursor: pointer;
  color: #e11d48;
  font-weight: bold;
}

.modal-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1.5rem;
}

.checkout-btn {
  background-color: #10b981;
  color: #fff;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-weight: bold;
  border: none;
  cursor: pointer;
}

.checkout-btn:hover {
  background-color: #059669;
}

.close-btn {
  background-color: #d1d5db;
  color: #111827;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-weight: bold;
  border: none;
  cursor: pointer;
}

.close-btn:hover {
  background-color: #9ca3af;
}
</style>
