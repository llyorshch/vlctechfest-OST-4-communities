<script setup lang="ts">
const ring = (n: number, r: number, cx = 0, cy = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }
  })
const circle = ring(14, 70)
const groups = [ring(5, 24, -42, -38), ring(6, 26, 42, -34), ring(4, 20, -38, 42), ring(5, 24, 42, 42)]
const booked = [0, 2, 4, 7, 9]
</script>

<template>
  <div>
    <p class="theme">Today's theme: <strong>Valencian Community Tech Communities</strong></p>
    <div class="steps">
      <section>
        <svg viewBox="-90 -90 180 180" aria-hidden="true">
          <circle v-for="(p, i) in circle" :key="i" :cx="p.x" :cy="p.y" r="9" fill="#1d1d1b" />
          <rect x="-24" y="-24" width="48" height="48" fill="#ffd500" transform="rotate(-5)" />
          <text text-anchor="middle" y="11" style="font-size: 32px; font-weight: 800">?</text>
        </svg>
        <h2>Propose</h2>
        <p>Anyone can bring a topic to the circle.</p>
      </section>
      <section>
        <svg viewBox="-90 -90 180 180" aria-hidden="true">
          <g v-for="i in 12" :key="i">
            <rect
              :x="-76 + ((i - 1) % 4) * 39" :y="-56 + Math.floor((i - 1) / 4) * 39" width="35" height="35"
              :fill="booked.includes(i - 1) ? '#ffd500' : '#fff'" stroke="#1d1d1b" stroke-width="2"
            />
          </g>
        </svg>
        <h2>Schedule</h2>
        <p>The host picks a time and a space on the grid.</p>
      </section>
      <section>
        <svg viewBox="-90 -90 180 180" aria-hidden="true">
          <g v-for="(g, i) in groups" :key="i">
            <circle v-for="(p, j) in g" :key="j" :cx="p.x" :cy="p.y" r="7.5" fill="#1d1d1b" />
          </g>
          <g v-for="(c, i) in [[-42, -38], [42, -34], [-38, 42], [42, 42]]" :key="`n${i}`">
            <rect :x="c[0] - 8" :y="c[1] - 8" width="16" height="16" fill="#ffd500" />
          </g>
        </svg>
        <h2>Talk</h2>
        <p>Up to 7 groups at once. Someone takes notes.</p>
      </section>
      <section>
        <svg viewBox="-90 -90 180 180" aria-hidden="true">
          <g v-for="(p, i) in circle" :key="i">
            <line v-if="i % 2 === 0" :x1="p.x" :y1="p.y" x2="0" y2="0" stroke="#1d1d1b" stroke-width="2" />
            <circle :cx="p.x" :cy="p.y" r="9" fill="#1d1d1b" />
          </g>
          <circle r="24" fill="#ffd500" />
        </svg>
        <h2>Share</h2>
        <p>Each group tells everyone its main takeaway.</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.slidev-layout .theme { background: var(--yellow); padding: 12px 20px; font-size: 23px; margin-bottom: 30px; }
.steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 30px; }
svg { width: 172px; height: 172px; display: block; margin: 0 0 12px -8px; }
.slidev-layout h2 { font-size: 25px; font-weight: 800; margin: 0 0 4px; line-height: 1.3; }
.slidev-layout section p { font-size: 18px; margin: 0; }
</style>
