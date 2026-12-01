<script setup>
import { profile } from '../data/profile.js'
</script>

<template>
  <section id="about" class="section">
    <div class="container">
      <p class="section__kicker">About</p>
      <h2 class="section__title">Who I am</h2>
      <div class="card">
        <p>
          I'm <strong>{{ profile.name }}</strong>, a
          <strong>{{ profile.role }}</strong> at
          <a :href="profile.company.url" target="_blank" rel="noopener">
            {{ profile.company.name }}</a
          >, where I've been working for the last {{ profile.company.tenure }}.
          {{ profile.company.name }} {{ profile.company.note.toLowerCase() }}.
        </p>
        <p style="margin-top: 0.75rem">
          Programming started as my hobby and became my part-time job during
          college. I'm passionate about coding and learning new technology, and
          I want to work with people who are also in love with coding. On the
          backend I work on {{ profile.company.name }}'s core modules — see
          <a href="#work">what I've worked on</a>.
        </p>
        <p style="margin-top: 0.75rem; color: var(--muted)">
          Hobbies: {{ profile.hobbies.join(' · ') }} ·
          Based in {{ profile.location }}
        </p>
      </div>
    </div>
  </section>
</template>
