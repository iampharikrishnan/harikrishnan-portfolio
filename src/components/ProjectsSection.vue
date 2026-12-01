<script setup>
import { projects } from '../data/profile.js'
</script>

<template>
  <section id="projects" class="section">
    <div class="container">
      <p class="section__kicker">Side projects</p>
      <h2 class="section__title">Personal projects</h2>
      <p class="section__subtitle">Things I built earlier.</p>
      <div class="grid grid--2">
        <article v-for="project in projects" :key="project.name" class="card">
          <h3 style="font-size: 1.05rem; margin-bottom: 0.4rem">
            {{ project.name }}
          </h3>
          <p style="color: var(--muted); font-size: 0.92rem">
            {{ project.description }}
          </p>
          <div style="display: flex; gap: 0.4rem; flex-wrap: wrap; margin-top: 0.8rem">
            <span v-for="tech in project.tech" :key="tech" class="tag">
              {{ tech }}
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
