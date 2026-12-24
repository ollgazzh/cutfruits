<script setup lang="ts">
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()

function handleLogout() {
  auth.logout()
  router.push('/')
}
</script>

<template>
  <main class="profile-page">
    <div class="snow snow-one">❄</div>
    <div class="snow snow-two">✦</div>
    <div class="snow snow-three">❄</div>

    <RouterLink to="/" class="back-link">
      ← На главную
    </RouterLink>

    <section class="profile-container">
      <header class="profile-heading">
        <p class="overline">PLAYER PROFILE</p>
        <h1>Личный кабинет</h1>
        <p class="subtitle">
          Твоё место в рождественском хаосе.
        </p>
      </header>

      <section class="user-info">
        <span class="user-label">ТВОЙ НИКНЕЙМ</span>

        <h2>{{ auth.username || 'Игрок' }}</h2>

        <span class="user-status">
          <span class="status-dot"></span>
          Аккаунт активен
        </span>
      </section>

      <section class="stats-section">
        <h3>Твоя статистика</h3>

        <div class="stats-grid">
          <article class="stat-card">
            <span class="stat-icon">🏆</span>
            <span class="stat-value">—</span>
            <span class="stat-label">Лучший результат</span>
          </article>

          <article class="stat-card">
            <span class="stat-icon">🎮</span>
            <span class="stat-value">—</span>
            <span class="stat-label">Сыграно игр</span>
          </article>

          <article class="stat-card">
            <span class="stat-icon">⭐</span>
            <span class="stat-value">—</span>
            <span class="stat-label">Всего очков</span>
          </article>
        </div>
      </section>

      <section class="profile-bottom">
        <div class="coming-soon">
          <span>❄</span>
          <div>
            <h3>Твоя игровая история</h3>
            <p>
              Здесь появятся результаты твоих игр
              и достижения.
            </p>
          </div>
          <span class="coming-label">СКОРО</span>
        </div>
      </section>

      <div class="profile-actions">
        <RouterLink to="/" class="home-button">
          На главную
        </RouterLink>

        <button class="logout-button" @click="handleLogout">
          Выйти из аккаунта
        </button>
      </div>
    </section>

    <footer class="profile-footer">
      CHRISTMAS CUT · LET THE CHAOS BEGIN
    </footer>
  </main>
</template>

<style scoped>
.profile-page {
  min-height: 100vh;
  background:
    radial-gradient(ellipse at 50% 35%, #203c2c 0%, transparent 65%),
    var(--color-background);
  color: var(--color-cream);
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow: hidden;
  padding: 75px 30px;
}

.profile-container {
  width: 100%;
  max-width: 760px;
  position: relative;
  z-index: 1;
}

.profile-heading {
  text-align: center;
  margin-bottom: 40px;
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
  font-size: 38px;
  font-weight: normal;
  margin: 0;
}

.subtitle {
  color: var(--color-muted);
  font-size: 14px;
  margin-top: 12px;
}

.user-info {
  padding: 0 5px 25px;
  border-bottom: 1px solid #92784966;
}

.user-label {
  color: var(--color-gold);
  font-size: 10px;
  font-weight: bold;
  letter-spacing: 3px;
}

.user-info h2 {
  width: fit-content;
  font-family: var(--font-heading);
  font-size: 34px;
  font-weight: normal;
  margin: 9px 0 12px;
  color: var(--color-cream);
}

.user-status {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-muted);
  font-size: 12px;
}

.status-dot {
  width: 7px;
  height: 7px;
  background: #8bbd83;
  border-radius: 50%;
}

.stats-section {
  margin-top: 30px;
}

.stats-section h3 {
  font-family: var(--font-heading);
  font-size: 23px;
  font-weight: normal;
  margin-bottom: 18px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.stat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 25px 12px;
  background: var(--color-surface);
  border: 1px solid #53634f;
  border-radius: var(--radius-medium);
  text-align: center;
}

.stat-icon {
  font-size: 25px;
}

.stat-value {
  color: var(--color-gold-light);
  font-family: var(--font-heading);
  font-size: 30px;
}

.stat-label {
  color: var(--color-muted);
  font-size: 12px;
}

.profile-bottom {
  margin-top: 22px;
}

.coming-soon {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 22px;
  background: #1b3025;
  border: 1px solid #53634f;
  border-radius: var(--radius-medium);
}

.coming-soon > span:first-child {
  font-size: 27px;
  color: var(--color-gold);
}

.coming-soon h3 {
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: normal;
  margin: 0 0 6px;
}

.coming-soon p {
  color: var(--color-muted);
  font-size: 12px;
  margin: 0;
}

.coming-label {
  margin-left: auto;
  color: var(--color-gold);
  font-size: 10px;
  letter-spacing: 2px;
}

.profile-actions {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-top: 30px;
}

.home-button,
.logout-button {
  padding: 14px 25px;
  border-radius: var(--radius-medium);
  font-size: 13px;
  font-weight: bold;
  text-decoration: none;
  transition: var(--transition-fast);
}

.home-button {
  background: var(--color-red);
  color: #fff4e3;
  border: 1px solid #e16c58;
}

.home-button:hover {
  background: #df5948;
  transform: translateY(-2px);
}

.logout-button {
  background: transparent;
  color: var(--color-cream-dark);
  border: 1px solid #53634f;
}

.logout-button:hover {
  border-color: var(--color-red);
  color: #ff887d;
}

.back-link {
  position: absolute;
  top: 30px;
  left: 40px;
  color: var(--color-cream-dark);
  text-decoration: none;
  font-size: 14px;
}

.back-link:hover {
  color: var(--color-gold-light);
}

.snow {
  position: absolute;
  color: var(--color-gold);
  opacity: 0.3;
  pointer-events: none;
}

.snow-one {
  top: 18%;
  left: 12%;
  font-size: 38px;
}

.snow-two {
  top: 30%;
  right: 13%;
  font-size: 30px;
}

.snow-three {
  bottom: 15%;
  right: 17%;
  font-size: 44px;
}

.profile-footer {
  position: absolute;
  bottom: 20px;
  color: #829080;
  font-size: 10px;
  letter-spacing: 3px;
}
</style>