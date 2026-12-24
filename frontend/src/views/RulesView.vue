<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <main class="rules-page">
    <div class="snow snow-one">❄</div>
    <div class="snow snow-two">✦</div>
    <div class="snow snow-three">❄</div>

    <RouterLink to="/" class="back-link">
      ← На главную
    </RouterLink>

    <section class="rules-container">
      <header class="rules-heading">
        <p class="overline">HOW TO PLAY</p>
        <h1>Правила игры</h1>
        <p class="subtitle">
          Готовься к рождественскому хаосу!
        </p>
      </header>

      <section class="intro">
        <div class="intro-icon">🎄</div>
        <div>
          <h2>Твоя задача</h2>
          <p>
            Лови падающие ёлочные украшения, набирай очки
            и постарайся продержаться как можно дольше.
            Но будь осторожен — среди игрушек есть опасности!
          </p>
        </div>
      </section>

      <section class="section">
        <div class="section-heading">
          <span class="section-number">01</span>
          <div>
            <h2>Собирай игрушки</h2>
            <p>Каждое украшение приносит очки.</p>
          </div>
        </div>

        <div class="objects-grid">
          <article class="object-card">
            <div class="object-icon">🔴</div>
            <h3>Ёлочный шар</h3>
            <span class="points">+1 очко</span>
          </article>

          <article class="object-card">
            <div class="object-icon">⭐</div>
            <h3>Звезда</h3>
            <span class="points">+2 очка</span>
          </article>

          <article class="object-card">
            <div class="object-icon">❄️</div>
            <h3>Снежинка</h3>
            <span class="points">+3 очка</span>
          </article>

          <article class="object-card">
            <div class="object-icon">🌰</div>
            <h3>Шишка</h3>
            <span class="points">+4 очка</span>
          </article>

          <article class="object-card">
            <div class="object-icon">🎄</div>
            <h3>Ёлочка</h3>
            <span class="points">+5 очков</span>
          </article>
        </div>
      </section>

      <section class="section">
        <div class="section-heading">
          <span class="section-number">02</span>
          <div>
            <h2>Остерегайся опасностей</h2>
            <p>Не все предметы принесут тебе пользу.</p>
          </div>
        </div>

        <div class="danger-card">
          <div class="danger-icon">💣</div>
          <div class="danger-info">
            <h3>Бомба</h3>
            <p>
              Не нажимай на неё! Попадание по бомбе
              отнимает одну жизнь.
            </p>
          </div>
          <span class="danger-label">ОПАСНО</span>
        </div>

        <div class="danger-card">
          <div class="danger-icon">🍂</div>
          <div class="danger-info">
            <h3>Пропущенные игрушки</h3>
            <p>
              Если украшение упадёт за пределы экрана,
              ты потеряешь одну жизнь.
            </p>
          </div>
          <span class="danger-label">ОСТОРОЖНО</span>
        </div>
      </section>

      <section class="section">
        <div class="section-heading">
          <span class="section-number">03</span>
          <div>
            <h2>Как играть?</h2>
            <p>Всё очень просто!</p>
          </div>
        </div>

        <div class="steps-grid">
          <article class="step-card">
            <span class="step-icon">🖱️</span>
            <span class="step-number">01</span>
            <h3>Нажимай</h3>
            <p>Кликай по появляющимся игрушкам.</p>
          </article>

          <article class="step-card">
            <span class="step-icon">✨</span>
            <span class="step-number">02</span>
            <h3>Набирай очки</h3>
            <p>Собирай украшения и увеличивай результат.</p>
          </article>

          <article class="step-card">
            <span class="step-icon">❤️</span>
            <span class="step-number">03</span>
            <h3>Береги жизни</h3>
            <p>Избегай бомб и не пропускай игрушки.</p>
          </article>
        </div>
      </section>

      <section class="final-note">
        <span class="final-star">✦</span>
        <div>
          <h2>Главное правило</h2>
          <p>
            Набери как можно больше очков,
            сохрани жизни и установи новый рекорд!
          </p>
        </div>
      </section>

      <div class="rules-actions">
        <RouterLink to="/" class="home-button">
          Вернуться на главную
        </RouterLink>
      </div>
    </section>

    <footer class="rules-footer">
      CHRISTMAS CUT · LET THE CHAOS BEGIN
    </footer>
  </main>
</template>

<style scoped>
.rules-page {
  min-height: 100vh;
  padding: 85px 30px 75px;
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 50% 20%, #203c2c 0%, transparent 65%),
    var(--color-background);
  color: var(--color-cream);
}

