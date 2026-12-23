
<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()

const username = ref('')
const password = ref('')
const error = ref('')

async function handleLogin() {
  error.value = ''

  try {
    await auth.login(username.value, password.value)
  } catch (err) {
    error.value = err instanceof Error
      ? err.message
      : 'Ошибка входа'
  }
}
</script>

<template>
  <main>
    <h1>Вход</h1>

    <form @submit.prevent="handleLogin">
      <input
        v-model="username"
        type="text"
        placeholder="Имя пользователя"
        required
      />

      <input
        v-model="password"
        type="password"
        placeholder="Пароль"
        required
      />

      <button type="submit">Войти</button>
    </form>

    <p v-if="error">{{ error }}</p>
  </main>
</template>
