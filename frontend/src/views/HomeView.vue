
<script setup lang="ts">
import { ref } from 'vue'

import AppHeader from '../components/AppHeader.vue'
import CandySide from '../components/CandySide.vue'
import MenuCard from '../components/MenuCard.vue'
import AppFooter from '../components/AppFooter.vue'

const notice = ref('')

function comingSoon(section: string) {
  notice.value = `${section} скоро появится!`
}
</script>

<template>
  <main class="home">
    <div class="glow glow-one"></div>
    <div class="glow glow-two"></div>

    <AppHeader @coming-soon="comingSoon" />

    <section class="hero">
      <CandySide side="left" />
      <CandySide side="right" />

      <span class="star star-one">✦</span>
      <span class="star star-two">✧</span>
      <span class="star star-three">✦</span>
      <span class="star star-four">✧</span>

      <div class="hanging-ornament ornament-left">
        <span></span>
      </div>

      <div class="hanging-ornament ornament-right">
        <span></span>
      </div>

      <div class="hero-content">
        <div class="eyebrow">
          <span></span>
          THE MOST WONDERFUL CHAOS
          <span></span>
        </div>

        <div class="title-decoration">✦</div>

        <h1>
          CHRISTMAS
          <span>CUT</span>
        </h1>

        <div class="title-divider">
          <span></span>
          ❄
          <span></span>
        </div>

        <p class="description">
          Разрежь праздничный хаос!
          <br />
          Лови украшения, разбивай игрушки и набирай очки.
        </p>

        <button class="play-button" @click="comingSoon('Игра')">
          <span class="button-star">✦</span>
          ИГРАТЬ
          <span class="button-arrow">➜</span>
        </button>

        <p class="hero-caption">
          ГОТОВ К НОВОГОДНЕМУ БЕЗУМИЮ?
        </p>

        <div class="hero-decorations">
          <span class="bauble bauble-red"></span>
          <span class="bauble bauble-gold"></span>
          <span class="bauble bauble-green"></span>
        </div>
      </div>

      <div class="snow-ground"></div>
    </section>

    <section class="menu-section">
      <div class="section-heading">
        <span></span>
        ТВОЁ ПРИКЛЮЧЕНИЕ НАЧИНАЕТСЯ
        <span></span>
      </div>

      <div class="menu-cards">
        <MenuCard
          icon="♛"
          overline="TOP PLAYERS"
          title="ЛИДЕРЫ"
          description="Узнай, кто набрал больше всех очков"
          @click="comingSoon('Лидеры')"
        />

        <MenuCard
          icon="❄"
          overline="HOW TO PLAY"
          title="ПРАВИЛА"
          description="Все секреты праздничной игры"
          @click="comingSoon('Правила')"
        />
      </div>

      <p v-if="notice" class="notice">{{ notice }}</p>
    </section>

    <AppFooter />
  </main>
</template>

<style scoped>
/* Главная страница */

.home {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  color: var(--color-cream);
  background: var(--color-background);
  font-family: var(--font-main);
}

/* Фоновые свечения */

.glow {
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  filter: blur(120px);
  pointer-events: none;
  opacity: 0.12;
}

.glow-one {
  background: var(--color-gold);
  top: 100px;
  left: 10%;
}

.glow-two {
  background: var(--color-red);
  top: 250px;
  right: 5%;
}

/* Центральная заставка */

.hero {
  min-height: 570px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background:
    radial-gradient(
      ellipse at center,
      var(--color-green) 0%,
      transparent 65%
    ),
    linear-gradient(120deg, #193729, #10241c 60%, #193327);
  border-bottom: 1px solid #c19a5544;
}

.hero-content {
  width: 100%;
  max-width: 850px;
  position: relative;
  z-index: 3;
  padding: 55px 20px 70px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--color-gold-light);
  font-size: 11px;
  letter-spacing: 4px;
}

.eyebrow span {
  width: 35px;
  height: 1px;
  background: var(--color-gold);
}

.title-decoration {
  margin-top: 24px;
  color: var(--color-gold-light);
  font-size: 27px;
  text-shadow: 0 0 20px #e3b96788;
}

.hero h1 {
  margin: 10px 0;
  color: #f4e3bf;
  font-family: var(--font-heading);
  font-size: 75px;
  line-height: 0.98;
  letter-spacing: 3px;
  font-weight: bold;
  text-shadow: 0 5px 25px #0008;
}

