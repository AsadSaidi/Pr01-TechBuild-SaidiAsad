import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useHardwareStore = defineStore('hardware', () => {
  const hardware = ref([])

  async function carregarHardware() {
    const data = await import('@/assets/hardware.json')
    hardware.value = data.default
  }

  return {
    hardware,
    carregarHardware
  }
})
