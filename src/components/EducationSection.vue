<script setup>
import { education, certifications } from '../data/profile.js'
</script>

<template>
  <section id="education" class="section">
    <div class="container">
      <p class="section__kicker">Background</p>
      <h2 class="section__title">Education &amp; certification</h2>
      <div class="timeline" style="margin-top: 1.5rem">
        <div v-for="edu in education" :key="edu.school" class="timeline__item">
          <div class="timeline__head">
            <div>
              <div class="timeline__role">{{ edu.degree }}</div>
              <div class="timeline__company">{{ edu.school }}</div>
            </div>
            <span class="timeline__period">{{ edu.period }}</span>
          </div>
          <p class="timeline__note">{{ edu.detail }}</p>
        </div>
      </div>

      <h3 style="margin-top: 2rem; font-size: 1.1rem">Certification</h3>
      <ul class="timeline__bullets" style="margin-top: 0.5rem">
        <li v-for="cert in certifications" :key="cert.name">
          <strong>{{ cert.name }}</strong> — {{ cert.detail }}
        </li>
      </ul>
    </div>
  </section>
</template>
