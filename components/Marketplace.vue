<script setup lang="ts">
// Edit the morning here: rows with `session` get one cell per space.
const SPACES = 7
const rows = [
  { time: '9:30', label: 'Welcome and how it works' },
  { time: '10:00', label: 'Marketplace: we propose and schedule topics', now: true },
  { time: '10:30', session: 1 },
  { time: '11:15', label: 'Break' },
  { time: '11:45', session: 2 },
  { time: '12:35', session: 3 },
  { time: '13:25', label: 'Closing circle: each group shares, until 14:00' },
]
</script>

<template>
  <table>
    <thead>
      <tr>
        <th />
        <th v-for="s in SPACES" :key="s">Space {{ s }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="r in rows" :key="r.time" :class="{ session: r.session, now: r.now }">
        <th scope="row">{{ r.time }}<small v-if="r.session">Session {{ r.session }}</small></th>
        <template v-if="r.session">
          <td v-for="s in SPACES" :key="s"><span>Topic + host</span></td>
        </template>
        <td v-else :colspan="SPACES" class="all">{{ r.label }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.slidev-layout table { width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 5px; margin: 0; }
.slidev-layout tr { border: 0; background: none; }
.slidev-layout th, .slidev-layout td { border: 0; padding: 0; text-align: center; vertical-align: middle; }
thead th { font-size: 15px; font-weight: 700; height: 22px; }
.slidev-layout th:first-child { width: 92px; text-align: left; font-size: 20px; font-weight: 800; line-height: 1.2; }
th small { display: block; font-size: 14px; font-weight: 500; color: var(--grey); }
.slidev-layout .all { height: 34px; background: #efefec; font-size: 17px; font-weight: 600; text-align: left; padding-left: 14px; }
.slidev-layout .now .all { background: var(--ink); color: #fff; }
.session td { height: 76px; border: 2px dashed var(--ink) !important; }
.session td span { font-size: 14px; color: var(--grey); }
</style>
