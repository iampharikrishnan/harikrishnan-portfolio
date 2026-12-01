<script setup>
const links = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]
</script>

<template>
  <nav class="nav" aria-label="Primary">
    <div class="container nav__inner">
      <a class="nav__brand" href="#top">Harikrishnan <span>P</span></a>
      <ul class="nav__links">
        <li v-for="link in links" :key="link.href">
          <a :href="link.href">{{ link.label }}</a>
        </li>
      </ul>
    </div>
  </nav>
</template>
