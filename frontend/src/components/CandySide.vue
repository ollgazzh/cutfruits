
<script setup lang="ts">
defineProps<{
  side: 'left' | 'right'
}>()
</script>

<template>
  <div class="candy-side" :class="`candy-${side}`">
    <div class="candy-top"></div>
    <div class="candy-bottom"></div>
  </div>
</template>

<style scoped>
.candy-side {
  position: absolute;
  top: 12%;
  bottom: 10%;
  width: 54px;
  z-index: 2;
  border: 3px solid var(--color-gold);
  border-radius: 28px;
  background: repeating-linear-gradient(
    135deg,
    var(--color-cream) 0px,
    var(--color-cream) 13px,
    var(--color-red-dark) 13px,
    var(--color-red-dark) 26px
  );
  box-shadow:
    0 0 0 5px var(--color-surface),
    0 0 0 6px var(--color-gold),
    0 8px 25px #0006;
}

.candy-left {
  left: 5%;
}

.candy-right {
  right: 5%;
}

.candy-top,
.candy-bottom {
  position: absolute;
  left: 50%;
  width: 68px;
  height: 68px;
  transform: translateX(-50%);
  border: 4px solid var(--color-gold-light);
  border-radius: 50%;
  background: radial-gradient(
    circle at 35% 30%,
    #e96d5a,
    var(--color-red-dark) 70%
  );
  box-shadow: 0 3px 12px #0006;
}

.candy-top {
  top: -20px;
}

.candy-bottom {
  bottom: -20px;
  background: radial-gradient(
    circle at 35% 30%,
    #fff5dc,
    var(--color-cream-dark) 70%
  );
}
</style>
