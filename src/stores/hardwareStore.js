import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useHardwareStore = defineStore('hardware', () => {
  const hardware = ref([])
  const loaded = ref(false)

  async function loadHardware() {
    if (loaded.value) return

    const data = await import('@/assets/hardware.json')
    hardware.value = data.default
    loaded.value = true
  }

  return {
    hardware,
    loadHardware
  }
})
