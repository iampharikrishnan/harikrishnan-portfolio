<script setup>
import { experience } from '../data/profile.js'
</script>

<template>
  <section id="experience" class="section">
    <div class="container">
      <p class="section__kicker">Career</p>
      <h2 class="section__title">Work experience</h2>
      <p class="section__subtitle">Where I've worked.</p>
      <div class="timeline">
        <div
          v-for="job in experience"
          :key="job.company + job.role"
          class="timeline__item"
        >
          <div class="timeline__head">
            <div>
              <div class="timeline__role">{{ job.role }}</div>
              <div class="timeline__company">
                <a
                  v-if="job.companyUrl"
                  :href="job.companyUrl"
                  target="_blank"
                  rel="noopener"
                  >{{ job.company }}</a
                >
                <span v-else>{{ job.company }}</span>
              </div>
            </div>
            <span class="timeline__period">{{ job.period }}</span>
          </div>
          <p v-if="job.note" class="timeline__note">{{ job.note }}</p>
          <ul class="timeline__bullets">
            <li v-for="(bullet, i) in job.bullets" :key="i">{{ bullet }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