.rules-container {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.rules-heading {
  text-align: center;
  margin-bottom: 45px;
}

.overline {
  color: var(--color-gold);
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 4px;
  margin-bottom: 12px;
}

.rules-heading h1 {
  font-family: var(--font-heading);
  font-size: 42px;
  font-weight: normal;
  margin: 0;
}

.subtitle {
  color: var(--color-muted);
  font-size: 14px;
  margin-top: 12px;
}

.back-link {
  position: absolute;
  top: 30px;
  left: 40px;
  color: var(--color-cream-dark);
  text-decoration: none;
  font-size: 14px;
  transition: var(--transition-fast);
}

.back-link:hover {
  color: var(--color-gold-light);
}

.intro {
  display: flex;
  align-items: center;
  gap: 25px;
  padding: 28px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-large);
  margin-bottom: 45px;
}

.intro-icon {
  font-size: 55px;
}

.intro h2,
.final-note h2 {
  font-family: var(--font-heading);
  font-size: 23px;
  font-weight: normal;
  margin: 0 0 10px;
}

.intro p,
.final-note p {
  color: var(--color-muted);
  font-size: 13px;
  line-height: 1.7;
  margin: 0;
}

.section {
  margin-bottom: 45px;
}

.section-heading {
  display: flex;
  align-items: center;
  gap: 17px;
  margin-bottom: 22px;
}

.section-number {
  color: var(--color-gold);
  font-family: var(--font-heading);
  font-size: 34px;
}

.section-heading h2 {
  font-family: var(--font-heading);
  font-size: 24px;
  font-weight: normal;
  margin: 0 0 5px;
}

.section-heading p {
  color: var(--color-muted);
  font-size: 12px;
  margin: 0;
}

.objects-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 13px;
}

.object-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 170px;
  padding: 20px 10px;
  background: var(--color-surface);
  border: 1px solid #53634f;
  border-radius: var(--radius-medium);
  transition: var(--transition-fast);
}

.object-card:hover,
.step-card:hover {
  transform: translateY(-4px);
  border-color: var(--color-gold);
}

.object-icon {
  font-size: 38px;
}

.object-card h3 {
  font-size: 13px;
  font-weight: normal;
  margin: 0;
  text-align: center;
}

.points {
  color: var(--color-gold-light);
  font-size: 13px;
  font-weight: bold;
}

.danger-card {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 22px;
  margin-bottom: 13px;
  background: #291f1b;
  border: 1px solid #8e493c77;
  border-radius: var(--radius-medium);
}

.danger-icon {
  font-size: 35px;
}

.danger-info {
  flex: 1;
}

.danger-info h3 {
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: normal;
  margin: 0 0 7px;
}

.danger-info p {
  color: var(--color-muted);
  font-size: 12px;
  line-height: 1.6;
  margin: 0;
}

.danger-label {
  color: #e78370;
  font-size: 10px;
  font-weight: bold;
  letter-spacing: 1px;
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.step-card {
  position: relative;
  padding: 24px;
  background: var(--color-surface);
  border: 1px solid #53634f;
  border-radius: var(--radius-medium);
  transition: var(--transition-fast);
}

.step-icon {
  display: block;
  font-size: 29px;
  margin-bottom: 17px;
}

.step-number {
  position: absolute;
  top: 22px;
  right: 22px;
  color: var(--color-gold);
  font-size: 11px;
  letter-spacing: 1px;
}

.step-card h3 {
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: normal;
  margin: 0 0 9px;
}

.step-card p {
  color: var(--color-muted);
  font-size: 12px;
  line-height: 1.6;
  margin: 0;
}

.final-note {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 27px;
  background: #1b3025;
  border: 1px solid var(--color-gold);
  border-radius: var(--radius-large);
}

.final-star {
  color: var(--color-gold-light);
  font-size: 35px;
}

.rules-actions {
  display: flex;
  justify-content: center;
  margin-top: 35px;
}

.home-button {
  padding: 14px 28px;
  color: #fff4e3;
  background: var(--color-red);
  border: 1px solid #e16c58;
  border-radius: var(--radius-medium);
  text-decoration: none;
  font-size: 13px;
  font-weight: bold;
  transition: var(--transition-fast);
}

.home-button:hover {
  background: #df5948;
  transform: translateY(-2px);
}

.snow {
  position: absolute;
  color: var(--color-gold);
  opacity: 0.3;
  pointer-events: none;
}

.snow-one {
  top: 18%;
  left: 8%;
  font-size: 38px;
}

.snow-two {
  top: 32%;
  right: 9%;
  font-size: 30px;
}

.snow-three {
  bottom: 12%;
  right: 13%;
  font-size: 44px;
}

.rules-footer {
  position: absolute;
  bottom: 20px;
  left: 0;
  width: 100%;
  color: #829080;
  font-size: 10px;
  letter-spacing: 3px;
  text-align: center;
}
</style>