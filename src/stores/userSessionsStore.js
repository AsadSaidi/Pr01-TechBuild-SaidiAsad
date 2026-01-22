import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserSessionStore = defineStore('userSession', () => {
  const userName = ref('Guest Builder')

  function visitGithub() {
    window.open('https://github.com/', '_blank')
  }

  return {
    userName,
    visitGithub
  }
})
