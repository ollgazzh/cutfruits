
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { apiRequest } from '../services/api'

interface AuthTokens {
  access: string
  refresh: string
}

export const useAuthStore = defineStore('auth', () => {
  const accessToken = ref<string | null>(
    localStorage.getItem('access')
  )

  const refreshToken = ref<string | null>(
    localStorage.getItem('refresh')
  )

  const username = ref<string | null>(
    localStorage.getItem('username')
  )

  const isAuthenticated = computed(() => !!accessToken.value)

  async function register(username: string, password: string) {
    return await apiRequest('/auth/register/', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    })
  }

  async function login(user: string, password: string) {
    const tokens: AuthTokens = await apiRequest('/auth/login/', {
      method: 'POST',
      body: JSON.stringify({
        username: user,
        password,
      }),
    })

    accessToken.value = tokens.access
    refreshToken.value = tokens.refresh
    username.value = user

    localStorage.setItem('access', tokens.access)
    localStorage.setItem('refresh', tokens.refresh)
    localStorage.setItem('username', user)
  }

  function logout() {
    accessToken.value = null
    refreshToken.value = null
    username.value = null

    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    localStorage.removeItem('username')
  }

  return {
    accessToken,
    refreshToken,
    username,
    isAuthenticated,
    register,
    login,
    logout,
  }
})
