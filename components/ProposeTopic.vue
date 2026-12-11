<template>
  <div class="propose">
    <div class="note" role="img" aria-label="Example topic note">
      <p class="topic">How do we find speakers outside our usual circle?</p>
      <p class="host">Your name<br>Your community</p>
    </div>
    <div>
      <dl>
        <dt>Write it</dt>
        <dd>One topic per note, with your name and community.</dd>
        <dt>Say it</dt>
        <dd>Tell everyone in 30 seconds.</dd>
        <dt>Stick it</dt>
        <dd>Choose a free slot on the grid.</dd>
      </dl>
      <p class="hosting">You are now the host: start the conversation and make sure someone takes notes.</p>
    </div>
  </div>
</template>

<style scoped>
.propose { display: grid; grid-template-columns: 340px 1fr; gap: 64px; align-items: center; padding: 14px 0 0 14px; }
.note {
  background: var(--yellow);
  height: 340px;
  padding: 28px;
  transform: rotate(-2deg);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.slidev-layout .topic { font-size: 31px; font-weight: 800; line-height: 1.25; margin: 0; }
.slidev-layout .host { font-size: 19px; margin: 0; }
dl { margin: 0; }
dt { font-size: 26px; font-weight: 800; line-height: 1.3; }
dd { margin: 0 0 18px; font-size: 20px; }
.slidev-layout .hosting { border-top: 2px solid var(--ink); padding-top: 16px; margin: 4px 0 0; }
</style>
