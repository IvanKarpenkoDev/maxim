<script setup lang="ts">
import { computed } from 'vue'
import { site, highlights } from '@/site'
import { pickGalleryUrl } from '@/lib/ambient'

const sectionStyle = computed(() => {
  const a = pickGalleryUrl(4)
  const b = pickGalleryUrl(17)
  return {
    '--amb-a': a ? `url('${a}')` : 'none',
    '--amb-b': b ? `url('${b}')` : 'none',
  } as Record<string, string>
})
</script>

<template>
  <section id="about" class="section" :style="sectionStyle">
    <div class="section__mesh" aria-hidden="true" />
    <div class="shell">
      <h2 class="h2">Кратко обо мне</h2>
      <p class="intro">
        {{ site.fullName }} — {{ site.role.toLowerCase() }}. Тестовый текст блока: акцент на атмосферу, уважение к
        героям дня и уместный юмор — без давления на гостей.
      </p>
      <ul class="grid">
        <li v-for="(h, i) in highlights" :key="i" class="card">
          <span class="num">{{ String(i + 1).padStart(2, '0') }}</span>
          <p>{{ h }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.section {
  position: relative;
  padding: 3rem 1.25rem;
  border-top: 1px solid var(--border);
  overflow: hidden;
}

.section::before {
  content: '';
  position: absolute;
  inset: -10%;
  z-index: 0;
  background-image: var(--amb-a), var(--amb-b);
  background-size: 58% auto, 52% auto;
  background-position: -8% 30%, 108% 70%;
  background-repeat: no-repeat;
  opacity: 0.1;
  filter: blur(32px) saturate(0.9);
  transform: rotate(-2deg) scale(1.05);
  pointer-events: none;
}

.section__mesh {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse 90% 60% at 50% -10%, rgba(201, 169, 98, 0.08), transparent 55%),
    repeating-linear-gradient(
      -12deg,
      transparent,
      transparent 80px,
      rgba(255, 255, 255, 0.02) 80px,
      rgba(255, 255, 255, 0.02) 81px
    );
  mix-blend-mode: soft-light;
  opacity: 0.9;
}

.shell {
  position: relative;
  z-index: 1;
  max-width: var(--max);
  margin: 0 auto;
}

.h2 {
  margin: 0 0 0.75rem;
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 2.4vw, 2.1rem);
  font-weight: 600;
}

.intro {
  margin: 0 0 1.75rem;
  color: var(--muted);
  max-width: 62ch;
  font-size: 1.02rem;
}

.grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1rem;
}

@media (min-width: 720px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.card {
  background: color-mix(in srgb, var(--bg-elevated) 82%, transparent);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 1.15rem 1.2rem;
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(12px);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.22);
}

.card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(400px 120px at 0% 0%, var(--accent-soft), transparent 55%);
  pointer-events: none;
}

.card p {
  margin: 0;
  position: relative;
  z-index: 1;
  font-size: 0.95rem;
  line-height: 1.55;
}

.num {
  display: block;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: var(--accent);
  margin-bottom: 0.5rem;
  position: relative;
  z-index: 1;
}
</style>
