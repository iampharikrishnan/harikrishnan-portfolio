<script setup>
import { profile, rentomojoWork } from '../data/profile.js'
</script>

<template>
  <section id="work" class="section">
    <div class="container">
      <p class="section__kicker">{{ profile.company.name }}</p>
      <h2 class="section__title">What I've worked on</h2>
      <p class="section__subtitle">
        Backend modules at {{ profile.company.name }} —
        {{ profile.company.tenure }}, currently ·
        {{ profile.company.note }}.
      </p>
      <div class="grid grid--2">
        <article v-for="item in rentomojoWork" :key="item.name" class="card">
          <h3 style="font-size: 1.05rem; margin-bottom: 0.4rem">
            {{ item.name }}
          </h3>
          <p style="color: var(--muted); font-size: 0.92rem">
            {{ item.description }}
          </p>
          <div style="display: flex; gap: 0.4rem; flex-wrap: wrap; margin-top: 0.8rem">
            <span v-for="tag in item.tags" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
