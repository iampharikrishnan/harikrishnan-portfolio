<script setup>
import { profile } from '../data/profile.js'
</script>

<template>
  <section id="contact" class="section">
    <div class="container">
      <p class="section__kicker">Contact</p>
      <h2 class="section__title">Get in touch</h2>
      <p class="section__subtitle">
        Happy to talk backend engineering, {{ profile.company.name }}, or
        anything coding.
      </p>
      <div class="card">
        <ul class="contact__list">
          <li>
            <span class="contact__label">Email</span>
            <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
          </li>
          <li>
            <span class="contact__label">Phone</span>
            <a :href="`tel:${profile.phoneHref}`">{{ profile.phone }}</a>
          </li>
          <li>
            <span class="contact__label">LinkedIn</span>
            <a :href="profile.links.linkedin" target="_blank" rel="noopener">
              {{ profile.links.linkedin }}
            </a>
          </li>
          <li>
            <span class="contact__label">GitHub</span>
            <a :href="profile.links.github" target="_blank" rel="noopener">
              {{ profile.links.github }}
            </a>
          </li>
          <li>
            <span class="contact__label">Location</span>
            <span>{{ profile.location }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
