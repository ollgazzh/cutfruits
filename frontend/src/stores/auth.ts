import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { apiRequest } from '../services/api'

interface AuthTokens {
  access: string
  refresh: string
}

export const useAuthStore = defineStore('auth', () => {
  const accessToken = ref<string | null>(localStorage.getItem('access'))
  const refreshToken = ref<string | null>(localStorage.getItem('refresh'))

  const isAuthenticated = computed(() => !!accessToken.value)

  async function register(username: string, password: string) {
    return await apiRequest('/auth/register/', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    })
  }

  async function login(username: string, password: string) {
    const tokens: AuthTokens = await apiRequest('/auth/login/', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    })

    accessToken.value = tokens.access
    refreshToken.value = tokens.refresh

    localStorage.setItem('access', tokens.access)
    localStorage.setItem('refresh', tokens.refresh)
  }

  function logout() {
    accessToken.value = null
    refreshToken.value = null

    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
  }

  return {
    accessToken,
    refreshToken,
    isAuthenticated,
    register,
    login,
    logout,
  }
})
