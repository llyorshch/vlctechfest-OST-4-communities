<script setup lang="ts">
const people = Array.from({ length: 18 }, (_, i) => {
  const a = (i / 18) * 2 * Math.PI - Math.PI / 2
  return { x: 175 * Math.cos(a), y: 175 * Math.sin(a) }
})
</script>

<template>
  <svg viewBox="-200 -200 400 400" aria-hidden="true">
    <circle v-for="(p, i) in people" :key="i" :cx="p.x" :cy="p.y" r="17" fill="#1d1d1b" />
    <rect x="-80" y="-80" width="160" height="160" fill="#ffd500" transform="rotate(-5)" />
    <text text-anchor="middle" y="40" style="font-size: 112px; font-weight: 800">?</text>
  </svg>
</template>
