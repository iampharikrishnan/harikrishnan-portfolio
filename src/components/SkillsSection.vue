<script setup>
import { skillGroups } from '../data/profile.js'
</script>

<template>
  <section id="skills" class="section">
    <div class="container">
      <p class="section__kicker">Toolbox</p>
      <h2 class="section__title">Skills</h2>
      <p class="section__subtitle">Technologies I've worked with.</p>
      <div class="grid grid--3">
        <div v-for="group in skillGroups" :key="group.title" class="card">
          <h3 style="font-size: 1rem; margin-bottom: 0.75rem; color: var(--accent)">
            {{ group.title }}
          </h3>
          <ul style="list-style: none; margin: 0; padding: 0; display: grid; gap: 0.5rem">
            <li v-for="item in group.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
