<script setup lang="ts">
import { site } from '@/site'

const links = [
  { href: '#about', label: 'Обо мне' },
  { href: '#fee', label: 'Гонорар' },
  { href: '#process', label: 'Схема' },
  { href: '#gallery', label: 'Фото' },
  { href: '#video', label: 'Видео' },
] as const
</script>

<template>
  <header class="header">
    <div class="header__glow" aria-hidden="true" />
    <div class="inner">
      <a class="brand" href="#top" :aria-label="site.fullName">
        <span class="brand__text">
          <span class="brand__name">{{ site.shortName }}</span>
          <span class="brand__role">{{ site.role }}</span>
        </span>
      </a>
      <nav class="nav" aria-label="Основная навигация">
        <a v-for="l in links" :key="l.href" class="nav__link" :href="l.href">{{ l.label }}</a>
      </nav>
      <div class="cta">
        <a class="btn btn--ghost" :href="site.social.telegram" target="_blank" rel="noopener noreferrer"
          >Написать</a
        >
        <a class="btn" :href="site.social.instagram" target="_blank" rel="noopener noreferrer">Instagram</a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 40;
  border-bottom: 1px solid var(--border);
  background: color-mix(in srgb, var(--bg) 78%, transparent);
  backdrop-filter: blur(16px) saturate(1.2);
  /* для нижней линии‑блика */
  isolation: isolate;
}

.header__glow {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    color-mix(in srgb, var(--accent) 55%, transparent),
    color-mix(in srgb, var(--accent-2) 45%, transparent),
    transparent
  );
  opacity: 0.85;
  pointer-events: none;
}

.inner {
  position: relative;
  max-width: var(--max);
  margin: 0 auto;
  padding: 0.75rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  min-width: 0;
}

.brand__text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand__name {
  font-weight: 800;
  font-size: 0.98rem;
  letter-spacing: -0.03em;
  background: linear-gradient(100deg, #fff 0%, #cfd8e4 55%, var(--accent) 130%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.brand__role {
  font-size: 0.72rem;
  color: var(--muted);
  font-weight: 500;
}

.nav {
  display: flex;
  gap: 0.5rem 1rem;
  flex-wrap: nowrap;
  justify-content: flex-start;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  max-width: min(420px, 48vw);
  mask-image: linear-gradient(90deg, #000 92%, transparent);
}

.nav::-webkit-scrollbar {
  display: none;
}

@media (min-width: 840px) {
  .nav {
    flex-wrap: wrap;
    justify-content: center;
    overflow: visible;
    mask-image: none;
    max-width: none;
  }
}

.nav__link {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--muted);
  padding: 0.35rem 0;
  border-bottom: 2px solid transparent;
  transition: color 0.2s, border-color 0.2s;
}

.nav__link:hover {
  color: var(--text);
  border-color: var(--accent);
}

.cta {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
  background: var(--accent);
  color: #1a1208;
  border: 1px solid transparent;
  transition: transform 0.15s, box-shadow 0.2s, background 0.2s;
}

.btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 28px rgba(201, 169, 98, 0.35);
}

.btn--ghost {
  background: rgba(255, 255, 255, 0.04);
  color: var(--text);
  border-color: var(--border);
  backdrop-filter: blur(8px);
}

.btn--ghost:hover {
  border-color: color-mix(in srgb, var(--accent) 55%, transparent);
  box-shadow: none;
}
</style>
