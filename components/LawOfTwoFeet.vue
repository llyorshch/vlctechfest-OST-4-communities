<script setup lang="ts">
const ring = (n: number, r: number, cx: number, cy: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }
  })
const people = [...ring(7, 40, 60, 70), ...ring(6, 40, 290, 70)]
</script>

<template>
  <aside>
    <h2>The law of two feet</h2>
    <p>Not learning or contributing? Move to another group.</p>
    <svg viewBox="0 0 350 130" role="img" aria-label="A person walks from one group to another">
      <defs>
        <marker id="law-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 10 5 0 10z" fill="#1d1d1b" />
        </marker>
      </defs>
      <circle v-for="(p, i) in people" :key="i" :cx="p.x" :cy="p.y" r="9" fill="#1d1d1b" />
      <path d="M140 64 Q 180 34 232 60" fill="none" stroke="#1d1d1b" stroke-width="3" stroke-dasharray="7 6" marker-end="url(#law-arrow)" />
      <circle cx="128" cy="70" r="10" fill="#fff" stroke="#1d1d1b" stroke-width="3" />
    </svg>
    <p><strong>Bumblebees</strong> carry ideas between groups.</p>
    <p><strong>Butterflies</strong> take a pause, and new chats start there.</p>
  </aside>
</template>

<style scoped>
aside { background: var(--yellow); padding: 24px 28px 20px; align-self: start; }
.slidev-layout h2 { font-size: 25px; font-weight: 800; margin: 0 0 6px; line-height: 1.3; }
.slidev-layout aside p { font-size: 19px; margin: 0 0 8px; line-height: 1.4; }
svg { width: 100%; margin: 6px 0 12px; display: block; }
</style>
