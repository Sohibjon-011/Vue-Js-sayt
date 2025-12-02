<script setup>

</script>
<template>
  <div class="container">
    <header>
      <div class="name">
        <img src="../public/favicon.ico" alt="">
        <h1 class="name">Vue.js</h1>
      </div>
      <nav>
        <RouterLink to="/">VueJs</RouterLink>
        <RouterLink to="/router">Router</RouterLink>
        <RouterLink to="/renderings">Renderings</RouterLink>
        <RouterLink to="/event-listener">Event Listener</RouterLink>
        <RouterLink to="/atribute-bind">Atribute Bind</RouterLink>
      </nav>
    </header>
    <main>
      <RouterView />
    </main>
  </div>
</template>