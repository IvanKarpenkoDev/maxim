<script setup lang="ts">
import { computed } from 'vue'
import { site } from '@/site'
import { pickGalleryUrl } from '@/lib/ambient'

const sectionStyle = computed(() => {
  const a = pickGalleryUrl(15)
  return {
    '--amb': a ? `url('${a}')` : 'none',
  } as Record<string, string>
})
</script>

<template>
  <footer class="footer" :style="sectionStyle">
    <div class="footer__glow" aria-hidden="true" />
    <div class="inner">
      <div class="col">
        <p class="name">{{ site.fullName }}</p>
        <p class="muted">{{ site.role }}</p>
      </div>
      <div class="links">
        <a :href="site.social.telegram" target="_blank" rel="noopener noreferrer">Telegram (тест)</a>
        <a :href="site.social.instagram" target="_blank" rel="noopener noreferrer">Instagram (тест)</a>
        <a href="#top">Наверх</a>
      </div>
      <p class="legal">
        Instagram принадлежит компании Meta, признанной экстремистской и запрещённой на территории РФ. Ссылка дана
        как контакт; решение об использовании сервиса — на вашей стороне.
      </p>
      <p class="copy">© {{ new Date().getFullYear() }} · Одностраничный демо-сайт на Vue 3 + Vite</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  border-top: 1px solid var(--border);
  padding: 2.5rem 1.25rem 2rem;
  overflow: hidden;
  background: color-mix(in srgb, var(--bg-elevated) 92%, transparent);
  backdrop-filter: blur(14px);
}

.footer::before {
  content: '';
  position: absolute;
  inset: -20%;
  z-index: 0;
  background-image: var(--amb);
  background-size: cover;
  background-position: center 60%;
  opacity: 0.06;
  filter: blur(40px);
  pointer-events: none;
}

.footer__glow {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 2px;
  z-index: 1;
  background: linear-gradient(
    90deg,
    transparent,
    color-mix(in srgb, var(--accent) 50%, transparent),
    color-mix(in srgb, var(--accent-2) 40%, transparent),
    transparent
  );
  opacity: 0.9;
  pointer-events: none;
}

.inner {
  position: relative;
  z-index: 2;
  max-width: var(--max);
  margin: 0 auto;
  display: grid;
  gap: 1.25rem;
}

.name {
  margin: 0;
  font-weight: 800;
  font-size: 1.05rem;
}

.muted {
  margin: 0.25rem 0 0;
  color: var(--muted);
  font-size: 0.9rem;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 1.5rem;
  font-size: 0.9rem;
  font-weight: 600;
}

.links a {
  color: var(--accent-2);
  border-bottom: 1px solid transparent;
}

.links a:hover {
  border-color: color-mix(in srgb, var(--accent-2) 50%, transparent);
}

.legal {
  margin: 0;
  font-size: 0.72rem;
  line-height: 1.5;
  color: var(--muted);
  max-width: 70ch;
}

.copy {
  margin: 0;
  font-size: 0.75rem;
  color: var(--muted);
  opacity: 0.85;
}
</style>
