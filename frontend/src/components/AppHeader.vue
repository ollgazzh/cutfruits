<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()

const emit = defineEmits<{
  comingSoon: [section: string]
}>()
</script>

<template>
  <header class="header">
    <RouterLink to="/" class="logo">
      <span class="logo-star">✦</span>
      <span>CHRISTMAS <b>CUT</b></span>
    </RouterLink>

    <nav class="navigation">
      <RouterLink to="/" class="nav-link active">
        ⌂ Главная
      </RouterLink>

      <button class="nav-link" @click="emit('comingSoon', 'Лидеры')">
        ♛ Лидеры
      </button>

      <button class="nav-link" @click="emit('comingSoon', 'Правила')">
        ▤ Правила
      </button>
    </nav>

    <div class="account">
      <template v-if="auth.isAuthenticated">
        <RouterLink to="/profile" class="account-name">
          <span class="account-star">✦</span>
          {{ auth.username || 'Мой профиль' }}
          <span class="account-arrow">↗</span>
        </RouterLink>

        <button class="account-button" @click="auth.logout()">
          Выйти
        </button>
      </template>

      <template v-else>
        <RouterLink to="/login" class="account-button">
          Войти
        </RouterLink>

        <RouterLink to="/register" class="account-button register">
          Регистрация
        </RouterLink>
      </template>
    </div>
  </header>
</template>

<style scoped>
.header {
  height: 82px;
  padding: 0 6%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  z-index: 5;
  background: var(--color-background-dark);
  border-bottom: 1px solid #c49a5144;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--color-cream);
  text-decoration: none;
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: bold;
  letter-spacing: 1px;
}

.logo b {
  color: var(--color-red);
}

.logo-star {
  color: var(--color-gold-light);
  font-size: 27px;
}

.navigation {
  display: flex;
  align-items: center;
  gap: 18px;
}

.nav-link {
  padding: 13px 15px;
  color: var(--color-cream-dark);
  text-decoration: none;
  border: none;
  border-bottom: 2px solid transparent;
  background: transparent;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
  transition: var(--transition-fast);
}

.nav-link:hover,
.nav-link.active {
  color: var(--color-gold-light);
  border-bottom-color: var(--color-gold);
}

.account {
  display: flex;
  align-items: center;
  gap: 12px;
}

.account-name {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px 15px;
  color: var(--color-cream);
  background: var(--color-surface);
  border: 1px solid #92784988;
  border-radius: var(--radius-medium);
  text-decoration: none;
  font-size: 13px;
  transition: var(--transition-fast);
}

.account-name:hover {
  background: var(--color-surface-light);
  border-color: var(--color-gold);
  color: var(--color-gold-light);
}

.account-star {
  color: var(--color-gold-light);
  font-size: 15px;
}

.account-arrow {
  color: var(--color-gold);
  font-size: 12px;
}

.account-button {
  padding: 11px 20px;
  color: var(--color-cream);
  border: 1px solid var(--color-gold);
  border-radius: var(--radius-round);
  background: transparent;
  text-decoration: none;
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: var(--transition-fast);
}

.account-button:hover {
  background: #c39b4a22;
}

.account-button.register {
  color: #fff0dc;
  background: var(--color-red-dark);
  border-color: var(--color-red);
}

.account-button.register:hover {
  background: var(--color-red);
}
</style>