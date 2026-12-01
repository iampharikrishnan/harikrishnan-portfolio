<script setup>
import { profile } from '../data/profile.js'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container">
      <p>
        © {{ year }} {{ profile.name }} · Built with
        <a href="https://vuejs.org" target="_blank" rel="noopener">Vue.js</a>
        &amp; deployed on GitHub Pages.
      </p>
    </div>
  </footer>
</template>
