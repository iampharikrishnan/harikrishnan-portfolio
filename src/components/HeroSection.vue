<script setup>
import { profile } from '../data/profile.js'
</script>

<template>
  <header id="top" class="hero">
    <div class="container">
      <p class="section__kicker">Backend Developer</p>
      <h1 class="hero__name">{{ profile.name }}</h1>
      <p class="hero__role">
        <strong>{{ profile.role }}</strong> at
        <a :href="profile.company.url" target="_blank" rel="noopener">
          {{ profile.company.name }}
        </a>
        · {{ profile.company.tenure }}
      </p>
      <p class="hero__tagline">{{ profile.tagline }}</p>
      <div class="hero__actions">
        <a class="btn btn--primary" href="#contact">Get in touch</a>
        <a
          class="btn"
          :href="profile.links.github"
          target="_blank"
          rel="noopener"
        >
          GitHub
        </a>
        <a
          class="btn"
          :href="profile.links.linkedin"
          target="_blank"
          rel="noopener"
        >
          LinkedIn
        </a>
      </div>
      <p class="hero__meta">
        {{ profile.company.name }} {{ profile.company.note }} ·
        {{ profile.location }}
      </p>
    </div>
  </header>
</template>