.hero h1 span {
  display: block;
  margin-top: 8px;
  color: var(--color-red);
  font-size: 100px;
  letter-spacing: 12px;
  text-shadow: 0 4px 0 #762a25, 0 8px 25px #0008;
}

.title-divider {
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 17px 0;
  color: var(--color-gold-light);
  font-size: 17px;
}

.title-divider span {
  width: 65px;
  height: 1px;
  background: var(--color-gold);
}

.description {
  margin: 8px 0 0;
  color: var(--color-cream-dark);
  font-size: 15px;
  line-height: 2;
}

/* Кнопка игры */

.play-button {
  min-width: 250px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 22px;
  margin-top: 30px;
  padding: 17px 30px;
  color: #fff0d6;
  border: 2px solid #e1b66c;
  border-radius: var(--radius-small);
  background: linear-gradient(
    180deg,
    #c65340,
    var(--color-red-dark)
  );
  box-shadow: 0 5px 0 #68251f, 0 12px 30px #0005;
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: bold;
  letter-spacing: 4px;
  transition: var(--transition-fast);
}

.play-button:hover {
  transform: translateY(-4px);
  background: linear-gradient(180deg, #df6650, #a7352c);
  box-shadow: 0 7px 0 #68251f, 0 17px 35px #0006;
}

.button-star,
.button-arrow {
  color: var(--color-gold-light);
}

.button-star {
  font-size: 15px;
}

.button-arrow {
  font-size: 17px;
}

.hero-caption {
  margin-top: 30px;
  color: #b6a987;
  font-size: 10px;
  letter-spacing: 3px;
}

/* Декоративные ёлочные шары */

.hero-decorations {
  display: flex;
  align-items: flex-start;
  gap: 30px;
  margin-top: 27px;
}

.bauble {
  width: 23px;
  height: 23px;
  position: relative;
  display: block;
  border-radius: 50%;
  box-shadow: inset -5px -5px 8px #0005, 0 0 15px #ffffff18;
}

.bauble::before {
  content: '';
  position: absolute;
  width: 7px;
  height: 6px;
  top: -5px;
  left: 8px;
  background: var(--color-gold);
  border-radius: 2px 2px 0 0;
}

.bauble-red {
  background: radial-gradient(circle at 30% 25%, #f47b63, #a72c2e 65%);
}

.bauble-gold {
  background: radial-gradient(circle at 30% 25%, #ffe6a0, #b78a38 65%);
}

.bauble-green {
  background: radial-gradient(circle at 30% 25%, #9ab77a, #315c3c 65%);
}

/* Звёзды */

.star {
  position: absolute;
  z-index: 1;
  color: var(--color-gold-light);
  text-shadow: 0 0 15px #e6b95d;
}

.star-one {
  top: 15%;
  left: 22%;
  font-size: 25px;
}

.star-two {
  top: 28%;
  right: 20%;
  font-size: 30px;
}

.star-three {
  bottom: 20%;
  left: 23%;
  font-size: 17px;
}

.star-four {
  bottom: 18%;
  right: 21%;
  font-size: 23px;
}

/* Подвесные игрушки */

.hanging-ornament {
  position: absolute;
  top: 0;
  width: 1px;
  height: 105px;
  background: #bda36d;
  z-index: 1;
}

.hanging-ornament span {
  position: absolute;
  bottom: -25px;
  left: -17px;
  width: 35px;
  height: 35px;
  border-radius: 50%;
  border: 2px solid #d4b36e;
  background: radial-gradient(circle at 30% 25%, #e86c55, #922a2b 70%);
  box-shadow: inset -5px -5px 8px #0005, 0 0 15px #0005;
}

.ornament-left {
  left: 31%;
}

.ornament-right {
  right: 31%;
  height: 75px;
}

.ornament-right span {
  background: radial-gradient(circle at 30% 25%, #f6d990, #a57b32 70%);
}

/* Нижнее меню */

.menu-section {
  position: relative;
  z-index: 2;
  padding: 38px 8% 45px;
  background: #111e18;
}

.section-heading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  margin-bottom: 28px;
  color: #c9ae79;
  font-size: 11px;
  letter-spacing: 3px;
}

.section-heading span {
  width: 65px;
  height: 1px;
  background: #987b4b88;
}

.menu-cards {
  display: flex;
  justify-content: center;
  gap: 24px;
}

/* Уведомления */

.notice {
  margin-top: 22px;
  text-align: center;
  color: var(--color-gold-light);
  font-size: 13px;
}
</style>
