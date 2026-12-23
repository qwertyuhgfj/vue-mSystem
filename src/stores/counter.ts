import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)
  const isLoggedIn = ref(!!localStorage.getItem('Harbor'))
  const username = ref(localStorage.getItem('HarborUser') || '')
  const role = ref(localStorage.getItem('HarborRole') || '')
  const id = ref(localStorage.getItem('HarborId') || '')
  function increment() {
    count.value++
  }
  const loginSuccess = () => {
    isLoggedIn.value = true
  }
  const logout = () => {
    localStorage.removeItem('Harbor')
    localStorage.removeItem('HarborUser')
    localStorage.removeItem('HarborRole')
    localStorage.removeItem('HarborId')
    isLoggedIn.value = false
    username.value = ''
    role.value = ''
  }

  const setUsername = (name: string) => {
    username.value = name
    localStorage.setItem('HarborUser', name)
  }

  const setRole = (r: string) => {
    role.value = r
    localStorage.setItem('HarborRole', r)
  }
  const setId = (idValue: any) => {
    if (idValue === undefined || idValue === null) return;
    const val = String(idValue);
    id.value = val;
    localStorage.setItem('HarborId', val);
  }

  return { count, doubleCount, increment, isLoggedIn, username, role, logout, loginSuccess, setUsername, setRole, setId }
})
