<script setup lang="ts">
import { computed } from 'vue'
import { site, feeItems } from '@/site'
import { pickGalleryUrl } from '@/lib/ambient'

const sectionStyle = computed(() => {
  const a = pickGalleryUrl(7)
  return {
    '--amb': a ? `url('${a}')` : 'none',
  } as Record<string, string>
})
</script>

<template>
  <section id="fee" class="section" :style="sectionStyle">
    <div class="section__stripes" aria-hidden="true" />
    <div class="shell">
      <p class="eyebrow">Прозрачно</p>
      <h2 class="h2">Что входит в гонорар</h2>
      <p class="sub">{{ site.shortName }} — состав работ обсуждаем под ваш формат.</p>
      <div class="cards">
        <article v-for="(item, i) in feeItems" :key="i" class="card">
          <h3 class="card__title">{{ item.title }}</h3>
          <p class="card__text">{{ item.text }}</p>
        </article>
      </div>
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
  inset: -15%;
  z-index: 0;
  background-image: var(--amb);
  background-size: cover;
  background-position: center 40%;
  opacity: 0.08;
  filter: blur(38px) saturate(0.85);
  pointer-events: none;
}

.section__stripes {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: repeating-linear-gradient(
    -28deg,
    transparent,
    transparent 46px,
    rgba(201, 169, 98, 0.04) 46px,
    rgba(201, 169, 98, 0.04) 47px
  );
  mask-image: radial-gradient(ellipse 85% 75% at 50% 40%, #000 20%, transparent 75%);
}

.shell {
  position: relative;
  z-index: 1;
  max-width: var(--max);
  margin: 0 auto;
}

.eyebrow {
  margin: 0 0 0.5rem;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent-2);
}

.h2 {
  margin: 0 0 0.5rem;
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 2.4vw, 2.1rem);
  font-weight: 600;
}

.sub {
  margin: 0 0 1.75rem;
  color: var(--muted);
  max-width: 48ch;
}

.cards {
  display: grid;
  gap: 1rem;
}

@media (min-width: 800px) {
  .cards {
    grid-template-columns: repeat(3, 1fr);
  }
}

.card {
  padding: 1.35rem 1.25rem;
  border-radius: var(--radius-md);
  border: 1px solid color-mix(in srgb, var(--border) 90%, var(--accent));
  background: linear-gradient(165deg, color-mix(in srgb, var(--surface) 88%, transparent), var(--bg-elevated));
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(10px);
}

.card__title {
  margin: 0 0 0.6rem;
  font-size: 1.05rem;
  font-weight: 700;
}

.card__text {
  margin: 0;
  color: var(--muted);
  font-size: 0.95rem;
}
</style>
