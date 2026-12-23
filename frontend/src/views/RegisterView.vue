
<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()

const username = ref('')
const password = ref('')
const error = ref('')
const success = ref('')

async function handleRegister() {
  error.value = ''
  success.value = ''

  try {
    await auth.register(username.value, password.value)
    success.value = 'Регистрация прошла успешно!'
  } catch (err) {
    error.value = err instanceof Error
      ? err.message
      : 'Ошибка регистрации'
  }
}
</script>

<template>
  <main>
    <h1>Регистрация</h1>

    <form @submit.prevent="handleRegister">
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

      <button type="submit">Зарегистрироваться</button>
    </form>

    <p v-if="success">{{ success }}</p>
    <p v-if="error">{{ error }}</p>
  </main>
</template>
