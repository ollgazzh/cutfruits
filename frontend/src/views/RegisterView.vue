
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()

const username = ref('')
const password = ref('')
const error = ref('')
const isLoading = ref(false)

async function handleRegister() {
  error.value = ''
  isLoading.value = true

  try {
    await auth.register(username.value, password.value)

    // После регистрации сразу авторизуем пользователя
    await auth.login(username.value, password.value)

    // Переходим на главную
    await router.push('/')
  } catch (err) {
    error.value = err instanceof Error
      ? err.message
      : 'Ошибка регистрации'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <main class="register-page">
    <div class="snow snow-one">❄</div>
    <div class="snow snow-two">✦</div>
    <div class="snow snow-three">❄</div>

    <RouterLink to="/" class="back-link">
      ← На главную
    </RouterLink>

    <section class="register-card">
      <div class="card-decoration">✦</div>

      <p class="overline">JOIN THE CHAOS</p>

      <h1>Создай аккаунт</h1>

      <p class="subtitle">
        Твоё рождественское приключение начинается здесь.
      </p>

      <form @submit.prevent="handleRegister">
        <label for="username">Имя пользователя</label>

        <input
          id="username"
          v-model="username"
          type="text"
          placeholder="Придумай имя"
          autocomplete="username"
          required
        />

        <label for="password">Пароль</label>

        <input
          id="password"
          v-model="password"
          type="password"
          placeholder="Придумай пароль"
          autocomplete="new-password"
          required
        />

        <p v-if="error" class="error-message">
          {{ error }}
        </p>

        <button type="submit" :disabled="isLoading">
          {{ isLoading ? 'Создаём аккаунт...' : 'Создать аккаунт' }}
        </button>
      </form>

      <div class="login-link">
        Уже есть аккаунт?
        <RouterLink to="/login">
          Войти
        </RouterLink>
      </div>
    </section>

    <footer class="register-footer">
      CHRISTMAS CUT · LET THE CHAOS BEGIN
    </footer>
  </main>
</template>

<style scoped>
.register-page {
  min-height: 100vh;
  background:
    radial-gradient(ellipse at 50% 40%, #203c2c 0%, transparent 65%),
    var(--color-background);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  padding: 40px;
  color: var(--color-cream);
}

.register-card {
  width: 440px;
  padding: 48px 44px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-large);
  box-shadow: 0 20px 70px #00000055;
  text-align: center;
  position: relative;
  z-index: 1;
}

.card-decoration {
  color: var(--color-gold-light);
  font-size: 30px;
  margin-bottom: 20px;
}

.overline {
  color: var(--color-gold);
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 4px;
  margin-bottom: 12px;
}

h1 {
  font-family: var(--font-heading);
  font-size: 34px;
  font-weight: normal;
  margin: 0;
}

.subtitle {
  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.6;
  margin: 14px 0 34px;
}

form {
  display: flex;
  flex-direction: column;
  text-align: left;
}

label {
  color: var(--color-cream-dark);
  font-size: 13px;
  margin-bottom: 9px;
}

input {
  width: 100%;
  padding: 15px 16px;
  margin-bottom: 22px;
  background: var(--color-background-dark);
  border: 1px solid #53634f;
  border-radius: var(--radius-medium);
  color: var(--color-cream);
  outline: none;
  transition: var(--transition-fast);
}

input:focus {
  border-color: var(--color-gold);
  box-shadow: 0 0 0 2px #c49a5622;
}

input::placeholder {
  color: #777e70;
}

button {
  width: 100%;
  padding: 16px;
  margin-top: 8px;
  background: var(--color-red);
  border: 1px solid #e16c58;
  border-radius: var(--radius-medium);
  color: #fff4e3;
  font-weight: bold;
  font-size: 15px;
  letter-spacing: 1px;
  transition: var(--transition-fast);
}

button:hover:not(:disabled) {
  background: #df5948;
  transform: translateY(-2px);
  box-shadow: 0 7px 20px #c94c3e44;
}

button:disabled {
  opacity: 0.6;
  cursor: wait;
}

.error-message {
  color: #ff887d;
  font-size: 13px;
  margin: 0 0 12px;
  text-align: center;
}

.login-link {
  margin-top: 28px;
  color: var(--color-muted);
  font-size: 13px;
}

.login-link a {
  color: var(--color-gold-light);
  text-decoration: none;
  margin-left: 4px;
}

.login-link a:hover {
  text-decoration: underline;
}

.back-link {
  position: absolute;
  top: 35px;
  left: 45px;
  color: var(--color-cream-dark);
  text-decoration: none;
  font-size: 14px;
  transition: var(--transition-fast);
}

.back-link:hover {
  color: var(--color-gold-light);
}

.snow {
  position: absolute;
  color: var(--color-gold);
  opacity: 0.35;
  pointer-events: none;
}

.snow-one {
  top: 18%;
  left: 17%;
  font-size: 38px;
}

.snow-two {
  top: 30%;
  right: 19%;
  font-size: 30px;
}

.snow-three {
  bottom: 18%;
  right: 15%;
  font-size: 44px;
}

.register-footer {
  position: absolute;
  bottom: 25px;
  color: #829080;
  font-size: 10px;
  letter-spacing: 3px;
}
</style>
