<script setup lang="ts">
// One dot per community listed on https://vlctechhub.org/communities.html
const COMMUNITIES = 43
const rings = [{ n: 8, r: 88 }, { n: 14, r: 144 }, { n: COMMUNITIES - 22, r: 198 }]
const dots = rings.flatMap(({ n, r }, ring) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI + ring * 0.35
    return { x: r * Math.cos(a), y: r * Math.sin(a), size: [11, 9, 8][ring] }
  }),
)
</script>

<template>
  <figure class="m-0">
    <svg viewBox="-215 -215 430 430" role="img" :aria-label="`${COMMUNITIES} communities connected to VLCTechHub`">
      <line v-for="(d, i) in dots" :key="`l${i}`" x1="0" y1="0" :x2="d.x" :y2="d.y" stroke="#1d1d1b" stroke-width="1.2" />
      <circle v-for="(d, i) in dots" :key="i" :cx="d.x" :cy="d.y" :r="d.size" fill="#1d1d1b" />
      <circle r="56" fill="#ffd500" />
      <text text-anchor="middle" y="10" style="font-size: 44px; font-weight: 800">{{ COMMUNITIES }}</text>
      <text text-anchor="middle" y="28" style="font-size: 13px; font-weight: 600">communities</text>
    </svg>
    <figcaption>Listed on vlctechhub.org. Is yours missing?</figcaption>
  </figure>
</template>

<style scoped>
svg { width: 100%; max-height: 420px; display: block; }
figcaption { text-align: center; font-size: 17px; color: var(--grey); margin-top: 8px; }
</style>
