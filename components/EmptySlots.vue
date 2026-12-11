<script setup lang="ts">
// Mirrors the marketplace grid: 3 sessions x 7 spaces, one slot for you
const YOURS = 11
</script>

<template>
  <div class="slots" aria-hidden="true">
    <span v-for="i in 21" :key="i" :class="{ yours: i === YOURS }">{{ i === YOURS ? 'You!' : '' }}</span>
  </div>
</template>

<style scoped>
.slots { display: grid; grid-template-columns: repeat(7, 76px); gap: 8px; margin-bottom: auto; }
span { height: 54px; border: 2px dashed var(--ink); }
.yours { border-style: solid; background: var(--ink); color: #fff; font-size: 21px; font-weight: 800; display: grid; place-items: center; transform: rotate(-4deg); }
</style>
