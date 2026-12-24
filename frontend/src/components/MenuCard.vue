
<script setup lang="ts">
defineProps<{
  icon: string
  overline: string
  title: string
  description: string
}>()

const emit = defineEmits<{
  click: []
}>()
</script>

<template>
  <button class="menu-card" @click="emit('click')">
    <div class="card-icon">{{ icon }}</div>

    <div class="card-content">
      <span class="card-overline">{{ overline }}</span>
      <span class="card-title">{{ title }}</span>
      <span class="card-description">{{ description }}</span>
    </div>

    <span class="card-arrow">↗</span>
  </button>
</template>

<style scoped>
.menu-card {
  width: 350px;
  min-height: 125px;
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px 24px;
  text-align: left;
  color: var(--color-cream);
  background: linear-gradient(
    130deg,
    var(--color-surface-light),
    var(--color-surface)
  );
  border: 1px solid #92784988;
  border-radius: var(--radius-small);
  font-family: inherit;
  cursor: pointer;
  transition: var(--transition-normal);
}

.menu-card:hover {
  transform: translateY(-5px);
  border-color: var(--color-gold-light);
  background: linear-gradient(
    130deg,
    #294735,
    var(--color-surface-light)
  );
  box-shadow: 0 12px 30px #0004;
}

.card-icon {
  width: 65px;
  height: 65px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #c3a15d88;
  border-radius: 50%;
  color: var(--color-gold-light);
  font-family: var(--font-heading);
  font-size: 35px;
  background: #c39a4512;
}

.card-content {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.card-overline {
  color: var(--color-gold);
  font-size: 9px;
  letter-spacing: 2px;
}

.card-title {
  color: var(--color-gold-light);
  font-family: var(--font-heading);
  font-size: 19px;
  letter-spacing: 2px;
}

.card-description {
  color: var(--color-muted);
  font-size: 11px;
}

.card-arrow {
  margin-left: auto;
  color: var(--color-gold-light);
  font-size: 24px;
}
</style>
